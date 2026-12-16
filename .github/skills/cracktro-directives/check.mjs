#!/usr/bin/env node
// Checks cracktro scene directives (<!-- cracktro:scene {json} -->) in Markdown: the comment syntax, the envelope,
// $refs resolved against the live page and, when kinetic.js is found, the built scene through CracktroKinetic.resolve.
// Format: references/spec.md. Usage: node check.mjs [--print] [--warn] [--kinetic path/to/kinetic.js] file.md...
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve as resolvePath } from "node:path";
import { fileURLToPath } from "node:url";

const FENCE = /^(\s*)(`{3,}|~{3,})\s*(.*)$/;
const OPEN = /^\s*<!--\s*cracktro:([a-z][\w-]*)/;
const CLOSE = /^\s*<!--\s*\/cracktro:([a-z][\w-]*)\s*-->\s*$/;
const LIST = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const BREAK = /^(#{1,6})\s|^\s*\||^\s*[<>]/;
const MAX_LINES = 18;

const ENVELOPE = ["v", "id", "use", "place", "kicker", "title", "notes", "sources", "args"];
const PLACES = ["under", "after", "replace"];
const PRESETS = {
  codeToExecution: { need: ["code", "stages", "steps"], keys: ["label", "code", "stages", "edges", "events", "steps", "sizes"] },
  codeToArchitecture: { need: ["code", "nodes", "steps"], keys: ["label", "code", "nodes", "edges", "direction", "steps", "sizes"] },
  inputToOutput: { need: ["input", "output"], keys: ["label", "input", "output", "via", "steps"] },
  beforeToAfter: { need: ["before", "after"], keys: ["label", "title", "before", "after", "say", "compare"] },
  codeToExplanation: { need: ["code", "points"], keys: ["label", "code", "points", "sizes", "title"] },
  codeToTrace: { need: ["code", "trace"], keys: ["label", "code", "trace", "sizes", "title"] },
};
export const REGISTRY = ["kinetic.scene", "kinetic.diagram", ...Object.keys(PRESETS).map(p => `kinetic.${p}`)];

// ---------- Markdown ----------
// Inline Markdown to plain text: links, code spans, emphasis and inline HTML removed; headings also drop :emoji:.
export function plain(s, heading = false) {
  const x = String(s ?? "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part.slice(1, -1) : part
      .replace(/<[^>]+>/g, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1")
      .replace(/(^|[^\w*])\*([^*\s][^*]*)\*(?!\w)/g, "$1$2").replace(/(^|\W)_([^_\s][^_]*)_(?!\w)/g, "$1$2")))
    .join("");
  return (heading ? x.replace(/:[a-z0-9_+-]+:\s*/g, "") : x).replace(/\s+/g, " ").trim();
}

function scanFences(lines) {
  const fences = [], indentAt = new Map();
  for (let i = 0; i < lines.length; i++) {
    const m = FENCE.exec(lines[i]);
    if (!m || (m[2][0] === "`" && m[3].includes("`"))) continue;
    const [, indent, mark, info] = m;
    let j = i + 1;
    for (; j < lines.length; j++) {
      const t = lines[j].trim();
      if (t.length >= mark.length && /^(`+|~+)$/.test(t) && t[0] === mark[0]) break;
    }
    const last = Math.min(j, lines.length - 1);
    const src = lines.slice(i + 1, j).map(l => (l.startsWith(indent) ? l.slice(indent.length) : l.trimStart()));
    const [lang = "", file = ""] = info.trim().split(/\s+/);
    fences.push({ line: i + 1, end: last + 1, lang, file, src: src.join("\n") });
    for (let k = i; k <= last; k++) indentAt.set(k, indent.length);
    i = last;
  }
  return { fences, indentAt };
}

