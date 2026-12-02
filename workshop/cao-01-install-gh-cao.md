<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Install the Central Agentic Ops Extension

> _One dashboard for every agentic workflow run, cost, and outcome across your repositories._

## :dart: What You'll Do

Install the [`gh cao`](https://github.com/githubnext/gh-cao) GitHub CLI extension and confirm that your terminal has everything it needs to open a local Central Agentic Ops (CAO) dashboard. By the end, `gh cao --help` runs in your Codespace and your container engine is ready.

Central Agentic Ops brings GitHub Agentic Workflow runs, costs, and outcomes into one place. You start with a read-only local dashboard: no cloud deployment, control repository, or policy file is needed.

> [!NOTE]
> Pronounce CAO like "cow," the animal. CAO is a GitHub Next research prototype. Commands and dashboard views may change between releases.

## :clipboard: Before You Start

- You completed [Install the gh-aw CLI Extension](06-install-gh-aw.md), so `gh` is installed and authenticated.
- At least one agentic workflow in your practice repository has run (see [Run and Watch Your Workflow](08-run-your-workflow.md)). The dashboard is empty until runs exist.

## Steps

### Check your GitHub CLI sign-in

The dashboard reads workflow evidence with your own `gh` identity, so it can only show repositories you can already read. In the Codespace terminal, run:

```bash
gh auth status
```

If the output says you are not logged in, run `gh auth login` and follow the prompts.

### Check your container engine

The dashboard stores collected evidence in a local PostgreSQL database that `gh cao` starts for you in a Docker or Podman container. You do not install PostgreSQL yourself. Confirm that Docker is running:

```bash
docker info
```

If the command prints server details, you are ready. Most Codespaces images include Docker. If yours does not, install Docker or Podman using the [container engine table in the CAO command reference](https://github.com/githubnext/gh-cao/blob/main/docs/cao-cli.md#on-demand-local-dashboard).

### Install the extension

Install `gh cao` from its release:

```bash
gh extension install githubnext/gh-cao
```

Then confirm it is available:

```bash
gh cao --help
```

You should see a list of commands, including `dashboard`. You do not need a separate Node.js install: the extension bundles the dashboard server and web UI. If `gh aw` is older than the version the dashboard needs for streaming logs, the dashboard installs a compatible version the first time it runs.

> [!TIP]
> If installation fails with a SAML or token error, use the [curl installer](https://github.com/githubnext/gh-cao/blob/main/docs/cao-cli.md#control-plane-installer) from a Bash shell instead.

## :white_check_mark: Checkpoint

- [ ] `gh auth status` shows you are logged in to GitHub.com
- [ ] `docker info` (or `podman info`) prints server details
- [ ] `gh cao --help` lists the available commands, including `dashboard`

<!-- journey: all -->
**Next:** [Start the Central Agentic Ops Dashboard](cao-02-start-dashboard.md)
<!-- /journey -->
