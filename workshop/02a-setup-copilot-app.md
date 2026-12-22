<!-- page-journey: all -->
<!-- page-adventure: setup -->
# Set Up the GitHub Copilot App

<!-- cracktro:scene {
  "v": 1,
  "id": "app-practice-repo",
  "use": "kinetic.diagram",
  "kicker": "Set up your workspace",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": "A practice repository becomes one shared workspace for the app and the terminal.",
    "say": "Five setup choices connect one local checkout to the app and the repository.",
    "cue": "Step through the setup path."
  },
  "args": {
    "nodes": [
      {"id": "account", "label": "GitHub account", "sub": "write access", "at": [0, 0]},
      {"id": "tools", "label": "Git + gh", "sub": "local tools", "at": [1, 1]},
      {"id": "repository", "label": "Practice repo", "sub": "private or public", "at": [2, 0]},
      {"id": "app", "label": "Copilot app", "sub": "interactive", "at": [3, 0]},
      {"id": "checkout", "label": "Local checkout", "sub": "same folder", "at": [4, 0]}
    ],
    "edges": [
      ["account", "tools"],
      ["tools", "repository"],
      ["repository", "app"],
      ["app", "checkout"]
    ],
    "steps": [
      {"node": "account", "say": "Start with a GitHub account that can write to the practice repository."},
      {"node": "tools", "say": "Install Git and GitHub CLI locally before you authenticate and check versions."},
      {"node": "repository", "say": "Use an instructor-provided repository or create your own private or public practice repository."},
      {"node": "app", "say": "Sign in to the app, add the repository, and start an Interactive session on this computer."},
      {"node": "checkout", "say": "Use Current checkout so the app and terminal open the same repository folder."}
    ]
  }
} -->

## :clipboard: Before You Start

- [ ] You have a GitHub account and an active Copilot plan
- [ ] Git and the GitHub CLI are installed on your computer
- [ ] Your organization allows you to use the GitHub Copilot app

Install [Git](https://git-scm.com/downloads) and the [GitHub CLI](https://cli.github.com/) if you do not already have them.

## :dart: What You'll Do

You'll connect a practice repository to the GitHub Copilot app and open an interactive session on your computer. The app's agent can edit files and run the `gh-aw` commands used throughout this workshop.

If you cannot install tools locally or prefer a hosted environment, use [Appendix: Set Up Codespaces](appendix-codespaces.md) instead.

## Create your practice repository

If your instructor or Golden Ticket provisioned a practice repository for you, use that repository. Otherwise:

1. Create a repository at [github.com/new](https://github.com/new).
2. Choose yourself as the owner and select **Private** or **Public** visibility.
3. Name it `my-agentic-workflows` and select **Add a README file**.
4. Click **Create repository**.

## Connect the repository in the app

1. [Download and install the GitHub Copilot app](https://github.com/features/ai/github-app), then sign in with the GitHub account that has write access to your practice repository.
2. In the app, next to **Sessions**, click **+** and choose **Add GitHub repository**.
3. Select `my-agentic-workflows` or your provisioned repository and wait for the app to connect it.
4. Start a session in that repository. Choose **Interactive** mode, **This computer** as the environment, and **Current checkout** as the workspace.

The app's local session uses the tools installed on your computer. When the app asks whether Git or GitHub CLI credentials are available to the session, allow access so the workshop commands can authenticate to your repository.

## Verify the command-line tools

Ask the agent for the location of the checkout:

```prompt
Run git rev-parse --show-toplevel and show me the full path to this repository.
```

Open a terminal on your computer in that folder. Keep it open for later steps so your commands and the app use the same files. Run:

```bash
git --version
gh --version
gh auth status
```

The app and GitHub CLI sign in separately. If you're not signed in to the CLI, run `gh auth login` and follow the browser prompts. Confirm `gh auth status` shows the account you used in the app.

Run `gh repo view --json nameWithOwner` and check that the owner and repository name match your practice repository before making changes.

## :white_check_mark: Checkpoint

- [ ] The GitHub Copilot app is installed and signed in
- [ ] My terminal and the app use the same practice repository checkout
- [ ] I started an **Interactive** session using **This computer** and **Current checkout**
- [ ] `git --version` and `gh --version` return version numbers
- [ ] `gh auth status` confirms I am logged in to `github.com`

<!-- journey: all -->
**Next:** [GitHub Actions Intro](04-github-actions-intro.md)
<!-- /journey -->
