import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./runtime.js", import.meta.url), "utf8");
const types = readFileSync(new URL("./runtime.d.ts", import.meta.url), "utf8");
const helpers = new Function("h", `${source.slice(source.indexOf("  const chromeClass"), source.indexOf("  // Split text"))}
return { chromeClass, chromeClasses, chromeSelector, desktopViewport, desktopMedia, createSettler };`)(() => {});

test("HTML and SVG builders append recursively nested children in order", () => {
  const document = {
    createElement: tag => ({ tag, append(...children) { this.children = children; } }),
    createElementNS: (ns, tag) => ({ ns, tag, setAttribute() {}, append(...children) { this.children = children; } }),
  };
  const html = source.slice(source.indexOf("  const h ="), source.indexOf("  // Only runtime chrome"));
  const svgBuilders = [...source.matchAll(/      const s = \(tag, attrs = \{\}, \.\.\.kids\) => \{[\s\S]*?\n      \};/g)];
  assert.equal(svgBuilders.length, 2);
  const builders = [
    new Function("document", `${html} return h;`)(document),
    ...svgBuilders.map(([builder]) => new Function("document", "chromeClasses", `const NS = "svg"; ${builder} return s;`)(document, x => x)),
  ];
  for (const build of builders) {
    const first = { node: 1 }, second = { node: 2 };
    const result = build("div", {}, first, [[null, [second, [0, "", undefined]]]], "end");
    assert.deepEqual(result.children, [first, second, 0, "", "end"]);
  }
});

test("tile labels use a nonempty kicker only when the normalized heading exceeds 32 characters", () => {
  const section = source.slice(source.indexOf("    const headingText ="), source.indexOf("    {\n      const parts = rows.filter"));
  const { label } = new Function(`${section} return { label };`)();
  const slide = (heading, kicker) => ({
    el: { querySelector: selector => selector === ".kicker"
      ? kicker == null ? null : { textContent: kicker }
      : { textContent: heading, querySelectorAll: () => [] } },
  });
  assert.equal(label(slide("x".repeat(32), "kicker")), "x".repeat(32));
  assert.equal(label(slide("x".repeat(33), "  kicker  ")), "kicker");
  assert.equal(label(slide("x".repeat(33), "   ")), "x".repeat(33));
  assert.equal(label(slide("x".repeat(33), null)), "x".repeat(33));
  assert.equal(label(slide(`  ${"x".repeat(31)}  y  `, "kicker")), "kicker");
});

test("chrome namespace leaves deck helper classes and public modes alone", () => {
  for (const name of ["dots", "notes", "progress", "arrows", "snd", "evb", "evd-code", "fz-list", "smp-col", "tmr-arc", "awd-ph", "ph-body", "kb-k"]) {
    assert.equal(helpers.chromeClass(name), `cr-${name}`);
    assert.equal(helpers.chromeClass(`cr-${name}`), `cr-${name}`);
  }
  for (const name of ["slide", "stage", "active", "on", "line", "ch", "kicker", "bh-row", "fm-pill", "fm-tooltip", "awi-on", "cn-vis", "hs-card", "ac", "cw-b", "light", "kiosk", "cc-on", "evd-hold", "tmr-vt", "tour-ret"]) {
    assert.equal(helpers.chromeClass(name), name);
  }
  assert.equal(helpers.chromeClasses("dots on"), "cr-dots on");
  assert.equal(helpers.chromeSelector(".dots .drow.on, .notes:not(.on), .slide .fm-pill { opacity: .8; }"),
    ".cr-dots .cr-drow.on, .cr-notes:not(.on), .slide .fm-pill { opacity: .8; }");
});

test("desktop opt-in validates viewport and preserves authoring coordinates", () => {
  assert.equal(helpers.desktopViewport({}, ""), null);
  assert.deepEqual(helpers.desktopViewport({ forceDesktop: true, width: 1600, height: 900 }, ""), { width: 1600, height: 900 });
  const config = { width: 1600, height: 900 };
  assert.deepEqual(helpers.desktopViewport(config, "?viewport=1920x1080"), { width: 1920, height: 1080 });
  assert.deepEqual(config, { width: 1600, height: 900 });
  for (const value of ["0x0", "319x1080", "99999x1080", "1920x0", "1920x1080;evil", "-1920x1080", "wat"]) {
    assert.equal(helpers.desktopViewport({}, `?viewport=${encodeURIComponent(value)}`), null);
  }
});

