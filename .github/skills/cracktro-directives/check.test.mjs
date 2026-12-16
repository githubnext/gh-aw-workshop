// Tests for check.mjs and the shared core in cracktro/directives.js. Run: node --test .github/skills/cracktro-directives/check.test.mjs
// Set CRACKTRO_KINETIC=path/to/kinetic.js to also build presets through CracktroKinetic.
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkMarkdown } from "./check.mjs";

const K = process.env.CRACKTRO_KINETIC ? createRequire(import.meta.url)(process.env.CRACKTRO_KINETIC) : null;
const fence = (info, body) => ["```" + info, body, "```"].join("\n");
const page = (directive, body) => [`<!-- cracktro:scene ${JSON.stringify(directive)} -->`, body, "<!-- /cracktro:scene -->"].join("\n");
const errors = r => r.problems.filter(p => p.level === "error").map(p => p.msg);

const SECTION = [
  "### Add a memory slot",
  "",
  fence("prompt", "add `cache-memory` with key `seen`\nand ttl `7d`"),
  "",
  fence("markdown .github/workflows/daily-status.md", "---\ntools:\n  cache-memory:\n    key: seen\n    ttl: 7d\n---"),
  "",
  "| Field | Purpose |",
  "|-------|---------|",
  "| `key:` | A unique name for this slot. |",
].join("\n");

const io = {
  v: 1, id: "slot", use: "kinetic.inputToOutput", title: { $heading: true },
  sources: { prompt: { $fence: { lang: "prompt" } }, fm: { $fence: { file: ".github/workflows/daily-status.md" } } },
  args: {
    input: { title: "prompt", src: { $src: "prompt" } },
    output: { title: "daily-status.md", src: { $src: "fm" } },
    steps: [{ from: { $lines: { in: "prompt", match: "key" } }, to: { $lines: { in: "fm", match: "cache-memory:", through: "ttl:" } }, say: { $table: { row: "`key:`", col: "Purpose" } } }],
  },
};

test("resolves references against the enclosed Markdown", () => {
  const r = checkMarkdown(page(io, SECTION), { kinetic: K });
  assert.deepEqual(errors(r), []);
  const [d] = r.directives;
  assert.equal(d.title, "Add a memory slot");
  if (K) {
    const step = d.config.beats.at(-1);
    assert.deepEqual([step.input.focus, step.output.focus, step.say], ["1", "3-5", "A unique name for this slot."]);
  }
});

test("$quote reads blockquotes by alert type; $para skips image-only paragraphs", () => {
  const body = ["![Banner](images/banner.png)", "", "> [!NOTE]", "> Use the **ticket**.", "", "You'll build:", "> A [workflow](x.md) that", "> reports daily."].join("\n");
  const say = sel => ({ v: 1, id: "q", use: "kinetic.diagram", title: { $para: true }, args: { nodes: [{ id: "a" }], steps: [{ node: "a", say: { $quote: sel } }] } });
  const said = sel => checkMarkdown(page(say(sel), body)).directives[0];
  assert.equal(said(true).title, "You'll build:");
  assert.deepEqual([true, { alert: "note" }, { alert: false }].map(s => said(s).config.beats[0].say), ["Use the ticket.", "Use the ticket.", "A workflow that reports daily."]);
  assert.match(errors(checkMarkdown(page(say({ alert: "TIP" }), body))).join(), /\$quote matches nothing/);
});

test("text renders meaningful :emoji: shortcodes, drops the rest, and leaves code and times alone", () => {
  const body = ["## :dart: Watch the run", "", "Wait for a :white_check_mark:. :rocket: Then check `:x:` at 10:30:00."].join("\n");
  const d = checkMarkdown(page({ v: 1, id: "e", use: "kinetic.diagram", title: { $heading: true }, args: { nodes: [{ id: "a" }], steps: [{ node: "a", say: { $para: true } }] } }, body)).directives[0];
  assert.deepEqual([d.title, d.config.beats[0].say], ["Watch the run", "Wait for a \u2705. Then check :x: at 10:30:00."]);
});

test("emphasis that wraps a code span unwraps; code keeps its own asterisks and underscores", () => {
  const body = "Use the **`/agentic-workflows` skill** or _`gh aw` itself_, not `**bold**` or `my_var_name`.";
  const d = checkMarkdown(page({ v: 1, id: "b", use: "kinetic.diagram", title: { $para: true }, args: { nodes: [{ id: "a" }], steps: [{ node: "a" }] } }, body)).directives[0];
  assert.equal(d.title, "Use the /agentic-workflows skill or gh aw itself, not **bold** or my_var_name.");
});

