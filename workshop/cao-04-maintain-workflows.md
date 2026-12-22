<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Update and Upgrade Workflows from the Dashboard

> _Keep the gh-aw compiler and your workflow sources current, one reviewed pull request at a time._

<!-- cracktro:scene {
  "v": 1,
  "id": "cao-maintenance-flow",
  "use": "kinetic.diagram",
  "kicker": "Central Agentic Ops",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "Choose the command that matches the source, then review exactly what it proposes.",
    "cue": "Step through upgrade, update, review, and merge."
  },
  "args": {
    "nodes": [
      {"id": "inventory", "label": "Inventory", "sub": "refresh status", "at": [0, 0]},
      {"id": "upgrade", "label": "Upgrade", "sub": "repository", "at": [1, 0]},
      {"id": "update", "label": "Update", "sub": "workflow", "at": [1, 1]},
      {"id": "command", "label": "Confirmed command", "sub": "one target", "at": [2, 0.5]},
      {"id": "pull-request", "label": "Pull request", "sub": "review changes", "at": [3, 0.5]},
      {"id": "merge", "label": "Merge", "sub": "after checks", "at": [4, 0.5]}
    ],
    "edges": [
      ["inventory", "upgrade"],
      ["inventory", "update"],
      ["upgrade", "command"],
      ["update", "command"],
      ["command", "pull-request"],
      ["pull-request", "merge"]
    ],
    "steps": [
      {"node": "inventory", "say": "Sync inventory before judging whether maintenance is available or whether evidence is missing."},
      {"node": "upgrade", "say": "Use Upgrade for repository tooling, action versions, codemods, and recompilation of every lock file."},
      {"node": "update", "say": "Use Update only for one workflow installed from a shared source; workflows you wrote have no upstream source."},
      {"node": "command", "say": "Read the confirmation dialog and verify the exact command and repository before you run it."},
      {"node": "pull-request", "say": "Follow the command output to a pull request and review workflow sources, lock files, and tooling."},
      {"node": "merge", "say": "Merge only when you are satisfied; the next refresh should reflect the new compiler version."}
    ]
  }
} -->

## :dart: What You'll Do

Use the **Updates** pages in your local Central Agentic Ops dashboard to inspect maintenance status and optionally run an upgrade. If there are changes, you review the resulting pull request; otherwise, the command reports that nothing needed to change.

The dashboard runs the same `gh aw upgrade` and `gh aw update` commands you could type yourself. It adds evidence about what is out of date, an exact target for each command, and a confirmation step before anything runs.

## :clipboard: Before You Start

- You completed [Observe Your Agentic Workflow Activity](cao-03-observe-activity.md).
- The dashboard is running and your practice repository is approved for monitoring, as in [Start the Central Agentic Ops Dashboard](cao-02-start-dashboard.md).
- You have write access to the practice repository. Upgrades and updates publish pull requests with your `gh` identity.

## Steps

### Know the difference between upgrade and update

The dashboard offers two kinds of maintenance. Each one opens a pull request instead of pushing to your default branch.

| Action | Command it runs | What it changes |
|--------|-----------------|-----------------|
| **Upgrade** a repository | `gh aw upgrade --repo OWNER/REPO` | Refreshes gh-aw tooling, action versions, codemods, and recompiles every `.lock.yml` with the current compiler |
| **Update** a workflow | `gh aw update WORKFLOW --repo OWNER/REPO` | Pulls the latest version of a workflow that you installed from a shared source, such as a workflow added with `gh aw add` |

Workflows you wrote yourself, such as your daily status report, have no upstream source. They show up on the **Workflows** page without an update action. A repository **Upgrade** still recompiles them.

### Open the Updates pages

In the dashboard navigation, find the **Updates** section. It has three pages:

| Page | Use it to |
|------|-----------|
| **Repositories** | Compare each repository's installed gh-aw compiler version with the latest stable release, and upgrade a repository |
| **Workflows** | Update individual workflows that came from a shared source |
| **Campaigns** | Update installed CAO campaign packages. You can skip this page unless you set up a CAO control repository. |

A navigation indicator appears next to a page when the dashboard has evidence that an update is available. If the lists look out of date, select **Sync inventory** at the top of the page to request a fresh inventory.

### Read the upgrade status of your repository

Open **Repositories** and find your practice repository. Its card shows the installed gh-aw version, the compiler update state, and a short reason.

- **Upgrade recommended** — known evidence shows at least one compiled workflow is older than the latest stable gh-aw release.
- **Upgrade status unavailable** — the dashboard could not confirm the installed version or the latest release. The reason tells you which evidence is missing.

The dashboard shows the recommended **Upgrade** action only when known evidence says the repository is behind. Missing evidence never becomes "up to date".

### Upgrade your repository

If you want to try maintenance, select **Update** on your practice repository's card. The command runs `gh aw upgrade` with `--create-pull-request`, even when version evidence is unavailable.

If you choose **Update**, read the confirmation dialog. It shows the exact command and the exact repository it will run against. Confirm only when both match what you expect.

> [!NOTE]
> On Windows, maintenance actions are copy-only: the dashboard shows the command for you to paste into your terminal.

### Follow the command

If you ran an update, open **Commands** from the **Maintenance** section at the bottom of the navigation. Each command card shows its status and output, and you can reconnect to it without running it again. Closing the output only detaches from the command. Canceling stops it.

When the command finishes, open the pull request link from the output. If your repository was already current, the command reports that there was nothing to change and no pull request is created.

### Review and merge the pull request

If a pull request was created, review it on GitHub like any other change. Check that:

- The changes to workflow sources, `.lock.yml` files, and gh-aw tooling are expected.
- The workflow checks on the pull request pass.

Merge it when you are satisfied. On the next refresh, the **Repositories** page reflects the new compiler version once new runs use it.

### Know what the dashboard will not do

Maintenance from the local dashboard is narrow by design:

- It runs only after you confirm, never because the dashboard started. Retries need a fresh confirmation.
- It targets one exact repository or workflow per command, using your own `gh` identity.
- Upgrades and updates always go through a pull request.
- It does not dispatch workflows, rerun failed runs, or change CAO rollout policy.

> [!TIP]
> The same pages also offer **Disable** and **Enable**. **Disable** cancels in-progress runs and stops future runs without a pull request, so use it only when you need to pause a misbehaving workflow.

## :white_check_mark: Checkpoint

- [ ] You can explain when to use **Upgrade** and when to use **Update**
- [ ] You found your practice repository on the **Repositories** page and read its upgrade status
- [ ] If you ran **Update**, you confirmed the exact command and followed it on the **Commands** page
- [ ] If you ran an update, you reviewed the pull request or confirmed that nothing needed to change
- [ ] You stopped the dashboard with Ctrl+C when you were done

When you are ready to go further, the [CAO command reference](https://github.com/githubnext/gh-cao/blob/main/docs/cao-cli.md) describes every maintenance command and its safeguards, and the [CAO setup guide](https://github.com/githubnext/gh-cao/blob/main/docs/setup-quickstarts.md) shows how to prepare a control repository for shared monitoring and policy-governed execution.

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
