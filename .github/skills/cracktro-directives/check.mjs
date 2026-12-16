#!/usr/bin/env node
// Checks cracktro scene directives (<!-- cracktro:scene {json} -->) in Markdown: the comment syntax, the envelope,
// $refs resolved against the live page and, when kinetic.js is found, the built scene through CracktroKinetic.resolve.
// The parser and resolver live in cracktro/directives.js, which the deck loads too. Format: references/spec.md.
// Usage: node check.mjs [--print] [--warn] [--kinetic path/to/kinetic.js] file.md...
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve as resolvePath } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const core = require("../../../cracktro/directives.js");
export const { REGISTRY, REFS, plain, extract, resolveRefs, checkDirective, checkMarkdown } = core;

// ---------- CLI ----------
function loadKinetic(flag) {
  const tries = flag ? [flag] : ["cracktro/kinetic.js", ".agents/skills/cracktro/engine/kinetic.js", ".github/skills/cracktro/engine/kinetic.js"];
  const file = tries.map(t => resolvePath(t)).find(existsSync);
  if (!file) return null;
  return require(file);
}

function main(argv) {
  const files = [], opt = { print: false, warn: false, kinetic: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--print") opt.print = true;
    else if (argv[i] === "--warn") opt.warn = true;
    else if (argv[i] === "--kinetic") opt.kinetic = argv[++i];
    else files.push(argv[i]);
  }
  if (!files.length) { console.error("usage: node check.mjs [--print] [--warn] [--kinetic path] file.md..."); return 2; }
  const K = loadKinetic(opt.kinetic);
  if (opt.kinetic && !K) { console.error(`kinetic.js not found at ${opt.kinetic}`); return 2; }
  if (!K) console.error("note: kinetic.js not found; checked syntax and references only (pass --kinetic path to also build presets)");
  let errors = 0, count = 0;
  const seen = new Map();
  for (const file of files) {
    const r = checkMarkdown(readFileSync(file, "utf8"), { kinetic: K });
    count += r.directives.length;
    // Slide ids share one deck: no repeats across pages, deck/<id>.js modules or generated course-<file> slides.
    for (const x of r.directives) {
      if (!x.id) continue;
      const prev = seen.get(x.id), other = prev && !prev.startsWith(`${file}:`) ? prev : null;
      const clash = other || (existsSync(resolvePath("cracktro/deck", `${x.id}.js`)) && `cracktro/deck/${x.id}.js`);
      if (clash) r.problems.push({ line: x.line, level: "error", msg: `id "${x.id}" is already used by ${clash}` });
      else if (/^course(-|$)/.test(x.id)) r.problems.push({ line: x.line, level: "error", msg: `id "${x.id}": course and course-* ids are reserved for the generated course slides` });
      if (!seen.has(x.id)) seen.set(x.id, `${file}:${x.line}`);
    }
    r.problems.sort((p, q) => p.line - q.line);
    for (const p of r.problems) {
      if (p.level === "error") errors++;
      console.log(opt.warn ? `::warning file=${file},line=${p.line}::${p.msg}` : `${file}:${p.line}: ${p.level}: ${p.msg}`);
    }
    if (opt.print)
      for (const x of r.directives) console.log(JSON.stringify({ file, line: x.line, id: x.id, use: x.use, place: x.place, kicker: x.kicker, title: x.title, notes: x.notes, config: x.config ?? null }, null, 2));
  }
  console.error(`${count} directive${count === 1 ? "" : "s"}, ${errors} error${errors === 1 ? "" : "s"}`);
  return errors && !opt.warn ? 1 : 0;
}

if (process.argv[1] && resolvePath(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
