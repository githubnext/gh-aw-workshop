<!-- page-journey: all -->
<!-- page-adventure: core -->
# Run and Watch Your Workflow

_Watching an agent work in real time makes the workflow feel concrete._

## :dart: What You'll Do

You'll trigger the `daily-report-status` workflow from Step 7, watch it start in the **Actions** tab, and confirm it finishes successfully.

## :clipboard: Before You Start

- Completed [Configure Copilot Access for Agentic Workflows](07d-confirm-model-access.md)
- `daily-report-status.md` and `daily-report-status.lock.yml` are committed to `.github/workflows/` on `main`
- Your practice repository has at least one open issue (create one in the **Issues** tab if not)

## Pre-flight check

A stale or missing [lock file](https://github.github.com/gh-aw/reference/glossary/#workflow-lock-file-lockyml) is the leading cause of `model-access-not-configured` failures at this step. Run these checks before triggering the workflow — each takes less than a minute.

**Lock file is present and current.** Open `.github/workflows/` in your repository on GitHub and confirm both files are there:

- `daily-report-status.md` (source)
- `daily-report-status.lock.yml` (the [compiled](https://github.github.com/gh-aw/reference/compilation-process/#overview) lock file)

If either file is missing, return to [Step 7](07-your-first-workflow.md) to complete the workflow creation steps. If the lock file is present but you are unsure it is current, recompile and push before continuing:

```bash
gh aw compile
git add .
git commit -m "chore: sync lock file" && git push
```

**[Billing](https://github.github.com/gh-aw/reference/billing/) configuration matches the lock file.** Open `daily-report-status.lock.yml` (or `daily-report-status.md`) and confirm the `permissions:` block matches the billing path you chose in Step 7d:

| Billing path | `copilot-requests: write` present |
|---|---|
| Organization centralized billing | Yes |
| Personal billing | No — and `COPILOT_GITHUB_TOKEN` is set in **Settings → Secrets → Actions** |

Any mismatch means returning to [Configure Copilot Access for Agentic Workflows](07d-confirm-model-access.md) to fix the configuration and recompile.

<!-- cracktro:scene {
  "v": 1,
  "id": "first-run-live",
  "use": "kinetic.scene",
  "kicker": "One run, live",
  "title": {"$heading": true},
  "notes": {
    "summary": {"$para": {"nth": 6}},
    "say": "One click starts the run; the live log shows the agent at work; a green check and an updated issue confirm it worked.",
    "cue": "Follow the run through each state while the log fills in."
  },
  "args": {
    "layout": {"cols": [{"stack": ["flow", "log"], "sizes": [1, 1]}]},
    "panels": {
      "flow": {
        "kind": "diagram",
        "title": "Run lifecycle",
        "nodes": [
          {"id": "trigger", "label": "Run workflow", "sub": "Actions tab", "at": [0, 0.5]},
          {"id": "queued", "label": "Queued", "sub": "awaits a runner", "at": [1, 0.5]},
          {"id": "running", "label": "Running", "sub": "live log", "at": [2, 0.5]},
          {"id": "success", "label": "Success", "sub": "green check", "at": [3, 0]},
          {"id": "failure", "label": "Failure", "sub": "back to 7d", "at": [3, 1]},
          {"id": "issue", "label": "Issue", "sub": "agent output", "at": [4, 0]}
        ],
        "edges": [["trigger", "queued"], ["queued", "running"], ["running", "success"], ["running", "failure"], ["success", "issue"]],
        "show": []
      },
      "log": {
        "kind": "trace",
        "title": "Live log",
        "items": [
          {"t": "", "kind": "info", "text": "Run queued on main"},
          {"t": "", "kind": "agent", "text": "Agent reads the brief and plans"},
          {"t": "", "kind": "tool", "text": "Agent calls tools to gather data"},
          {"t": "", "kind": "err", "text": "Model-access error: check billing in Step 7d"},
          {"t": "", "kind": "ok", "text": "Run finished with a green check"},
          {"t": "", "kind": "ok", "text": "Safe output updates an issue"}
        ],
        "show": "none"
      }
    },
    "beats": [
      {
        "flow": {"show": ["trigger"], "lit": ["trigger"]},
        "say": {"$para": {"nth": 3}}
      },
      {
        "flow": {"show": ["trigger", "queued"], "lit": ["queued"]},
        "log": {"show": "1", "focus": "1"},
        "transfer": [{"from": "flow:trigger", "to": "flow:queued", "text": "dispatch"}],
        "say": "The run joins the queue on the default branch until a runner picks it up."
      },
      {
        "flow": {"show": ["trigger", "queued", "running"], "lit": ["running"]},
        "log": {"show": "1-3", "focus": "2-3"},
        "say": {"$para": {"nth": 8}}
      },
      {
        "flow": {"show": ["trigger", "queued", "running", "failure"], "lit": ["failure"]},
        "log": {"show": "2-4", "focus": "4"},
        "say": {"$para": {"nth": 5}}
      },
      {
        "flow": {"show": ["trigger", "queued", "running", "failure", "success", "issue"], "lit": ["success", "issue"]},
        "log": {"show": "3,5-6", "focus": "5-6"},
        "transfer": [{"from": "flow:success", "to": "flow:issue", "text": "issue"}],
        "say": {"$para": {"nth": 9}}
      }
    ]
  }
} -->
## Run the workflow

Start from the Actions tab because it works for every learner, even if your terminal token does not have permission to trigger workflows.

If you prefer the terminal, you can use [`gh aw run daily-report-status`](https://github.github.com/gh-aw/setup/cli/#run) as an advanced option. If the command fails because your GitHub CLI token lacks permission to trigger workflows, use the Actions tab instead. [Side Quest: Fix Codespaces `actions:write` Errors](side-quest-08-01-codespaces-actions-write.md) covers the Codespaces-specific version of this issue.

### Before you click Run

- [ ] I completed [Configure Copilot Access for Agentic Workflows](07d-confirm-model-access.md) and my chosen billing method (organization centralized billing or `COPILOT_GITHUB_TOKEN`) is active
- [ ] **Daily Report Status** appears in the **Actions** sidebar
- [ ] I have at least one open issue in my practice repository

### Trigger the workflow via GitHub Actions UI

Open your practice repository in GitHub and click **Actions** in the top navigation. In the left sidebar, select **Daily Report Status**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08-actions-tab-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08-actions-tab-light.svg">
  <img alt="Actions tab showing where to find Daily Report Status in the workflow list" src="images/08-actions-tab-light.svg">
</picture>

Click **Run workflow**, keep the default branch selected, and click the green **Run workflow** button. If **Daily Report Status** is missing, refresh the page, confirm both workflow files are on `main`, and run `gh aw compile` in your prepared terminal to check for compile errors.

If the run fails immediately with a model-access or authentication error, return to [Step 7d](07d-confirm-model-access.md) and confirm the selected billing method matches the workflow.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08-run-workflow-button-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08-run-workflow-button-light.svg">
  <img alt="Workflow sidebar with the Run workflow button highlighted" src="images/08-run-workflow-button-light.svg">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08-run-workflow-confirm-dropdown-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08-run-workflow-confirm-dropdown-light.svg">
  <img alt="Run workflow confirmation dropdown showing branch selection and final Run workflow button" src="images/08-run-workflow-confirm-dropdown-light.svg">
</picture>

### Watch the run start

The diagram below shows the full lifecycle of a workflow run, from the moment you click **Run workflow** through to the agent updating your repository.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08-run-lifecycle-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08-run-lifecycle-light.svg">
  <img alt="Workflow run lifecycle: from manual dispatch through queued, running, and finished states, ending with the agent updating a repository issue" src="images/08-run-lifecycle-light.svg">
</picture>

After a few seconds, a new run appears with a yellow spinning icon. Click the run, then click the job name to open the live log.

You do not need to decode every line yet. For now, just confirm that the workflow is active and the log is updating as the agent plans and uses tools.

### Confirm the run finished

Wait for the run to turn green with a :white_check_mark:. Then open the **Issues** tab in your repository and confirm that the agent updated an issue or created a new one.

<!-- /cracktro:scene -->
## :white_check_mark: Checkpoint

- [ ] The **Daily Report Status** workflow appears in the **Actions** tab
- [ ] I triggered a manual run from the GitHub UI
- [ ] I opened the live log while the run was active
- [ ] The run completed with a green :white_check_mark:

<!-- journey: all -->
**Next:** [Interpret Your First Run](08b-interpret-your-run.md)
<!-- /journey -->
