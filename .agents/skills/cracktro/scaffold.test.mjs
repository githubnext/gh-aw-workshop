import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { ENGINE, ENGINE_DIR, LAYOUT, loaderBody, loaderHead, readLayout, starterDeck, starterIndex, starterSlides, syncMeta, syncPeopleMeta } from "./scaffold.mjs";
import { loadLayout } from "./build/layout.js";
import { injectSlideMetadata, parseSlides, renderCaptions } from "./build/slides.js";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const SCAFFOLD = fileURLToPath(new URL("./scaffold.mjs", import.meta.url));

function fixture(t) {
  const dir = mkdtempSync(join(ROOT, ".cracktro-scaffold-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync("git", ["init", "--quiet", dir]);
  return dir;
}

test("scaffold writes a valid starter deck and keeps existing talk files", t => {
  const dir = fixture(t);
  const run = () => execFileSync("node", [SCAFFOLD, "--dir", "deck", "--title", "My <talk>"], { cwd: dir, encoding: "utf8" });
  assert.match(run(), /new: deck\/index\.html, deck\/deck\.js, deck\/slides\.md/);
  const slides = parseSlides(readFileSync(join(dir, "deck/slides.md"), "utf8"));
  assert.equal(slides[0].heading, "My <talk>");
  assert.deepEqual(
    slides.slice(1, 6).map(slide => slide.id),
    ["features", "feature-stage", "feature-sound-and-skins", "feature-interaction", "feature-data-story"]
  );
  const deck = readFileSync(join(dir, "deck/deck.js"), "utf8");
  assert.match(deck, /const TITLE = "My <talk>";/);
  assert.match(deck, /gh skills add githubnext\/cracktro cracktro/);
  assert.ok(deck.indexOf('group: "features"') < deck.indexOf('group: "build"'));
  // Every slide list section matches a slide object id, or a band header's pinned id in BANDS.
  for (const s of slides) assert.match(deck, new RegExp(`id: "${s.id}"|\\[[^\\]]*"${s.id}"\\],`), s.id);
  for (const id of [
    "navigate",
    "kiosk-captions-and-voice",
    "features",
    "feature-stage",
    "feature-sound-and-skins",
    "feature-interaction",
    "feature-data-story",
    "prompt-the-skill",
    "data-driven-augmentation",
    "show-evidence",
    "slide-map-and-timer",
    "accessibility-reading-and-voice",
    "how-the-voice-works",
    "design-a-theme",
    "sound-is-data",
    "make-it-yours",
  ])
    assert.ok(
      slides.some(s => s.id === id),
      id
    );
  assert.match(deck, /CracktroDeck\.synth\(\{\s*muted: true/);
  execFileSync("node", ["--check", join(dir, "deck/deck.js")]);
  assert.match(readFileSync(join(dir, "deck/index.html"), "utf8"), /<title>My &lt;talk&gt;<\/title>/);
  for (const file of ENGINE) assert.deepEqual(readFileSync(join(dir, "deck", file)), readFileSync(join(ENGINE_DIR, file)), file);
  writeFileSync(join(dir, "deck/deck.js"), "// my talk\n");
  assert.match(run(), /new: none/);
  assert.equal(readFileSync(join(dir, "deck/deck.js"), "utf8"), "// my talk\n");
  assert.equal(parseSlides(starterSlides("Talk"))[0].heading, "Talk");
});

test("fresh starter page satisfies metadata injection with safely escaped title and layout URL", t => {
  const dir = fixture(t);
  const title = 'Talk " & <tag> </script><!--\u2028\u2029';
  const url = 'https://example.com/talk/?q="&tag=</script>';
  mkdirSync(join(dir, ".github"));
  writeFileSync(join(dir, LAYOUT), `---\ndeck: deck\nurl: '${url}'\n---\n`);
  execFileSync("node", [SCAFFOLD, "--title", title], { cwd: dir, encoding: "utf8" });
  const html = readFileSync(join(dir, "deck/index.html"), "utf8");
  assert.ok(html.includes('<title>Talk &quot; &amp; &lt;tag&gt; &lt;/script&gt;&lt;!--\u2028\u2029</title>'));
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1);
  assert.doesNotMatch(blocks[0][1], /[<>&\u2028\u2029]/);
  const metadata = JSON.parse(blocks[0][1]);
  assert.equal(metadata["@type"], "PresentationDigitalDocument");
  assert.equal(metadata.name, title);
  assert.equal(metadata.url, url);
  assert.equal(metadata.inLanguage, "en");
  assert.deepEqual(metadata.hasPart, []);
  assert.match(html, /<!-- AGENT GUIDE/);
  assert.equal(html.match(/@slide-index-begin/g).length, 1);
  assert.equal(html.match(/@slide-index-end/g).length, 1);
  assert.match(html, /Ctrl\+3: break timer/);
  assert.match(html, /G: slide map/);
  for (const tag of [
    '<meta name="description"',
    '<meta property="og:type" content="website">',
    '<meta property="og:title"',
    '<meta property="og:description"',
    '<meta name="twitter:card" content="summary">',
    '<meta name="twitter:title"',
    '<meta name="twitter:description"',
  ]) assert.ok(html.includes(tag), tag);
  const escapedUrl = 'https://example.com/talk/?q=&quot;&amp;tag=&lt;/script&gt;';
  for (const tag of [
    `<link rel="canonical" href="${escapedUrl}">`,
    `<meta property="og:url" content="${escapedUrl}">`,
    `<meta name="twitter:url" content="${escapedUrl}">`,
  ]) assert.ok(html.includes(tag), tag);
  const scripts = [...html.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map(match => match[1]);
  assert.deepEqual(scripts, ["./runtime.js", "./captions.js", "./deck.js"]);
  const slides = parseSlides(readFileSync(join(dir, "deck/slides.md"), "utf8"));
  const enhanced = injectSlideMetadata(html, slides, url);
  assert.equal(injectSlideMetadata(enhanced, slides, url), enhanced);
  assert.ok(enhanced.includes("#feature-stage"));
  assert.equal(readFileSync(join(dir, "deck/captions.js"), "utf8"), renderCaptions(slides));
});

test("starter without a public URL does not invent canonical or social URLs", () => {
  const html = starterIndex("Local talk");
  assert.doesNotMatch(html, /rel="canonical"|property="og:url"|name="twitter:url"/);
  assert.match(html, /"url":""/);
  assert.doesNotThrow(() => injectSlideMetadata(html, parseSlides(starterSlides("Local talk")), ""));
});

test("minimal starter has a title, one generated band, content and finale", t => {
  const dir = fixture(t);
  execFileSync("node", [SCAFFOLD, "--dir", "talk", "--title", 'Small "talk"', "--minimal"], { cwd: dir, encoding: "utf8" });
  const read = file => readFileSync(join(dir, "talk", file), "utf8");
  const deck = read("deck.js");
  const slides = parseSlides(read("slides.md"));
  assert.deepEqual(slides.map(slide => slide.id), ["title", "your-story", "first-idea", "next-step"]);
  assert.equal(slides[0].heading, 'Small "talk"');
  assert.equal(slides[1].summary.startsWith("Band header (Your story):"), true);
  let config;
  runInNewContext(deck, { window: { CracktroDeck: { create: value => (config = value) } } });
  const rendered = config.slides({ h: (tag, attrs, ...children) => new TestElement(tag, attrs, children) });
  assert.deepEqual(Array.from(rendered, slide => slide.id), ["title", "first-idea", "next-step"]);
  assert.deepEqual(Array.from(config.bands.story), ["Your story", "Replace this band with your first chapter", "your-story"]);
  assert.equal(rendered[0].el.textContent, 'Small "talk"Your audience. Your story.');
  assert.equal(rendered.at(-1).group, config.last);
  assert.ok(rendered.every(slide => /What:.*\nWhy:.*\nWhen:/.test(slide.notes)));
  execFileSync("node", ["--check", join(dir, "talk/deck.js")]);
  assert.doesNotMatch(deck, /feature-stage|gh skills add|const TOURS/);
  assert.deepEqual(parseSlides(starterSlides("Small talk", true)).map(slide => slide.id), slides.map(slide => slide.id));
  assert.equal(read("captions.js"), renderCaptions(slides));
  const before = Object.fromEntries(["index.html", "deck.js", "slides.md", "captions.js"].map(file => [file, read(file)]));
  execFileSync("node", [SCAFFOLD, "--dir", "talk", "--title", "Replacement tutorial"], { cwd: dir, encoding: "utf8" });
  for (const [file, text] of Object.entries(before)) assert.equal(read(file), text, `${file} preserved when minimal is omitted`);
  execFileSync("node", [SCAFFOLD, "--dir", "talk", "--title", "Replacement skeleton", "--minimal"], { cwd: dir, encoding: "utf8" });
  for (const [file, text] of Object.entries(before)) assert.equal(read(file), text, `${file} preserved on minimal rerun`);
});

test("minimal option cannot replace an existing tutorial or its captions", t => {
  const dir = fixture(t);
  const run = args => execFileSync("node", [SCAFFOLD, "--dir", "talk", "--title", "Tutorial", ...args], { cwd: dir, encoding: "utf8" });
  run([]);
  const files = ["index.html", "deck.js", "slides.md", "captions.js"];
  const before = files.map(file => readFileSync(join(dir, "talk", file), "utf8"));
  assert.match(run(["--minimal"]), /new: none/);
  files.forEach((file, i) => assert.equal(readFileSync(join(dir, "talk", file), "utf8"), before[i], file));
  assert.match(before[1], /feature-stage/);
});

test("--reading refreshes static captions and reading metadata without replacing the deck", t => {
  const dir = fixture(t);
  const run = (...args) => execFileSync("node", [SCAFFOLD, "--dir", "deck", ...args], { cwd: dir, encoding: "utf8" });
  run("--title", "Test");
  const deckPath = join(dir, "deck/deck.js");
  const captionsPath = join(dir, "deck/captions.js");
  const slidesPath = join(dir, "deck/slides.md");
  const original = readFileSync(captionsPath, "utf8");
  writeFileSync(deckPath, "// keep this deck\n");
  writeFileSync(slidesPath, readFileSync(slidesPath, "utf8").replace("Welcome to Cracktro.", "Welcome to the updated talk."));
  run();
  assert.equal(readFileSync(captionsPath, "utf8"), original);
  run("--reading");
  assert.match(readFileSync(captionsPath, "utf8"), /Welcome to the updated talk/);
  assert.equal(readFileSync(deckPath, "utf8"), "// keep this deck\n");
});

test("scaffold defaults the starter title to the repository name", t => {
  const dir = fixture(t);
  execFileSync("node", [SCAFFOLD, "--dir", "deck"], {
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, REPO: "octo/sample-project" },
  });
  assert.match(readFileSync(join(dir, "deck/index.html"), "utf8"), /<title>sample-project<\/title>/);
  assert.match(readFileSync(join(dir, "deck/deck.js"), "utf8"), /const TITLE = "sample-project";/);
  assert.equal(parseSlides(readFileSync(join(dir, "deck/slides.md"), "utf8"))[0].heading, "sample-project");
});

test("readLayout parses front matter keys", () => {
  const md = "---\ndeck: site/static/talk  # deck dir\nslides: '.github/talk/slides.md'\nurl:\n---\n# Layout\ndeck: ignored\n";
  assert.deepEqual(readLayout(md), { deck: "site/static/talk", slides: ".github/talk/slides.md" });
  assert.deepEqual(readLayout("# no front matter"), {});
});

test("scaffold follows the layout file and refuses to guess without one", t => {
  const dir = fixture(t);
  const run = () => execFileSync("node", [SCAFFOLD, "--title", "T"], { cwd: dir, encoding: "utf8", stdio: "pipe" });
  assert.throws(run, /setup\.md/);
  mkdirSync(join(dir, ".github"));
  writeFileSync(join(dir, LAYOUT), "---\ndeck: site/static/talk\nslides: .github/talk/slides.md\nserve: site/static\n---\n");
  const out = run();
  assert.match(out, /--directory site\/static .*\/talk\/$/m);
  assert.ok(existsSync(join(dir, "site/static/talk/runtime.js")));
  assert.ok(existsSync(join(dir, ".github/talk/slides.md")));
  assert.ok(!existsSync(join(dir, "site/static/talk/slides.md")));
  const slides = parseSlides(readFileSync(join(dir, ".github/talk/slides.md"), "utf8"));
  assert.equal(readFileSync(join(dir, "site/static/talk/captions.js"), "utf8"), renderCaptions(slides));
});

test("loadLayout resolves deck, slides, serve and page against the repository root", t => {
  const dir = fixture(t);
  mkdirSync(join(dir, ".github"));
  writeFileSync(join(dir, LAYOUT), "---\ndeck: site/static/talk\nserve: site/static\nurl: https://example.com/talk/\n---\n");
  assert.deepEqual(loadLayout(dir), {
    root: dir,
    deck: join(dir, "site/static/talk"),
    slides: join(dir, "site/static/talk/slides.md"),
    serve: join(dir, "site/static"),
    page: "talk/",
    url: "https://example.com/talk/",
    people: "mascots",
    engines: "workflow",
    visualization: "editorial",
  });
  writeFileSync(join(dir, LAYOUT), "---\ndeck: site/static/talk\nserve: site/static\nvisualization: experimental # thresholds\n---\n");
  assert.equal(loadLayout(dir).visualization, "experimental");
  writeFileSync(join(dir, LAYOUT), "---\ndeck: site/static/talk\nserve: site/static\nvisualization: fancy\n---\n");
  assert.throws(() => loadLayout(dir), /layout visualization "fancy" is not one of analytical, editorial, experimental/);
  writeFileSync(join(dir, LAYOUT), "---\ndeck: site/static/talk\nserve: site/static\npeople: github\n---\n");
  assert.equal(loadLayout(dir).people, "github");
  writeFileSync(join(dir, LAYOUT), "---\ndeck: site/static/talk\nserve: site/static\npeople: logins\n---\n");
  assert.throws(() => loadLayout(dir), /people "logins" is not one of mascots, github/);
  writeFileSync(join(dir, LAYOUT), "---\ndeck: talk\nserve: site\n---\n");
  assert.throws(() => loadLayout(dir), /not inside serve/);
});

// The layout's people mode reaches the runtime (aw.people, aw.who) through the deck page's cracktro-people meta.
test("scaffold mirrors the layout's people mode into the deck page", t => {
  assert.match(starterIndex("T"), /<meta name="cracktro-people" content="mascots">/);
  const dir = fixture(t);
  mkdirSync(join(dir, ".github"));
  const index = join(dir, "talk/index.html");
  const run = people => {
    writeFileSync(join(dir, LAYOUT), `---\ndeck: talk\n${people ? `people: ${people}\n` : ""}---\n`);
    execFileSync("node", [SCAFFOLD, "--title", "T"], { cwd: dir, encoding: "utf8", stdio: "pipe" });
    return readFileSync(index, "utf8").match(/<meta name="cracktro-people" content="([^"]*)">/g);
  };
  assert.deepEqual(run(""), ['<meta name="cracktro-people" content="mascots">']);
  assert.deepEqual(run("github"), ['<meta name="cracktro-people" content="github">']);
  writeFileSync(index, readFileSync(index, "utf8").replace(/\s*<meta name="cracktro-people"[^>]*>/, ""));
  assert.deepEqual(run("mascots"), ['<meta name="cracktro-people" content="mascots">']);
  assert.equal(syncPeopleMeta('<meta charset="utf-8">', "github"), '<meta charset="utf-8">\n<meta name="cracktro-people" content="github">\n');
});

// The layout's engines mode reaches aw.pickEngine through the cracktro-engines meta: workflow (default) or random.
test("scaffold mirrors the layout's engines mode into the deck page", t => {
  assert.match(starterIndex("T"), /<meta name="cracktro-engines" content="workflow">/);
  const dir = fixture(t);
  mkdirSync(join(dir, ".github"));
  const index = join(dir, "talk/index.html");
  const run = engines => {
    writeFileSync(join(dir, LAYOUT), `---\ndeck: talk\n${engines ? `engines: ${engines}\n` : ""}---\n`);
    execFileSync("node", [SCAFFOLD, "--title", "T"], { cwd: dir, encoding: "utf8", stdio: "pipe" });
    return readFileSync(index, "utf8").match(/<meta name="cracktro-engines" content="([^"]*)">/g);
  };
  assert.deepEqual(run(""), ['<meta name="cracktro-engines" content="workflow">']);
  assert.deepEqual(run("random"), ['<meta name="cracktro-engines" content="random">']);
  writeFileSync(index, readFileSync(index, "utf8").replace(/\s*<meta name="cracktro-engines"[^>]*>/, ""));
  assert.deepEqual(run("workflow"), ['<meta name="cracktro-engines" content="workflow">']);
  assert.equal(syncMeta('<meta charset="utf-8">', "engines", "random"), '<meta charset="utf-8">\n<meta name="cracktro-engines" content="random">\n');
  writeFileSync(join(dir, LAYOUT), "---\ndeck: talk\nengines: shuffle\n---\n");
  assert.throws(() => loadLayout(dir), /engines "shuffle" is not one of workflow, random/);
});

// The loader must paint before any script runs: inline, ahead of deferred scripts, and identical to the scaffold's.
test("deck pages paint the first-paint loader before deferred scripts", t => {
  const starter = starterIndex("My <talk>");
  const dir = fixture(t);
  execFileSync("node", [SCAFFOLD, "--dir", "talk", "--title", "My <talk>"], { cwd: dir, encoding: "utf8" });
  const page = readFileSync(join(dir, "talk/index.html"), "utf8");
  for (const html of [starter, page]) {
    const at = html.indexOf('<div id="cracktro-loader"');
    assert.ok(at > 0 && html.includes(loaderHead), "loader markup and styles");
    assert.ok(at < html.indexOf("<script defer src="), "loader comes before the scripts");
    assert.doesNotMatch(html, /<script src=/, "classic scripts must be deferred so the loader paints first");
  }
  assert.ok(starter.includes(loaderBody("My <talk>")));
  const title = /<p class="ld-title">([^<]*)<\/p>/.exec(page)[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const home = /<p class="ld-error">[^<]*<a href="([^"]*)"/.exec(page)?.[1] ?? "";
  assert.ok(page.includes(loaderBody(title, home)), "index.html loader differs from scaffold.mjs loaderBody; edit both");
});

