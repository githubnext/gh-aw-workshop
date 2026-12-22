<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Connect a Live Data Source to Your Workflow

> _Workflows become truly powerful when they act on real, up-to-the-minute data — not just canned prompts._

## :dart: What You'll Do

You'll extend your daily-status workflow to fetch open issues from your repository using the [GitHub CLI](side-quest-01-04-conceptual-screenshots.md#github-cli-gh), then inject that data into your AI prompt. By the end, your summary will include an overview of outstanding issues alongside the commit activity.

## :clipboard: Before You Start

- You have installed the `gh-aw` extension in [Install the `gh-aw` CLI Extension](06-install-gh-aw.md).
- You have a working daily-status workflow from [Build: Daily Repo Status Workflow](07-your-first-workflow.md).
- You're comfortable running and iterating on workflows from [Refine, Test, and Improve Your Workflow](09-agentic-editing.md).

## Steps

<!-- cracktro:scene {
  "v": 1,
  "id": "data-handoff",
  "use": "kinetic.scene",
  "kicker": "Live data",
  "title": "Facts first, then the prompt",
  "notes": {
    "summary": {"$para": true},
    "say": {"$para": {"nth": 2}},
    "cue": "Fill both outputs, carry each one into the prompt, then hand the resolved text to the agent."
  },
  "sources": {
    "recent": {"$fence": {"file": ".github/workflows/daily-status.md", "nth": 1, "slice": {"from": "^  id: recent", "through": "echo \"EOF\""}, "comments": false}},
    "issues": {"$fence": {"file": ".github/workflows/daily-status.md", "nth": 2, "slice": {"from": "ISSUE_LIST=", "through": "open_issues_count="}, "comments": false}},
    "prompt": {"$fence": {"file": ".github/workflows/daily-status.md", "nth": 3, "slice": {"from": "^Summarise", "through": "^Highlight"}, "blanks": false}}
  },
  "args": {
    "layout": {"cols": ["code", "flow"], "sizes": [1, 1]},
    "panels": {
      "code": {"kind": "code", "title": "daily-status.md", "src": {"$src": "recent"}},
      "flow": {
        "kind": "diagram",
        "title": "Each run",
        "nodes": [
          {"id": "recent", "label": "Commits", "sub": "id: recent", "at": [0, 0]},
          {"id": "issues", "label": "Issues", "sub": "id: issues", "at": [0, 1]},
          {"id": "prompt", "label": "Prompt", "sub": "plain text", "at": [1, 0.5]},
          {"id": "agent", "label": "Agent", "sub": "summary", "at": [2, 0.5]}
        ],
        "edges": [["recent", "prompt"], ["issues", "prompt"], ["prompt", "agent"]],
        "show": []
      }
    },
    "beats": [
      {
        "code": {"focus": {"$lines": {"in": "recent", "match": "commit_log<<EOF", "through": "echo \"EOF\""}}},
        "flow": {"show": ["recent"], "lit": ["recent"]},
        "links": [{"from": "code:/commit_log<<EOF/", "to": "flow:recent"}],
        "say": "The first step runs git log and saves the last day's commits as commit_log."
      },
      {
        "code": {"src": {"$src": "issues"}, "focus": {"$lines": {"in": "issues", "match": "open_issues<<EOF", "through": "open_issues_count="}}},
        "flow": {"show": ["recent", "issues"], "lit": ["issues"]},
        "links": [{"from": "code:/echo \"\\$ISSUE_LIST\"/", "to": "flow:issues"}],
        "say": "The second step asks the GitHub CLI for open issues and saves the list and the count."
      },
      {
        "code": {"src": {"$src": "prompt"}, "focus": {"$lines": {"in": "prompt", "match": "steps\\.recent"}}},
        "flow": {"show": ["recent", "issues", "prompt"], "lit": ["prompt"]},
        "links": [{"from": "code:/steps\\.recent/", "to": "flow:recent"}],
        "transfer": [{"from": "flow:recent", "to": "flow:prompt", "text": "commit_log"}],
        "say": "In the prompt, a steps expression pulls commit_log out of the first step."
      },
      {
        "code": {"focus": {"$lines": {"in": "prompt", "match": "open_issues_count", "through": "outputs\\.open_issues }}"}}},
        "flow": {"lit": ["issues", "prompt"]},
        "links": [],
        "transfer": [{"from": "flow:issues", "to": "flow:prompt", "text": "open_issues"}],
        "say": "Two more expressions pull in the issue count and the issue list."
      },
      {
        "code": {"focus": {"$lines": {"in": "prompt", "match": "^Write", "through": "^Highlight"}}},
        "flow": {"show": ["recent", "issues", "prompt", "agent"], "lit": ["agent"]},
        "links": [],
        "transfer": [{"from": "flow:prompt", "to": "flow:agent", "text": "plain text"}],
        "say": {"$para": {"nth": 14}}
      }
    ]
  }
} -->

