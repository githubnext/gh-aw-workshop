#!/usr/bin/env node
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

export const HELP = `Usage: node <skill-dir>/verify/shoot.mjs <url> [ids] [options]

Capture each slide's initial frame and every step actually consumed by onNext.
ids is an optional comma-separated list of stable slide ids (or more arguments).
Always uses a 1280x720 viewport, reduced motion and the runtime's settled API.

  --out <directory>  PNG output directory (default: screenshots)
  --timeout <ms>     Load/settle timeout (default: 10000)
  --max-steps <n>    Safety limit per slide, not a press count (default: 1000)
  --help            Show help without requiring a browser

Uses an existing optional playwright, @playwright/test or playwright-core install
resolved from the current project or this script. No dependency is installed.
Set CHROME_PATH for an existing Chromium executable (required by playwright-core).
Browser launch flags may be supplied in CRACKTRO_SHOOT_CHROME_ARGS.
`;

export function parseCLI(args) {
  const { values, positionals } = parseArgs({
    args, allowPositionals: true,
    options: { help: { type: "boolean" }, out: { type: "string", default: "screenshots" }, timeout: { type: "string", default: "10000" }, "max-steps": { type: "string", default: "1000" } },
  });
  if (values.help) return { help: true };
  if (!positionals.length) throw new Error("A deck URL is required. Use --help for usage.");
  const url = new URL(positionals[0]);
  if (!["http:", "https:", "file:"].includes(url.protocol)) throw new Error("Deck URL must use http:, https: or file:.");
  const timeout = Number(values.timeout), maxSteps = Number(values["max-steps"]);
  if (!Number.isSafeInteger(timeout) || timeout <= 0 || !Number.isSafeInteger(maxSteps) || maxSteps <= 0) throw new Error("--timeout and --max-steps must be positive integers.");
  return { url: url.href, ids: positionals.slice(1).flatMap(s => s.split(",")).filter(Boolean), outDir: resolve(values.out), timeout, maxSteps };
}

export async function loadPlaywright(cwd = process.cwd()) {
  const resolvers = [createRequire(join(cwd, "package.json")), createRequire(import.meta.url)];
  for (const name of ["playwright", "@playwright/test", "playwright-core"]) {
    for (const require of resolvers) {
      let entry;
      try { entry = require.resolve(name); } catch { continue; }
      const mod = await import(pathToFileURL(entry).href);
      const chromium = mod.chromium || mod.default?.chromium;
      if (chromium) return chromium;
    }
  }
  throw new Error("Playwright is not available. Run from a project with an existing playwright, @playwright/test or playwright-core installation. Install its Chromium browser separately (`npx playwright install chromium`), or set CHROME_PATH to an existing browser. No packages were installed.");
}

export function selectSlides(slides, ids = []) {
  if (!ids.length) return slides;
  return [...new Set(ids)].map(id => {
    const slide = slides.find(s => s.id === id);
    if (!slide) throw new Error(`Unknown slide id "${id}". Known: ${slides.map(s => s.id).join(", ")}`);
    return slide;
  });
}

export function screenshotURL(url) {
  const target = new URL(url);
  const modes = new Set(["kiosk", "sound", "cc", "voice", "embed", "presenter", "motion"]);
  for (const key of modes) target.searchParams.delete(key);
  target.searchParams.set("motion", "0");
  const parts = target.hash.slice(1).split("&");
  target.hash = parts.filter((part, i) => {
    if (i === 0 && !part.includes("=")) return true;
    try { return !modes.has(decodeURIComponent(part.split("=")[0])); } catch { return true; }
  }).join("&");
  return target.href;
}

export async function captureSlides(page, slides, { outDir, timeout = 10000, maxSteps = 1000, log = console.log }) {
  let count = 0;
  for (const slide of slides) {
    await page.evaluate(async ({ index, timeout }) => {
      const deck = window.CracktroDeck.deck();
      deck.go(index, { restart: true });
      await deck.whenSettled({ timeout });
    }, { index: slide.index, timeout });
    let step = 0;
    for (;;) {
      const state = await page.evaluate(() => window.CracktroDeck.deck().state());
      if (state.index !== slide.index || !state.settled) throw new Error(`Slide "${slide.id}" changed before capture.`);
      const name = `${String(slide.index + 1).padStart(3, "0")}-${slide.id.replace(/[^a-zA-Z0-9_-]+/g, "-") || "slide"}-step-${String(step).padStart(2, "0")}.png`;
      await page.screenshot({ path: join(outDir, name), animations: "disabled" });
      count++;
      log(`${slide.id} step ${step}${state.steps ? ` [${state.steps.join("/")}]` : ""}: ${name}`);
      const consumed = await page.evaluate(() => window.CracktroDeck.deck().step(1));
      if (!consumed) {
        await page.evaluate(timeout => window.CracktroDeck.deck().whenSettled({ timeout }), timeout);
        break;
      }
      if (++step > maxSteps) throw new Error(`Slide "${slide.id}" exceeded --max-steps=${maxSteps}; check onNext()/steps().`);
      await page.evaluate(timeout => window.CracktroDeck.deck().whenSettled({ timeout }), timeout);
    }
  }
  return count;
}

export async function shoot({ url, ids = [], outDir = resolve("screenshots"), timeout = 10000, maxSteps = 1000, chromium, log = console.log }) {
  chromium ||= await loadPlaywright();
  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
      args: (process.env.CRACKTRO_SHOOT_CHROME_ARGS || "").split(/\s+/).filter(Boolean),
    });
  } catch (error) {
    throw new Error(`Cannot launch Chromium: ${error.message}\nUse the existing Playwright browser install (\`npx playwright install chromium\`) or set CHROME_PATH.`);
  }
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(timeout);
    const response = await page.goto(screenshotURL(url), { waitUntil: "domcontentloaded", timeout });
    if (response && !response.ok()) throw new Error(`Deck returned HTTP ${response.status()}.`);
    await page.waitForFunction(() => window.CracktroDeck?.deck?.());
    const slides = await page.evaluate(() => {
      const deck = window.CracktroDeck.deck();
      if (!deck.whenSettled || !deck.step || !deck.state) throw new Error("Update the deck's Cracktro runtime: state(), whenSettled() and step() are required.");
      deck.kiosk(false);
      deck.tour(null);
      deck.motion(false);
      return deck.list();
    });
    const selected = selectSlides(slides, ids);
    await mkdir(outDir, { recursive: true });
    const count = await captureSlides(page, selected, { outDir, timeout, maxSteps, log });
    if (errors.length) throw new Error(`Browser errors:\n${errors.join("\n")}`);
    log(`Captured ${count} frames from ${selected.length} slides at 1280x720 in ${outDir}`);
    return { slides: selected.length, frames: count };
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const options = parseCLI(process.argv.slice(2));
    if (options.help) console.log(HELP);
    else await shoot(options);
  } catch (error) {
    console.error(`cracktro shoot: ${error.message}`);
    process.exitCode = 1;
  }
}
