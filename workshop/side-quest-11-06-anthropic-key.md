<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Configure an Anthropic API Key

> _Optional: follow this guide to use Claude (Anthropic's model family) as the AI engine for your agentic workflow, then return to your main path._

By default, [agentic workflows](https://github.github.com/gh-aw/introduction/overview/) run on the [GitHub Copilot engine](https://github.github.com/gh-aw/reference/engines/). To use **[Claude](https://github.github.com/gh-aw/reference/auth/#claude)** instead, store an Anthropic API key as a repository secret and set `engine: claude` in your [workflow frontmatter](https://github.github.com/gh-aw/reference/frontmatter/).

## :clipboard: Before You Start

- You have an Anthropic account.
- You have a practice repository with at least one agentic workflow `.md` file.

---

## What you'll set up

| Item | Value |
|---|---|
| Repository secret name | `ANTHROPIC_API_KEY` |
| Frontmatter engine field | `engine: claude` |
| Anthropic API domain | `api.anthropic.com` |

---

## Get an Anthropic API key

1. Go to [console.anthropic.com](https://console.anthropic.com/) and sign in or create an account.
2. Click **Create Key**, name it (for example `gh-aw-workshop`), and click **Create Key** again.
3. Copy the key value.

**Expected output:** a key that starts with `sk-ant-`.

> [!IMPORTANT]
> <details><summary>Key is shown only once — save it before closing this tab</summary>
>
> Anthropic shows the full key value **only once**. Copy it to your clipboard before you close the dialog or navigate away. If you miss this window, you must delete the key and generate a new one.
>
> Paste the key into GitHub Secrets (the next section) **before** closing the Anthropic console tab.
>
> </details>

<!-- -->

> [!NOTE]
> Anthropic bills API usage per token. Set a usage limit in the Anthropic console before you run workflows.

---

## Store the key as a repository secret

Open your repository in a **new tab** so you keep the Anthropic console tab open until the secret is saved.

1. Open your repository on GitHub.
2. Click **Settings** → **Secrets and variables** → **Actions**.
3. Click **New repository secret**.
4. Set the name to `ANTHROPIC_API_KEY` and paste the key value. Check there is no extra whitespace at the start or end.
5. Click **Add secret**.
6. Check the list of repository secrets.

**Expected output:** `ANTHROPIC_API_KEY` appears in the list with a recent update time.

> [!TIP]
> Secret names must use only uppercase letters, digits, and underscores. `ANTHROPIC_API_KEY` is the exact name the `claude` engine looks for — do not rename it or add hyphens.

<details>
<summary>Common mistakes with this secret</summary>

- **Wrong name**: any variation (`anthropic_api_key`, `ANTHROPIC-API-KEY`, `CLAUDE_API_KEY`) will cause a silent auth failure. The name must be exactly `ANTHROPIC_API_KEY`.
- **Copied with extra whitespace**: pasting from some tools adds a leading space. Delete and re-create the secret if you are unsure.
- **Closed the Anthropic tab before saving**: you cannot retrieve the key again. Delete the key in the Anthropic console and generate a new one.
- **Network allow-list missing**: the `claude` engine needs outbound access to `api.anthropic.com`. Make sure it is in your [network.allowed](https://github.github.com/gh-aw/reference/network/) list (shown in the frontmatter example below).

</details>

---

## Update your workflow frontmatter

1. Open your workflow `.md` file in the Codespace editor.
2. Update the frontmatter to match the example below.

```markdown .github/workflows/my-workflow.md
---
name: My Workflow
on:
  workflow_dispatch:
permissions:
  contents: read        # keep only the scopes your workflow needs
engine: claude          # switch from the default Copilot engine to Claude
network:
  allowed:
    - defaults
    - api.anthropic.com # required so the workflow can reach Anthropic
---
```

If you added `copilot-requests: write` for the Copilot engine, you can remove it.

**Expected output:** your frontmatter has `engine: claude`, and `api.anthropic.com` appears under `network.allowed`.

---

## Compile your workflow

1. In the Codespace terminal, run:

```bash
gh aw compile
```

**Expected output:** the command finishes without errors, and the `.lock.yml` file beside your workflow updates.

---

## :white_check_mark: Checkpoint

- [ ] You generated an Anthropic API key that starts with `sk-ant-`
- [ ] `ANTHROPIC_API_KEY` appears in **Settings** → **Secrets and variables** → **Actions**
- [ ] Your workflow frontmatter has `engine: claude`
- [ ] (If using network isolation) `api.anthropic.com` is listed under `network.allowed`
- [ ] `gh aw compile` finishes without errors and updates the `.lock.yml` file

<!-- journey: all -->
**Return to:** [Write Your First Agentic Workflow](07-your-first-workflow.md)
<!-- /journey -->
