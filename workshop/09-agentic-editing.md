<!-- page-journey: all -->
<!-- page-adventure: core -->
# Refine, Test, and Improve Your Workflow

_The fastest path to a better workflow is a tight loop: describe what you want, review the diff, test, and compare the result._

<!-- cracktro:scene {
  "v": 1,
  "id": "refine-loop",
  "use": "kinetic.scene",
  "kicker": "One problem per round",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "Every round is the same loop: one problem, one prompt, one commit, one fresh run to compare.",
    "cue": "Ask the room which mode they'd pick for a blank summary before you light Debug."
  },
  "sources": {
    "ask": {"$fence": {"lang": "prompt", "nth": 1}},
    "edit": {"$fence": {"lang": "prompt", "nth": 2}},
    "debug": {"$fence": {"lang": "prompt", "nth": 3}},
    "optimize": {"$fence": {"lang": "prompt", "nth": 4}},
    "commit": {"$fence": {"lang": "bash", "nth": 2}}
  },
  "args": {
    "layout": {"cols": [{"stack": ["prompt", "loop"], "sizes": [2, 3]}]},
    "panels": {
      "prompt": {"kind": "code", "title": "GitHub Copilot app", "src": {"$src": "ask"}},
      "loop": {
        "kind": "diagram",
        "title": "Refine loop",
        "nodes": [
          {"id": "observe", "label": "Observe", "sub": "one problem", "at": [0, 1]},
          {"id": "edit", "label": "Edit", "sub": "brief", "at": [1, 0]},
          {"id": "debug", "label": "Debug", "sub": "fallback", "at": [1, 1]},
          {"id": "optimize", "label": "Optimize", "sub": "tokens", "at": [1, 2]},
          {"id": "commit", "label": "Commit", "sub": ".md + .lock.yml", "at": [2, 1]},
          {"id": "rerun", "label": "Rerun", "sub": "compare", "at": [3, 1]}
        ],
        "edges": [
          ["observe", "edit"], ["observe", "debug"], ["observe", "optimize"],
          ["edit", "commit"], ["debug", "commit"], ["optimize", "commit"],
          ["commit", "rerun"]
        ],
        "show": []
      }
    },
    "beats": [
      {
        "loop": {"show": ["observe"], "lit": ["observe"]},
        "say": {"$para": {"nth": 10}}
      },
      {
        "prompt": {"src": {"$src": "edit"}, "title": {"$heading": {"level": 2, "nth": 5}}},
        "loop": {"show": ["observe", "edit"], "lit": ["edit"]},
        "say": "Edit when the output is generic. Ask for one specific instruction, then review the diff."
      },
      {
        "prompt": {"src": {"$src": "debug"}, "title": {"$heading": {"level": 2, "nth": 6}}},
        "loop": {"show": ["observe", "edit", "debug"], "lit": ["debug"]},
        "say": "Debug when the output is empty or wrong. Describe what you saw and ask for the likely cause."
      },
      {
        "prompt": {"src": {"$src": "optimize"}, "title": {"$heading": {"level": 2, "nth": 7}}},
        "loop": {"show": ["observe", "edit", "debug", "optimize"], "lit": ["optimize"]},
        "say": "Optimize once the output is right, so a scheduled run spends fewer credits."
      },
      {
        "prompt": {"src": {"$src": "commit"}, "title": {"$heading": {"level": 2, "nth": 8}}},
        "loop": {"show": ["observe", "edit", "debug", "optimize", "commit"], "lit": ["commit"]},
        "say": "Commit the workflow and its recompiled lock file together, so the run uses your change."
      },
      {
        "loop": {"show": ["observe", "edit", "debug", "optimize", "commit", "rerun"], "lit": ["rerun", "observe"]},
        "transfer": [{"from": "loop:rerun", "to": "loop:observe", "text": "next round"}],
        "say": "Trigger a fresh run and compare it with the last one. Keep the change, or revert it and try again."
      }
    ]
  }
} -->

## :dart: What You'll Do

You'll use the `agentic-workflows` Copilot skill — installed in your practice repository during Step 7 — to edit, debug, and optimize `daily-report-status.md`, then trigger a fresh run and compare the output against the previous one.

By the end of this step, your workflow will produce more useful output, and you'll have a repeatable iteration loop you can use any time the workflow output is vague, incorrect, or missing something important.

## :clipboard: Before You Start

- Completed [Interpret Your First Run](08b-interpret-your-run.md)
- Your `daily-report-status` workflow has at least one completed run
- `.github/skills/agentic-workflows/` exists in your practice repository (created during Step 7)

## What is the agentic-workflows skill?

The `agentic-workflows` skill is a Copilot skill installed in your practice repository. It acts as a dispatcher: when you describe a workflow task in plain English and mention the skill by name, it routes your request to the right editing, debugging, or optimizing prompt and makes changes directly in your repository.

Use it in an interactive session in the GitHub Copilot app:

```prompt
Use the `agentic-workflows` skill to [your request here]
```

The skill recognizes three core task types — **Edit**, **Debug**, and **Optimize** — and routes your request to the matching prompt. Review each proposed diff before accepting it.

