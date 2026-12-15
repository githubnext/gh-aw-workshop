<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Authenticate with a GitHub App Instead of a PAT

> _Optional: replace a long-lived personal access token with a GitHub App that issues a short-lived token for each run._

## :dart: What You'll Do

You'll create a GitHub App, store its credentials in your practice repository, and point your workflow at them. Each run then gets its own token, and GitHub revokes that token when the run ends.

## :clipboard: Before You Start

- You have read [Side Quest: Long-Lived Credential Risks in Agentic Workflows](side-quest-16-05-long-lived-credentials.md).
- You have a workflow that reads repository data, such as the one from [Connect a Live Data Source to Your Workflow](16-connect-data-source.md).
- You can create GitHub Apps on your account or organization.

## Steps

### Create a GitHub App

1. On GitHub.com, open **Settings**, then **Developer settings** > **GitHub Apps** > **New GitHub App**. If your repository belongs to an organization, use the organization's **Settings** instead.
2. Enter any **GitHub App name** and a **Homepage URL**, such as your practice repository's URL.
3. Under **Repository permissions**, set **Contents** and **Issues** to **Read-only**. These must cover the `permissions:` your workflow declares.
4. Select **Create GitHub App**.
5. On the app's page, copy the **Client ID**.
6. Select **Generate a private key**. Your browser downloads a `.pem` file.
7. In the left sidebar, select **Install App**, then install the app on your practice repository.

> [!TIP]
> <details>
> <summary><b>Enterprise users (GHES, GHEC, EMU): check with your admin before you start.</b></summary>
>
> Creating a GitHub App may require organization owner rights, and an admin may need to approve the app before it can be installed. Your enterprise may also limit which repositories an app can reach, so confirm the app's scope with them first.
>
> </details>

### Store the credentials

Drag the downloaded `.pem` file into the Codespace file explorer so the terminal can read it. Then run these commands in the Codespace terminal, replacing the placeholders with your values:

```bash
gh variable set APP_ID --body "<your Client ID>"
gh aw secrets set APP_PRIVATE_KEY --value "$(cat <your-key>.pem)"
```

> [!NOTE]
> Never commit the `.pem` file. Delete the local copy from the Codespace once the secret is set.

### Point your workflow at the app

Start Copilot CLI in the Codespace terminal with `gh copilot`, then paste this prompt:

```prompt
/agentic-workflows update .github/workflows/daily-status.md to use a GitHub App token for GitHub tools
```

Copilot adds a `github-app:` block under `tools.github`, similar to this:

```yaml
tools:
  github:
    toolsets: [repos, issues]
      client-id: ${{ vars.APP_ID }}
      private-key: ${{ secrets.APP_PRIVATE_KEY }}
```

Compile the workflow, then commit and push the changes:

```bash
gh aw compile
git add .
git commit -m "Use a GitHub App token for GitHub tools"
git push
```

> [!NOTE]
> A GitHub App can't replace `COPILOT_GITHUB_TOKEN`, which must still be a personal access token.

### Confirm the token is minted

In the **Actions** tab on GitHub.com, select your workflow and then **Run workflow**. Open the run and look for a step that creates the GitHub App token before the agent starts.

## :white_check_mark: Checkpoint

- [ ] You created a GitHub App and installed it on your practice repository
- [ ] `APP_ID` is a repository variable and `APP_PRIVATE_KEY` is a repository secret
- [ ] Your workflow's `tools.github` block includes `github-app:`, and `gh aw compile` succeeded
- [ ] A run log shows the token-minting step, and no `.pem` file is in your repository

<!-- journey: all -->
Return to [Connect a Live Data Source to Your Workflow](16-connect-data-source.md).
<!-- /journey -->
