<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Skills in agentic workflows — the `skills:` frontmatter key, local `SKILL.md` knowledge files under `.github/skills/`, and the three authoring strategies (hint, fusion, inline) for injecting domain knowledge into a workflow prompt</focus>
  <sources>
    <source>https://github.github.com/gh-aw/llms.txt</source>
    <source>https://github.github.com/gh-aw/reference/frontmatter/#frontmatter-skills-skills</source>
    <source>https://github.github.com/gh-aw/reference/glossary/#frontmatter-skills-skills</source>
  </sources>
  <rationale>The existing curriculum (steps 1-28) teaches MCP tools, persistent memory, inline sub-agents, evals, cost controls, and orchestration — but no step introduces skills. Learners end up pasting the same domain conventions into every workflow brief instead of encoding them once in a reusable SKILL.md. Step 29 closes that gap with a concrete authoring exercise covering the frontmatter `skills:` key for installing external skills and the hint/fusion strategies for shaping how skill content reaches the prompt.</rationale>
</research-metadata>
-->

# Teach Your Agent Domain Knowledge with Skills

> _Write your domain conventions once in a `SKILL.md`, and every workflow that needs them can reuse it._

## :dart: What You'll Do

You'll write a local `SKILL.md` that encodes a repeatable domain convention — a naming rule, a review checklist, or a data format — and reference it from a workflow so the agent applies that knowledge without you repeating it in every brief. By the end of this step, you'll know when to let the agent discover skills itself (hint) versus when to paste in only the exact fragment it needs (fusion).

## :clipboard: Before You Start

