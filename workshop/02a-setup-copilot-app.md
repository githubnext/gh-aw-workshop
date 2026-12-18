<!-- page-journey: all -->
<!-- page-adventure: setup -->
# Set Up the GitHub Copilot App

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

1. [Download and install the GitHub Copilot app](https://github.com/features/ai/github-app), then sign in with the GitHub account that owns your practice repository.
2. In the app, next to **Sessions**, click **+** and choose **Add GitHub repository**.
3. Select `my-agentic-workflows` and wait for the app to connect it.
4. Start a session in that repository. Choose **Interactive** mode, **This computer** as the environment, and **Current checkout** as the workspace.

The app's local session uses the tools installed on your computer. When the app asks whether Git or GitHub CLI credentials are available to the session, allow access so the workshop commands can authenticate to your repository.

## Verify the command-line tools

Open a terminal on your computer and run:

```bash
git --version
gh --version
gh auth login
gh auth status
```

Complete the browser sign-in requested by `gh auth login`. Confirm `gh auth status` shows that you are logged in to `github.com`. If you already authenticated the CLI, you can skip `gh auth login`.

The GitHub Copilot app sign-in and GitHub CLI sign-in are separate. The CLI login is needed for compiling workflows and pushing changes from your local session.

## :white_check_mark: Checkpoint

- [ ] The GitHub Copilot app is installed and signed in
- [ ] `my-agentic-workflows` is connected to the app
- [ ] I started an **Interactive** session using **This computer** and **Current checkout**
- [ ] `git --version` and `gh --version` return version numbers
- [ ] `gh auth status` confirms I am logged in to `github.com`

<!-- journey: all -->
**Next:** [GitHub Actions Intro](04-github-actions-intro.md)
<!-- /journey -->