test("double-backtick code spans keep their inner backticks and drop one padding space", () => {
  const body = "Add a ``## skill: `name` `` heading, or ``a`b``.";
  const d = checkMarkdown(page({ v: 1, id: "c", use: "kinetic.diagram", title: { $para: true }, args: { nodes: [{ id: "a" }], steps: [{ node: "a" }] } }, body)).directives[0];
  assert.equal(d.title, "Add a ## skill: `name` heading, or a`b.");
});

test("$list and $checkpoint pick one item; inputToOutput takes a say for its typing beat", () => {
  const body = ["1. Run it.", "", "- [ ] `gh` works", "- [ ] You are logged in", "", "## Checkpoint", "", "- [ ] Done"].join("\n");
  const said = (sel, ref = "$list") => checkMarkdown(page({ ...io, args: { ...io.args, steps: [], say: { [ref]: sel } } }, `${SECTION}\n\n${body}`), { kinetic: K });
  assert.match(errors(said({ nth: 2, item: 3 })).join(), /\$list: item 3 is out of range \(the list at line \d+ has 2\)/);
  assert.match(errors(said({ item: 2 }, "$checkpoint")).join(), /item 2 is out of range/);
  if (K) {
    assert.equal(said({ nth: 2, item: 2 }).directives[0].config.beats[1].say, "You are logged in");
    assert.equal(said({ item: 1 }, "$checkpoint").directives[0].config.beats[1].say, "Done");
  }
});

test("code-first presets take a say for their code-only first beat", { skip: !K && "needs CRACKTRO_KINETIC" }, () => {
  const lines = { $lines: { in: "p", match: "^add" } };
  const base = { v: 1, title: "T", sources: { p: { $fence: { lang: "prompt" } } } };
  const trace = { ...base, id: "t", use: "kinetic.codeToTrace", args: { code: { $src: "p" }, say: { $table: { row: "`key:`", col: "Purpose" } }, trace: [{ lines, text: "x", say: "first" }] } };
  const why = { ...base, id: "w", use: "kinetic.codeToExplanation", args: { code: { $src: "p" }, say: "Read it.", points: [{ lines, text: "x" }] } };
  const run = { ...base, id: "r", use: "kinetic.codeToExecution", args: { code: { $src: "p" }, say: "Run it.", stages: [{ id: "a", label: "A" }], steps: [{ lines, stage: "a", event: "done", say: "A runs." }] } };
  const arch = { ...base, id: "a", use: "kinetic.codeToArchitecture", args: { code: { $src: "p" }, say: "Build it.", nodes: [{ id: "a", label: "A" }], steps: [{ lines, node: "a" }] } };
  const beats = d => checkMarkdown(page(d, SECTION), { kinetic: K }).directives[0].config.beats.map(b => b.say);
  assert.deepEqual(beats(trace), ["A unique name for this slot.", "first"]);
  assert.equal(beats(why)[0], "Read it.");
  assert.deepEqual(beats(run), ["Run it.", "A runs."]);
  assert.equal(beats(arch)[0], "Build it.");
});

test("$fence comments: false cuts trailing # comments; blanks: false drops empty lines", () => {
  const body = fence("yaml", "on:\n  schedule: daily   # cron\n# keep\n\nname: x");
  const src = sel => checkMarkdown(page({ v: 1, id: "c", use: "kinetic.diagram", title: { $fence: sel }, args: { nodes: [{ id: "a" }] } }, body));
  assert.equal(src({ lang: "yaml", comments: false }).directives[0].title, "on:\n  schedule: daily\n# keep\n\nname: x");
  assert.equal(src({ lang: "yaml", blanks: false }).directives[0].title, "on:\n  schedule: daily   # cron\n# keep\nname: x");
  assert.equal(src({ lang: "yaml", comments: false, slice: { from: "schedule", through: "schedule" } }).directives[0].title, "  schedule: daily");
  assert.match(errors(src({ lang: "yaml", comments: true })).join(), /"comments" can only be false/);
  assert.match(errors(src({ lang: "yaml", blanks: "yes" })).join(), /"blanks" can only be false/);
});

test("ignores directives inside fenced code", () => {
  const r = checkMarkdown(fence("markdown", `<!-- cracktro:scene {"v": 2} -->`));
  assert.equal(r.directives.length, 0);
});

test("asks for nth when a page-scoped reference is ambiguous", () => {
  const twice = `${SECTION}\n\n${fence("prompt", "another prompt")}`;
  const point = md => `<!-- cracktro:scene ${JSON.stringify(md)} -->\n${twice}`;
  assert.match(errors(checkMarkdown(point(io))).join(), /sources\.prompt: .*matches 2 \(lines \d+, \d+\); add "nth"/);
  const fixed = { ...io, sources: { ...io.sources, prompt: { $fence: { lang: "prompt", nth: 2 } } }, args: { ...io.args, steps: [] } };
  assert.deepEqual(errors(checkMarkdown(point(fixed))), []);
});

