import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { captureSlides, parseCLI, selectSlides, screenshotURL } from "./shoot.mjs";

test("CLI help works without optional browser packages", () => {
  const result = spawnSync(process.execPath, [new URL("./shoot.mjs", import.meta.url).pathname, "--help"], { encoding: "utf8" });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /1280x720/);
  assert.match(result.stdout, /No dependency is installed/);
});

test("CLI validates URLs, ids and safety options", () => {
  const options = parseCLI(["http://localhost:4321/talk/", "intro,steps", "outro", "--timeout", "500", "--max-steps", "17"]);
  assert.deepEqual(options.ids, ["intro", "steps", "outro"]);
  assert.equal(options.timeout, 500);
  assert.equal(options.maxSteps, 17);
  assert.throws(() => parseCLI([]), /URL is required/);
  assert.throws(() => parseCLI(["javascript:alert(1)"]), /must use/);
  assert.throws(() => parseCLI(["https://example.test/", "--max-steps", "0"]), /positive integers/);
});

test("selection follows stable ids and rejects unknown ids before walking", () => {
  const slides = [{ index: 0, id: "a" }, { index: 1, id: "b" }];
  assert.deepEqual(selectSlides(slides, ["b", "a", "b"]), [slides[1], slides[0]]);
  assert.equal(selectSlides(slides), slides);
  assert.throws(() => selectSlides(slides, ["typo"]), /Unknown slide id "typo"/);
});

test("screenshot links disable kiosk lobby, embed and presenter modes in query and hash", () => {
  const url = new URL(screenshotURL("https://example.test/talk/?kiosk=1&voice=1&presenter=peer&viewport=1920x1080#later&embed=1&kiosk=1&cc=1&motion=1&skin=space%20skin"));
  assert.equal(url.searchParams.get("kiosk"), null);
  assert.equal(url.searchParams.get("presenter"), null);
  assert.equal(url.searchParams.get("motion"), "0");
  assert.equal(url.searchParams.get("viewport"), "1920x1080");
  assert.equal(url.hash, "#later&skin=space%20skin");
  assert.equal(new URL(screenshotURL("https://example.test/#kiosk=1&embed=1")).hash, "");
});

function fakePage(totals, reported = true) {
  let index = 0, done = 0, settled = false;
  const shots = [], calls = [];
  const deck = {
    go(i, options) { done = i < index && !options?.restart ? totals[i] : 0; index = i; settled = false; calls.push(["go", i, options]); },
    state: () => ({ index, id: `s${index}`, steps: reported ? [done, totals[index]] : null, settled }),
    async whenSettled() { settled = true; calls.push(["settle", index, done]); },
    step() {
      settled = false;
      if (done < totals[index]) { done++; return true; }
      if (index + 1 < totals.length) { index++; done = 0; }
      return false;
    },
  };
  return {
    calls, shots, deck,
    async evaluate(fn, arg) {
      const previous = globalThis.window;
      globalThis.window = { CracktroDeck: { deck: () => deck } };
      try { return await fn(arg); } finally { globalThis.window = previous; }
    },
    async screenshot(options) { shots.push({ ...options, state: deck.state() }); },
  };
}

test("walking captures initial frames and actual steps, not a guessed key count", async () => {
  const page = fakePage([0, 3, 1]);
  const count = await captureSlides(page, [{ index: 0, id: "plain" }, { index: 1, id: "../../step slide" }, { index: 2, id: "last" }], { outDir: "screenshots", log() {} });
  assert.equal(count, 7);
  assert.deepEqual(page.shots.filter(s => s.state.index === 1).map(s => s.state.steps[0]), [0, 1, 2, 3]);
  assert.ok(page.shots.every(s => s.state.settled && s.animations === "disabled"));
  assert.ok(page.shots.every(s => !s.path.includes("../")));
  assert.equal(page.calls.filter(c => c[0] === "go").length, 3);
  assert.ok(page.calls.filter(c => c[0] === "go").every(c => c[2].restart));
});

test("walking reverse selection resets reverse-final entrances to forward initial state", async () => {
  const page = fakePage([2, 1]);
  page.deck.go(1);
  assert.equal(await captureSlides(page, [{ index: 1, id: "last" }, { index: 0, id: "first" }], { outDir: "screenshots", log() {} }), 5);
});

test("walking supports slides that consume steps without a steps indicator", async () => {
  const page = fakePage([2], false);
  assert.equal(await captureSlides(page, [{ index: 0, id: "unreported" }], { outDir: "screenshots", log() {} }), 3);
});

test("walking fails on unbounded onNext instead of looping forever", async () => {
  const page = fakePage([Infinity], false);
  await assert.rejects(captureSlides(page, [{ index: 0, id: "loop" }], { outDir: "screenshots", maxSteps: 2, log() {} }), /exceeded --max-steps=2/);
  assert.equal(page.shots.length, 3);
});
