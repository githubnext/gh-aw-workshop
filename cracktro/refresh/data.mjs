#!/usr/bin/env node
// Regenerates cracktro/fleet-data.js: the evidence the deck draws from. It reads the agentic workflow sources at a
// pinned commit (excerpts and line ranges for permalinks), the measured fleet window written by fleet.mjs, commits to
// main per day and the workshop's node counts. No network access; run fleet.mjs first for fresh run and output counts.
// Usage: node cracktro/refresh/data.mjs <fleet.json> [SHA]   (SHA defaults to origin/main)
// Refresh: node cracktro/refresh/fleet.mjs FROM TO > .cracktro-work/raw/fleet.json   (read-only; needs gh auth)
//          node cracktro/refresh/data.mjs .cracktro-work/raw/fleet.json "$(git rev-parse origin/main)"
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const [fleetPath, shaArg] = process.argv.slice(2);
if (!fleetPath) throw new Error("usage: node cracktro/refresh/data.mjs <fleet.json> [SHA]");
const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 << 20 }).trimEnd();
const SHA = shaArg || git("rev-parse", "origin/main");
const REPO = "githubnext/gh-aw-workshop";
const fleet = JSON.parse(readFileSync(fleetPath, "utf8"));
const measured = Object.fromEntries(fleet.workflows.map(w => [w.id, w]));
const show = path => git("show", `${SHA}:${path}`);

