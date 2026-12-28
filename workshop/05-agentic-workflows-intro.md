<!-- page-journey: all -->
<!-- page-adventure: core -->
# What Are Agentic Workflows?

**Already familiar with both GitHub Actions and AI agent execution environments?**

Before skipping, confirm you already know both of these:

- You can describe what an Actions workflow [trigger](https://github.github.com/gh-aw/reference/triggers/) does
- You have worked with AI agent execution environments in a production or CI/CD context

If both apply, [Skip to Install gh-aw](06-install-gh-aw.md).

<!-- cracktro:scene {
  "v": 1,
  "id": "aw-three-terms",
  "use": "kinetic.scene",
  "kicker": "Agentic workflows",
  "title": {"$heading": {"nth": 2}},
  "notes": {
    "summary": {"$para": {"nth": 2}},
    "say": "Three words carry the whole course: trigger, task brief and safe outputs.",
    "cue": "Step through the run left to right; each term lights up as the run reaches it."
  },
  "args": {
    "layout": {"cols": [{"stack": ["flow", "terms"], "sizes": [3, 2]}]},
    "panels": {
      "flow": {
        "kind": "diagram",
        "title": "One run",
        "nodes": [
          {"id": "trigger", "label": "Trigger", "sub": "schedule or event"},
          {"id": "brief", "label": "Task brief", "sub": "plain English"},
          {"id": "agent", "label": "AI agent", "sub": "in a sandbox"},
          {"id": "out", "label": "Safe outputs", "sub": "back to GitHub"}
        ],
        "edges": [["trigger", "brief"], ["brief", "agent"], ["agent", "out"]],
        "direction": "row",
        "show": []
      },
      "terms": {
        "kind": "text",
        "title": "What it means",
        "items": [
          {"$table": {"row": "Trigger", "col": "What it means"}},
          {"$table": {"row": "Task brief", "col": "What it means"}},
          {"$table": {"row": "Safe outputs", "col": "What it means"}}
        ],
        "show": "none"
      }
    },
    "beats": [
      {
        "flow": {"show": ["trigger"], "lit": ["trigger"]},
        "terms": {"show": "1", "focus": "1"},
        "links": [{"from": "terms:1", "to": "flow:trigger"}],
        "say": "Something has to start the run: a schedule, or an event in your repo."
      },
      {
        "flow": {"show": ["trigger", "brief"], "lit": ["brief"]},
        "terms": {"show": "1-2", "focus": "2"},
        "links": [],
        "say": "You don't write steps. You write what you want, in plain English."
      },
      {
        "flow": {"show": ["trigger", "brief", "agent"], "lit": ["agent"]},
        "terms": {"focus": null},
        "links": [],
        "say": "The agent follows your brief: it reads the repo and calls tools, inside a sandbox."
      },
      {
        "flow": {"show": ["trigger", "brief", "agent", "out"], "lit": ["out"]},
        "terms": {"show": "1-3", "focus": "3"},
        "links": [{"from": "terms:3", "to": "flow:out"}],
        "say": "It can only write back to GitHub through the safe outputs you declare."
      },
      {
        "flow": {"lit": ["trigger", "brief", "agent", "out"]},
        "terms": {"focus": null},
        "links": [],
        "say": {"$para": {"nth": 1}}
      }
    ]
  }
} -->

## :clipboard: Before You Start

- You've read [What Are GitHub Actions?](04-github-actions-intro.md)

An [**Agentic Workflow**](https://github.github.com/gh-aw/introduction/overview/) is a plain-English task brief that an AI agent executes inside GitHub Actions. You write what you want — "summarize open issues and post a daily digest" — and the agent reads your repo, calls tools, and posts the output automatically.

Think of it like a scheduled digest: every morning it reads your inbox and sends you a summary — no keyboard required. The agent always runs in a [sandbox](https://github.github.com/gh-aw/reference/sandbox/) and posts results through guardrailed [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/). You will explore security in [How Agentic Workflows Stay Safe](05b-agentic-workflows-security.md).

## Three key terms

| Term | What it means |
|---|---|
| [Trigger](https://github.github.com/gh-aw/reference/triggers/) | The event or schedule that starts the workflow |
| [Task brief](https://github.github.com/gh-aw/reference/markdown/) | The plain-English instructions you write for the agent |
| [Safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/) | The guardrails that control how the workflow writes back to GitHub |

The diagram below shows how each term plays a role when the workflow runs.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/05-three-terms-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/05-three-terms-light.svg">
  <img alt="Agentic workflow: three key terms in sequence. A Trigger (schedule or event) starts the workflow. The Task Brief (plain-English instructions) guides the AI agent as it reads repo data and calls tools. Safe Outputs (guardrailed write paths) control how results are posted back to GitHub." src="images/05-three-terms-light.svg">
</picture>

For a full glossary, see [Side Quest: Agentic Workflows Deep Dive](side-quest-05-02-aw-deep-dive.md).

<!-- /cracktro:scene -->

## The two-file structure

Before studying the diagram, write your prediction: what two files are involved, and which one does GitHub Actions actually run?

Your prediction: _______________________________________

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/05-workflow-lifecycle-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/05-workflow-lifecycle-light.svg">
  <img alt="Agentic workflow lifecycle: a Markdown file with YAML frontmatter and a task brief is compiled by gh aw compile into a lock.yml file, which GitHub Actions triggers, runs the AI agent that reads repository data and calls tools, and produces a structured output posted back to GitHub" src="images/05-workflow-lifecycle-light.svg">
</picture>

- **`.md` source file** — contains [YAML frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) (trigger, [permissions](https://github.github.com/gh-aw/reference/permissions/), runner) and your plain-English task brief. You author and edit this file.
- **`.lock.yml` compiled file** — [`gh aw compile`](https://github.github.com/gh-aw/reference/compilation-process/) generates it from the `.md`. GitHub Actions runs this file, not the `.md`. Never edit it by hand.

You can optionally explore [Anatomy of a workflow](https://github.github.com/gh-aw/cracktro/#anatomy-of-a-workflow) in the interactive presentation (cracktro) to see how frontmatter settings and the agent prompt fit together.

**Activity 1 — identify the parts:** Open any `.lock.yml` file in your repo and find the `on:` key. That is the compiled trigger that came from your [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/).

```
# Example: open .github/workflows/my-workflow.lock.yml
# Find the "on:" key — that is your compiled trigger.
```

- [ ] You found the `on:` key in a `.lock.yml` file

<details>
<summary>Reveal what the on: key contains</summary>

The `on:` key lists the triggers compiled from your frontmatter, such as `schedule` for a daily run or `workflow_dispatch` for a manual run.

</details>

Now check your prediction: did you name both files and identify which one Actions runs (`.lock.yml`)?

<details>
<summary>Reveal the two files</summary>

The two files are the `.md` source you author and the `.lock.yml` compiled file. GitHub Actions runs the `.lock.yml`.

</details>

## Activity 2 — agentic or standard?

The diagram below shows how the same schedule trigger leads to two very different outcomes — one driven by static YAML, the other by an AI agent with built-in safety guardrails.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/00-actions-vs-agentic-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/00-actions-vs-agentic-light.svg">
  <img alt="Side-by-side comparison of Classic GitHub Actions YAML versus an Agentic Workflow with safety highlights. Classic: schedule trigger flows through static YAML steps and shell scripts to produce output. Agentic: same trigger flows through a plain-English task brief with safety config (permissions, tools, safe-outputs) into a sandbox-isolated AI agent that applies integrity filtering and zero-secrets constraints, producing output only through declared safe-output surfaces." src="images/00-actions-vs-agentic-light.svg">
</picture>

Read each task and decide before revealing the answer.

**Task A:** Run lint and unit tests on every pull request, fail if any check exits non-zero.

<details>
<summary>Reveal Task A answer</summary>

**Standard Actions workflow.** Every run follows the same fixed steps. No judgment required.

</details>

**Task B:** Each morning, read all open issues, decide which look most urgent, and post a short triage summary.

<details>
<summary>Reveal Task B answer</summary>

**Agentic workflow.** The agent reads live data, applies judgment, and composes a different summary every run based on what it finds.

</details>

## Activity 3 — write a task brief

Write a one- or two-sentence task brief for this goal before revealing the example:

> Post a daily issue digest that summarizes newly opened issues and flags anything urgent.

```
Goal: Post a daily issue digest that summarizes newly opened issues and flags anything urgent.

Time window: ______________________
Output format: ____________________
Priority signal: __________________

Your brief:
______________________________________________
```

<details>
<summary>Reveal one possible brief</summary>

You are a repository triage assistant. Each day, review issues opened in the last 24 hours, summarize each in one sentence, flag potential blockers, and post one concise digest comment for maintainers.

</details>

Check your brief against these three criteria:

- Does it include a **time window** (for example, "last 24 hours")?
- Does it specify the **output format** (single digest comment)?
- Does it define at least one **priority signal** (for example, blockers)?

If any answer is no, revise your brief before continuing.

> [!TIP]
> Want annotated examples and more exercises? See [Side Quest: Agentic Workflows Deep Dive](side-quest-05-02-aw-deep-dive.md).

## :white_check_mark: Checkpoint

- [ ] You can describe what an agentic workflow is in one sentence
- [ ] You can explain one difference between an agentic and a standard Actions workflow
- [ ] You know the three key terms: trigger, task brief, [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/)
- [ ] You know that `gh aw compile` generates `.lock.yml` from the `.md` source
- [ ] You identified the `on:` key in a compiled `.lock.yml` file
- [ ] Your task brief includes a time window, output format, and priority signal

<details>
<summary>Still uncertain? Try this before moving on</summary>

Does `gh aw compile` change what the agent does at runtime? Decide first.

<details>
<summary>Reveal</summary>

No. Compile converts `.md` to `.lock.yml`. Runtime output comes from your task brief and live repo state.

</details>

</details>

<!-- journey: all -->
**Next:** [How Agentic Workflows Stay Safe](05b-agentic-workflows-security.md)
<!-- /journey -->