test("scaffold refreshes all engine files without replacing the talk", t => {
  const dir = fixture(t);
  const run = () => execFileSync("node", [SCAFFOLD, "--dir", "talk", "--title", "Refresh"], { cwd: dir, encoding: "utf8" });
  run();
  for (const file of ENGINE) writeFileSync(join(dir, "talk", file), "outdated");
  writeFileSync(join(dir, "talk/deck.js"), "// preserved talk\n");
  run();
  for (const file of ENGINE) {
    assert.deepEqual(readFileSync(join(dir, "talk", file)), readFileSync(join(ENGINE_DIR, file)), file);
  }
  assert.equal(readFileSync(join(dir, "talk/deck.js"), "utf8"), "// preserved talk\n");
});

class TestElement {
  constructor(tag, attrs = {}, children = []) {
    this.tag = tag;
    this.attrs = { ...attrs };
    this.dataset = {};
    this.children = children.flat(Infinity).filter(child => child != null);
    const classes = new Set((attrs.class || "").split(/\s+/).filter(Boolean));
    this.classList = {
      contains: name => classes.has(name),
      toggle: (name, enabled) => (enabled ? classes.add(name) : classes.delete(name)),
    };
  }
  setAttribute(name, value) {
    this.attrs[name] = String(value);
  }
  getAttribute(name) {
    return this.attrs[name];
  }
  descendants() {
    return this.children.flatMap(child => (child instanceof TestElement ? [child, ...child.descendants()] : []));
  }
  querySelectorAll(selector) {
    assert.equal(selector, "[data-at]");
    return this.descendants().filter(child => child.getAttribute("data-at") !== undefined);
  }
  get textContent() {
    return this.children.map(child => (child instanceof TestElement ? child.textContent : String(child))).join("");
  }
}

