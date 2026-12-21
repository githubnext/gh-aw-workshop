<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Run Workflows Across Repositories

> _Let one workflow read from, and write to, a repository other than the one it lives in._

## :dart: What You'll Do

You'll point your `daily-report-status` workflow from [Write Your First Agentic Workflow](07-your-first-workflow.md) at a second repository. It will read from that repository and create its report there.

## :clipboard: Before You Start

- You completed [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md).
- You have a second repository you can write to.
- You can create a token that covers that repository.

## Understand the three features

By default, a workflow reaches only its own repository. gh-aw adds cross-repository access in three places:

| Feature | Frontmatter key | What it allows |
|---------|-----------------|----------------|
| Checkout | `checkout:` | Clone another repository into the workflow workspace |
| Reading | `tools.github:` | Query issues, pull requests, and files in other repositories |
| Writing | `safe-outputs:` with `target-repo:` | Create issues, comments, or pull requests in another repository |

Each feature needs a token that can reach the other repository. The built-in `GITHUB_TOKEN` cannot reach it.

> [!NOTE]
> <details>
> <summary><b>Enterprise users (GHES, GHEC, EMU): check token policy first.</b></summary>
>
> Your organization may require SAML SSO authorization for tokens, or block personal access tokens. Ask your administrator whether a GitHub App is the approved option. On GHES, the target repository usually needs to be on the same instance.
>
> </details>

## Steps

### Store a token for the other repository

1. Create a token that can read and write the second repository.
2. In your practice repository, open **Settings** → **Secrets and variables** → **Actions**.
3. Select **New repository secret**, name it `CROSS_REPO_PAT`, and paste the token.

Never paste the token into a workflow file.

### Ask your agent for the cross-repository change

In your AI agent, run:

```prompt
/agentic-workflows update daily-report-status to create its status issue in your-org/tracking-repo using the CROSS_REPO_PAT secret.
```

Review the frontmatter the agent writes. The `safe-outputs` block should look like this:

```markdown .github/workflows/daily-report-status.md
---
safe-outputs:
  github-token: ${{ secrets.CROSS_REPO_PAT }}
  create-issue:
    target-repo: "your-org/tracking-repo"
    title-prefix: "[daily-report-status] "
---
```

### Limit what the agent can reach

Reads need the token too. Add a `tools.github` block to the same frontmatter so the agent reads the tracking repository and nothing else:

```markdown .github/workflows/daily-report-status.md
---
tools:
  github:
    github-token: ${{ secrets.CROSS_REPO_PAT }}
    allowed-repos:
      - "your-org/tracking-repo"
    min-integrity: approved
---
```

`allowed-repos` limits which repositories the agent can read. Without it, the agent can read any repository the token reaches. `min-integrity: approved` tells the agent to read only content from approved authors.

To give the agent files from another repository, use `checkout:` instead. It clones that repository into the workspace. This side quest covers reads and writes only.

### Compile and push

```bash
gh aw compile
git add .
git commit -m "Create status issues in the tracking repository"
git push
```

### Run and verify

1. Open **Actions** → **Daily Report Status** → **Run workflow**.
2. When the run finishes, open `your-org/tracking-repo` and confirm a new status issue exists.

## :white_check_mark: Checkpoint

- [ ] Your token is stored as the `CROSS_REPO_PAT` secret, not in a workflow file
- [ ] Your `safe-outputs` block names a `target-repo`
- [ ] Your `tools.github` block limits reads with `allowed-repos`
- [ ] `gh aw compile` succeeds after your changes
- [ ] A manual run created a status issue in the tracking repository
- [ ] You can explain why the built-in `GITHUB_TOKEN` cannot write to another repository

<!-- journey: all -->
Return to [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md).
<!-- /journey -->
