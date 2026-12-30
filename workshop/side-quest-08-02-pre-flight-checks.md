<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Pre-Flight Checks Before Your First Run

> _Confirm your workflow files and billing setup before you click Run, so a failed first run has an easy-to-find cause._

## :dart: What You'll Do

You'll check that both workflow files are on `main`, recompile the lock file if it might be stale, and confirm the `permissions:` block matches the billing path you chose. When you finish, the workflow is ready to trigger from the Actions tab.

## :clipboard: Before You Start

- You completed [Configure Copilot Access for Agentic Workflows](07d-confirm-model-access.md).
- `daily-report-status.md` exists in `.github/workflows/` in your practice repository.

## Steps

### Check that both files are on GitHub

Open `.github/workflows/` in your repository on GitHub and confirm both files are there:

- `daily-report-status.md` (source)
- `daily-report-status.lock.yml` (compiled lock file)

Actions runs the `.lock.yml` file, not the `.md` file. If either file is missing, return to [Step 7](07-your-first-workflow.md) to create it.

### Recompile if the lock file might be stale

If you edited `daily-report-status.md` without recompiling, the lock file is out of date. Recompile and push:

```bash
gh aw compile
git add .
git commit -m "chore: sync lock file" && git push
```

### Match the permissions to your billing path

Open `daily-report-status.lock.yml` (or `daily-report-status.md`) and check the `permissions:` block against the path you chose in [Step 7d](07d-confirm-model-access.md):

| Billing path | `copilot-requests: write` present |
|---|---|
| Organization centralized billing | Yes |
| Personal billing | No, and `COPILOT_GITHUB_TOKEN` is set in **Settings** → **Secrets and variables** → **Actions** |

With organization centralized billing, the block looks something like this:

```yaml
permissions:
  contents: read
  issues: read
  copilot-requests: write
```

If the block doesn't match your billing path, return to [Step 7d](07d-confirm-model-access.md), fix the configuration, and recompile.

## :white_check_mark: Checkpoint

- [ ] Both `daily-report-status.md` and `daily-report-status.lock.yml` are in `.github/workflows/` on `main`
- [ ] The lock file is recompiled and pushed after my last edit
- [ ] The `permissions:` block matches my billing path

**Return to the main adventure:** [Run and Watch Your Workflow](08-run-your-workflow.md)
