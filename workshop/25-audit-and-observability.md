<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Audit and Monitor Your Agentic Workflows

> _Knowing what your agent did — and proving it — is what turns a useful automation into a trustworthy one._

<!-- cracktro:scene {
  "v": 1,
  "id": "audit-artifact-flow",
  "use": "kinetic.diagram",
  "kicker": "Observability",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "Every run leaves artifacts behind. Two commands read them: logs for the trend, audit for one run.",
    "cue": "Walk left to right, then drop to the audit row and hand the report to the agent."
  },
  "args": {
    "nodes": [
      {"id": "run", "label": "Workflow run", "sub": "GitHub Actions", "at": [0, 0.5]},
      {"id": "artifacts", "label": "Artifacts", "sub": ".github/aw/logs/", "at": [1, 0.5]},
      {"id": "logs", "label": "gh aw logs", "sub": "summary table", "at": [2, 0]},
      {"id": "audit", "label": "gh aw audit", "sub": "Markdown report", "at": [2, 1]},
      {"id": "agent", "label": "Debug with an agent", "sub": "/agentic-workflows", "at": [3, 1]}
    ],
    "edges": [["run", "artifacts"], ["artifacts", "logs"], ["artifacts", "audit"], ["audit", "agent"]],
    "steps": [
      {"node": "run", "say": "Every agentic workflow run uploads its artifacts automatically, with nothing to add to your workflow."},
      {"node": "artifacts", "say": {"$para": {"nth": 17}}},
      {"node": "logs", "say": {"$para": {"nth": 4}}},
      {"node": "audit", "say": {"$para": {"nth": 11}}},
      {"node": "agent", "say": "Paste the report into the /agentic-workflows skill, ask why AIC ran high, and let it suggest and compile a fix."}
    ]
  }
} -->

## :dart: What You'll Do

Use `gh aw logs` and `gh aw audit` to review the built-in [artifacts](https://github.github.com/gh-aw/reference/artifacts/) that every agentic workflow run produces, understand [token usage](https://github.github.com/gh-aw/reference/cost-management/#monitoring-costs-with-gh-aw-logs), and [debug](https://github.github.com/gh-aw/troubleshooting/debugging/) unexpected behavior. By the end you know where to look when a run behaves unexpectedly or when a compliance review asks what the agent did.

You can optionally explore [Audit & Optimize](https://github.github.com/gh-aw/cracktro/#audit-and-optimize) in the interactive presentation (cracktro) to follow an illustrative health agent auditing and tuning a failing or costly workflow.

## :clipboard: Before You Start

- Your workflow runs successfully (see [Refine, Test, and Improve Your Workflow](09-agentic-editing.md)).
- `gh aw` is installed and authenticated (see [Install the gh-aw CLI Extension](06-install-gh-aw.md)).

## Steps

The diagram below shows how artifacts flow from a workflow run through the two audit commands to their outputs.

<picture>
   <source media="(prefers-color-scheme: dark)" srcset="images/25-audit-lifecycle-dark.svg">
   <source media="(prefers-color-scheme: light)" srcset="images/25-audit-lifecycle-light.svg">
   <img alt="Audit artifacts lifecycle: a workflow run produces artifacts that gh aw logs and gh aw audit consume to generate summaries and compliance reports" src="images/25-audit-lifecycle-light.svg">
</picture>

### Review recent runs with [gh aw logs](https://github.github.com/gh-aw/reference/audit/#gh-aw-logs---format)

`gh aw logs` downloads artifacts from your workflow's recent runs and prints a summary table showing duration, token usage, and cost in [AI Credits (AIC)](https://github.github.com/gh-aw/reference/cost-management/#ai-credits-aic).

Run it from inside your repository:

```bash
gh aw logs <your-workflow-id>
```

Replace `<your-workflow-id>` with the basename of your workflow file (for example, `daily-status` for `daily-status.md`).

The summary table shows one row per run. Key columns:

| Column | What it tells you |
|---|---|
| AIC | Total AI Credits consumed by the agent |
| Model | The AI model that ran the agent |
| Conclusion | Whether the run succeeded |

To download all artifacts for further inspection, add `--artifacts all`:

```bash
gh aw logs <your-workflow-id> --artifacts all
```

Downloaded files land in `.github/aw/logs/<run-id>/` by default.

### Audit a specific run with [gh aw audit](https://github.github.com/gh-aw/reference/audit/#gh-aw-audit)

When you need a deeper look at one run — for debugging or compliance evidence — use `gh aw audit` with the run ID or URL from the Actions tab (both numeric IDs and full GitHub Actions URLs are accepted):

```bash
gh aw audit <run-id>
```

This downloads all artifacts for that run and generates a concise Markdown report covering run metadata, AIC, and any flagged issues.

To also parse the raw agent and firewall logs into readable Markdown, add `--parse`:

```bash
gh aw audit <run-id> --parse
```

For a full breakdown of report contents and artifact files, see [Side Quest: Audit Reference](side-quest-25-01-audit-reference.md).

### Debug with an agent

Once you have an audit report, bring it to your AI agent with the **`/agentic-workflows` [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows)** and describe what puzzled you:

```prompt
/agentic-workflows Here is my audit report. The agent called github.list_issues
three times and AIC was higher than expected. Help me understand why and
suggest how to reduce it.

<paste report here>
```

The skill understands agentic workflow [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) and [safe-output](https://github.github.com/gh-aw/reference/safe-outputs/) rules. It can suggest a more efficient prompt, validate your changes, or walk you through a fix — all without leaving the chat. Ask the agent to make edits directly so it can run `gh aw compile` to validate before committing.

### Browse artifacts in the GitHub UI

Every artifact is also available in the browser without the CLI:

1. Go to the **Actions** tab in your repository.
2. Click a completed workflow run.
3. Scroll to the **Artifacts** section and download the archive you need.

### Retention policy

GitHub retains artifacts for **90 days** by default. Ask your GitHub administrator whether a policy overrides this and whether you need to copy artifacts to external storage for longer-term audit requirements.

> [!NOTE]
> Retention defaults may differ on GitHub Enterprise Server. Check with your admin before relying on the default 90-day window.

## :white_check_mark: Checkpoint

- [ ] You ran `gh aw logs <your-workflow-id>` and read the AIC summary for your workflow
- [ ] You ran `gh aw audit <run-id>` and reviewed the generated report
- [ ] You brought an audit report to your AI agent with the `/agentic-workflows` skill and got actionable feedback
- [ ] You can browse artifacts in the GitHub Actions UI
- [ ] You know your organisation's artifact retention policy (or know who to ask)

<!-- journey: all -->
**Next:** [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md)
<!-- /journey -->

