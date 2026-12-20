<!-- page-journey: all -->
<!-- page-adventure: core -->
<!-- learning:false -->

# Before we start

Before you dive in, confirm you have the accounts and tool access this workshop needs.

## Confirm account access

Sign in at [github.com](https://github.com). If you do not have an account yet, use the **Sign up** option there first.

## Prepare your environment

This workshop uses the **GitHub Copilot app** to work with your practice repository. You will connect a local repository session in the next step.

For the main path, install [Git](https://git-scm.com/downloads), the [GitHub CLI](https://cli.github.com/), and the [GitHub Copilot app](https://github.com/features/ai/github-app). You'll use the app to ask Copilot to create and revise workflows, and the CLI to compile them.

If you cannot install tools locally or prefer a hosted environment, use the [Codespaces backup appendix](appendix-codespaces.md) instead.

<!-- cracktro:scene {
  "v": 1,
  "id": "prerequisites-ai-engine",
  "use": "kinetic.diagram",
  "kicker": "The AI engine",
  "title": {"$heading": true},
  "notes": {
    "summary": "Every workflow in this workshop runs on GitHub Copilot, so learners confirm app access and available models before they start.",
    "say": {"$para": {"nth": 2}},
    "cue": "Step through the workflow, the engine, its models, then the engines you could swap in."
  },
  "args": {
    "nodes": [
      {"id": "workflow", "label": "Your workflow", "sub": "a Markdown brief", "at": [0, 0]},
      {"id": "copilot", "label": "Copilot app", "sub": "this workshop's authoring tool", "at": [1, 0]},
      {"id": "models", "label": "Models", "sub": "from your Copilot plan", "at": [2, 0]},
      {"id": "others", "label": "Other engines", "sub": "Claude Code, Codex, Gemini", "at": [1, 1]}
    ],
    "edges": [["workflow", "copilot"], ["copilot", "models"], ["workflow", "others"]],
    "steps": [
      {"node": "workflow", "say": "Every agentic workflow hands its Markdown brief to an AI engine, which does the work."},
      {"node": "copilot", "say": "Use the Copilot app to author workflows. Check that your Copilot plan and organization policy allow app access."},
      {"node": "models", "say": "The engine thinks with the models your plan gives you. Check that some are available."},
      {"node": "others", "say": {"$quote": {"alert": "TIP"}}}
    ]
  }
} -->

## Verify [AI engine](https://github.github.com/gh-aw/reference/engines/) access

Open [github.com/settings/copilot](https://github.com/settings/copilot) and confirm your Copilot plan has models available. If you use an organization account, ask an administrator to confirm the **GitHub Copilot app** policy is enabled.

This workshop uses GitHub Copilot end-to-end, so you do not need to configure any external provider API keys.

> [!TIP]
> [Agentic Workflows](https://github.github.com/gh-aw/introduction/overview/) supports multiple agent and model providers (for example, [Anthropic](https://github.github.com/gh-aw/reference/engines/#available-coding-agents) [Claude Code](https://github.github.com/gh-aw/reference/engines/claude/), [OpenAI Codex](https://github.github.com/gh-aw/reference/engines/codex/), and [Google Gemini](https://github.github.com/gh-aw/reference/engines/gemini/)), but this workshop uses GitHub Copilot so you can stay focused on workflow concepts.

<!-- /cracktro:scene -->

<!-- journey: all -->
**Next:** [Set Up the GitHub Copilot App](02a-setup-copilot-app.md).
<!-- /journey -->
