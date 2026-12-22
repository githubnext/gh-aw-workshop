<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Structured, append-only history with tools.ledger — typed built-in state models (log, table, map, counter), deferred ledger_append writes, and the read-only SQLite projection that agents query at run time</focus>
  <sources>
    <source>https://github.github.com/gh-aw/llms.txt</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/ledger.md</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/memory.md</source>
    <source>https://github.github.com/gh-aw/reference/ledger-replay/</source>
    <source>https://github.github.com/gh-aw/reference/ledger-compaction/</source>
    <source>https://github.github.com/gh-aw/reference/repo-memory/</source>
  </sources>
  <rationale>Step 20 teaches cache-memory and repo-memory, which store files that the agent reads and rewrites. Neither gives a learner an immutable event log with typed records that can be queried by later runs. The gh-aw ledger does: each run appends records to a ledgers/name Git branch, and the trusted persistence job turns them into a read-only SQLite projection the agent queries. The curriculum has no ledger step, so this node fills that gap with a concrete exercise: declare a table ledger for daily status findings, have the agent record one row per run, and query the current state on the next run.</rationale>
</research-metadata>
-->

# Keep a Structured History with the Ledger

> _Files tell your agent what it remembered. A ledger tells it exactly what happened, in order, and lets it query that history._

## :dart: What You'll Do

You'll add a [structured ledger](https://github.github.com/gh-aw/reference/ledger-replay/) to your agentic workflow. Each run appends a typed record, and the next run queries a read-only SQLite projection of the history instead of parsing files. By the end of this step, you'll have a ledger that records one finding per run and a way to tell current state apart from immutable history.

Why this matters: [`cache-memory`](https://github.github.com/gh-aw/reference/cache-memory/) is a good fit for "have I seen this before?" but it stores free-form files. When you need an audit trail, per-item status over time, or a count that only ever goes up, a typed ledger gives you immutable records and built-in state models that you can query with SQL.

## :clipboard: Before You Start

- You completed [Make Your Workflow Remember Across Runs](20-persistent-memory.md).
- You have a working agentic workflow with a [`safe-outputs:`](https://github.github.com/gh-aw/reference/safe-outputs/) block, such as `daily-status.md`.
- You can compile workflows with `gh aw compile`.

## Choose the right memory tool

Use this table to decide which memory primitive fits the job:

| Need | Use | Why |
|------|-----|-----|
| Skip items you already handled | `cache-memory` | Stores files and can expire them with a TTL |
| Keep a file the agent rewrites | [`repo-memory`](https://github.github.com/gh-aw/reference/repo-memory/) | Git-backed files with unlimited retention |
| Keep an append-only event history | `tools.ledger` (`type: log`) | Immutable records, one per run |
| Keep one row per item, updated over time | `tools.ledger` (`type: table`) | Typed rows with a primary key |
| Count events across runs | `tools.ledger` (`type: counter`) | Increments are queryable as a total |

The ledger is the right choice when a later run must answer a question about earlier runs with structure, not text. It writes to its own Git branch, so it trades speed for durable, auditable history.

## Steps

### Declare a table ledger

Add a `ledger` under `tools:` in your workflow frontmatter. A `table` ledger keeps one row per key, so use a stable `id` as the primary key:

```markdown .github/workflows/daily-status.md
---
on:
  schedule: daily
  workflow_dispatch: {}
permissions:
  contents: read
  issues: read
tools:
  ledger:
    daily-findings:
      type: table
      key: id
      schema:
        type: object
        required: [id, date, open_issues]
        properties:
          id: { type: string }
          date: { type: string }
          open_issues: { type: number }
safe-outputs:
  create-issue:
    title-prefix: "[status] "
    labels: [report]
---
```

The `schema:` validates the values your agent writes. It does not validate the envelope the ledger tools wrap around them, so keep the required fields in sync with your task brief.

Recompile so the change takes effect:

```bash
gh aw compile
```

### Teach the agent to append and query

Add a short section to the task brief that names the ledger, says when to write, and says when to read. Built-in `table` ledgers accept `ledger_append` operations, so the brief should name the operation explicitly:

```markdown .github/workflows/daily-status.md
You report on this repository's open issues each day.

1. Query the `daily-findings` ledger for the most recent row, using the `state` table.
2. Count the open issues in the last 24 hours.
3. Call `ledger_append` with `operation: upsert`, the `daily-findings` ledger, and
   a `value` object for today. Use the date as `id` and set `open_issues` to the count.
4. Compare today's count with the previous row and mention the change in the issue body.
```

> [!NOTE]
> Writes are deferred. The `ledger_append` response confirms the write was queued, not that it is durable. A trusted job pushes the ledger branch after the agent finishes, so a row you append in this run is not visible in this run's query.

### Read the projection on the next run

The agent does not read the ledger branch directly. Trusted preparation builds a disposable SQLite database at `/tmp/gh-aw/ledgers/daily-findings/ledger.db`, and the agent reads it read-only. Two tables matter:

- `state` holds the current value for each key.
- `records` holds the immutable history, in order.

To see how a finding changed over time, the agent can run a query like this:

```sql
SELECT key, value
FROM state
ORDER BY key DESC
LIMIT 7;
```

Never edit the SQLite file or the ledger branch by hand. Only the configured ledger tools write history.

### Compile, commit, and run

Commit both the `.md` and the `.lock.yml` files, then run the workflow from the **Actions** tab, as you did in [Step 8](08-run-your-workflow.md).

```bash
git add .github/workflows/daily-status.md .github/workflows/daily-status.lock.yml
git commit -m "feat: record daily findings in a structured ledger"
git push
```

Run it twice, a day apart if you can, or trigger `workflow_dispatch` twice with a short wait. Then open the second run and confirm that the agent read the previous row before it appended a new one.

> [!TIP]
> Keep the `id` stable and derived from the date, such as `2026-12-22`. With `operation: upsert`, a re-run on the same day replaces that day's row instead of creating a duplicate. `insert` rejects an existing key, so prefer `upsert` for daily reports.

### Plan for growth

Every run adds a small shard to the ledger branch. [Agentic Maintenance](https://github.github.com/gh-aw/reference/ledger-compaction/) compacts these shards on a schedule, and you can tune that per ledger:

```yaml
tools:
  ledger:
    daily-findings:
      type: table
      key: id
      compaction:
        schedule: weekly
        min-segments: 32
        max-segments: 128
```

Compaction merges shards without removing any history, so the projection stays the same. Use `compaction: false` only when you have a reason to keep every shard separate.

## :white_check_mark: Checkpoint

- [ ] Your workflow frontmatter has a `tools.ledger` entry with a `type` and a `key`
- [ ] The `schema:` lists the fields your agent must write, and the task brief uses the same names
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] The second run's log shows the agent reading the previous row from the `state` table
- [ ] You can explain why a `ledger_append` response is not proof that the write is durable
- [ ] You can name one case where `cache-memory` is still the better choice than a ledger

<!-- journey: all -->
**Next:** [Split Complex Workflows with Inline Sub-Agents](21-inline-sub-agents.md)
<!-- /journey -->
