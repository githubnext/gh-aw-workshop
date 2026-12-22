<!-- page-journey: all -->
<!-- page-adventure: core -->
# Configure Copilot Access for Agentic Workflows

## :clipboard: Before You Start

Complete [Write Your First Agentic Workflow](07-your-first-workflow.md) first. Its source file and compiled [lock file](https://github.github.com/gh-aw/reference/glossary/#workflow-lock-file-lockyml) must be committed to your practice repository.

## :dart: What You'll Do

You'll choose your [billing](https://github.github.com/gh-aw/reference/billing/) path for the agentic workflow and configure its source file before continuing to [Step 8](08-run-your-workflow.md).

The Copilot app session you used in Step 7 is only for authoring. Its model access does not configure the [engine](https://github.github.com/gh-aw/reference/engines/#built-in-ai-engines) or billing used by the workflow when it runs in [GitHub Actions](https://github.github.com/gh-aw/guides/github-actions-primer/).

<!-- cracktro:scene {
  "v": 1,
  "id": "billing-path-choice",
  "use": "kinetic.scene",
  "kicker": "Model access",
  "title": {"$heading": true},
  "notes": {
    "summary": "Learners choose who pays for model calls: the org through copilot-requests, or their own token in a secret. Either way they recompile and push.",
    "say": "Two paths, one setting: keep copilot-requests for org billing, or use your own token.",
    "cue": "Step through the two branches, then the shared recompile and push."
  },
  "args": {
    "layout": {"cols": [{"stack": ["flow", "terms"], "sizes": [3, 2]}]},
    "panels": {
      "flow": {
        "kind": "diagram",
        "title": "Configure workflow billing",
        "nodes": [
          {"id": "access", "label": "Actions workflow", "sub": "Copilot runtime", "at": [0, 0.5]},
          {"id": "org", "label": "Centralized", "sub": "org billing", "at": [1, 0]},
          {"id": "personal", "label": "Personal", "sub": "your own PAT", "at": [1, 1]},
          {"id": "compile", "label": "Recompile", "sub": "gh aw compile", "at": [2, 0.5]},
          {"id": "push", "label": "Commit and push", "sub": "both files", "at": [3, 0.5]}
        ],
        "edges": [["access", "org"], ["access", "personal"], ["org", "compile"], ["personal", "compile"], ["compile", "push"]],
        "show": []
      },
      "terms": {
        "kind": "text",
        "title": "Key setting",
        "items": [
          {"$table": {"row": "Organization provides centralized Copilot billing for Actions", "col": "Key setting"}},
          {"$table": {"row": "Personal repo, or org does not provide centralized billing", "col": "Key setting"}}
        ],
        "show": "none"
      }
    },
    "beats": [
      {
        "flow": {"show": ["access"], "lit": ["access"]},
        "say": "Choose how the workflow will access Copilot and who pays for its model calls."
      },
      {
        "flow": {"show": ["access", "org"], "lit": ["org"]},
        "terms": {"show": "1", "focus": "1"},
        "links": [{"from": "terms:1", "to": "flow:org"}],
        "say": {"$quote": {"alert": "NOTE"}}
      },
      {
        "flow": {"show": ["access", "org", "personal"], "lit": ["personal"]},
        "terms": {"show": "1-2", "focus": "2"},
        "links": [],
        "say": "On a personal repo, your own token pays instead, so the workflow reads it from a secret."
      },
      {
        "flow": {"show": ["access", "org", "personal", "compile", "push"], "lit": ["compile", "push"]},
        "terms": {"focus": null},
        "links": [],
        "say": "Either way, recompile and push, so the lock file matches the path you chose."
      }
    ]
  }
} -->
## Choose a billing path

> [!NOTE]
> For golden-ticket workshops, billing is pre-provisioned by your org. Use the **Organization centralized billing** path unless your instructor says otherwise.

Choose the path that matches your repository setup:

| Situation | Path | Key setting |
|---|---|---|
| Organization provides centralized Copilot billing for Actions | **Organization centralized billing** | Keep `copilot-requests: write`; no secret needed |
| Personal repo, or org does not provide centralized billing | **Personal billing** | Remove `copilot-requests: write`; add `COPILOT_GITHUB_TOKEN` secret |

### Configure centralized billing

Confirm `permissions:` includes `copilot-requests: write` in `.github/workflows/daily-report-status.md`, then recompile and commit:

```bash
gh aw compile
git add .
git commit -m "chore: confirm centralized billing lock file"
git push
```

### Configure personal billing

Remove `copilot-requests: write` from `.github/workflows/daily-report-status.md`, add your PAT as secret `COPILOT_GITHUB_TOKEN` in repository settings, then recompile and commit:

```bash
gh aw compile
git add .
git commit -m "chore: configure personal billing path"
git push
```

For step-by-step guidance on PAT configuration and secret setup, see [Side Quest: Copilot Billing Paths](side-quest-07d-billing-paths.md).

<!-- /cracktro:scene -->
## :white_check_mark: Checkpoint

- [ ] I chose a billing path and completed all configuration steps
- [ ] I can name which billing path I chose and verified `copilot-requests: write` presence or `COPILOT_GITHUB_TOKEN`
- [ ] My source file and compiled lock file reflect the chosen method
- [ ] Both files are committed to `main`
- [ ] I am ready for [Run and Watch Your Workflow](08-run-your-workflow.md)

<!-- journey: all -->
**Next:** [Run and Watch Your Workflow](08-run-your-workflow.md)
<!-- /journey -->
