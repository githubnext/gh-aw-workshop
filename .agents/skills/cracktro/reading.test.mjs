import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { missingReading, parseSlides, renderCaptions, renderReading } from "./build/slides.js";
import { findChrome, launch, serve } from "./perf/perf.mjs";

const source = reading => `### Example {#example}
#### Summary
An example.
#### Keywords
example
#### Captions
- First.
- Second.
${reading ? `#### Reading\n${reading}\n` : ""}#### Visualization
slide-type: data
`;

test("reading metadata flags missing equivalents and publishes the same caption turns for static and integrated decks", () => {
  assert.deepEqual(missingReading(parseSlides(source(""))).map(s => s.id), ["example"]);
  assert.throws(() => parseSlides(source('[{"type":"table","caption":"Runs","columns":["A"],"rows":[[1,2]]}]')), /slides\.md:9: invalid Reading/);
  const code = "<script>\n<SCRIPT>\ncommand";
  const slides = parseSlides(source(JSON.stringify([{ type: "code", text: code }])));
  assert.deepEqual(missingReading(slides), []);
  const window = {};
  const captionsScript = renderCaptions(slides);
  const readingScript = renderReading(slides);
  assert.ok(!captionsScript.includes("<"), "Integrated captions must escape every literal '<'");
  assert.ok(!readingScript.includes("<"), "Standalone reading metadata must escape every literal '<'");
  runInNewContext(captionsScript, { window });
  runInNewContext(readingScript, { window });
  const { captions, ...reading } = window.CracktroReading.example;
  assert.equal(JSON.stringify(captions), '["First.","Second."]');
  assert.equal(JSON.stringify(captions), JSON.stringify(window.CracktroCaptions.scripts.example));
  assert.equal(reading.blocks[0].text, code);
  assert.equal(JSON.stringify(reading), JSON.stringify(window.CracktroCaptions.reading.example));
});

const chrome = findChrome();
test("first Tab reveals accessibility settings and opens a keyboard-friendly reading view", {
  skip: !chrome && "Chrome/Chromium is not installed",
}, async t => {
  const dir = mkdtempSync(join(tmpdir(), "cracktro-reading-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync("git", ["init", "--quiet", dir]);
  execFileSync(process.execPath, [fileURLToPath(new URL("./scaffold.mjs", import.meta.url)), "--dir", "deck", "--title", "Reading fixture"], { cwd: dir });
  const server = await serve(dir);
  t.after(() => new Promise(resolve => server.close(resolve)));
  const browser = launch(chrome, [], 15000);
  t.after(() => browser.close());
  const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
  const send = (method, params) => browser.send(method, params, sessionId);
  const js = async expression => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    assert.ok(!exceptionDetails, exceptionDetails?.exception?.description || exceptionDetails?.text);
    return result.value;
  };
  await send("Page.enable");
  const url = `http://127.0.0.1:${server.address().port}/deck/`;
  const navigate = async suffix => {
    const { loaderId } = await send("Page.navigate", { url: url + suffix });
    assert.ok(loaderId, `Expected a new document for ${suffix}`);
    for (let attempt = 0; attempt < 100; attempt++) {
      try {
        if (await js("document.readyState === 'complete' && !!window.CracktroDeck?.deck()")) return;
      } catch (error) {
        if (!/execution context/i.test(error.message)) throw error;
      }
      await new Promise(resolve => setTimeout(resolve, 30));
    }
    assert.fail(`The deck did not initialize for ${suffix}`);
  };
  const key = async (name, code, windowsVirtualKeyCode) => {
    const text = name.length === 1 ? name : name === "Enter" ? "\r" : "";
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: name, code, windowsVirtualKeyCode, text });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code, windowsVirtualKeyCode });
  };
  const contrast = (a, b) => {
    const luminance = color => color.match(/\d+/g).slice(0, 3).reduce((sum, n, i) => {
      const c = Number(n) / 255;
      return sum + (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4) * [.2126, .7152, .0722][i];
    }, 0);
    const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (hi + .05) / (lo + .05);
  };
  await send("Emulation.setDeviceMetricsOverride", { width: 646, height: 640, deviceScaleFactor: 1, mobile: false });
  await navigate("#feature-data-story");
  const readMode = "CracktroDeck.deck().setView()";
  assert.equal(await js(readMode), "stage");
  const dockGap = (left, right) => js(`document.querySelector('${right}').getBoundingClientRect().left -
    document.querySelector('${left}').getBoundingClientRect().right`);
  assert.equal(await dockGap(".cr-smb", ".cr-fzb"), 6);
  assert.equal(await dockGap(".cr-ntb", ".cr-smb"), 6);
  const idleMapButton = await js(`(async () => {
    const button = document.querySelector('.cr-smb'), style = getComputedStyle(button);
    document.body.classList.add('nav-idle');
    void style.opacity;
    await Promise.all(button.getAnimations().map(animation => animation.finished));
    return { dark: !document.body.classList.contains('light'), compact: document.body.classList.contains('compact-nav'),
      opacity: style.opacity, glyph: getComputedStyle(button.querySelector('svg')).stroke,
      fill: style.backgroundColor, border: style.borderTopColor };
  })()`);
  assert.ok(idleMapButton.dark && idleMapButton.compact);
  assert.equal(idleMapButton.opacity, "1");
  assert.match(idleMapButton.fill, /^rgb\(/);
  assert.ok(contrast(idleMapButton.glyph, idleMapButton.fill) >= 7);
  assert.ok(contrast(idleMapButton.border, idleMapButton.fill) >= 3);
  const launcherClip = () => js("getComputedStyle(document.querySelector('.cr-ct-a11y-launch')).clipPath");
  assert.notEqual(await launcherClip(), "none");
  await key("Tab", "Tab", 9);
  assert.equal(await js("document.activeElement.textContent"), "Accessibility settings");
  assert.equal(await launcherClip(), "none");
  const [focusWidth, focusColor, color, background] = await js(`(() => {
    const style = getComputedStyle(document.activeElement);
    return [parseFloat(style.outlineWidth), style.outlineColor, style.color, style.backgroundColor];
  })()`);
  assert.ok(contrast(color, background) >= 7 && focusWidth >= 2 && contrast(focusColor, background) >= 3);
  const menuOpen = () => js("document.querySelector('#cracktro-a11y').open");
  assert.equal(await menuOpen(), false);
  await key("Enter", "Enter", 13);
  assert.equal(await menuOpen(), true);
  assert.equal(await js("document.querySelector('.cr-smp').open"), false);
  assert.equal(await js("document.activeElement.textContent"), "Low vision reading view");
  await key("Tab", "Tab", 9);
  assert.equal(await js("document.activeElement.tagName"), "BUTTON");
  assert.equal(await js("document.activeElement.firstChild.textContent"), "Disable animations");
  assert.equal(await js("document.activeElement.getAttribute('aria-pressed')"), "false");
  await key(" ", "Space", 32);
  assert.equal(await js("localStorage.getItem('aw-motion')"), "off");
  assert.equal(await js("document.activeElement.getAttribute('aria-pressed')"), "true");
  await key("q", "KeyQ", 81);
  assert.equal(await js("document.activeElement.getAttribute('aria-pressed')"), "false");
  await key("Escape", "Escape", 27);
  assert.equal(await menuOpen(), false);
  assert.equal(await js("document.activeElement.classList.contains('cr-ct-a11y-launch')"), true);
  await key("Tab", "Tab", 9);
  assert.equal(await js("document.activeElement.getAttribute('aria-label')"), "Slide map");
  assert.equal(await js("document.activeElement.getBoundingClientRect().width"), 34);
  assert.notEqual(await launcherClip(), "none");
  await key("Enter", "Enter", 13);
  assert.equal(await js("document.activeElement.matches('.cr-smp-t[aria-current=true]')"), true);
  assert.equal(await js("[...document.querySelectorAll('.cr-smp button')].some(b => /Disable animations|Low vision reading view/.test(b.textContent))"), false);
  assert.equal(await js(`new Promise(resolve => {
    const map = document.querySelector('.cr-smp');
    map.addEventListener('close', () => resolve(document.activeElement.matches('.cr-smp-t[aria-current=true]')), { once: true });
    map.close();
    document.querySelector('.cr-smb').click();
  })`), true);
  await js(`(() => {
    const entry = document.querySelector('.cr-smp-a11y');
    entry.focus();
    entry.click();
  })()`);
  assert.equal(await menuOpen(), true);
  await key("Escape", "Escape", 27);
  assert.equal(await js("document.querySelector('.cr-smp').open && document.activeElement.matches('.cr-smp-a11y')"), true);
  await key("Enter", "Enter", 13);
  await key("Enter", "Enter", 13);
  assert.equal(await menuOpen(), false);
  assert.equal(await js("document.querySelector('.cr-smp').open"), false);
  assert.equal(await js(readMode), "reading");
  assert.equal(await js("location.search + location.hash"), "?view=reading#feature-data-story");
  assert.equal(await js("document.activeElement.textContent"), "One slow run stands out");
  assert.equal(await js("CracktroDeck.deck().whenSettled({timeout: 2000}).then(state => state.id)"), "feature-data-story");
  assert.equal(await js("getComputedStyle(document.querySelector('.stage')).display"), "none");
  assert.equal(await js("document.querySelector('.cracktro-reader table tbody tr:last-child').textContent"), "814");
  const captionTurns = () => js(`[...document.querySelectorAll('section[aria-labelledby="cracktro-read-captions"] p')].map(p => p.textContent)`);
  assert.deepEqual(await captionTurns(), [
    "Can a few numbers reveal an outlier?",
    "In this synthetic example, the slowest run takes fourteen minutes, six above the fictional guide.",
  ]);
  assert.equal(await js("CracktroDeck.deck().kiosk(true)"), false);

  await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 480, deviceScaleFactor: 1, mobile: false });
  const dimensions = () => js(`(() => {
    const root = document.documentElement, reader = document.querySelector('.cracktro-reader');
    return [root.clientWidth, root.scrollWidth, root.scrollHeight, parseFloat(getComputedStyle(reader).fontSize)];
  })()`);
  const [width, scrollWidth, height, size] = await dimensions();
  assert.equal(width, 320);
  assert.equal(scrollWidth, width);
  assert.ok(height > 480);
  await key("PageDown", "PageDown", 34);
  assert.equal(await js("location.hash"), "#feature-data-story");
  assert.equal(await js(`new Promise(resolve => {
    const check = () => window.scrollY > 0 ? resolve(true) : requestAnimationFrame(check);
    setTimeout(() => resolve(false), 500);
    check();
  })`), true);
  await js(`new Promise(resolve => {
    const style = document.createElement('style');
    style.textContent = 'html { font-size: 200%; }';
    style.id = 'large-text';
    document.head.append(style);
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  })`);
  const [largerWidth, largerScroll, largerHeight, largerSize] = await dimensions();
  assert.equal(largerScroll, largerWidth);
  assert.equal(largerSize, 2 * size);
  assert.ok(largerHeight > height);
  await js("document.getElementById('large-text').remove()");
  const colors = () => js(`(() => {
    const reader = getComputedStyle(document.querySelector('.cracktro-reader'));
    const control = getComputedStyle(document.querySelector('.cracktro-reader button'));
    return [reader.color, reader.backgroundColor, control.borderTopColor];
  })()`);
  for (const palette of ["light", "dark"]) {
    await js(`(() => { const select = document.querySelector('.cracktro-reader select'); select.value = '${palette}'; select.dispatchEvent(new Event('change')); })()`);
    const [text, fill, border] = await colors();
    assert.ok(contrast(text, fill) >= 7 && contrast(border, fill) >= 3);
  }
  await send("Emulation.setEmulatedMedia", { features: [{ name: "forced-colors", value: "active" }] });
  assert.equal(await js("getComputedStyle(document.querySelector('.cracktro-reader')).getPropertyValue('--read-bg').trim()"), "Canvas");
  await js("[...document.querySelectorAll('.cracktro-reader button')].find(b => b.textContent === 'Next slide').click()");
  assert.equal(await js("location.hash"), "#feature-visual-concepts");
  assert.deepEqual(await captionTurns(), await js("CracktroCaptions.scripts['feature-visual-concepts']"));
  await js("document.querySelector('.cracktro-reader button').click()");
  assert.equal(await js(readMode), "stage");
  assert.equal(await js("location.hash"), "#feature-visual-concepts");
  assert.equal(await js("document.activeElement.classList.contains('cr-ct-a11y-launch')"), true);
  await navigate("?view=reading#feature-data-story");
  assert.equal(await js(readMode), "reading");
  assert.equal(await js("localStorage.getItem('cracktro-display-mode')"), "stage");
  await navigate("?view=reading&slide=feature-interaction&kiosk=1");
  assert.equal(await js("location.search + location.hash"), "?view=reading#feature-interaction");
  assert.equal(await js("document.body.classList.contains('lobby')"), false);
  assert.match(await js("document.querySelector('.cracktro-reader article').textContent"), /Nothing was executed against a live system/);
  await js(`new Promise(resolve => {
    addEventListener('hashchange', () => resolve(), { once: true });
    location.hash = '#anatomy-of-a-slide';
  })`);
  assert.equal(await js("document.querySelectorAll('.cracktro-reader pre code').length"), 2);
  await navigate("?view=reading&check=tour#bands-lines-and-columns&tour=quick");
  assert.equal(await js("document.querySelector('.cracktro-reader nav select').length"), 5);
  assert.equal(await js("document.querySelector('#cracktro-read-status').textContent"), "Slide 3 of 5");
  await js("document.querySelector('.cracktro-reader button').click()");
  assert.equal(await js("location.hash"), "#bands-lines-and-columns&tour=quick");
  await navigate("?view=reading&cc=0#slide-map-and-timer");
  assert.equal(await js("document.querySelector('#cracktro-read-captions').textContent"), "Closed captions");
  assert.deepEqual(await captionTurns(), [
    "Someone asks about a slide twenty minutes back. Do you lose your route to answer?",
    "Not here: jump straight to it from the map, and the tour quietly keeps your place.",
    "One key, B, and you are back on the same stop, at the very step you left.",
    "And when the room needs a break, Ctrl+3 puts a countdown over the deck without leaving the slide.",
  ]);
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `
    if (location.search.includes('check=integrated')) {
      let authored;
      Object.defineProperty(window, 'CracktroCaptions', {
        configurable: true,
        set(captions) { captions.scripts['slide-map-and-timer'] = ['First <em>turn</em>.', 'Second turn.']; authored = captions; },
        get() { return authored; }
      });
    }
  ` });
  await navigate("?view=reading&check=integrated#slide-map-and-timer");
  assert.deepEqual(await captionTurns(), ["First <em>turn</em>.", "Second turn."]);
  await navigate("?view=reading&embed=1#feature-data-story");
  assert.equal(await js(readMode), "stage");
  assert.equal(await js("!!document.querySelector('.cr-ct-a11y-launch')"), false);
  await navigate("?view=stage#feature-data-story");
  assert.equal(await js("CracktroDeck.deck().setView('reading')"), "reading");
  assert.equal(await js("localStorage.getItem('cracktro-display-mode')"), "reading");
  await navigate("?check=remembered#feature-data-story");
  assert.equal(await js(readMode), "reading");
  await navigate("?view=stage&check=forced-colors#feature-data-story");
  assert.equal(await js(readMode), "stage");
  assert.equal(await js("localStorage.getItem('cracktro-display-mode')"), "reading");
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `
    if (location.search.includes('check=demo-voice')) {
      const voice = { name: 'Fixture', lang: 'en-US', localService: true };
      window.spoken = [];
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
      speechSynthesis.getVoices = () => [voice];
      speechSynthesis.speak = utterance => { window.spoken.push(utterance.text); };
      speechSynthesis.cancel = () => {};
    }
  ` });
  await navigate("?view=stage&check=demo-voice#accessibility-reading-and-voice");
  assert.equal(await js("location.hash"), "#accessibility-reading-and-voice");
  assert.equal(await js("CracktroDeck.deck().voiceSync().captions"), true);
  await key("v", "KeyV", 86);
  const demoCaptions = await js("CracktroCaptions.scripts['accessibility-reading-and-voice']");
  assert.deepEqual(await js("window.spoken"), demoCaptions);
  await navigate("?view=reading#accessibility-reading-and-voice");
  assert.match(await js("document.querySelector('.cracktro-reader article').textContent"), /kiosk voice reads the same captions aloud/);
  assert.deepEqual(await captionTurns(), demoCaptions);
  for (const width of [960, 800, 480]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 640, deviceScaleFactor: 1, mobile: false });
    await navigate(`?view=stage&width=${width}#columns-hold-examples`);
    assert.equal(await dockGap(".cr-smb", ".cr-fzb"), 6);
    assert.equal(await dockGap(".cr-vnb", width <= 640 ? ".cr-ksb" : width <= 900 ? ".cr-shb" : ".cr-drb.zm"), 6);
    if (width > 900) {
      await js("document.querySelector('.cr-drb.cl').classList.add('on')");
      assert.equal(await dockGap(".cr-vnb", ".cr-drb.cl"), 6);
    }
  }
});