### Understand the data-flow pattern

[gh-aw workflows](https://github.github.com/gh-aw/introduction/overview/) run inside [GitHub Actions](https://github.github.com/gh-aw/guides/github-actions-primer/), so your workflow can fetch live repository data before the AI writes anything. In this step, use shell steps to collect data and a later prompt section to turn that data into a summary.

Think of it as a handoff. First, the workflow gathers facts in a predictable way. Then, the prompt reads those saved results and asks the AI to explain what matters.

<picture>
   <source media="(prefers-color-scheme: dark)" srcset="images/16-step-agent-flow-dark.svg">
   <source media="(prefers-color-scheme: light)" srcset="images/16-step-agent-flow-light.svg">
   <img alt="Diagram showing how deterministic shell steps fetch live data, pass outputs to the AI prompt via $GITHUB_OUTPUT, and the agent produces a summary report" src="images/16-step-agent-flow-light.svg">
</picture>

> [!TIP]
> If step outputs, here-document syntax, or the scripted versus agentic split are new to you, skim [Side Quest: Passing Data Between Steps with $GITHUB_OUTPUT](side-quest-16-01-github-output.md) and [Side Quest: Deterministic vs Agentic Data Ops](side-quest-16-04-deterministic-vs-agentic-data-ops.md).

### Fetch commit history

In your GitHub Copilot app session for the practice repository, ask:

```prompt
Use the `agentic-workflows` skill to update .github/workflows/daily-status.md with two shell steps
that fetch (1) the recent commit log from the last 24 hours with step id `recent`
and (2) all open issues with step id `issues`, and update the AI prompt to inject
those step outputs into the summary.
```

The [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) adds both steps and updates the task brief. Review the diff before committing.

<details>
<summary>:pencil2: Manual edit path</summary>

Open `.github/workflows/daily-status.md` and add two steps to the `steps:` block in the [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/).

First, fetch the recent commit log, then fetch open issues (see the YAML reference blocks below). After adding both steps, run `gh aw compile` and push.

</details>

Here is what the first step looks like — the skill will add this for you:

First, fetch the recent commit log:

```markdown .github/workflows/daily-status.md
- name: Fetch recent commits
  id: recent          # step ID — referenced as steps.recent.outputs.…
  run: |
    # Lists commits from the last 24 hours (max 10), format: "<hash> <subject>"
    COMMIT_LOG=$(git log --oneline --since="24 hours ago" --format="%h %s" | head -10)
    # <<EOF writes a multi-line value to $GITHUB_OUTPUT
    echo "commit_log<<EOF" >> $GITHUB_OUTPUT
    echo "$COMMIT_LOG" >> $GITHUB_OUTPUT
    echo "EOF" >> $GITHUB_OUTPUT
```

:thinking: Pause and predict: What will the `commit_log` output contain if no commits were made in the last 24 hours? Form your prediction now and verify it after you trigger a run.

### Fetch open issues

Next, add a step to fetch open issues:

```markdown .github/workflows/daily-status.md
- name: Fetch open issues
  id: issues          # step ID — referenced as steps.issues.outputs.…
  run: |
    # Fetch the 10 most recent open issues, formatted as "#42 Fix the bug"
    ISSUE_LIST=$(gh issue list --state open --limit 10 \
      --json number,title \
      --jq '.[] | "#\(.number) \(.title)"')
    # Count all open issues
    ISSUE_COUNT=$(gh issue list --state open --json number --jq 'length')
    echo "open_issues<<EOF" >> $GITHUB_OUTPUT
    echo "$ISSUE_LIST" >> $GITHUB_OUTPUT
    echo "EOF" >> $GITHUB_OUTPUT
    echo "open_issues_count=$ISSUE_COUNT" >> $GITHUB_OUTPUT
  env:
    GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}  # provided automatically — no setup needed
```

:pencil2: Try it: Run `gh issue list --state open --json number --jq 'length'` in your terminal and note the count. After you trigger a workflow run, check whether the workflow reports the same total.

:thinking: Pause and predict: What will the AI receive if the issue list is empty? Will the prompt still produce a useful output?

### Inject data into your AI prompt

The AI prompt lives in the Markdown body after the frontmatter. Update that section so it uses the step outputs:

```markdown .github/workflows/daily-status.md
---
# … your existing frontmatter with the two new steps …
---

Summarise recent activity in this repository.

Recent commits (last 24 hours):
${{ steps.recent.outputs.commit_log }}

Open issues (${{ steps.issues.outputs.open_issues_count }} total):
${{ steps.issues.outputs.open_issues }}

Write a concise, friendly update — two short paragraphs.
Highlight anything that looks urgent in the issue list.
```

GitHub resolves the step-output [expressions](https://github.github.com/gh-aw/reference/templating/#github-actions-expressions) before the AI sees the prompt, so the model receives plain text instead of workflow syntax.

You can optionally explore [Move repeated fetches into steps](https://github.github.com/gh-aw/cracktro/#deterministic-ops) in the interactive presentation (cracktro).

:thinking: Pause and predict: If the `commit_log` output is empty, does the prompt still make sense to the AI? What one-line change would make the instruction more robust?

:pencil2: Try it: Change `"two short paragraphs"` to `"one bullet list per topic"` and re-run. Notice how the output format shifts.

<!-- /cracktro:scene -->

### [Compile](https://github.github.com/gh-aw/reference/compilation-process/), push, and test

The `/agentic-workflows` skill recompiles the [lock file](https://github.github.com/gh-aw/reference/glossary/#workflow-lock-file-lockyml) automatically. If you edited the workflow manually, run `gh aw compile` first, then push:

```bash
git add .
git commit -m "feat: inject open issues into daily summary prompt"
git push
```

Open the **Actions** tab and verify the new steps appear and the AI summary mentions both commits and issues.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/16-data-source-run-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/16-data-source-run-light.svg">
  <img alt="Actions run showing the fetch-issues step and updated summary" src="images/16-data-source-run-light.svg">
</picture>

> [!TIP]
> If your repository has no open issues, the AI will say so — that's expected. Create a test issue to see the integration in action.

### Try other data sources

Once you're comfortable with this pattern, the same technique works for:

| Data | Command |
|------|---------|
| Open pull requests | `gh pr list --state open` |
| Recent releases | `gh release list --limit 5` |
| Failed workflow runs | `gh run list --status failure --limit 5` |
| Repository stats | `gh api repos/:owner/:repo` |

## :white_check_mark: Checkpoint

- [ ] Your workflow has a recent-commits step with `id: recent`
- [ ] Your workflow has an open-issues step with `id: issues`
- [ ] Your AI prompt uses both saved outputs
- [ ] Both `.github/workflows/daily-status.md` and `.github/workflows/daily-status.lock.yml` are compiled, committed, and pushed
- [ ] A manual run completes and the summary mentions both commits and open issues
- [ ] You can explain how the workflow passes fetched data into the prompt
- [ ] You can describe what happens if the recent commit output is empty and how your prompt handles it

<!-- journey: all -->
**Next:** [Give Your Agent More Tools with MCP](17-add-mcp-tools.md)
<!-- /journey -->

> [!TIP]
> <details>
> <summary>Security reading: token exfiltration and long-lived credential risks</summary>
>
> Now that your workflow reads live repository data, you're exposing a surface that attackers can try to exploit:
>
> - **Token exfiltration**: learn how crafted issue or PR content can attempt to leak your `GITHUB_TOKEN` — and how gh-aw stops it — in [Side Quest: Token and Secret Exfiltration in Agentic Workflows](side-quest-16-03-token-exfiltration.md).
> - **Long-lived credential risks**: if your workflow ever needs a personal access token (PAT), read [Side Quest: Long-Lived Credential Risks in Agentic Workflows](side-quest-16-05-long-lived-credentials.md) to understand why PATs create a larger attack surface and how [`permissions:`](https://github.github.com/gh-aw/reference/permissions/) minimization and `network.allowed` contain the blast radius.
>
> </details>