test("a page-scoped directive doesn't read its own multi-line payload as a paragraph", () => {
  const d = { v: 1, id: "p", use: "kinetic.diagram", title: { $para: true }, args: { nodes: [{ id: "a" }] } };
  const md = `# Page\n\n<!-- cracktro:scene ${JSON.stringify(d, null, 2)} -->\n\nThe first paragraph.`;
  assert.equal(checkMarkdown(md).directives[0].title, "The first paragraph.");
});

test("explains invalid JSON, stray closes and duplicate ids", () => {
  assert.match(errors(checkMarkdown(`<!-- cracktro:scene {"v": 1, "id": "a", "title": "x --> y"} -->`)).join(), /not valid JSON.*--\\u003e/);
  const flow = { v: 1, id: "f", use: "kinetic.diagram", title: "Flow", args: { nodes: [{ id: "a" }] } };
  const md = [page(flow, ""), "<!-- /cracktro:scene -->", page(flow, "")].join("\n");
  assert.deepEqual(errors(checkMarkdown(md)).map(m => m.split(";")[0].split(" is ")[0]), ["<!-- /cracktro:scene --> closes nothing", 'id "f"']);
});

test("kinetic.diagram reveals nodes cumulatively and rejects unknown ids", () => {
  const flow = { v: 1, id: "f", use: "kinetic.diagram", title: "Flow", args: { nodes: [{ id: "a" }, { id: "b" }], edges: [["a", "b"]] } };
  const r = checkMarkdown(page(flow, ""), { kinetic: K });
  assert.deepEqual(r.directives[0].config.beats.map(b => b.flow), [{ show: ["a"], lit: ["a"] }, { show: ["a", "b"], lit: ["b"] }]);
  const bad = { ...flow, args: { ...flow.args, steps: [{ node: "c" }] } };
  assert.match(errors(checkMarkdown(page(bad, ""))).join(), /"c" is not a node id/);
});

test("kinetic.diagram places nodes on a grid with at, all or none", () => {
  const grid = { v: 1, id: "g", use: "kinetic.diagram", title: "Fan", args: { nodes: [{ id: "a", at: [0, 0.5] }, { id: "b", at: [1, 0] }, { id: "c", at: [1, 1] }], edges: [["a", "b"], ["a", "c"]] } };
  const r = checkMarkdown(page(grid, ""), { kinetic: K });
  assert.deepEqual(errors(r), []);
  assert.deepEqual(r.directives[0].config.panels.flow.nodes.map(n => n.at), [[0, 0.5], [1, 0], [1, 1]]);
  const some = { ...grid, args: { ...grid.args, nodes: [{ id: "a", at: [0, 0] }, { id: "b" }, { id: "c" }] } };
  assert.match(errors(checkMarkdown(page(some, ""))).join(), /every node an at, or none/);
  const bad = { ...grid, args: { ...grid.args, nodes: [{ id: "a", at: [0] }, { id: "b", at: [1, -1] }, { id: "c", at: [1, 1] }] } };
  assert.equal(errors(checkMarkdown(page(bad, ""))).filter(m => /grid cell/.test(m)).length, 2);
});

test("rejects unregistered APIs and unknown preset arguments", () => {
  assert.match(errors(checkMarkdown(page({ ...io, use: "aw.box" }, SECTION))).join(), /"aw\.box" is not registered/);
  assert.match(errors(checkMarkdown(page({ ...io, args: { ...io.args, sizes: [1, 1] } }, SECTION))).join(), /unknown key sizes/);
});

test("CLI rejects ids that clash across pages, deck modules or course slides", () => {
  const dir = mkdtempSync(join(tmpdir(), "directives-"));
  const scene = id => page({ v: 1, id, use: "kinetic.diagram", title: "T", args: { nodes: [{ id: "a", label: "a" }], steps: [{ node: "a", say: "a" }] } }, "text");
  const files = ["shared", "shared", "one-run", "course-x"].map((id, i) => { const f = join(dir, `${i}.md`); writeFileSync(f, scene(id)); return f; });
  const root = fileURLToPath(new URL("../../../", import.meta.url));
  const run = spawnSync(process.execPath, [fileURLToPath(new URL("./check.mjs", import.meta.url)), ...files], { cwd: root, encoding: "utf8" });
  assert.equal(run.status, 1);
  assert.match(run.stdout, /1\.md:1: error: id "shared" is already used by .*0\.md:1/);
  assert.match(run.stdout, /2\.md:1: error: id "one-run" is already used by cracktro\/deck\/one-run\.js/);
  assert.match(run.stdout, /3\.md:1: error: id "course-x": course and course-\* ids are reserved/);
  assert.doesNotMatch(run.stdout, /^\S*0\.md:1:/m);
});
