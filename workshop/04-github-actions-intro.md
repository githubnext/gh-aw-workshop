<!-- page-journey: all -->
<!-- page-adventure: core -->
# GitHub Actions in 5 Minutes

<details>
<summary><b>Already know [GitHub Actions](https://github.github.com/gh-aw/guides/github-actions-primer/)?</b> Confirm these three statements and skip ahead:</summary>

- You know workflows live in `.github/workflows/` as [YAML](https://github.github.com/gh-aw/guides/github-actions-primer/#yaml-workflows) files
- You can read `on`, `jobs`, and `steps` keys in a workflow file
- You know each step runs on a GitHub-hosted runner

**→ [Skip to What Are Agentic Workflows?](05-agentic-workflows-intro.md)**
(or [jump to Install gh-aw](06-install-gh-aw.md) if you know both)

</details>

## :dart: What You'll Do

You'll do a fast refresher on the Actions primitives used in this workshop: [triggers](https://github.github.com/gh-aw/reference/triggers/), [jobs](https://github.github.com/gh-aw/guides/github-actions-primer/#jobs), [steps](https://github.github.com/gh-aw/guides/github-actions-primer/#steps), and workflow files. After this step, you'll be able to read any classic GitHub Actions workflow file.

## :clipboard: Before You Start

- Practice repository is set up from a previous step.
- No tools or credentials needed for this step.

## Quick Refresher

A GitHub Actions workflow is a YAML file in `.github/workflows/` that tells GitHub:

- _when_ to run (`on`)
- _what_ to run (`jobs`)
- _how_ each job executes (`steps`)

```text
.github/
  workflows/
    hello.yml   ← each workflow file lives here
```

Annotated example — each comment names the key term (this is a standard Actions workflow, not an agentic workflow):

```yaml .github/workflows/hello-workflow.yml
# Standard GitHub Actions workflow — not an agentic workflow
name: Hello Workflow

on: workflow_dispatch         # trigger: the event that starts this workflow

jobs:
  hello:                      # job: a named group of steps on one machine
    runs-on: ubuntu-latest    # runner: the machine GitHub provisions for this job
    steps:
      - run: echo "Hello from GitHub Actions"   # step: a shell command on the runner
```

<details>
<summary>What is a runner?</summary>

A **runner** is the machine GitHub provisions for each job — fresh and isolated for every run.

```markdown .github/workflows/hello-workflow.md
---
runs-on: ubuntu-latest   # also: windows-latest, macos-latest
---
```

You can also bring a **[self-hosted runner](https://github.github.com/gh-aw/reference/self-hosted-runners/)** for custom hardware or private networks. Agentic workflows use the same hosted runners.

</details>

You can optionally explore [GitHub Actions, in five steps](https://github.github.com/gh-aw/cracktro/#actions-basics) in the interactive presentation (cracktro) to see triggers, jobs, runners, and steps in one view.

## Why This Matters for Agentic Workflows

Traditional workflows execute a fixed script path. [Agentic workflows](https://github.github.com/gh-aw/introduction/overview/) still use the **same Actions foundation** — same triggers, same runner, same [permissions](https://github.github.com/gh-aw/reference/permissions/) model — but add an AI agent that reads your repository, reasons about it, and writes back through guardrailed outputs.

| Concept | Classic Actions | Agentic Workflow |
|---|---|---|
| Trigger (`on:`) | Same — schedule, push, PR, dispatch | Same |
| Runner (`runs-on:`) | GitHub-hosted or self-hosted | Same |
| Steps | Shell commands you define | AI agent executes a plain-English task brief |
| Output | Files, logs, deploy artifacts | GitHub comments, issues, PRs, or other API writes |

The agentic workflow file you'll author in this workshop is a `.md` file with the same `on:` and `runs-on:` keys you see above, plus a Markdown task brief that tells the AI agent what to do.

<!-- cracktro:scene {
  "v": 1,
  "id": "actions-anatomy-labels",
  "use": "kinetic.codeToExplanation",
  "kicker": "Five parts, seven lines",
  "title": {"$heading": true},
  "notes": {
    "summary": "A seven-line workflow holds all five parts: trigger, job, runner, action and step.",
    "say": "Agentic workflows keep the trigger and the runner; the agent takes over the steps.",
    "cue": "Ask the room to name each line before you reveal it."
  },
  "sources": {
    "wf": {"$fence": {"file": ".github/workflows/hello-workflow.yml"}}
  },
  "args": {
    "code": {"title": ".github/workflows/hello-workflow.yml", "src": {"$src": "wf"}},
    "title": "Labels",
    "points": [
      {"lines": {"$lines": {"in": "wf", "match": "^on:"}},
       "text": {"$list": {"nth": 2, "item": 1}},
       "say": "The trigger decides when the workflow runs."},
      {"lines": {"$lines": {"in": "wf", "match": "^  test:"}},
       "text": {"$list": {"nth": 2, "item": 2}},
       "say": "Each job is a named group of steps."},
      {"lines": {"$lines": {"in": "wf", "match": "runs-on:"}},
       "text": {"$list": {"nth": 2, "item": 3}},
       "say": "The runner is the machine the job runs on."},
      {"lines": {"$lines": {"in": "wf", "match": "uses:"}},
       "text": {"$list": {"nth": 2, "item": 4}},
       "say": "An action is a step someone else packaged for reuse."},
      {"lines": {"$lines": {"in": "wf", "match": "run:"}},
       "text": {"$list": {"nth": 2, "item": 5}},
       "say": "A plain step runs a shell command."}
    ]
  }
} -->
## Label a sample workflow

The diagram below shows how the five key parts fit together in every workflow file.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/04-actions-anatomy-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/04-actions-anatomy-light.svg">
  <img alt="GitHub Actions workflow anatomy: trigger, job, runner, steps, and actions shown as nested layers" src="images/04-actions-anatomy-light.svg">
</picture>

Before reading on, label each highlighted part of the workflow below with its type:
`trigger`, `job`, `runner`, `step`, or `action`.

```yaml .github/workflows/hello-workflow.yml
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: echo "All checks passed"
```

Write a label beside each line:

1. `on: [push]`
2. `test:` (the job name under `jobs:`)
3. `runs-on: ubuntu-latest`
4. `uses: actions/checkout@v4`
5. `run: echo "All checks passed"`

<details>
<summary>Reveal the labels</summary>

- `on: [push]` → **trigger** (when this workflow runs)
- `jobs: test:` → **job** (a group of steps that runs on one machine)
- `runs-on: ubuntu-latest` → **runner** (the machine type GitHub provisions)
- `uses: actions/checkout@v4` → **action** (a reusable step from the Actions marketplace)
- `run: echo "All checks passed"` → **step** (a shell command run directly on the runner)

</details>

<!-- /cracktro:scene -->

## Try it: Explore a real workflow

Open a real workflow file and find the three core building blocks — no terminal or credentials required, just your browser.

1. Open any public repository on GitHub (for example, the [gh-aw-workshop](https://github.com/githubnext/gh-aw-workshop) repository).
2. Click the **Actions** tab.
3. Click any workflow in the left sidebar.
4. Click **View workflow file** (top right of the run list).
5. In the YAML, find and note:
   - The `on:` trigger — what event starts this workflow?
   - One `jobs:` entry — what is the job named?
   - One `steps` item — what command does it run?

## :white_check_mark: Checkpoint

- [ ] You can identify `on`, `jobs`, and `steps` in a workflow file
- [ ] You labeled all five parts of the sample workflow above (trigger, job, runner, action, step)
- [ ] You know workflows live in `.github/workflows/`
- [ ] You explored a real workflow and found its trigger, a job name, and a step command
- [ ] You can describe one way agentic workflows extend classic Actions (same trigger and runner; AI agent replaces fixed shell steps)

<!-- journey: all -->
**Next:** [What Are Agentic Workflows?](05-agentic-workflows-intro.md)
<!-- /journey -->
