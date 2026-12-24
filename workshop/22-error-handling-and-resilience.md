<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Make Your Workflows Resilient to Failure

> _A workflow that handles errors gracefully is one you can trust to run unattended, week after week._

## :dart: What You'll Do

Learn the most common ways agentic workflows fail in production and apply three practical techniques — defensive task briefs, timeout settings, and [safe-output](https://github.github.com/gh-aw/reference/safe-outputs/) fallbacks — to keep your workflow useful even when things go wrong.

## :clipboard: Before You Start

- You have a working scheduled workflow (see [Refine, Test, and Improve Your Workflow](09-agentic-editing.md)).
- You're comfortable editing workflow [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) and task briefs.

## Steps

### Understand common failure modes

Agentic workflows most often fail in one of four ways: empty data, tool errors, timeouts, and prompt drift. This step applies three mitigations — a defensive brief, `timeout-minutes`, and a fallback [safe-output](https://github.github.com/gh-aw/reference/safe-outputs/) — that address all four.

> [!TIP]
> **Optional Side Quest:** Want a worked example of each failure mode and practice matching failures to fixes before you dive in? Work through [Side Quest: Recognizing Common Agentic Workflow Failure Modes](side-quest-22-01-failure-modes.md), then come back here.

### Apply all three changes with the skill

In your GitHub Copilot app session for the practice repository, ask:

```prompt
Use the `agentic-workflows` skill to make daily-status.md resilient: add a fallback brief for empty data, set timeout-minutes to 10, and include a fallback message on the safe-output call.
```

The [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) applies all three changes and recompiles the [lock file](https://github.github.com/gh-aw/reference/compilation-process/). Review the diff before committing.

<details>
<summary>:pencil2: Manual edit path</summary>

Make the three edits manually (see the reference content below), then run:

```bash
gh aw compile
git add .
git commit -m "feat: add timeout and defensive fallback to daily-status"
git push
```

</details>

<!-- cracktro:scene {
  "v": 1,
  "id": "quiet-day-fallback",
  "use": "kinetic.codeToExecution",
  "kicker": "Empty data",
  "title": {"$heading": true},
  "notes": {
    "summary": "A defensive brief tells the agent what to write when there is nothing to summarise, so a quiet day still ends with a safe output instead of a silent finish.",
    "say": "Empty data is the most common failure mode, and three lines of brief fix it.",
    "cue": "Ask learners what their workflow posts today when it finds no activity."
  },
  "sources": {
    "brief": {"$fence": {"file": ".github/workflows/daily-status.md"}}
  },
  "args": {
    "code": {"title": "daily-status.md", "src": {"$src": "brief"}},
    "say": "A defensive brief tells the agent what to do when the data comes back empty.",
    "stages": [
      {"id": "read", "label": "Read activity", "at": [0, 0]},
      {"id": "fallback", "label": "Fall back", "at": [1, 0]},
      {"id": "output", "label": "Safe output", "at": [2, 0]}
    ],
    "edges": [["read", "fallback"], ["fallback", "output"]],
    "events": "Quiet-day run",
    "sizes": [1, 1],
    "steps": [
      {"lines": {"$lines": {"in": "brief", "match": "^If there are no open"}}, "stage": "read",
       "event": {"t": "", "kind": "info", "text": "0 open PRs, 0 open issues"},
       "say": "On a quiet day, the agent finds nothing to summarise."},
      {"lines": {"$lines": {"in": "brief", "match": "No activity"}}, "stage": "fallback",
       "event": {"t": "", "kind": "agent", "text": "Writes No activity report"},
       "say": "The brief tells it what to write instead of skipping the output step."},
      {"lines": {"$lines": {"in": "brief", "match": "^Always call the safe output"}}, "stage": "output",
       "event": {"t": "", "kind": "ok", "text": "Visible result recorded"},
       "say": {"$para": {"nth": 2}}}
    ]
  }
} -->
### Write a defensive task brief

A defensive task brief tells the agent what to do when data is missing or sparse. Add an explicit fallback instruction in your task description:

```markdown .github/workflows/daily-status.md
If there are no open pull requests or issues to summarise,
write a brief "No activity" report instead of skipping the output step.
Always call the safe output tool — even for empty results.
```

This prevents the most common failure: the agent silently completes without writing any output.

<!-- /cracktro:scene -->

### Set a timeout

Long-running tasks can stall a workflow run indefinitely. Add `timeout-minutes` to your workflow frontmatter to cap the run (see [Timeouts](https://github.github.com/gh-aw/reference/rate-limiting-controls/#timeouts)):

```markdown .github/workflows/daily-status.md
---
name: Daily Status Report
on:
  schedule: daily
  workflow_dispatch: {}
permissions:
  contents: read
  issues: write
timeout-minutes: 10
---
```

> [!TIP]
> `timeout-minutes` belongs at the top level of gh-aw frontmatter (do not nest it under `jobs:` or `run:`) — start with a generous limit (10–15 minutes) and tighten it once you know how long typical runs take.

On GitHub Enterprise Server (GHES) and GitHub Enterprise Cloud (GHEC), administrators can set a maximum job timeout at the organisation or enterprise level. When that policy is more restrictive than your `timeout-minutes` value, the enterprise limit takes precedence and the workflow job will be cancelled at the admin-set threshold. Check with your GitHub administrator before relying on a specific `timeout-minutes` value in an enterprise environment.

### Add a fallback message to [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/)

When your workflow uses a `noop` or comment safe output, always include a meaningful fallback body. If the agent reaches the output step but has nothing to report, this ensures the run still records a visible result:

```markdown .github/workflows/daily-status.md
If no meaningful changes were found, call noop with the message:
"No changes found in the past 24 hours — workflow ran successfully."
```

This makes it easy to distinguish a healthy "quiet" run from a silent failure in the Actions run log.

You can optionally explore [It’s ok to say no(op)](https://github.github.com/gh-aw/cracktro/#its-ok-to-noop) in the interactive presentation (cracktro).

### Commit and push your changes

The `/agentic-workflows` skill recompiles the lock file automatically. Commit both files and push:

```bash
git add .
git commit -m "feat: add timeout and defensive fallback to daily-status"
git push
```

> [!IMPORTANT]
> Frontmatter changes — including `timeout-minutes` — only take effect after the lock file is recompiled. The `/agentic-workflows` skill handles this automatically. If you edited manually in a terminal, run `gh aw compile` before pushing.

### Verify your changes

After pushing:

1. Trigger a manual run from the **Actions** tab.
2. Open the run log and confirm the safe output step runs even when the data set is small or empty.
3. Check the run duration — it should complete well within your `timeout-minutes` limit.

## :white_check_mark: Checkpoint

- [ ] Your task brief includes an explicit fallback instruction for empty or missing data
- [ ] Your workflow frontmatter sets `timeout-minutes`
- [ ] Your safe-output call includes a fallback message for quiet runs
- [ ] The compiled lock file was updated and committed alongside the workflow source
- [ ] A manual run completes successfully and the safe output step is visible in the log
- [ ] You can name at least two common agentic workflow failure modes and how to mitigate them

<!-- journey: all -->
**Next:** [Test Your Prompt Ideas with A/B Experiments](23-ab-experiments.md)
<!-- /journey -->
