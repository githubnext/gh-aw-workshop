#!/usr/bin/env node
// Renders every cracktro:scene directive in the deck and checks each step at projector size:
// the slide registers, no console warning or page error, no visible text below the 28px floor,
// nothing spills out of the slide or out of a clipping box, and no two diagram nodes touch. Writes one screenshot per step.
// It serves the repository itself on a free loopback port and always stops the server before it exits.
// Usage: node .github/skills/cracktro-directives/preview.mjs [--out dir] [--min px] [workshop/<page>.md | <scene-id>]...
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { execFileSync } from "node:child_process";

const require = createRequire(import.meta.url);
const ROOT = resolve(import.meta.dirname, "../../..");
const { checkMarkdown } = require(join(ROOT, "cracktro/directives.js"));

// Gitignored engine files the deck needs; worktrees start without them.
export const RUNTIME = ["runtime.js", "runtime.d.ts", "kinetic.js", "pdf.js", "debug.js", "diagnose.js", "slide-worker.js", "captions.js", "fonts", "assets"];
const missing = dir => RUNTIME.filter(f => !existsSync(join(dir, "cracktro", f)));

// Copy missing runtime files from another worktree of this repository that has them.
function setup() {
  const need = missing(ROOT);
  if (!need.length) return;
  let worktrees = [];
  try {
    worktrees = execFileSync("git", ["-C", ROOT, "worktree", "list", "--porcelain"], { encoding: "utf8" })
      .split("\n").filter(l => l.startsWith("worktree ")).map(l => l.slice(9));
  } catch { /* not a git checkout */ }
  const from = worktrees.find(w => resolve(w) !== ROOT && !missing(w).length);
  if (!from) throw new Error(`cracktro runtime files missing (${need.join(", ")}) and no other worktree has them; run node .agents/skills/cracktro/scaffold.mjs`);
  for (const f of need) {
    const src = join(from, "cracktro", f);
    statSync(src).isDirectory() ? cpSync(src, join(ROOT, "cracktro", f), { recursive: true }) : copyFileSync(src, join(ROOT, "cracktro", f));
  }
  console.log(`copied ${need.join(", ")} from ${from}/cracktro`);
}

async function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_CORE, "playwright-core", "playwright", "/opt/homebrew/lib/node_modules/@playwright/cli/node_modules/playwright-core/index.mjs"].filter(Boolean);
  for (const t of tries) {
    try { return await import(t.startsWith("/") ? t : require.resolve(t)); } catch { /* try the next */ }
  }
  throw new Error("playwright-core not found; npm i -g playwright-core or set PLAYWRIGHT_CORE to its index.mjs");
}

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".md": "text/markdown" };
function serve() {
  const server = createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = resolve(ROOT, "." + p);
    if (file !== ROOT && !file.startsWith(ROOT + sep)) { res.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }).end(readFileSync(file));
  });
  return new Promise(ok => server.listen(0, "127.0.0.1", () => ok(server)));
}

// The ids of every directive without errors, optionally limited to pages or ids.
function scenes(filters) {
  const pages = readdirSync(join(ROOT, "workshop")).filter(f => f.endsWith(".md")).map(f => `workshop/${f}`);
  const out = [];
  for (const page of pages) {
    const { directives } = checkMarkdown(readFileSync(join(ROOT, page), "utf8"), {});
    for (const d of directives) {
      const id = d.id;
      if (!id || d.ctx?.errors?.length) continue;
      if (filters.length && !filters.some(f => f === id || resolve(ROOT, f) === resolve(ROOT, page))) continue;
      out.push({ id, page });
    }
  }
  return out;
}

