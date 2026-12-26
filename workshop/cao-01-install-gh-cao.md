<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Install the Central Agentic Ops Extension

> _One dashboard for every agentic workflow run, cost, and outcome across your repositories._

<!-- cracktro:scene {
  "v": 1,
  "id": "cao-local-stack-checks",
  "use": "kinetic.scene",
  "kicker": "Central Agentic Ops",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "Each check readies one part of the local dashboard before you start it.",
    "cue": {"$quote": {"alert": "NOTE"}}
  },
  "sources": {
    "auth": {"$fence": {"lang": "bash", "nth": 1}},
    "docker": {"$fence": {"lang": "bash", "nth": 2}},
    "install": {"$fence": {"lang": "bash", "nth": 3}},
    "help": {"$fence": {"lang": "bash", "nth": 4}}
  },
  "args": {
    "layout": {"cols": ["code", "flow"], "sizes": [2, 3]},
    "panels": {
      "code": {"kind": "code", "title": {"$heading": {"level": 3, "nth": 1}}, "src": {"$src": "auth"}},
      "flow": {
        "kind": "diagram",
        "title": "On your machine",
        "nodes": [
          {"id": "gh", "label": "gh CLI", "sub": "your identity", "at": [0, 0.5]},
          {"id": "cao", "label": "gh cao", "sub": "local server", "at": [1, 0.5]},
          {"id": "db", "label": "PostgreSQL", "sub": "in Docker", "at": [2, 0]},
          {"id": "ui", "label": "Web UI", "sub": "dashboard", "at": [2, 1]}
        ],
        "edges": [["gh", "cao"], ["cao", "db"], ["cao", "ui"]],
        "show": []
      }
    },
    "beats": [
      {
        "flow": {"show": ["gh"], "lit": ["gh"]},
        "say": "The dashboard reads workflow evidence with your own gh sign-in, so it only shows repositories you can already read."
      },
      {
        "code": {"title": {"$heading": {"level": 3, "nth": 2}}, "src": {"$src": "docker"}},
        "flow": {"show": ["gh", "db"], "lit": ["db"]},
        "say": "gh cao starts PostgreSQL for you in a Docker or Podman container, so you don't install a database yourself."
      },
      {
        "code": {"title": {"$heading": {"level": 3, "nth": 3}}, "src": {"$src": "install"}},
        "flow": {"show": ["gh", "db", "cao"], "lit": ["cao"]},
        "say": "One install brings the dashboard server and its web UI, with no separate Node.js setup."
      },
      {
        "code": {"src": {"$src": "help"}},
        "flow": {"show": ["gh", "db", "cao", "ui"], "lit": ["ui"]},
        "say": {"$checkpoint": {"item": 3}}
      },
      {
        "flow": {"lit": ["gh", "cao", "db", "ui"]},
        "transfer": [
          {"from": "flow:gh", "to": "flow:cao", "text": "runs"},
          {"from": "flow:cao", "to": "flow:db", "text": "evidence"}
        ],
        "say": {"$para": {"nth": 2}}
      }
    ]
  }
} -->

## :dart: What You'll Do

Install the [`gh cao`](https://github.com/githubnext/gh-cao) GitHub CLI extension and confirm that your terminal is ready to open a local Central Agentic Ops (CAO) dashboard. By the end, `gh cao --help` runs on your computer and your container engine is ready.

Central Agentic Ops brings GitHub [Agentic Workflow](https://github.github.com/gh-aw/introduction/overview/#what-is-an-agentic-workflow) runs, [costs](https://github.github.com/gh-aw/reference/cost-management/), and outcomes into one place. You start by monitoring from a local dashboard; you do not need a cloud deployment or new credentials.

You can optionally explore [Central Agentic Ops](https://github.github.com/gh-aw/cracktro/#central-agentic-ops) in the interactive presentation (cracktro).

> [!NOTE]
> Pronounce CAO like "cow," the animal. CAO is a GitHub Next research prototype. Commands and dashboard views may change between releases.

## :clipboard: Before You Start

- You completed [Install the gh-aw CLI Extension](06-install-gh-aw.md), so `gh` is installed and authenticated.
- Your practice repository is checked out on your computer and you can write to it. You will use it as the **control repository**, the checkout where CAO keeps its local policy.
- At least one agentic workflow in your practice repository has run (see [Run and Watch Your Workflow](08-run-your-workflow.md)). This gives you evidence to inspect.

## Steps

### Check your GitHub CLI sign-in

The dashboard reads workflow evidence with your own `gh` identity, so it can only show repositories you can already read. In a terminal on your computer, run:

```bash
gh auth status
```

If the output says you are not logged in, run `gh auth login` and follow the prompts.

### Check your container engine

The dashboard stores collected evidence in a local PostgreSQL database that `gh cao` starts for you in a Docker or Podman container. You do not install PostgreSQL yourself. Confirm that Docker is running:

```bash
docker info
```

If the command prints server details, you are ready. If Docker is unavailable, follow the [container engine guidance](https://github.com/githubnext/gh-cao/blob/main/docs/cao-cli.md#on-demand-local-dashboard) to install or start Docker or Podman, then check it again.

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

If `gh extension install` fails with `HTTP 403: Resource protected by organization SAML enforcement`, which can happen with the default Codespace token, run the installer script from a Bash shell at the root of your practice repository instead:

```bash
curl -fsSL https://raw.githubusercontent.com/githubnext/gh-cao/main/install-gh-cao.sh | bash
```

The script downloads the public release anonymously, verifies its checksum, and registers `gh cao` with the GitHub CLI. Run `gh cao --help` again to confirm. To update an extension installed this way, rerun the script; `gh extension upgrade` does not manage it. See the [installer details](https://github.com/githubnext/gh-cao/blob/main/docs/cao-cli.md#control-plane-installer) for more.

## :white_check_mark: Checkpoint

- [ ] `gh auth status` shows you are logged in to GitHub.com
- [ ] `docker info` (or `podman info`) prints server details
- [ ] `gh cao --help` lists the available commands, including `dashboard`

<!-- journey: all -->
**Next:** [Start the Central Agentic Ops Dashboard](cao-02-start-dashboard.md)
<!-- /journey -->
