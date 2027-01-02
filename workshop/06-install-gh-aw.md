<!-- page-journey: all -->
<!-- page-adventure: core -->
# Install the gh-aw CLI Extension

`gh-aw` is the CLI extension that compiles your [agentic workflow](https://github.github.com/gh-aw/introduction/overview/) Markdown files and triggers runs from your terminal.

> [!NOTE]
> Using your own machine instead? Take the optional [Install `gh-aw` in a Local Terminal side quest](side-quest-06-04-install-local.md).

## :dart: What You'll Do

You'll verify the `gh` CLI is authenticated, install the `gh-aw` extension, and run one quick diagnostic to confirm your local environment is ready for [agentic workflow](https://github.github.com/gh-aw/introduction/overview/) setup.

## :clipboard: Before You Start

- You've completed [What Are Agentic Workflows?](05-agentic-workflows-intro.md)
- Your terminal is at the root of the practice repository you opened in the [GitHub Copilot app](02a-setup-copilot-app.md) or the [Codespaces appendix](appendix-codespaces.md)

Run this to confirm `gh` is authenticated before continuing:

```bash
gh auth status
```

Expected output: `Logged in to github.com as <your-username>`. If you see an error, return to [Set Up the GitHub Copilot App](02a-setup-copilot-app.md#verify-the-command-line-tools).

## Install from terminal

Check whether `gh-aw` is already installed, then install or update accordingly:

```bash
gh aw --version
```

- **Version shown?** Update the extension: `gh extension upgrade github/gh-aw`
- **Command not found?** Install using the install script:

```bash
curl -sL https://raw.githubusercontent.com/github/gh-aw/main/install-gh-aw.sh | bash
gh aw --version
```

You should see output like `gh-aw version 0.81.6`.

> [!NOTE]
> If the install script cannot access GitHub, try `gh extension install github/gh-aw`. Some organization-owned Codespaces scope the GitHub token to the organization and cannot access the extension marketplace; the install script is the reliable path there.

Need more help? See [Side Quest: Install gh-aw Troubleshooting](side-quest-06-01-install-troubleshooting.md).

## Run a quick diagnostic

```bash
gh aw doctor
```

This verifies your GitHub CLI authentication using the same setup checks `gh-aw` expects before later authoring and compile steps.

Expected result: a success message confirming GitHub CLI authentication. If it fails, use [Side Quest: Install gh-aw Troubleshooting](side-quest-06-01-install-troubleshooting.md), then rerun `gh aw doctor`.

<!-- cracktro:scene {
  "v": 1,
  "id": "init-skills-run",
  "use": "kinetic.codeToExecution",
  "kicker": "Ready to author",
  "title": {"$heading": true},
  "notes": {
    "summary": "gh aw init writes the skill, agent and MCP files that Copilot uses to author workflows; committing and pushing puts them in the repository.",
    "say": "This is the last setup step before learners write their first workflow.",
    "cue": "Ask learners to run git status after gh aw init and name one new file."
  },
  "sources": {
    "init": {"$fence": {"lang": "bash"}}
  },
  "args": {
    "code": {"title": "terminal", "src": {"$src": "init"}},
    "say": {"$para": true},
    "stages": [
      {"id": "init", "label": "Generate", "at": [0, 0]},
      {"id": "commit", "label": "Commit", "at": [1, 0]},
      {"id": "push", "label": "Push", "at": [2, 0]}
    ],
    "edges": [["init", "commit"], ["commit", "push"]],
    "events": "What changes",
    "sizes": [1, 1],
    "steps": [
      {"lines": {"$lines": {"in": "init", "match": "^gh aw init"}}, "stage": "init",
       "event": {"t": "", "kind": "tool", "text": "Skills, agent, mcp.json added"},
       "say": "gh aw init writes the files Copilot reads when it authors a workflow."},
      {"lines": {"$lines": {"in": "init", "match": "^git add", "through": "^git commit"}}, "stage": "commit",
       "event": {"t": "", "kind": "info", "text": "New files committed"},
       "say": "Stage and commit them like any other change."},
      {"lines": {"$lines": {"in": "init", "match": "^git push"}}, "stage": "push",
       "event": {"t": "", "kind": "ok", "text": "Skills live in your repository"},
       "say": "Push, and the skills are in your repository before your first workflow."}
    ]
  }
} -->
## Initialize [agentic workflow](https://github.github.com/gh-aw/introduction/overview/) skills

Before you author your first workflow, initialize and push the generated [skill files](https://github.github.com/gh-aw/reference/glossary/#skill-files):

```bash
gh aw init
git add .
git commit -m "Initialize agentic workflow skills"
git push
```

This creates several files needed for agentic workflow authoring:
`.github/skills/agentic-workflows/SKILL.md`,
`.github/skills/agentic-workflow-designer/SKILL.md`,
`.github/agents/agentic-workflows.md`, `.github/mcp.json`,
`.github/workflows/copilot-setup-steps.yml`, and `.vscode/settings.json`.

<!-- /cracktro:scene -->

## :running_man: Try It

Run `gh aw --help` and scan the list of sub-commands.

Which one sub-command do you expect to use in Step 7 when you create and run your first workflow?

Want to understand how Copilot authenticates with your workflow?
:arrow_right: **[Side Quest: Configure GitHub Copilot for Agentic Workflows](side-quest-06-03-copilot-token.md)**

## :white_check_mark: Checkpoint

- [ ] `gh aw --version` prints a version number
- [ ] `gh aw doctor` reports a successful GitHub CLI authentication check
- [ ] The `gh aw init` skill files are committed and pushed to your practice repository
- [ ] You can find `.github/skills/agentic-workflows/SKILL.md` in your practice repository on GitHub.com

<!-- journey: all -->
**Next:** [Write Your First Agentic Workflow](07-your-first-workflow.md)
<!-- /journey -->
