#!/usr/bin/env node
// Read-only fleet measurement for the cracktro deck: per agentic workflow, Actions runs by conclusion and the
// pull requests / issues its safe outputs created, attributed by the `gh-aw-workflow-id: <id>` footer.
// Usage: node cracktro/refresh/fleet.mjs [FROM YYYY-MM-DD] [TO YYYY-MM-DD] > fleet.json  (inclusive UTC days)
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

const REPO = process.env.REPO || process.env.GITHUB_REPOSITORY || "githubnext/gh-aw-workshop";
const [FROM = "2026-11-07", TO = "2026-12-06"] = process.argv.slice(2);
const gh = args => JSON.parse(execFileSync("gh", args, { encoding: "utf8", maxBuffer: 64 << 20 }));
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

const ids = readdirSync(".github/workflows")
  .filter(f => f.endsWith(".lock.yml"))
  .map(f => f.replace(/\.lock\.yml$/, ""))
  .sort();

const runs = id => {
  const out = { total: 0, success: 0, failure: 0, skipped: 0, cancelled: 0, other: 0 };
  for (let page = 1; ; page++) {
    const r = gh(["api", `repos/${REPO}/actions/workflows/${id}.lock.yml/runs?per_page=100&page=${page}&created=${FROM}..${TO}`]);
    for (const run of r.workflow_runs) {
      out.total++;
      const c = run.conclusion || "other";
      out[c in out ? c : "other"]++;
    }
    if (r.workflow_runs.length < 100) break;
  }
  return out;
};

const count = q => {
  sleep(2200);
  return gh(["api", "-X", "GET", "search/issues", "-f", `q=${q}`, "-f", "per_page=1", "--jq", "{n: .total_count}"]).n;
};
// Search counts are total_count values, so they are exact beyond the 100-item page limit.
const search = (id, kind) => {
  const q = `repo:${REPO} is:${kind} created:${FROM}..${TO} "gh-aw-workflow-id: ${id}" in:body`;
  const opened = count(q);
  if (!opened) return { opened: 0, closed: 0, ...(kind === "pr" ? { merged: 0 } : {}) };
  return { opened, closed: count(`${q} is:closed`), ...(kind === "pr" ? { merged: count(`${q} is:merged`) } : {}) };
};

const rows = ids.map(id => ({ id, runs: runs(id), prs: search(id, "pr"), issues: search(id, "issue") }));
console.log(JSON.stringify({ repo: REPO, window: { from: FROM, to: TO }, snapshot: new Date().toISOString().slice(0, 10), workflows: rows }, null, 1));