test("desktop CSS media handling changes only supported viewport features", () => {
  const viewport = { width: 1920, height: 1080 };
  const media = helpers.desktopMedia("(max-width: 640px), (min-width: 900px) and (prefers-reduced-motion: reduce)", viewport);
  assert.equal(media, "(max-width: 0px), (min-width: 0px) and (prefers-reduced-motion: reduce)");
  assert.equal(helpers.desktopMedia("(width <= 900px) and (height > 700px) and (orientation: landscape)", viewport),
    "(max-width: 0px) and (min-width: 0px) and (min-width: 0px)");
  assert.equal(helpers.desktopMedia("print and (max-width: 40em)", viewport), "print and (max-width: 40em)");
});

test("settlement waits for resources and two quiet frames, emitting one snapshot", async () => {
  let busy = true;
  const emitted = [];
  const current = { index: 0, id: "first", steps: [0, 2] };
  const settler = helpers.createSettler(() => ({ ...current }), () => busy, s => emitted.push(s));
  const waiting = settler.whenSettled({ timeout: 1000 });
  settler.frame();
  assert.equal(settler.state().settled, false);
  busy = false;
  settler.frame();
  assert.equal(settler.state().settled, false);
  settler.frame();
  const result = await waiting;
  assert.equal(result.settled, true);
  assert.deepEqual(result.steps, [0, 2]);
  settler.frame();
  assert.equal(emitted.length, 1);
  assert.deepEqual(await settler.whenSettled(), result);
  current.steps = [1, 2];
  assert.equal(settler.state().settled, false, "direct step changes cannot return a stale settled state");
  settler.frame();
  settler.frame();
  assert.equal(emitted.length, 2);
  assert.ok(emitted[1].revision > result.revision);
});

test("navigation invalidates settlement immediately and pending callers see the new slide", async () => {
  let index = 0;
  const settler = helpers.createSettler(() => ({ index, id: String(index), steps: null }), () => false, () => {});
  settler.frame();
  settler.frame();
  settler.invalidate();
  index++;
  const pending = settler.whenSettled();
  assert.equal(settler.state().settled, false);
  settler.frame();
  settler.frame();
  assert.equal((await pending).id, "1");
});

test("settled frame loop does not repeatedly scan animations or images", async () => {
  let calls = 0, busy = false;
  const settler = helpers.createSettler(() => ({ index: 0, id: "a", steps: null }), () => { calls++; return busy; }, () => {});
  settler.frame();
  settler.frame();
  const before = calls;
  for (let i = 0; i < 120; i++) settler.frame();
  assert.equal(calls, before);
  busy = true;
  const waiting = settler.whenSettled();
  settler.frame();
  busy = false;
  settler.frame();
  settler.frame();
  assert.equal((await waiting).settled, true);
});

test("settlement timeout is bounded and does not prevent later callers", async () => {
  let busy = true;
  const settler = helpers.createSettler(() => ({ index: 0, id: "a", steps: null }), () => busy, () => {});
  await assert.rejects(settler.whenSettled({ timeout: 5 }), /did not settle/);
  await assert.rejects(settler.whenSettled({ timeout: 0 }), /must be positive/);
  busy = false;
  const later = settler.whenSettled();
  settler.frame();
  settler.frame();
  assert.equal((await later).settled, true);
});

test("AwIconName matches every runtime icon exactly and icon APIs use it", () => {
  const iconsSource = source.slice(source.indexOf("  const AW_ICONS"), source.indexOf("  const AW_GRID"));
  const names = [...iconsSource.matchAll(/^    (\w+):/gm)].map(m => m[1]).sort();
  const union = types.match(/type AwIconName =([\s\S]*?);/)[1];
  const declared = [...union.matchAll(/"([^"]+)"/g)].map(m => m[1]).sort();
  assert.equal(names.length, 28);
  assert.deepEqual(declared, names);
  const runtimeIcons = new Function(`${iconsSource}\nreturn AW_ICONS;`)();
  const exportedIcons = new Function("AW_ICONS", `return ${source.match(/^    icons: (.*),$/m)[1]};`)(runtimeIcons);
  assert.deepEqual(Object.keys(exportedIcons).sort(), declared);
  assert.ok(Object.isFrozen(exportedIcons));
  for (const name of names) {
    assert.deepEqual(exportedIcons[name], runtimeIcons[name]);
    assert.notEqual(exportedIcons[name], runtimeIcons[name]);
    assert.ok(Object.isFrozen(exportedIcons[name]));
  }
  assert.match(types, /icon\(name: AwIconName,/);
  assert.match(types, /iconSvg\(name: AwIconName,/);
  const paths = source.slice(source.indexOf("  const awPaths ="), source.indexOf("  const awIcon ="));
  const awPaths = new Function("AW_ICONS", `${paths}\nreturn awPaths;`)({ repo: ["M0 0"] });
  assert.equal(awPaths("repo"), '<path d="M0 0"/>');
  for (const name of ["not-an-icon", "constructor", "toString"]) assert.throws(() => awPaths(name), /unknown icon/);
});