- You completed [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md).
- You have at least one working [agentic workflow](https://github.github.com/gh-aw/introduction/overview/#what-are-agentic-workflows) you can edit and recompile.
- You can compile workflows with `gh aw compile` from [Using `gh aw compile` to Catch Errors Early](side-quest-07-01-compile-workflow.md).

## Understand skills

A **skill** is a domain-specific knowledge file — `SKILL.md` — stored under `skills/` or `.github/skills/<name>/SKILL.md`. Unlike a one-off prompt tweak, a skill is written once and reused across any workflow that needs the same convention: an issue-labeling rule, a code review checklist, a data schema, or a house style guide.

You can optionally explore [Skills](https://github.github.com/gh-aw/cracktro/#skills) in the interactive presentation (cracktro) to see pinned skills installed before execution and a reviewer selecting and citing the guidance it applies.

Your repository already has skills in `.github/skills/` that power its own tooling. Look at one:

```bash
cat .github/skills/agentic-workflows/SKILL.md
```

Notice the shape: YAML frontmatter with `name` and `description`, followed by plain-language guidance the agent reads and applies.

> :thinking: **Predict:** Think of one convention you keep re-explaining to your agent across workflows — a commit message format, a labeling rule, a checklist. That's a skill candidate.

## Steps

### Install external skills with the [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/#frontmatter-skills-skills) `skills:` key

To pull in a skill maintained elsewhere, add the top-level `skills:` array to your workflow frontmatter. The compiler installs it in the activation job before the agent runs — no manual `gh skill install` step needed:

```yaml
skills:
  # Local development path, installed with --from-local
  - .github/skills/my-skill

  # External skill pinned to a commit SHA
  - owner/repo/skills/some-skill@801dca688564c529fa84f247f64472520d9ebe28
```

External references must be pinned to a full 40-character commit SHA (or an unpinned `owner/repo@` ref, which the compiler warns about). Local paths like `.github/skills/my-skill` are for skills you author and maintain in this repository.

### Write a local [SKILL.md](https://github.github.com/gh-aw/reference/custom-agent-for-aw/)

Pick one narrow convention from your own repository — for example, "how to classify an issue" or "what fields a status report must include." In your AI agent, run:

```prompt
/agentic-workflows create a skill at .github/skills/issue-triage/SKILL.md that
classifies incoming issues as bug, feature, or question, and lists the three
pieces of information a good bug report must include.
```

<details>
<summary>:desktop_computer: Terminal path — write the SKILL.md directly</summary>

Create `.github/skills/issue-triage/SKILL.md`:

```markdown .github/skills/issue-triage/SKILL.md
---
name: issue-triage
description: Classify incoming issues and flag missing bug-report details.
---

# Issue Triage

Classify each issue as `bug`, `feature`, or `question` based on its title and body.

For issues classified as `bug`, confirm the body includes:

- Steps to reproduce
- Expected vs. actual behavior
- Environment details (OS, version, or browser)

If any of these are missing, note which ones in your response.
```

</details>

<!-- cracktro:scene {
  "v": 1,
  "id": "skill-injection-paths",
  "use": "kinetic.diagram",
  "kicker": "Skills",
  "title": {"$heading": true},
  "notes": {
    "summary": "One SKILL.md reaches the agent's prompt in one of three ways: hint, fusion or inline.",
    "say": "Write the convention once, then pick how much of it each workflow pulls into its prompt.",
    "cue": "Start at the skill, step down the three strategies, then light the prompt and the agent."
  },
  "args": {
    "nodes": [
      {"id": "skill", "label": "SKILL.md", "sub": ".github/skills/", "at": [0, 1]},
      {"id": "hint", "label": "Hint", "sub": "agent self-selects", "at": [1, 0]},
      {"id": "fusion", "label": "Fusion", "sub": "one fragment", "at": [1, 1]},
      {"id": "inline", "label": "Inline", "sub": "## skill: block", "at": [1, 2]},
      {"id": "prompt", "label": "Workflow prompt", "sub": "what the agent reads", "at": [2, 1]},
      {"id": "agent", "label": "Agent", "sub": "applies the rule", "at": [3, 1]}
    ],
    "edges": [
      ["skill", "hint"], ["skill", "fusion"], ["skill", "inline"],
      ["hint", "prompt"], ["fusion", "prompt"], ["inline", "prompt"],
      ["prompt", "agent"]
    ],
    "steps": [
      {"node": "skill", "say": "You write the convention once, in a SKILL.md, and any workflow that needs it can reuse it."},
      {"node": "hint", "say": {"$list": {"item": 1}}},
      {"node": "fusion", "say": {"$list": {"item": 2}}},
      {"node": "inline", "say": "Inline — embed the fragment directly in the workflow file under a ## skill: heading. Best when the skill is small and used by one workflow."},
      {"node": ["prompt", "agent"], "say": "Whichever path you pick, the convention lands in the prompt, so the agent applies it without you repeating it in every brief."}
    ]
  }
} -->

### Choose a strategy: hint or fusion

Once a skill exists, decide how your workflow prompt should point to it. There are three strategies:

- **Hint** — let the agent discover and self-select relevant `SKILL.md` files at runtime. Best for broad or growing skill sets when you have a generous context budget.
- **Fusion** — reference only the exact skill fragment the agent needs with a `<!-- gh-skill-fusion: path#anchor -->` comment. Best when the task is narrow and well-defined and you want to keep the prompt compact.
- **Inline** — embed the skill fragment directly in the workflow file under a ``## skill: `name` `` heading. Best when the skill is small and specific to a single workflow.

<picture>
   <source media="(prefers-color-scheme: dark)" srcset="images/29-skill-injection-strategies-dark.svg">
   <source media="(prefers-color-scheme: light)" srcset="images/29-skill-injection-strategies-light.svg">
   <img alt="Diagram showing a SKILL.md file feeding three injection strategies -- hint, fusion, and inline -- each flowing into the workflow prompt the agent reads." src="images/29-skill-injection-strategies-light.svg">
</picture>

> :bulb: **Optional Side Quest:** For the full decision table, code examples for each strategy, and a hands-on practice exercise, see [Skill Injection Strategies — Hint, Fusion, and Inline](side-quest-29-01-skill-injection-strategies.md).

<!-- /cracktro:scene -->

### Wire the skill into a workflow and validate

Add your chosen strategy to a real workflow brief, then compile to confirm the skill installs and the frontmatter is valid:

```bash
gh aw compile
```

Check the compiled `.lock.yml` for the activation step that installs your skill, and confirm no compile warnings mention an unpinned or missing skill reference.

## :white_check_mark: Checkpoint

- [ ] You located an existing `SKILL.md` in this repository and identified its `name` and `description`
- [ ] You wrote a local `SKILL.md` encoding one concrete domain convention
- [ ] You can explain the difference between the hint and fusion strategies, and when to use each
- [ ] You referenced your skill from a workflow (via `skills:`, a hint instruction, or a fusion comment)
- [ ] `gh aw compile` succeeded with no unpinned-skill warnings

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
