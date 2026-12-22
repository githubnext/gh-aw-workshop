<!-- page-journey: all -->
<!-- page-adventure: core -->
# Write Your First Agentic Workflow

_Writing your first workflow is the moment theory becomes practice — let's make something real._

## :dart: What You'll Do

You'll use Copilot to create `.github/workflows/daily-report-status.md` — a scheduled workflow that also supports manual dispatch. You'll configure it with [`permissions`](https://github.github.com/gh-aw/reference/permissions/), [`safe-outputs`](https://github.github.com/gh-aw/reference/safe-outputs/), and a task brief, then compile it to produce `daily-report-status.lock.yml`, the file [GitHub Actions](https://github.github.com/gh-aw/guides/github-actions-primer/) runs.

You can optionally explore [Turn Intent to Workflows](https://github.github.com/gh-aw/cracktro/#turn-intent-to-workflow) in the interactive presentation (cracktro) to follow a plain-language request through agent authoring and deterministic compilation.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/07-compile-flow-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/07-compile-flow-light.svg">
  <img alt="Diagram showing how you prompt an agent with the agentic-workflows skill to create daily-report-status.md, which is compiled by gh aw compile into daily-report-status.lock.yml, which GitHub Actions then executes" src="images/07-compile-flow-light.svg">
</picture>

## :clipboard: Before You Start

- Completed [Install the gh-aw CLI Extension](06-install-gh-aw.md)
- The `gh aw` command works in your terminal
- You already ran `gh aw init` and pushed `.github/skills/agentic-workflows/`

**Verify Copilot access and the repository [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) before you begin.**

In the GitHub Copilot app, run `/skills reload` to pick up the skill you installed in Step 6. If you followed the [Codespaces appendix](appendix-codespaces.md), open a new agent chat in your Codespace instead. Send this prompt:

```prompt
Read .github/skills/agentic-workflows/SKILL.md and tell me which guidance file it recommends for creating a workflow.
```

Confirm the reply identifies `create-agentic-workflow.md`. If the skill file is missing, check the repository folder and repeat the initialization in [Step 6](06-install-gh-aw.md).

> [!IMPORTANT]
> If the app cannot start a session or read the skill, do not continue. Check [github.com/settings/copilot](https://github.com/settings/copilot) and your organization's GitHub Copilot app policy. Workflow billing is configured separately in [Step 7d](07d-confirm-model-access.md).

- [ ] Copilot identified the workflow creation guide in my repository skill

<!-- cracktro:scene {
  "v": 1,
  "id": "first-workflow-parts",
  "use": "kinetic.codeToArchitecture",
  "kicker": "Your first workflow",
  "title": {"$heading": true},
  "notes": {
    "summary": "The generated daily-report-status.md maps line by line to what runs: the trigger starts GitHub Actions, permissions and the brief shape the AI agent, and safe-outputs allow one write, a new issue.",
    "say": "Every block in the file the agent wrote configures one part of the run.",
    "cue": "Ask learners which line they would change to run the report weekly."
  },
  "sources": {
    "wf": {"$fence": {"file": ".github/workflows/daily-report-status.md", "comments": false, "blanks": false}}
  },
  "args": {
    "code": {"title": "daily-report-status.md", "src": {"$src": "wf"}},
    "say": {"$para": {"nth": 4}},
    "nodes": [
      {"id": "run", "label": "GitHub Actions", "sub": "daily + manual"},
      {"id": "agent", "label": "AI agent", "sub": "read-only"},
      {"id": "issue", "label": "New issue", "sub": "create-issue"}
    ],
    "edges": [["run", "agent"], ["agent", "issue"]],
    "steps": [
      {"lines": {"$lines": {"in": "wf", "match": "^on:", "through": "workflow_dispatch"}}, "node": "run",
       "say": "The schedule and workflow_dispatch tell GitHub Actions when to start the run."},
      {"lines": {"$lines": {"in": "wf", "match": "^permissions:", "through": "copilot-requests"}}, "node": "agent",
       "say": "Permissions keep the agent read-only, plus copilot-requests to call the model."},
      {"lines": {"$lines": {"in": "wf", "match": "^safe-outputs:", "through": "create-issue"}}, "node": "issue",
       "say": "create-issue is the only write the agent may make."},
      {"lines": {"$lines": {"in": "wf", "match": "^Generate"}}, "node": "agent",
       "say": "The brief below the second dashes is what the agent reads and acts on."}
    ]
  }
} -->
## Create your first workflow

> [!NOTE]
> Use the **GitHub Copilot app** to author workflow files. The app's agent is your coding assistant; each agentic workflow runs separately in GitHub Actions, where its engine, permissions, and billing are configured in the workflow.

In your GitHub Copilot app session for the practice repository, send this prompt:

```prompt
Use the `agentic-workflows` skill to create a daily-report-status workflow with:
- name: Daily Report Status
- triggers: daily schedule and workflow_dispatch
- permissions: contents read, issues read, copilot-requests write
- safe-outputs: create-issue
- task brief: "Generate an activity report in a new issue."
Compile it after creating it.
```

Review the agent's edit, then continue. Prefer this path over hand-editing each line.

> [!TIP]
> Not sure how to phrase a prompt for a workflow of your own? The [gh-aw wizard](https://githubnext.github.io/gh-aw-wizard/) asks a few questions and generates a ready-to-paste prompt you can send to your agent.

**What the agent created** — the generated file should look roughly like this:

```markdown .github/workflows/daily-report-status.md
---
name: Daily Report Status
on:
  schedule: daily             # compiled to a daily GitHub Actions cron schedule
  workflow_dispatch: {}       # also allows manual runs
permissions:
  contents: read
  issues: read
  copilot-requests: write     # required to call the AI model
safe-outputs:
  create-issue:               # the only write action the agent may perform
---

Generate an activity report for this repository and post it as a new issue.
```

The **[frontmatter](https://github.github.com/gh-aw/reference/frontmatter/)** tells GitHub Actions when to run, what permissions the agent has, and which write action it may use (`create-issue`). The **task brief** below the second `---` is what the AI agent reads and acts on.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/07a-workflow-dispatch-trigger-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/07a-workflow-dispatch-trigger-light.svg">
  <img alt="How workflow_dispatch works: author the .md file, compile to a lock.yml, push to GitHub, then click Run workflow in the Actions tab to trigger the agent" src="images/07a-workflow-dispatch-trigger-light.svg">
</picture>

If you hit a compile error, use [Side Quest: Using `gh aw compile` to Catch Errors Early](side-quest-07-01-compile-workflow.md).

<!-- /cracktro:scene -->

## Validate, then commit and push

Run:

```bash
gh aw compile
```

Optional while editing: `gh aw compile --watch`.

Then commit and push:

```bash
git add .
git commit -m "Add daily-report-status agentic workflow"
git push
```

For follow-up edits, keep using an agent with the `agentic-workflows` skill and avoid manual workflow editing unless you are debugging a specific line-level issue.

## :white_check_mark: Checkpoint

- [ ] I confirmed Copilot can read the repository skill
- [ ] `.github/workflows/daily-report-status.md` exists and contains an `on: schedule:` trigger in the [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/)
- [ ] The file includes `permissions` with `copilot-requests: write`
- [ ] `gh aw compile` exits with no errors and produces `daily-report-status.lock.yml`
- [ ] Both `daily-report-status.md` and `daily-report-status.lock.yml` are committed and pushed to `main`
- [ ] The workflow appears in the **Actions** tab of your repository under "Daily Report Status"
- [ ] You are ready to choose the workflow's billing and authentication method

<!-- journey: all -->
**Next:** [Configure Copilot Access for Agentic Workflows](07d-confirm-model-access.md)
<!-- /journey -->