// Top-level frontmatter block `key:` -> [first, last] 1-based lines, trailing blank lines trimmed.
const block = (lines, key, end) => {
  const i = lines.findIndex((l, n) => n < end && l.startsWith(`${key}:`));
  if (i < 0) return null;
  let j = i + 1;
  while (j < end && (lines[j] === "" || /^\s|^#/.test(lines[j]))) j++;
  while (j > i + 1 && lines[j - 1].trim() === "") j--;
  return [i + 1, j];
};
// Direct children of a block (two-space keys or list items), for summaries.
const children = (lines, range) => {
  if (!range) return [];
  const out = [];
  for (let n = range[0]; n < range[1]; n++) {
    const m = /^ {2}(?:- )?([\w.-]+)\s*:?/.exec(lines[n]);
    if (m && !/^ {3}/.test(lines[n])) out.push(m[1]);
  }
  return out;
};
const scalar = (lines, key, end) => {
  const l = lines.slice(0, end).find(x => x.startsWith(`${key}:`));
  return l ? l.slice(key.length + 1).trim().replace(/^["']|["']$/g, "") : "";
};
const description = (lines, end) => {
  const i = lines.findIndex((l, n) => n < end && l.startsWith("description:"));
  if (i < 0) return "";
  const head = lines[i].slice(12).trim();
  if (head && head !== ">" && head !== "|") return head.replace(/^["']|["']$/g, "");
  const out = [];
  for (let n = i + 1; n < end && /^\s/.test(lines[n]); n++) out.push(lines[n].trim());
  return out.join(" ");
};
const MAX = 16;
// Keys under `on:` that are events (not gh-aw options such as skip-if-match), and safe-output types that write.
const EVENTS = /^(schedule|workflow_dispatch|pull_request|pull_request_target|push|issues|issue_comment|slash_command|discussion|release|workflow_run)$/;
const OUTPUTS = /^(create|add|update|dispatch|upload|push|close|remove|assign|link|hide|mark)-/;
const excerpt = (lines, range) => {
  if (!range) return null;
  const last = Math.min(range[1], range[0] + MAX - 1);
  return { first: range[0], last, lines: lines.slice(range[0] - 1, last) };
};

const ids = readdirSync(".github/workflows")
  .filter(f => f.endsWith(".lock.yml"))
  .map(f => f.replace(/\.lock\.yml$/, ""))
  .sort();
const workflows = ids.map(id => {
  const path = `.github/workflows/${id}.md`;
  const lines = show(path).split("\n");
  const end = lines.indexOf("---", 1);
  const on = block(lines, "on", end);
  const safe = block(lines, "safe-outputs", end);
  const perms = block(lines, "permissions", end);
  const net = block(lines, "network", end);
  const body = lines.slice(end + 1).join("\n");
  const m = measured[id] || {};
  return {
    id,
    path,
    name: scalar(lines, "name", end) || id,
    description: description(lines, end),
    engine: (scalar(lines, "engine", end) || "copilot").split(/\s/)[0],
    schedule: scalar(lines.slice(on ? on[0] - 1 : 0, on ? on[1] : 0).map(l => l.trim()), "schedule", Infinity),
    triggers: children(lines, on).filter(k => EVENTS.test(k)),
    outputs: children(lines, safe).filter(k => OUTPUTS.test(k)),
    writes: children(lines, perms).filter(k => /:\s*write/.test(lines.slice(perms[0], perms[1]).find(l => l.trim().startsWith(`${k}:`)) || "")),
    skipIfMatch: scalar(lines.slice(0, end).map(l => l.trim()), "skip-if-match", Infinity),
    expires: [...new Set(lines.slice(safe ? safe[0] : 0, safe ? safe[1] : 0).map(l => /^\s+expires:\s*(\S+)/.exec(l)?.[1]).filter(Boolean))],
    network: net ? lines.slice(net[0], net[1]).map(l => /^\s+- ["']?([^"'\s#]+)/.exec(l)?.[1]).filter(Boolean) : [],
    lines: { md: lines.length, lock: show(`.github/workflows/${id}.lock.yml`).split("\n").length, prompt: body.split("\n").length },
    about: excerpt(lines, block(lines, "description", end)),
    on: excerpt(lines, on),
    safe: excerpt(lines, safe),
    runs: m.runs || null,
    prs: m.prs || null,
    issues: m.issues || null,
  };
});

const builder = show(".github/workflows/workshop-builder.md").split("\n");
const dispatchAt = builder.findIndex(l => l.trim() === "dispatch-workflow:");
const dispatched = [];
for (let n = dispatchAt + 2; /^ {6}- /.test(builder[n]); n++) dispatched.push(builder[n].trim().slice(2));

// Excerpts for specific claims: the first line matching `re` in `path`, then `count` lines (or through `stop`).
const pick = (path, re, count, stop) => {
  const lines = show(path).split("\n");
  const i = lines.findIndex(l => re.test(l));
  if (i < 0) throw new Error(`${path}: no line matches ${re}`);
  let n = count;
  if (stop) for (n = 1; i + n < lines.length && stop.test(lines[i + n]); n++);
  return { path, first: i + 1, last: i + n, lines: lines.slice(i, i + n) };
};
const excerpts = {
  oneNode: pick(".github/workflows/workshop-author.md", /add exactly one new node per execution/, 1),
  dispatch: pick(".github/workflows/workshop-builder.md", /^ {2}dispatch-workflow:/, 0, /^ {4}/),
  gather: pick(".github/workflows/workshop-builder.md", /- name: Gather repository state/, 10),
  personas: pick(".github/workflows/workshop-student-simulator.md", /^- `personality`/, 3),
  monteCarlo: pick(".github/workflows/workshop-student-simulator.md", /- name: Run Monte Carlo simulation/, 1),
};

// Commits to main per UTC day, by whether git records an agent or a person as the author.
const AGENTS = new Set(["Copilot", "github-actions[bot]", "copilot-swe-agent[bot]"]);
const log = git("log", SHA, "--format=%ad\t%an", "--date=format-local:%Y-%m-%d").split("\n").map(l => l.split("\t"));
const days = log.map(([d]) => d).sort();
const start = days[0];
const end = days[days.length - 1];
const span = Math.round((Date.parse(end) - Date.parse(start)) / 864e5) + 1;
const perDay = Array.from({ length: span }, () => 0);
for (const [d] of log) perDay[Math.round((Date.parse(d) - Date.parse(start)) / 864e5)]++;
const agentCommits = log.filter(([, a]) => AGENTS.has(a)).length;

const nodes = git("ls-tree", "--name-only", SHA, "workshop/").split("\n").filter(f => f.endsWith(".md") && !f.endsWith("README.md"));
const side = nodes.filter(f => f.startsWith("workshop/side-quest-")).length;

const data = {
  repo: REPO,
  sha: SHA,
  window: fleet.window,
  snapshot: fleet.snapshot,
  workflows,
  dispatched,
  excerpts,
  commits: { start, end, perDay, total: log.length, agents: agentCommits },
  nodes: { total: nodes.length, side, core: nodes.length - side },
};
writeFileSync("cracktro/fleet-data.js", `// Generated by cracktro/refresh/data.mjs; do not edit. Refresh: see the header of cracktro/refresh/data.mjs.\nwindow.GhawFleet = ${JSON.stringify(data)};\n`);
console.error(`wrote cracktro/fleet-data.js: ${workflows.length} workflows at ${SHA.slice(0, 7)}`);
