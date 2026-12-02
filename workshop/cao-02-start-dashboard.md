<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Start the Central Agentic Ops Dashboard

> _Start CAO on your own machine and let it collect recent agentic workflow evidence from GitHub._

## :dart: What You'll Do

Start a local Central Agentic Ops dashboard for your practice repository, open it in your browser, and stop it cleanly. By the end, you have a running dashboard that refreshes itself while you explore.

## :clipboard: Before You Start

- You completed [Install the Central Agentic Ops Extension](cao-01-install-gh-cao.md).
- Your terminal is in your practice repository checkout.

## Steps

### Start the dashboard

From the root of your practice repository, run:

```bash
gh cao dashboard
```

Inside a repository checkout, `gh cao dashboard` uses the current repository. To watch a repository you are not inside, name it explicitly:

```bash
gh cao dashboard --repo OWNER/REPOSITORY
```

You can repeat `--repo` to watch up to 20 repositories in one dashboard.

The first start takes a little longer while the command pulls a PostgreSQL image and prepares local storage. Keep the command running in the foreground. It is serving the dashboard and collecting evidence until you stop it.

### Open the dashboard URL

When startup finishes, the terminal prints a summary that includes a **Dashboard:** URL, the repository scope, the cache path, and the refresh interval. Open the full **Dashboard:** URL, including any path and query string, in your browser.

> [!TIP]
> In a Codespace, Ctrl+click (or Cmd+click on macOS) the URL in the terminal. The Codespace forwards the local port and opens the dashboard in a new browser tab.

The dashboard opens on the **Overview** page. If the data-status indicator in the header shows that collection is still running, wait a minute: the first pass discovers recent runs before the views fill in.

### Understand what the dashboard is doing

While the command runs, the dashboard:

- Reads workflow runs and artifacts from GitHub with your `gh` identity. It never sees more than you can read.
- Includes only agentic workflows, that is, workflows compiled to `.lock.yml` files. Ordinary Actions workflows are skipped.
- Looks back over a recent window (seven days by default) and refreshes about every five minutes.
- Stores evidence in a private cache under `.github/cao/dashboard/`, which the command adds to `.gitignore`.

Starting the dashboard does not change your workflows, start new runs, or write to your repository.

### Stop the dashboard

When you are done, return to the terminal and press **Ctrl+C**. The server and collection stop, and the cache stays in place so the next start is faster.

## :white_check_mark: Checkpoint

- [ ] `gh cao dashboard` started and printed a **Dashboard:** URL
- [ ] The dashboard opened in your browser on the **Overview** page
- [ ] You know that collection is read-only and limited to what your `gh` identity can see
- [ ] You know how to stop the dashboard with Ctrl+C without losing the cache

<!-- journey: all -->
**Next:** [Observe Your Agentic Workflow Activity](cao-03-observe-activity.md)
<!-- /journey -->
