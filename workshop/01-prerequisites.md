<!-- page-journey: all -->
<!-- page-adventure: core -->
<!-- learning:false -->

# Before we start

Before you dive in, confirm you have the accounts and tool access this workshop needs.

## Confirm account access

Sign in at [github.com](https://github.com). If you do not have an account yet, use the **Sign up** option there first.

## Prepare your environment

This workshop runs in a **GitHub Codespace** — a cloud-hosted terminal with no local installs required. You will set one up in the next step.

We also recommend installing the [GitHub Copilot app](https://github.com/features/ai/github-app) and signing in with your GitHub account. It's optional, but it gives you a convenient place to start agent sessions, steer coding tasks, and review pull requests alongside your Codespace.

Already comfortable managing Git and the GitHub CLI on your machine? You can take the optional [Local Terminal Setup side quest](side-quest-02-01-local-terminal.md), then rejoin the main workshop.

<!-- cracktro:scene {
  "v": 1,
  "id": "prerequisites-ai-engine",
  "use": "kinetic.diagram",
  "kicker": "The AI engine",
  "title": {"$heading": true},
  "notes": {
    "summary": "Every workflow in this workshop runs on GitHub Copilot, so learners confirm Copilot CLI and its models before they start.",
    "say": {"$para": {"nth": 2}},
    "cue": "Step through the workflow, the engine, its models, then the engines you could swap in."
  },
  "args": {
    "nodes": [
      {"id": "workflow", "label": "Your workflow", "sub": "a Markdown brief", "at": [0, 0]},
      {"id": "copilot", "label": "Copilot CLI", "sub": "this workshop's engine", "at": [1, 0]},
      {"id": "models", "label": "Models", "sub": "from your Copilot plan", "at": [2, 0]},
      {"id": "others", "label": "Other engines", "sub": "Claude Code, Codex, Gemini", "at": [1, 1]}
    ],
    "edges": [["workflow", "copilot"], ["copilot", "models"], ["workflow", "others"]],
    "steps": [
      {"node": "workflow", "say": "Every agentic workflow hands its Markdown brief to an AI engine, which does the work."},
      {"node": "copilot", "say": "Here, that engine is Copilot CLI. Check that your Copilot settings show it as enabled."},
      {"node": "models", "say": "The engine thinks with the models your plan gives you. Check that some are available."},
      {"node": "others", "say": {"$quote": {"alert": "TIP"}}}
    ]
  }
} -->

## Verify [AI engine](https://github.github.com/gh-aw/reference/engines/) access

Open [github.com/settings/copilot](https://github.com/settings/copilot) and confirm both show:

- **Copilot CLI is enabled**
- Some **Models are available**

This workshop uses GitHub Copilot end-to-end, so you do not need to configure any external provider API keys.

> [!TIP]
> [Agentic Workflows](https://github.github.com/gh-aw/introduction/overview/) supports multiple agent and model providers (for example, [Anthropic](https://github.github.com/gh-aw/reference/engines/#available-coding-agents) Claude Code, OpenAI Codex, and Google Gemini), but this workshop uses GitHub Copilot so you can stay focused on workflow concepts.

<!-- /cracktro:scene -->

<!-- journey: all -->
**Next:** Open [Set Up a Codespace](02a-setup-codespace.md).
<!-- /journey -->
