<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Environment Reference

> _Optional: use this quick glossary and visual reference to understand the environments and AI tools used throughout the workshop._

**What you'll learn:** By the end of this page you can name each tool and environment used in the workshop, match it to its role, and know when you'll use it.

## :clipboard: Before You Start

This is a reference page — you can read it any time. Come back here whenever the workshop uses a term you want to clarify. No terminal required to read this page.

When you're ready to verify your tools are working, see the [Checkpoint](#white_check_mark-checkpoint) section at the bottom.

## Environment and tool glossary

Knowing which name maps to which role helps you follow workshop instructions without stopping to wonder what "the terminal" or "Copilot app" means in context.

| Term | What it means in this workshop | When you use it | Official documentation |
|------|------|------|------|
| **GitHub Copilot app** | The desktop app where you connect your repository, start an agent session, and review code changes. | Steps 2 onward: authoring and refining workflows | [GitHub Copilot app docs](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app) |
| **GitHub Codespaces** | A hosted cloud development environment used as a backup when you cannot use a local app session. | Optional setup in the [Codespaces appendix](appendix-codespaces.md) | [GitHub Codespaces docs](https://docs.github.com/en/codespaces) |
| **Visual Studio Code (VS Code)** | The editor experience inside Codespaces (and optionally on your local machine). | Editing workflow files and reading output | [Visual Studio Code docs](https://code.visualstudio.com/docs) |
| **Terminal (command line)** | The shell where you run workshop commands (`gh`, `gh aw`, `git`, and more). | Any step that shows a `bash` code block | [GitHub CLI manual](https://cli.github.com/manual/) |
| **GitHub CLI (`gh`)** | GitHub's official CLI, required for this workshop. Install it on your computer or use the Codespaces appendix. | Starting at Step 6 (install the extension) | [GitHub CLI docs](https://cli.github.com/manual/) |
| **`gh-aw` CLI extension** | The [GitHub Agentic Workflows](https://github.github.com/gh-aw/introduction/overview/) extension you install and use in the terminal to [compile](https://github.github.com/gh-aw/setup/cli/#compile) workflow files. | Step 6 onward | [Install `gh-aw`](https://github.com/github/gh-aw#readme) |
| **GitHub Copilot CLI** | An optional terminal-based Copilot experience. The main workshop uses the Copilot app instead. | Optional; see the [Copilot CLI docs](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/about-copilot-cli) | [GitHub Copilot CLI docs](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/about-copilot-cli) |

<details>
<summary>Optional: Copilot CLI and other model options</summary>

| Term | What it means in this workshop | When you use it | Official documentation |
|------|------|------|------|
| **[Claude](https://github.github.com/gh-aw/engines/claude/)** | Anthropic's AI model family available in some GitHub Copilot and agentic workflow contexts. | Steps that use a non-default model | [Claude documentation](https://docs.anthropic.com/) |
| **[OpenAI Codex](https://github.github.com/gh-aw/engines/codex/)** | OpenAI coding model family that can be used in coding and agent workflows. | Steps that use a non-default model | [OpenAI Codex CLI repository](https://github.com/openai/codex#readme) |

</details>

> [!NOTE]
> **GitHub Enterprise (GHES/GHEC) users**: the same tools and commands apply in enterprise environments. Use your enterprise hostname for GitHub URLs and confirm your organization allows the GitHub Copilot app. If your enterprise uses a self-hosted runner, the `gh aw compile` command still runs locally — see [Step 6](06-install-gh-aw.md) for environment-specific install notes.

### :white_check_mark: Verify your tools are ready

Open a terminal on your computer, or in your Codespace if you chose the appendix, and run:

```bash
gh --version
git --version
gh auth status
```

Expected output (your version numbers will differ):

```text
gh version 2.x.x (20xx-xx-xx)
git version 2.x.x
github.com
  ✓ Logged in to github.com account <your-username>
```

If any command fails, see [Set Up the GitHub Copilot App](02a-setup-copilot-app.md) or the [Codespaces backup appendix](appendix-codespaces.md).

> [!NOTE]
> `gh aw --version` only works after you complete [Install the gh-aw CLI Extension](06-install-gh-aw.md). Skip that check until you reach Step 6.

After you complete Step 6, also run:

```bash
gh aw --version
gh extension list
```

`gh aw --version` prints a version, and `gh extension list` includes a line starting with `github/gh-aw`.

If you are using the Codespaces appendix, confirm the environment:

```bash
echo $CODESPACES
```

It prints `true` in Codespaces and nothing on your local computer.

## Conceptual screenshots

Want to see what each environment and tool looks like? Open [Conceptual Screenshots of Workshop Tools](side-quest-01-04-conceptual-screenshots.md).

<!-- journey: all -->
## :white_check_mark: Checkpoint

- [ ] You can name each environment and tool used in this workshop and describe its role
- [ ] You ran `gh --version` in your terminal and it returned a version number
- [ ] You ran `git --version` in your terminal and it returned a version number
- [ ] If you've completed [Install the `gh-aw` CLI Extension](06-install-gh-aw.md): `gh aw --version` returns a version and `gh extension list` includes `gh-aw`
- [ ] You ran `gh auth status` and it shows you are logged in
- [ ] If you chose the Codespaces appendix, `echo $CODESPACES` printed `true`
- [ ] You know where to find official docs for each tool
- [ ] (Enterprise users) You know which URLs in workshop instructions map to your enterprise hostname

When you're done here, return to [What You Need Before We Start](01-prerequisites.md).
<!-- /journey -->
