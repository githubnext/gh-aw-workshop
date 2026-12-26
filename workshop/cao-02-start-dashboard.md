<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Start the Central Agentic Ops Dashboard

> _Start CAO on your own machine and let it collect recent agentic workflow evidence from GitHub._

## :dart: What You'll Do

Start a local Central Agentic Ops dashboard, set up local CAO, and select your practice repository for monitoring. By the end, your dashboard is collecting evidence while you explore.

## :clipboard: Before You Start

- You completed [Install the Central Agentic Ops Extension](cao-01-install-gh-cao.md).
- Your terminal is at the root of your practice repository checkout, which you will use as the control repository.

## Steps

### Start the dashboard

From the root of your practice repository, run:

```bash
gh cao dashboard
```

The first start takes a little longer while the command pulls a PostgreSQL image and prepares local storage. Keep the command running in the foreground while you use the dashboard.

### Open the dashboard URL

When startup finishes, the terminal prints a summary that includes a **Dashboard:** URL, the repository scope, the cache path, and the refresh interval. Open the full **Dashboard:** URL, including any path and query string, in your browser.

> [!TIP]
> In a Codespace, Ctrl+click (or Cmd+click on macOS) the URL in the terminal. The Codespace forwards the local port and opens the dashboard in a new browser tab.

On a first launch, no repositories are monitored yet. Later launches reuse your approved selections.

### Set up local CAO

On the **Welcome to CAO!** page, select **Set up local CAO**. Review the confirmation dialog; its info icon shows the `gh cao init` command. Select **Set up local CAO** again to approve.

This writes `.github/workflows/cao.json` in your local control checkout. It does not configure credentials, select repositories, commit, or push. If your checkout already has a CAO policy, continue to repository selection.

<!-- cracktro:scene {
  "v": 1,
  "id": "cao-evidence-path",
  "use": "kinetic.diagram",
  "kicker": "Central Agentic Ops",
  "title": {"$heading": {"nth": 2}},
  "notes": {
    "summary": {"$para": {"nth": 3}},
    "say": "Follow one repository from approval to the Overview: only agentic runs you can read land in a private local cache.",
    "cue": {"$para": {"nth": 5}}
  },
  "args": {
    "nodes": [
      {"id": "policy", "label": "cao.json", "sub": "review mode", "at": [0, 0]},
      {"id": "github", "label": "GitHub", "sub": "gh identity", "at": [1, 0]},
      {"id": "agentic", "label": "Agentic runs", "sub": ".lock.yml only", "at": [2, 0]},
      {"id": "skipped", "label": "Actions runs", "sub": "skipped", "at": [2, 1]},
      {"id": "cache", "label": "Private cache", "sub": "gitignored", "at": [3, 0]},
      {"id": "overview", "label": "Overview", "sub": "every 5 min", "at": [4, 0]}
    ],
    "edges": [["policy", "github"], ["github", "agentic"], ["github", "skipped"], ["agentic", "cache"], ["cache", "overview"]],
    "steps": [
      {"node": "policy", "say": {"$para": {"nth": 2}}},
      {"node": "github", "say": {"$list": {"item": 1}}},
      {"node": ["agentic", "skipped"], "say": {"$list": {"item": 2}}},
      {"node": "cache", "say": {"$list": {"item": 4}}},
      {"node": "overview", "say": {"$list": {"item": 3}}},
      {"node": "cache", "say": {"$para": {"nth": 6}}}
    ]
  }
} -->
### Add your practice repository

Select **Add repositories**. The picker suggests your current checkout, but does not select it automatically. Select your practice repository, then select **Add repositories** to confirm. The info icon shows the `gh cao repos add` command.

CAO adds it to the local policy in **review** mode and to the dashboard's monitoring list. Adding it does not install or run workflows in that repository. You can add other repositories you can access later using the **+** menu or **Repositories**.

### Watch the Overview

Open **Overview** and check the data-status indicator in the header. Collection starts after you approve a repository; wait for the first pass to discover runs. If the view stays empty, check the collection status, selected time range, and GitHub access.

While the command runs, the dashboard:

- Reads workflow runs and [artifacts](https://github.github.com/gh-aw/reference/artifacts/) from approved repositories with your `gh` identity. It never sees more than you can read.
- Includes only agentic workflows, that is, workflows [compiled](https://github.github.com/gh-aw/reference/compilation-process/) to `.lock.yml` files. Ordinary Actions workflows are skipped.
- Looks back over a recent window (seven days by default) and refreshes about every five minutes.
- Stores evidence in a private cache under `.github/cao/dashboard/`, which the command adds to `.gitignore`. Protect this cache because it can contain private repository evidence.

Monitoring does not change your workflows, start new runs, or write to GitHub. Setting up CAO and adding repositories do change local files after you confirm.

Keep the dashboard running for the next step. When you are finished exploring, return to the terminal and press **Ctrl+C**. The server and collection stop, and the cache stays in place for the next session.

<!-- /cracktro:scene -->
## :white_check_mark: Checkpoint

- [ ] `gh cao dashboard` started and printed a **Dashboard:** URL
- [ ] You set up local CAO and approved your practice repository for monitoring
- [ ] You opened **Overview** and checked the collection status
- [ ] You know that monitoring is read-only and limited to approved repositories your `gh` identity can see
- [ ] You know how to stop the dashboard with Ctrl+C without losing the cache

This exercise follows the [CAO onboarding guide](https://githubnext.github.io/gh-cao/onboarding-open-dashboard/).

<!-- journey: all -->
**Next:** [Observe Your Agentic Workflow Activity](cao-03-observe-activity.md)
<!-- /journey -->