> [!TIP]
> **Optional Side Quest:** Want the full task-type table with example trigger phrases, plus practice scenarios for matching a request to the right task type? Work through [Side Quest: How the `agentic-workflows` Skill Dispatcher Works](side-quest-10-03-skill-dispatcher.md), then come back here.

## Start With One Concrete Observation

Open the latest run in the **Actions** tab and look for one thing you want to improve.

Good examples:

- The summary is too generic.
- An important detail is missing.
- The tone feels too stiff.
- The formatting is inconsistent.

Pick only one problem for this round. Small, isolated changes make it much easier to tell what actually improved the result.

## Edit: improve the workflow brief

After reviewing the run output, you may have noticed the agent's comment was generic. You'll now make the brief more specific so the agent explains _why_ the most-reacted issue matters, not just which one it is.

In your GitHub Copilot app session for the practice repository, ask:

```prompt
Use the `agentic-workflows` skill to update .github/workflows/daily-report-status.md
so that the agent adds one sentence explaining why resolving the most-reacted issue
would benefit the team. Keep the existing [safe-output](https://github.github.com/gh-aw/reference/safe-outputs/) constraint (at most one comment).
```

The skill loads the update prompt, makes the targeted change to the Markdown body, recompiles the workflow, and shows you the diff. Review the updated Markdown body and confirm the new instruction is clear and specific before committing.

<details>
<summary>:desktop_computer: Terminal path</summary>

Open `.github/workflows/daily-report-status.md` and add one sentence to the Markdown body, such as:

```text
After identifying the most-reacted issue, write one sentence explaining why resolving it
would benefit the team, based on the issue title and description.
```

Recompile and push:

```bash
gh aw compile
git add .
git commit -m "feat: add team-benefit sentence to daily-report-status brief"
git push
```

</details>

## Debug: investigate unexpected output

If your run from Step 8 finished but the output was empty, vague, or missing entirely, use the skill to diagnose the most likely cause and propose a fix.

In your GitHub Copilot app session, ask this prompt, replacing the bracketed text with what you actually observed:

```prompt
Use the `agentic-workflows` skill to debug .github/workflows/daily-report-status.md.
The last run [describe the problem — for example: "posted a comment but left the
summary blank" or "finished without posting anything"].
Suggest the most likely cause and propose one change to the workflow brief to fix it.
```

The skill reads the workflow file, identifies likely causes — such as a vague brief, a missing fallback instruction, or an over-broad safe-output surface — and proposes a targeted, minimal fix.

<details>
<summary>:desktop_computer: Terminal path</summary>

Open the run log from the **Actions** tab and find the first `Tool call` the agent made. Then open `.github/workflows/daily-report-status.md` and add one fallback instruction to the Markdown body, such as:

```text
If no open issues have 👍 reactions, post a comment on the most recently updated
open issue instead.
```

Recompile and push the change.

</details>

## Optimize: reduce token usage

Once the workflow produces correct output, you can reduce how much [AI Credit](https://github.github.com/gh-aw/reference/cost-management/#ai-credits-aic) it uses per run. This matters especially for workflows that run on a [schedule](https://github.github.com/gh-aw/reference/triggers/#scheduled-triggers-schedule).

In your GitHub Copilot app session, ask:

```prompt
Use the `agentic-workflows` skill to optimize .github/workflows/daily-report-status.md
to reduce token usage. Apply only changes that do not change the workflow's outcome.
```

The skill applies techniques such as removing redundant instructions, consolidating repeated constraints, and trimming unused safe-output declarations.

<details>
<summary>:desktop_computer: Terminal path</summary>

Review the Markdown body of your workflow and remove any sentences that repeat the same constraint or restate something already enforced by [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/#frontmatter-elements) (for example, "post only one comment" if `safe-outputs` already limits you to one comment). Recompile after each removal so you can verify nothing breaks.

</details>

## Commit Both Workflow Files

Commit both the source workflow and the recompiled [lock file](https://github.github.com/gh-aw/reference/glossary/#workflow-lock-file-lockyml):

```bash
git add .
git commit -m "refine daily-report-status workflow output"
git push
```

If your workflow uses a different filename, stage that `.md` file and its matching `.lock.yml` file instead.

## Trigger a Fresh Run and Compare

Use [**workflow_dispatch**](https://github.github.com/gh-aw/reference/triggers/) from the **Actions** tab to trigger a new run. Then compare the latest result with the previous one.

Ask yourself:

- Did the new run reflect the change you made?
- Is the output more useful than before?
- Did you improve the original problem without creating a new one?

If yes, keep the change. If not, revert the change and try a different adjustment.

If you want a stricter review loop, score each run for accuracy, completeness, and tone before you decide what to change next.

## :white_check_mark: Checkpoint

- [ ] I identified one specific problem from a real workflow run
- [ ] I used the `/agentic-workflows` skill (or made a manual edit) to address it
- [ ] The compiled lock file was updated and committed alongside the workflow source
- [ ] Both `daily-report-status.md` and `daily-report-status.lock.yml` are committed and pushed
- [ ] I compared the new run with the previous run and decided what to change next

<!-- journey: all -->
**Next:** [What's Next? Keep Exploring](14-next-steps.md)
<!-- /journey -->