function loadStarter(reducedMotion = false, testSound = {}) {
  let config;
  // flow nodes record their options and leave a marker, so a test can read the nodes a slide's svg drew
  const nodes = [];
  const node = o => (nodes.push(o), `<!--aw:${nodes.length - 1}-->`);
  const aw = { agent: node, developer: node, maintainer: node, box: node, crew: () => ({ el: new TestElement("div"), reset() {}, tick() {} }) };
  const evidence = cfg => Object.assign(new TestElement("button", { class: "cr-evb" }), { cfg });
  const api = { synth: () => testSound, create: value => (config = value), reducedMotion: () => reducedMotion, aw, evidence };
  runInNewContext(starterDeck("Test"), {
    window: { CracktroDeck: api },
    CracktroDeck: api,
    document: { createElementNS: (_namespace, tag) => new TestElement(tag) },
  });
  const slides = config.slides({
    h: (tag, attrs, ...children) => new TestElement(tag, attrs, children),
    letters: text => text,
    resetIndex: () => {},
  });
  return Object.assign(slides, { nodes });
}

test("starter omits scrolling wavy text and moving bars", () => {
  const slides = loadStarter();
  for (const slide of slides) {
    assert.ok(!slide.el.descendants().some(node => node.classList.contains("ct-scroll")), slide.id);
    assert.ok(!slide.el.descendants().some(node => node.classList.contains("ct-bars")), slide.id);
  }
  assert.doesNotMatch(starterDeck("Test"), /ct-scroll|ct-marq|ct-wave|ct-bars/);
});