// Runs in the page: measures the slide element for the floor, spills and clipping.
function measure({ id, min }) {
  const s = window.CracktroDeck.deck().slides.find(x => x.id === id);
  const box = s.el.getBoundingClientRect();
  const issues = [];
  let smallest = Infinity;
  const name = el => `${el.localName}${el.classList.length ? "." + [...el.classList].join(".") : ""} "${el.textContent.trim().slice(0, 40)}"`;
  const walker = document.createTreeWalker(s.el, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement, cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || el.closest("[aria-hidden=true]")?.offsetParent === null) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const px = parseFloat(cs.fontSize);
    smallest = Math.min(smallest, px);
    if (px < min) issues.push(`text ${px}px < ${min}px: ${name(el)}`);
    if (r.right > box.right + 1 || r.bottom > box.bottom + 1 || r.left < box.left - 1 || r.top < box.top - 1) issues.push(`outside the slide: ${name(el)}`);
  }
  for (const el of s.el.querySelectorAll("*")) {
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || !el.getClientRects().length) continue;
    if (!/hidden|clip|auto|scroll/.test(cs.overflowX + cs.overflowY) || !el.textContent.trim()) continue;
    if (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2) issues.push(`clipped (${el.scrollWidth}x${el.scrollHeight} in ${el.clientWidth}x${el.clientHeight}): ${name(el)}`);
  }
  // Diagram nodes closer than `gap` px (or overlapping) read as one box on a projector.
  const gap = 8;
  for (const list of s.el.querySelectorAll(".kn-nodes")) {
    const nodes = [...list.querySelectorAll(":scope > .kn-node")]
      .filter(n => !n.classList.contains("kn-off") && getComputedStyle(n).visibility !== "hidden")
      .map(n => ({ n, r: n.getBoundingClientRect() }));
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i].r, b = nodes[j].r;
      const dx = Math.max(b.left - a.right, a.left - b.right), dy = Math.max(b.top - a.bottom, a.top - b.bottom);
      if (Math.max(dx, dy) < gap) issues.push(`nodes ${Math.max(dx, dy) < 0 ? "overlap" : `${Math.round(Math.max(dx, dy))}px apart`} (< ${gap}px): ${name(nodes[i].n)} / ${name(nodes[j].n)}`);
    }
  }
  // A link wire that runs through code or trace text, or through a node it doesn't connect, hides what it points at.
  const shown = e => { for (let p = e; p && p !== s.el; p = p.parentElement) { const c = getComputedStyle(p); if (c.display === "none" || c.visibility === "hidden" || +c.opacity === 0 || p.classList.contains("kn-off") || p.classList.contains("kn-hide") || p.classList.contains("kn-ghost")) return false; } return true; };
  const texts = [...s.el.querySelectorAll(".kn-list:not(.kn-nodes) .kn-t")].filter(shown).flatMap(t => [...t.getClientRects()].map(r => ({ t, r })));
  const boxes = [...s.el.querySelectorAll(".kn-node")].filter(shown).map(n => ({ n, r: n.getBoundingClientRect() }));
  const inside = (p, r, pad) => p.x > r.left + pad && p.x < r.right - pad && p.y > r.top + pad && p.y < r.bottom - pad;
  for (const wire of s.el.querySelectorAll(".kn-links .kn-e .kn-wire")) {
    const len = wire.getTotalLength(), m = wire.getScreenCTM();
    if (!len || !m) continue;
    const at = t => new DOMPoint(wire.getPointAtLength(len * t).x, wire.getPointAtLength(len * t).y).matrixTransform(m);
    const ends = [at(0), at(1)];
    const key = wire.parentElement.dataset.link;
    const hits = new Set();
    for (let k = 0; k <= 40; k++) {
      const p = at(0.08 + 0.84 * k / 40);
      for (const { t, r } of texts) if (inside(p, r, 2)) hits.add(`text ${name(t.closest("li, div, span") || t)}`);
      for (const { n, r } of boxes) if (!ends.some(e => inside(e, r, -6)) && inside(p, r, 2)) hits.add(`node ${name(n)}`);
    }
    for (const h of hits) issues.push(`link ${key} crosses ${h}`);
  }
  // An edge too short to show a shaft behind its arrowhead reads as two touching boxes.
  const shaft = 44;
  for (const g of s.el.querySelectorAll(".kn-edges .kn-e")) {
    const wire = g.querySelector(".kn-wire"), m = wire?.getScreenCTM();
    if (!m || !shown(g)) continue;
    const px = wire.getTotalLength() * Math.hypot(m.a, m.b);
    if (px < shaft) issues.push(`edge ${g.dataset.edge} is ${Math.round(px)}px long (< ${shaft}px), so its arrow hides`);
  }
  return { smallest: smallest === Infinity ? null : smallest, issues: [...new Set(issues)] };
}

async function main(argv) {
  const opt = { out: join(tmpdir(), "cracktro-preview"), min: 28, filters: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out") opt.out = resolve(argv[++i]);
    else if (argv[i] === "--min") opt.min = Number(argv[++i]);
    else if (argv[i] === "-h" || argv[i] === "--help") { console.log("usage: node preview.mjs [--out dir] [--min px] [workshop/<page>.md | <scene-id>]..."); return 0; }
    else opt.filters.push(argv[i]);
  }
  setup();
  const list = scenes(opt.filters);
  if (!list.length) { console.error("no directives without errors match; run check.mjs first"); return 2; }
  mkdirSync(opt.out, { recursive: true });
  const { chromium } = await loadPlaywright();
  const server = await serve();
  const browser = await chromium.launch();
  let failed = 0;
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    const logs = [];
    page.on("pageerror", e => logs.push(`page error: ${e.message}`));
    page.on("console", m => { if (m.type() === "warning" || m.type() === "error") logs.push(`console ${m.type()}: ${m.text()}`); });
    await page.goto(`http://127.0.0.1:${server.address().port}/cracktro/`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.CracktroDeck?.deck?.());
    const ids = await page.evaluate(() => window.CracktroDeck.deck().list().map(s => s.id));
    for (const { id, page: md } of list) {
      const issues = logs.splice(0);
      const shots = [];
      let smallest = Infinity;
      if (!ids.includes(id)) issues.push("not registered in the deck (is the page in the workshop/README.md curriculum?)");
      else {
        await page.evaluate(id => window.CracktroDeck.deck().go(id, { restart: true }), id);
        for (let step = 0; ; step++) {
          await page.evaluate(() => window.CracktroDeck.deck().whenSettled({ timeout: 15000 }));
          const file = join(opt.out, `${id}-${step}.png`);
          await page.screenshot({ path: file });
          shots.push(file);
          const m = await page.evaluate(measure, { id, min: opt.min });
          if (m.smallest != null) smallest = Math.min(smallest, m.smallest);
          issues.push(...m.issues.map(x => `step ${step}: ${x}`));
          const st = await page.evaluate(() => window.CracktroDeck.deck().state());
          if (st.id !== id) { issues.push(`step ${step}: left the slide (now ${st.id})`); break; }
          if (!st.steps || st.steps[0] >= st.steps[1] || step > 20) break;
          await page.evaluate(() => window.CracktroDeck.deck().step(1));
        }
        issues.push(...logs.splice(0));
      }
      const ok = !issues.length;
      if (!ok) failed++;
      console.log(`${ok ? "ok  " : "FAIL"} ${id} (${md}): ${shots.length} steps, smallest text ${smallest === Infinity ? "n/a" : smallest + "px"}`);
      for (const x of issues) console.log(`     ${x}`);
    }
    console.log(`screenshots: ${opt.out}`);
  } finally {
    await browser.close();
    server.close();
  }
  return failed ? 1 : 0;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("preview.mjs")) {
  main(process.argv.slice(2)).then(code => process.exit(code), e => { console.error(e.message); process.exit(2); });
}
