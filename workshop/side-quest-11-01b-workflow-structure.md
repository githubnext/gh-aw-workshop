<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Workflow File Structure at a Glance

> _Optional: read this before building Step 11 to understand what you are writing, then return to [Build the Daily Repo Status Workflow](07-your-first-workflow.md)._

## :clipboard: Before You Start

- Keep [Build the Daily Repo Status Workflow](07-your-first-workflow.md) open so you can map each section here to the workflow you build next.

---

An [agentic workflow](https://github.github.com/gh-aw/introduction/overview/) file has two parts:

- **[Frontmatter](https://github.github.com/gh-aw/reference/frontmatter/)** — YAML between `---` fences at the top of the file. This configures how and when the workflow runs.
- **[Markdown body](https://github.github.com/gh-aw/reference/markdown/)** — the agent's task brief, written below the closing `---`. The AI reads this at runtime.

The file ends in `.md` instead of `.yml` because the [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) is only the opening config block — the rest of the file is a Markdown brief that the agent reads at runtime. See the [Classic vs. Agentic comparison in Step 5](05-agentic-workflows-intro.md).

You can optionally explore [Anatomy of a workflow](https://github.github.com/gh-aw/cracktro/#anatomy-of-a-workflow) in the interactive presentation (cracktro).

---

## Frontmatter sections at a glance

The five frontmatter sections you'll build in Step 7:

| Section | Key(s) | What it does |
|---------|--------|--------------|
| Metadata | `emoji`, `description` | Human-readable labels shown in the `gh aw` dashboard and Actions UI. |
| [Triggers](https://github.github.com/gh-aw/reference/triggers/) | `on:` | Tells GitHub Actions when to run — `schedule: daily` plus a manual `workflow_dispatch` button. |
| [Permissions](https://github.github.com/gh-aw/reference/permissions/) | `permissions:` | Declares the minimum GitHub API scopes the workflow may use. |
| [Tools](https://github.github.com/gh-aw/reference/tools/) | `tools:` | Enables the [GitHub MCP](https://github.github.com/gh-aw/reference/tools/#github-tools-github) tool via `gh-proxy`, scoped to the [permissions](https://github.github.com/gh-aw/reference/permissions/) above. |
| Write guardrail | `safe-outputs:` | The only write actions the agent may take — here, one issue comment per run. |

## :pencil2: Try It: Label the Structure

Before you look at the answer, copy this snippet into your editor and add your own labels above each part.

```md
---
emoji: :bar_chart:
description: Daily repository status report
on:
  schedule: daily
  workflow_dispatch: {}
permissions:
  contents: read
  issues: read
tools:
  github:
    mode: gh-proxy
safe-outputs:
  add-comment:
    max: 1
---
Summarize the open issues, recent pull requests, and latest workflow runs.
```

<details>
<summary>Show the section labels</summary>

- `emoji` and `description` = **Metadata**
- `on:` = **Triggers**
- `permissions:` = **Permissions**
- `tools:` = **Tools**
- `safe-outputs:` = **Write guardrail**
- The sentence below the closing `---` = **Markdown body**

</details>

---

## :white_check_mark: Checkpoint

- [ ] You labeled the example snippet and matched all five frontmatter sections.
- [ ] You can point to the `on:` block and explain that it controls when the workflow runs.
- [ ] You can point to `safe-outputs:` and explain that it limits what the agent may write.
- [ ] You can point to the text below the closing `---` and identify it as the Markdown body.
- [ ] You can explain in one sentence why the file ends in `.md` instead of `.yml`.

---

<!-- journey: all -->
Return to [Build the Daily Repo Status Workflow](07-your-first-workflow.md).
<!-- /journey -->


