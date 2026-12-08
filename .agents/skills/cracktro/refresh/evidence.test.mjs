import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const CLI = fileURLToPath(new URL("./evidence.mjs", import.meta.url));

const fixture = t => {
  const root = mkdtempSync(join(tmpdir(), "cracktro-evidence-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, ".github"));
  mkdirSync(join(root, "public", "talk"), { recursive: true });
  writeFileSync(join(root, ".github", "cracktro.md"), "---\ndeck: public/talk\nserve: public\ntests: test/smoke.js\n---\n");
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }).trim();
  git("init");
  writeFileSync(join(root, "source.md"), "A reproducible claim.\n");
  git("add", "source.md");
  git("-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "commit", "-m", "fixture");
  const sha = git("rev-parse", "HEAD");
  const href = `https://github.com/example/project/blob/${sha}/source.md?plain=1#L1-L1`;
  const deck = line => writeFileSync(join(root, "public", "talk", "deck.js"), `const slide = { evidence: {
    kind: "markdown", title: "Claim", file: "source.md", first: 1,
    lines: [${JSON.stringify(line)}], href: ${JSON.stringify(href)}
  } };`);
  const run = (...args) => spawnSync(process.execPath, [CLI, ...args], { cwd: root, encoding: "utf8", env: { ...process.env, REPO: "example/project" } });
  return { root, git, deck, run, href };
};

test("evidence reads the host layout and summarizes checks, with JSON opt-in", t => {
  const f = fixture(t);
  f.deck("A reproducible claim.");
  const result = f.run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /ok: Claim/);
  assert.match(result.stdout, /evidence check: 1 passed, 0 failed, 1 checked/);
  const json = f.run("--json");
  assert.equal(json.status, 0, json.stderr);
  assert.equal(JSON.parse(json.stdout)[0].status, "ok");
  assert.match(json.stderr, /1 passed, 0 failed/);
});

test("evidence drift fails in both human and JSON modes", t => {
  const f = fixture(t);
  f.deck("A changed claim.");
  for (const args of [[], ["check", "--json"]]) {
    const result = f.run(...args);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout + result.stderr, /0 passed, 1 failed, 1 checked/);
    if (args.length) assert.equal(JSON.parse(result.stdout)[0].status, "drift");
    else assert.match(result.stdout, /L1: deck/);
  }
});

test("evidence repins the optional host test file, not a guessed docs spec", t => {
  const f = fixture(t);
  f.deck("A reproducible claim.");
  mkdirSync(join(f.root, "test"));
  const spec = join(f.root, "test", "smoke.js");
  writeFileSync(spec, JSON.stringify(f.href));
  writeFileSync(join(f.root, "source.md"), "New preamble.\nA reproducible claim.\n");
  f.git("add", "source.md");
  f.git("-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "commit", "-m", "move claim");
  const result = f.run("repin", "HEAD");
  assert.equal(result.status, 0, result.stderr);
  assert.match(readFileSync(spec, "utf8"), /#L2-L2/);
  assert.doesNotMatch(readFileSync(spec, "utf8"), new RegExp(f.href.split("/blob/")[1].split("/")[0]));
});

test("an empty host deck succeeds without bundled examples", t => {
  const f = fixture(t);
  writeFileSync(join(f.root, "public", "talk", "deck.js"), "const slides = [];\n");
  const result = f.run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /0 passed, 0 failed, 0 checked/);
});