test("show-evidence pins each flow node's evidence and steps from corner button to node, panel and Esc", () => {
  const slides = loadStarter();
  const slide = slides.find(item => item.id === "show-evidence");
  assert.equal(slide.evidence, undefined, "the slide-level evidence field is deprecated");
  const svg = slide.el.descendants().find(child => child.tag === "svg");
  const drawn = [...svg.innerHTML.matchAll(/<!--aw:(\d+)-->/g)].map(m => slides.nodes[Number(m[1])]);
  assert.equal(drawn.length, 3);
  const pin = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/blob\/[0-9a-f]{40}\/[^#?\s]+\?plain=1#L(\d+)-L(\d+)$/;
  for (const { evidence: ev } of drawn) {
    assert.ok(ev, "every node carries evidence");
    const [, a, b] = pin.exec(ev.href) || [];
    assert.deepEqual([Number(a), Number(b)], [ev.first, ev.first + ev.lines.length - 1], ev.title);
    assert.ok(ev.lines.length >= 3 && ev.lines.length <= 10, ev.title);
    assert.ok(ev.mark.length && ev.mark.every(n => n >= ev.first && n < ev.first + ev.lines.length), ev.title);
  }
  // the peak's panel replica shows the agent's own excerpt, marked lines included
  const agent = drawn[1].evidence;
  const marks = slide.el.descendants().filter(child => child.tag === "mark").map(child => child.textContent);
  assert.deepEqual(marks, Array.from(agent.mark, n => `${n}▶${agent.lines[n - agent.first]}`));
  assert.deepEqual(Array.from(slide.steps()), [0, 3]);
});

test("starter chart builds an honest, accessible data story and supports reduced motion", () => {
  const slide = loadStarter().find(item => item.id === "feature-data-story");
  const nodes = slide.el.descendants();
  const chart = nodes.find(node => node.classList.contains("ct-chart"));
  const bars = nodes.filter(node => node.classList.contains("ct-chart-bar"));
  const lines = nodes.filter(node => node.classList.contains("ct-chart-line"));
  assert.deepEqual(
    bars.map(bar => Number(bar.textContent)),
    [3, 4, 5, 5, 6, 7, 8, 14]
  );
  slide.enter(1);
  assert.match(chart.getAttribute("aria-label"), /Illustrative.*zero to 16/);
  assert.ok(lines.every(line => !line.classList.contains("on")));
  slide.onNext();
  assert.match(chart.getAttribute("aria-label"), /fictional reference is 8 minutes/);
  assert.ok(lines[0].classList.contains("on"));
  slide.onNext();
  assert.match(chart.getAttribute("aria-label"), /median is 5\.5 minutes/);
  slide.onNext();
  assert.match(chart.getAttribute("aria-label"), /14 minutes, 6 above/);
  assert.ok(bars[7].classList.contains("focus"));
  assert.equal(slide.onNext(), false);
  slide.onPrev();
  assert.ok(!bars[7].classList.contains("focus"));

  const still = loadStarter(true).find(item => item.id === "feature-data-story");
  still.enter(1);
  assert.equal(still.el.dataset.step, "3");
});

test("starter layered checks add one layer per step before the packet and still frame", () => {
  const slide = loadStarter().find(item => item.id === "feature-stage");
  const svg = slide.el.descendants().find(node => node.getAttribute("class") === "ct-ly-svg");
  slide.enter(1);
  const seen = [svg.getAttribute("aria-label")];
  while (slide.onNext()) seen.push(svg.getAttribute("aria-label"));
  assert.equal(seen.length, 6);
  ["Input checks", "token limit", "Output review", "each of the three layers lights", "motion off"].forEach((text, i) => {
    assert.doesNotMatch(seen[i], new RegExp(text));
    assert.match(seen[i + 1], new RegExp(text));
  });
  assert.match(svg.innerHTML, /data-at="4"[^>]*><circle class="packet"/);
  assert.equal(parseSlides(starterSlides("Talk")).find(item => item.id === "feature-stage").visualization.status, "classified");
  const still = loadStarter(true).find(item => item.id === "feature-stage");
  still.enter(1);
  assert.equal(still.el.dataset.step, "5");
});

test("starter agent loop takes two laps before the answer and keeps its beats under reduced motion", () => {
  const slide = loadStarter().find(item => item.id === "feature-interaction");
  const svg = slide.el.descendants().find(node => node.getAttribute("class")?.startsWith("ct-il-svg"));
  slide.enter(1);
  assert.ok(svg.classList.contains("snap"), "entering does not replay the lap marker");
  const seen = [svg.getAttribute("aria-label")];
  while (slide.onNext()) seen.push(svg.getAttribute("aria-label"));
  assert.equal(seen.length, 6);
  assert.ok(!svg.classList.contains("snap"), "stepping animates the lap marker");
  assert.match(seen[0], /Laps: 0/);
  assert.match(seen[1], /Lap 1/);
  assert.match(seen[2], /goes round the loop again instead of answering/);
  assert.match(seen[3], /Lap 2/);
  assert.match(seen[4], /after two laps the agent leaves the loop/);
  assert.ok(slide.onPrev());
  assert.equal(svg.getAttribute("aria-label"), seen[4]);
  assert.equal(parseSlides(starterSlides("Talk")).find(item => item.id === "feature-interaction").visualization.status, "classified");
  const still = loadStarter(true).find(item => item.id === "feature-interaction");
  still.enter(1);
  assert.equal(still.el.dataset.step, "0");
});

test("starter visualization demo morphs one dataset through three recorded concepts", () => {
  const slide = loadStarter().find(item => item.id === "feature-visual-concepts");
  const nodes = slide.el.descendants();
  const view = nodes.find(node => node.classList.contains("ct-vz"));
  const units = nodes.filter(node => node.classList.contains("ct-vz-u"));
  assert.equal(units.length, 52, "one unit per minute of the eight runs");
  assert.equal(units.filter(node => node.classList.contains("hot")).length, 14);
  slide.enter(1);
  const seen = [[view.getAttribute("data-view"), view.getAttribute("aria-label")]];
  while (slide.onNext()) seen.push([view.getAttribute("data-view"), view.getAttribute("aria-label")]);
  assert.deepEqual(
    seen.map(([v]) => v),
    ["bar", "dot", "unit", "unit"]
  );
  assert.match(seen[1][1], /strip plot.*six minutes past the next/);
  assert.match(seen[2][1], /52 squares.*27% of all run time/);
  const record = parseSlides(starterSlides("Talk")).find(item => item.id === "feature-visual-concepts").visualization;
  assert.equal(record.status, "classified");
  assert.deepEqual(record.techniques, ["bar-chart", "strip-plot", "unit-chart"]);
  for (const technique of record.techniques) assert.match(slide.el.textContent, new RegExp(technique));
  const still = loadStarter(true).find(item => item.id === "feature-visual-concepts");
  still.enter(1);
  assert.equal(still.el.dataset.step, "3");
});

test("starter data slide redraws only the edited row's card and holds a measured row until it has provenance", () => {
  const slide = loadStarter().find(item => item.id === "data-driven-augmentation");
  const nodes = slide.el.descendants();
  const slots = nodes.filter(node => node.classList.contains("ct-dd-slot"));
  const drawn = () => slots.map(slot => slot.classList.contains("drawn"));
  const shown = text => nodes.some(node => node.classList.contains("ct-dd-x") && node.classList.contains("cur") && node.textContent.includes(text));
  slide.enter(1);
  assert.deepEqual(drawn(), [false, false, false, false]);
  slide.onNext();
  assert.deepEqual(drawn(), [true, true, true, false]);
  slide.onNext();
  assert.deepEqual(
    slots.map(slot => slot.classList.contains("dim")),
    [true, false, true, true]
  );
  assert.ok(shown("redrawn") && shown("auto-advance; Esc stops"));
  slide.onNext();
  assert.ok(!slots[3].classList.contains("gone") && !slots[3].classList.contains("drawn"));
  assert.ok(shown("held by check") && shown("refresh guide"));
  slide.onNext();
  assert.deepEqual(drawn(), [true, true, true, true]);
  assert.ok(shown("gh run list") && !shown("held by check"));
  slide.onPrev();
  assert.ok(!slots[3].classList.contains("drawn"));
  const still = loadStarter(true).find(item => item.id === "data-driven-augmentation");
  still.enter(1);
  assert.equal(still.el.dataset.step, "4");
});

test("starter anatomy slide lights each half, then renames it in both while the id stays lit", () => {
  const slide = loadStarter().find(item => item.id === "anatomy-of-a-slide");
  const nodes = slide.el.descendants();
  const lit = () => nodes.filter(node => node.classList.contains("hl")).map(node => node.textContent);
  slide.enter(1);
  assert.deepEqual(lit(), []);
  slide.onNext();
  assert.ok(lit().some(text => text.includes('group: "build"')));
  assert.ok(!lit().some(text => text.includes("#### Summary") || text.includes("One sentence")));
  slide.onNext();
  assert.ok(lit().some(text => text.includes("One sentence")));
  assert.ok(!lit().some(text => text.includes("group:")));
  slide.onNext();
  assert.equal(slide.el.dataset.step, "3");
  assert.ok(lit().some(text => text.includes('id: "anatomy-of-a-slide"')));
  assert.ok(lit().some(text => text === "{#anatomy-of-a-slide}"));
  assert.ok(lit().some(text => text.startsWith("talk/#anatomy-of-a-slide")));
  slide.onPrev();
  assert.ok(!lit().some(text => text.includes("id:")));
  const still = loadStarter(true).find(item => item.id === "anatomy-of-a-slide");
  still.enter(1);
  assert.equal(still.el.dataset.step, "4");
  assert.deepEqual(still.el.descendants().filter(node => node.classList.contains("hl")), []);
});

test("sound demo reopens its cue window before playing a reveal", () => {
  const calls = [];
  const sound = {
    muted: false,
    touch: () => calls.push("touch"),
    chime: () => calls.push("chime"),
    chord: () => calls.push("chord"),
    sweep: () => calls.push("sweep"),
  };
  const slide = loadStarter(false, sound).find(item => item.id === "sound-is-data");
  slide.enter(1);
  assert.equal(slide.onNext(), true);
  assert.deepEqual(calls, ["touch", "chime"]);
});