// Headings, tables, lists and paragraphs of lines a..b (0-based, inclusive). Fenced lines are skipped; a fence
// indented under a list item belongs to that item. HTML lines (<picture>, <details>) and blockquotes are skipped.
function tokenize(lines, indentAt, a, b) {
  const headings = [], tables = [], lists = [], paras = [];
  const fenced = k => indentAt.has(k);
  const indentOf = k => (fenced(k) ? indentAt.get(k) : lines[k].match(/^\s*/)[0].length);
  const blank = k => !fenced(k) && !lines[k].trim();
  let i = a;
  while (i <= b) {
    if (fenced(i) || blank(i)) { i++; continue; }
    const t = lines[i];
    let m;
    if ((m = HEADING.exec(t))) { headings.push({ line: i + 1, level: m[1].length, text: plain(m[2], true) }); i++; continue; }
    if (/^\s*\|/.test(t)) {
      const line = i + 1, rows = [];
      while (i <= b && !fenced(i) && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = r => r.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(c => plain(c));
      if (rows.length >= 2 && /^[\s|:-]+$/.test(rows[1])) tables.push({ line, head: cells(rows[0]), rows: rows.slice(2).map(cells) });
      continue;
    }
    if ((m = LIST.exec(t))) {
      const indent = m[1].length, line = i + 1, items = [];
      while (i <= b) {
        if (blank(i)) {
          let k = i;
          while (k <= b && blank(k)) k++;
          const next = k <= b && !fenced(k) ? LIST.exec(lines[k]) : null;
          if (k <= b && ((next && next[1].length === indent) || indentOf(k) > indent)) { i = k; continue; }
          break;
        }
        if (fenced(i)) { if (indentOf(i) > indent) { i++; continue; } break; }
        const l = lines[i], mm = LIST.exec(l);
        if (mm && mm[1].length === indent) { items.push(mm[3]); i++; continue; }
        if (mm && mm[1].length < indent) break;
        if (!mm && indentOf(i) <= indent && BREAK.test(l)) break;
        if (!mm) items[items.length - 1] += " " + l.trim();
        i++;
      }
      lists.push({ line, items: items.map(x => plain(x.replace(/^\[[ xX]\]\s+/, ""))) });
      continue;
    }
    if (/^\s*[<>]/.test(t)) { i++; continue; }
    const line = i + 1, p = [];
    while (i <= b && !blank(i) && !fenced(i) && !BREAK.test(lines[i]) && !LIST.exec(lines[i])) p.push(lines[i++].trim());
    paras.push({ line, text: plain(p.join(" ")) });
  }
  return { headings, tables, lists, paras };
}

// Directive comments outside fences. A directive without a matching close before the next directive is page-scoped.
export function extract(md) {
  const lines = String(md).replace(/\r\n?/g, "\n").split("\n");
  const { fences, indentAt } = scanFences(lines);
  const directives = [], problems = [];
  let open = null;
  for (let i = 0; i < lines.length; i++) {
    if (indentAt.has(i)) continue;
    const c = CLOSE.exec(lines[i]);
    if (c) {
      if (open && open.kind === c[1]) { open.close = i + 1; open = null; }
      else problems.push({ line: i + 1, level: "error", msg: `<!-- /cracktro:${c[1]} --> closes nothing; directives do not nest` });
      continue;
    }
    const o = OPEN.exec(lines[i]);
    if (!o) continue;
    let j = i, text = lines[i];
    while (!text.includes("-->") && j + 1 < lines.length) text += "\n" + lines[++j];
    const d = { kind: o[1], line: i + 1, end: j + 1, close: null, payload: undefined, problems: [] };
    const stop = text.indexOf("-->");
    if (stop < 0) d.problems.push("the comment never ends; close it with -->");
    else {
      if (text.slice(stop + 3).trim()) d.problems.push("put nothing after --> on the comment's last line");
      const body = text.slice(text.indexOf(`cracktro:${d.kind}`) + `cracktro:${d.kind}`.length, stop).trim();
      try { d.payload = JSON.parse(body); }
      catch (e) { d.problems.push(`the payload is not valid JSON (${e.message}); use double quotes, no comments or trailing commas, and write --> inside strings as --\\u003e`); }
    }
    directives.push(d);
    open = d;
    i = j;
  }
  return { lines, fences, indentAt, directives, problems };
}

// ---------- references ----------
const fail = (ctx, path, msg) => (ctx.errors.push(`${path || "payload"}: ${msg}`), null);
const only = (obj, keys, ctx, path, what) => {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return fail(ctx, path, `${what} takes an object`), false;
  const bad = Object.keys(obj).filter(k => !keys.includes(k));
  return bad.length ? (fail(ctx, path, `${what} has unknown key${bad.length > 1 ? "s" : ""} ${bad.join(", ")} (allowed: ${keys.join(", ")})`), false) : true;
};
function pick(list, nth, what, ctx, path, { first = false } = {}) {
  if (nth != null) {
    if (!Number.isInteger(nth) || nth < 1 || nth > list.length) return fail(ctx, path, `${what}: nth ${nth} is out of range (${list.length} in scope)`);
    return list[nth - 1];
  }
  if (!list.length) return fail(ctx, path, `${what} matches nothing in scope`);
  if (list.length === 1 || first) return list[0];
  return fail(ctx, path, `${what} matches ${list.length} (lines ${list.map(x => x.line).join(", ")}); add "nth"`);
}
const regex = (src, ctx, path) => {
  try { return new RegExp(src); } catch (e) { return fail(ctx, path, `bad regex ${JSON.stringify(src)}: ${e.message}`); }
};

const RESOLVE = {
  $fence(sel, ctx, path) {
    if (!only(sel, ["lang", "file", "nth", "slice"], ctx, path, "$fence")) return null;
    const list = ctx.scope.fences.filter(f => (sel.lang == null || f.lang === sel.lang) && (sel.file == null || f.file === sel.file));
    const f = pick(list, sel.nth, `$fence ${JSON.stringify({ lang: sel.lang, file: sel.file })}`, ctx, path);
    if (!f) return null;
    if (!sel.slice) return f.src;
    if (!only(sel.slice, ["from", "through"], ctx, `${path}.slice`, "slice")) return null;
    const lines = f.src.split("\n"), from = regex(sel.slice.from, ctx, path);
    if (!from) return null;
    const a = lines.findIndex(l => from.test(l));
    if (a < 0) return fail(ctx, path, `slice.from ${JSON.stringify(sel.slice.from)} matches no line of the fence at line ${f.line}`);
    let b = lines.length - 1;
    if (sel.slice.through != null) {
      const through = regex(sel.slice.through, ctx, path);
      if (!through) return null;
      b = lines.findIndex((l, k) => k >= a && through.test(l));
      if (b < 0) return fail(ctx, path, `slice.through ${JSON.stringify(sel.slice.through)} matches no line at or after slice.from`);
    }
    return lines.slice(a, b + 1).join("\n");
  },
  $src(name, ctx, path) {
    if (typeof ctx.sources[name] !== "string") return fail(ctx, path, `$src "${name}" is not defined under "sources" (defined: ${Object.keys(ctx.sources).join(", ") || "none"})`);
    return ctx.sources[name];
  },
  $lines(sel, ctx, path) {
    if (!only(sel, ["in", "match", "through", "nth"], ctx, path, "$lines")) return null;
    const src = ctx.sources[sel.in];
    if (typeof src !== "string") return fail(ctx, path, `$lines "in" must name a source (defined: ${Object.keys(ctx.sources).join(", ") || "none"})`);
    const lines = src.split("\n"), re = regex(sel.match, ctx, path);
    if (!re) return null;
    const hits = lines.map((l, k) => ({ line: k + 1, text: l })).filter(x => re.test(x.text));
    const hit = pick(hits, sel.nth, `$lines ${JSON.stringify(sel.match)} in "${sel.in}"`, ctx, path);
    if (!hit) return null;
    if (sel.through == null) return String(hit.line);
    const through = regex(sel.through, ctx, path);
    if (!through) return null;
    const end = lines.findIndex((l, k) => k >= hit.line - 1 && through.test(l));
    if (end < 0) return fail(ctx, path, `$lines through ${JSON.stringify(sel.through)} matches no line at or after line ${hit.line} of "${sel.in}"`);
    return end + 1 === hit.line ? String(hit.line) : `${hit.line}-${end + 1}`;
  },
  $table(sel, ctx, path) {
    if (!only(sel, ["row", "col", "nth"], ctx, path, "$table")) return null;
    const t = pick(ctx.scope.tables, sel.nth, "$table", ctx, path);
    if (!t) return null;
    const c = t.head.indexOf(plain(sel.col));
    if (c < 0) return fail(ctx, path, `$table col ${JSON.stringify(sel.col)} is not a header (headers: ${t.head.join(", ")})`);
    const row = t.rows.find(r => r[0] === plain(sel.row));
    if (!row) return fail(ctx, path, `$table row ${JSON.stringify(sel.row)} is not in the first column (rows: ${t.rows.map(r => r[0]).join(", ")})`);
    return row[c] ?? "";
  },
  $list(sel, ctx, path) {
    if (!only(sel, ["nth"], ctx, path, "$list")) return null;
    const l = pick(ctx.scope.lists, sel.nth, "$list", ctx, path);
    return l ? l.items : null;
  },
  $checkpoint(flag, ctx, path) {
    const h = ctx.page.headings.find(x => /checkpoint/i.test(x.text));
    if (!h) return fail(ctx, path, "$checkpoint: the page has no Checkpoint heading");
    const l = ctx.page.lists.find(x => x.line > h.line);
    return l ? l.items : fail(ctx, path, "$checkpoint: no list follows the Checkpoint heading");
  },
  $heading(sel, ctx, path) {
    const o = sel === true ? {} : sel;
    if (!only(o, ["level", "nth"], ctx, path, "$heading")) return null;
    const h = pick(ctx.scope.headings.filter(x => o.level == null || x.level === o.level), o.nth, "$heading", ctx, path, { first: true });
    return h ? h.text : null;
  },
  $para(sel, ctx, path) {
    const o = sel === true ? {} : sel;
    if (!only(o, ["nth"], ctx, path, "$para")) return null;
    const p = pick(ctx.scope.paras, o.nth, "$para", ctx, path, { first: true });
    return p ? p.text : null;
  },
};
export const REFS = Object.keys(RESOLVE);

export function resolveRefs(v, ctx, path = "") {
  if (Array.isArray(v)) return v.map((x, i) => resolveRefs(x, ctx, `${path}[${i}]`));
  if (!v || typeof v !== "object") return v;
  const keys = Object.keys(v), ref = keys.find(k => k.startsWith("$"));
  if (ref) {
    if (keys.length !== 1) return fail(ctx, path, `a ${ref} reference must be the only key in its object`);
    if (!RESOLVE[ref]) return fail(ctx, path, `unknown reference ${ref} (use ${REFS.join(", ")})`);
    return RESOLVE[ref](v[ref], ctx, path);
  }
  return Object.fromEntries(keys.map(k => [k, resolveRefs(v[k], ctx, path ? `${path}.${k}` : k)]));
}

// ---------- registry ----------
function diagramScene(a, ctx) {
  if (!only(a, ["title", "nodes", "edges", "direction", "steps"], ctx, "args", "kinetic.diagram")) return null;
  const nodes = Array.isArray(a.nodes) ? a.nodes : [];
  if (!nodes.length) return fail(ctx, "args.nodes", "add at least one node { id, label, sub }");
  nodes.forEach((n, i) => only(n, ["id", "label", "sub"], ctx, `args.nodes[${i}]`, "a node") && typeof n.id !== "string" && fail(ctx, `args.nodes[${i}]`, "a node needs a string id"));
  const ids = nodes.map(n => n.id), known = (id, p) => ids.includes(id) || fail(ctx, p, `"${id}" is not a node id (nodes: ${ids.join(", ")})`);
  (a.edges || []).forEach((e, i) => Array.isArray(e) ? (known(e[0], `args.edges[${i}]`), known(e[1], `args.edges[${i}]`)) : fail(ctx, `args.edges[${i}]`, "an edge is [from, to, label?]"));
  const steps = a.steps || ids.map(id => ({ node: id }));
  const shown = [];
  const beats = steps.map((s, i) => {
    if (!only(s, ["node", "say"], ctx, `args.steps[${i}]`, "a step")) return {};
    const lit = [].concat(s.node ?? []);
    if (!lit.length) fail(ctx, `args.steps[${i}]`, "a step names the node (or nodes) it reveals");
    lit.forEach(id => known(id, `args.steps[${i}]`) && !shown.includes(id) && shown.push(id));
    return { flow: { show: shown.slice(), lit }, ...(s.say ? { say: s.say } : {}) };
  });
  return { panels: { flow: { kind: "diagram", title: a.title, nodes, edges: a.edges || [], direction: a.direction || "row" } }, beats };
}

function build(use, args, ctx, K) {
  if (use === "kinetic.diagram") return diagramScene(args, ctx);
  if (use === "kinetic.scene") {
    if (!args.panels || typeof args.panels !== "object") return fail(ctx, "args", "kinetic.scene takes { layout?, panels: { id: { kind, ... } }, beats }");
    return args;
  }
  const name = use.slice("kinetic.".length), p = PRESETS[name];
  if (!only(args, p.keys, ctx, "args", use)) return null;
  const missing = p.need.filter(k => args[k] == null);
  if (missing.length) return fail(ctx, "args", `${use} needs ${missing.join(", ")}`);
  if (!K) return null;
  try { return K.presets[name](args); } catch (e) { return fail(ctx, "args", `${use}: ${e.message}`); }
}

const lineCount = src => (Array.isArray(src) ? src.length : String(src ?? "").replace(/\n$/, "").split("\n").length);

export function checkDirective(d, doc, page, K) {
  const ctx = { errors: [...d.problems], warnings: [], sources: {}, page, scope: null };
  const out = { line: d.line, kind: d.kind, ctx };
  if (d.kind !== "scene") fail(ctx, "", `unknown directive cracktro:${d.kind} (v1 has cracktro:scene)`);
  const p = d.payload;
  if (p === undefined) return out;
  if (!p || typeof p !== "object" || Array.isArray(p)) return fail(ctx, "", "the payload must be a JSON object"), out;
  only(p, ENVELOPE, ctx, "", "the envelope");
  if (p.v !== 1) fail(ctx, "v", 'set "v": 1');
  if (typeof p.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(p.id)) fail(ctx, "id", "use a lowercase slug, unique in the deck");
  if (!REGISTRY.includes(p.use)) fail(ctx, "use", `${JSON.stringify(p.use)} is not registered (use ${REGISTRY.join(", ")})`);
  if (p.place != null && !PLACES.includes(p.place)) fail(ctx, "place", `use ${PLACES.join(", ")}`);
  if (p.args == null || typeof p.args !== "object" || Array.isArray(p.args)) fail(ctx, "args", "add an args object");
  const a = d.close ? d.end : 0, b = d.close ? d.close - 2 : doc.lines.length - 1;
  ctx.scope = { ...tokenize(doc.lines, doc.indentAt, a, b), fences: doc.fences.filter(f => f.line - 1 >= a && f.end - 1 <= b) };
  for (const [name, ref] of Object.entries(p.sources || {})) {
    if (!ref || typeof ref !== "object" || Object.keys(ref).join() !== "$fence") { fail(ctx, `sources.${name}`, "a source is a { \"$fence\": { ... } } reference"); continue; }
    const src = resolveRefs(ref, ctx, `sources.${name}`);
    if (typeof src === "string") ctx.sources[name] = src;
  }
  const r = k => resolveRefs(p[k], ctx, k);
  Object.assign(out, { id: p.id, use: p.use, place: p.place || "under", kicker: r("kicker"), title: r("title"), notes: r("notes") });
  if (typeof out.title !== "string" || !out.title.trim()) fail(ctx, "title", "add a title (a string or a $heading reference)");
  if (out.notes != null) only(out.notes, ["summary", "say", "cue"], ctx, "notes", "notes");
  if (ctx.errors.length || !REGISTRY.includes(p.use)) return out;
  const args = r("args");
  if (ctx.errors.length) return out;
  out.config = build(p.use, args, ctx, K);
  if (out.config && K) {
    try { K.resolve(out.config); } catch (e) { fail(ctx, "args", e.message); }
  }
  const panels = out.config ? Object.entries(out.config.panels || {}) : [["args", args.code ?? args.input ?? args.before]];
  for (const [id, panel] of panels) {
    const src = panel && typeof panel === "object" && !Array.isArray(panel) ? panel.src : panel;
    if ((panel?.kind ?? "code") === "code" && src != null && lineCount(src) > MAX_LINES)
      ctx.warnings.push(`${id}: ${lineCount(src)} lines on one panel; show at most ${MAX_LINES} (add a $fence slice)`);
  }
  return out;
}

export function checkMarkdown(md, { kinetic: K = null } = {}) {
  const doc = extract(md);
  const page = tokenize(doc.lines, doc.indentAt, 0, doc.lines.length - 1);
  const results = doc.directives.map(d => checkDirective(d, doc, page, K));
  const problems = [...doc.problems];
  const seen = new Map();
  for (const x of results) {
    for (const msg of x.ctx.errors) problems.push({ line: x.line, level: "error", msg });
    for (const msg of x.ctx.warnings) problems.push({ line: x.line, level: "warning", msg });
    if (x.id && seen.has(x.id)) problems.push({ line: x.line, level: "error", msg: `id "${x.id}" is already used at line ${seen.get(x.id)}` });
    else if (x.id) seen.set(x.id, x.line);
  }
  return { directives: results, problems: problems.sort((p, q) => p.line - q.line) };
}

// ---------- CLI ----------
function loadKinetic(flag) {
  const tries = flag ? [flag] : ["cracktro/kinetic.js", ".agents/skills/cracktro/engine/kinetic.js", ".github/skills/cracktro/engine/kinetic.js"];
  const file = tries.map(t => resolvePath(t)).find(existsSync);
  if (!file) return null;
  return createRequire(import.meta.url)(file);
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
  for (const file of files) {
    const r = checkMarkdown(readFileSync(file, "utf8"), { kinetic: K });
    count += r.directives.length;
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
