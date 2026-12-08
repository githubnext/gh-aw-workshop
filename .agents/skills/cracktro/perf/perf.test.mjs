// Browser-driven regression tests for the slide performance guard. The calm fixture must pass,
// and runaway slides must fail with findings attributed to the right slide. Skip without Chrome.
import assert from "node:assert/strict";
import { readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { loadLayout } from "../build/layout.js";
import { findChrome, run } from "./perf.mjs";

const skill = fileURLToPath(new URL("..", import.meta.url));
let noSupplyChain;
try {
  const deckSource = readFileSync(join(loadLayout().deck, "deck.js"), "utf8");
  noSupplyChain = deckSource.includes("  // Supply chain hardening:") ? false : "deck has no #supply-chain-hardening slide";
} catch (e) {
  noSupplyChain = `no deck: ${e.message}`;
}
const skip = findChrome() ? false : "no Chrome/Chromium found (set CHROME_PATH)";
const guard = async bad => {
  const json = join(tmpdir(), `cracktro-perf-${process.pid}-${bad || "calm"}.json`);
  const code = await run(["--root", skill, "--path", `/perf/fixture.html?bad=${bad}`, "--json", json], () => {});
  const report = JSON.parse(readFileSync(json, "utf8"));
  rmSync(json, { force: true });
  return { code, report };
};

test("calm fixture deck passes every budget", { skip }, async () => {
  const { code, report } = await guard("");
  assert.deepEqual(report.violations, []);
  assert.equal(code, 0);
});

test("runaway slides fail the guard with attributed findings", { skip }, async () => {
  const { code, report } = await guard("interval,raf,anim,dom,cpu");
  assert.equal(code, 1);
  const found = new Set(report.violations.map(v => `${v.check} ${v.slide} ${v.detail}`));
  const has = (check, slide, detail = "") =>
    assert.ok(
      [...found].some(f => f.startsWith(`${check} ${slide}`) && f.includes(detail)),
      `expected ${check} on #${slide} ${detail}\n${[...found].join("\n")}`
    );
  has("max-foreign-callbacks", "rest", "from #leaky-interval");
  has("max-foreign-callbacks", "rest", "from #endless-raf");
  has("max-offscreen-animations", "rest", "#spinner");
  has("max-dwell-growth", "grower");
  has("max-busy", "burner");
  has("max-tour-growth-intervals", "(revisit)");
});

test("#supply-chain-hardening stays within the default budgets in the real deck", { skip: skip || noSupplyChain }, async () => {
  const json = join(tmpdir(), `cracktro-perf-${process.pid}-supply-chain.json`);
  const code = await run(["--slides", "supply-chain-hardening", "--revisits", "0", "--json", json], () => {});
  const report = JSON.parse(readFileSync(json, "utf8"));
  rmSync(json, { force: true });
  assert.deepEqual(report.violations, []);
  assert.ok(report.rows[0].busy <= 0.5, `busy ${report.rows[0].busy}`);
  assert.equal(code, 0);
});
