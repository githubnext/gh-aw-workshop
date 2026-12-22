<!-- page-journey: all -->
<!-- page-adventure: core -->
# Interpret Your First Run

_Your first run is more useful when you can explain what the agent did and why._

## :dart: What You'll Do

You'll read the live log from Step 8, find the workflow's output, and learn three quick checks for common run problems.

## :clipboard: Before You Start

- Completed [Run and Watch Your Workflow](08-run-your-workflow.md)
- Your **Daily Report Status** workflow has at least one completed run

<!-- cracktro:scene {
  "v": 1,
  "id": "agent-loop-log",
  "use": "kinetic.scene",
  "kicker": "Decided, acted, finished",
  "title": {"$heading": true},
  "notes": {
    "summary": {"$para": true},
    "say": "You don't need every line. Find where the agent decided, where it acted, and whether it finished.",
    "cue": "Ask the room to point at the first Tool call before you light it."
  },
  "sources": {
    "ok": {"$fence": {"nth": 1}},
    "fail": {"$fence": {"nth": 3}}
  },
  "args": {
    "layout": {"cols": [{"stack": ["log", "loop"], "sizes": [1, 1]}]},
    "panels": {
      "log": {"kind": "code", "title": "Live log", "src": {"$src": "ok"}},
      "loop": {
        "kind": "diagram",
        "title": "Agent loop",
        "nodes": [
          {"id": "plan", "label": "Planning", "sub": "decides", "at": [0, 0.5]},
          {"id": "tool", "label": "Tool call", "sub": "acts", "at": [1, 0.5]},
          {"id": "result", "label": "Result", "sub": "reads back", "at": [2, 0.5]},
          {"id": "done", "label": "Done", "sub": "finished", "at": [3, 0]},
          {"id": "failed", "label": "Failed", "sub": "403 Forbidden", "at": [3, 1]}
        ],
        "edges": [["plan", "tool"], ["tool", "result"], ["result", "done"], ["result", "failed"]],
        "show": []
      }
    },
    "beats": [
      {
        "log": {"focus": {"$lines": {"in": "ok", "match": "^🤔 Planning"}}},
        "loop": {"show": ["plan"], "lit": ["plan"]},
        "say": "A Planning line is where the agent decides what to look for."
      },
      {
        "log": {"focus": {"$lines": {"in": "ok", "match": "list_issues"}}},
        "loop": {"show": ["plan", "tool"], "lit": ["tool"]},
        "transfer": [{"from": "loop:plan", "to": "loop:tool", "text": "act"}],
        "say": "A Tool call is where it acts. Here it lists the open issues."
      },
      {
        "log": {"focus": {"$lines": {"in": "ok", "match": "^📥 Result"}}},
        "loop": {"show": ["plan", "tool", "result"], "lit": ["result"]},
        "say": "The result comes back, and the agent reads it before it decides again."
      },
      {
        "log": {"focus": {"$lines": {"in": "ok", "match": "^🤔 Thinking", "through": "add_comment"}}},
        "loop": {"show": ["plan", "tool", "result"], "lit": ["plan", "tool"]},
        "transfer": [{"from": "loop:result", "to": "loop:plan", "text": "loop"}],
        "say": "It loops once more: a new thought, then a safe-output call that writes the comment."
      },
      {
        "log": {"focus": {"$lines": {"in": "ok", "match": "^✅ Done"}}},
        "loop": {"show": ["plan", "tool", "result", "done"], "lit": ["done"]},
        "say": "Done means it finished. Now check the issue to confirm the comment is really there."
      },
      {
        "log": {"src": {"$src": "fail"}, "title": "Failed run", "focus": {"$lines": {"in": "fail", "match": "^📥 Error"}}},
        "loop": {"show": ["plan", "tool", "result", "done", "failed"], "lit": ["failed"]},
        "say": "A 403 in the result ends the run. Check permissions before you re-read the brief."
      }
    ]
  }
} -->
## Read the live log

Open the completed **Daily Report Status** run from the **Actions** tab and click the job name. The log usually moves through a simple pattern: the [agent](https://github.github.com/gh-aw/reference/glossary/#ai-agent) thinks, calls a [tool](https://github.github.com/gh-aw/reference/tools/), receives a result, and finishes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08b-agent-loop-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08b-agent-loop-light.svg">
  <img alt="Agent execution loop: Planning leads to a Tool Call, which returns a Result; the agent loops back or ends with Done" src="images/08b-agent-loop-light.svg">
</picture>

```text
🤔 Planning...  Searching for open issues with 👍 reactions
🔧 Tool call:   github.list_issues
📥 Result:      3 issues found
🤔 Thinking...  Issue #4 has the most 👍 reactions
🔧 Tool call:   safeoutputs add_comment
✅ Done
```

The important question is not "Can I read every line?" It is "Can I tell where the agent decided, where it acted, and whether it finished?" Find the first `Tool call` in your own run and fill in the template below:

```text
First Tool call I saw:         [tool name, e.g. github.list_issues]
What it was trying to do:      [one sentence description]
```

## Check the output

After the run finishes, scroll to the **Summary** section on the run page. This gives you the short version of what the agent believes it did, including the [safe-output action](https://github.github.com/gh-aw/reference/safe-outputs/) it used.

Then verify the real output in your repository. For **Daily Report Status**, that usually means opening the issue the agent touched and confirming the comment or new issue is actually there. The GitHub change is the ground truth behind the [safe-output](https://github.github.com/gh-aw/reference/safe-outputs/) record.

You can optionally explore [Safe outputs](https://github.github.com/gh-aw/cracktro/#safe-outputs) in the interactive presentation (cracktro).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08-run-summary-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08-run-summary-light.svg">
  <img alt="Workflow run summary panel" src="images/08-run-summary-light.svg">
</picture>

## Check common error patterns first

If your run does not look right, work through these three checks in order before changing anything in the workflow.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/08b-error-checks-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/08b-error-checks-light.svg">
  <img alt="Three quick checks for a failed workflow run: check if the workflow appears in Actions, then if the log shows useful action, then if anything changed in GitHub" src="images/08b-error-checks-light.svg">
</picture>

- **The workflow never appears in Actions** — confirm the workflow file is committed on `main`, then refresh. If you use the terminal path, run `gh aw compile` to catch [compile](https://github.github.com/gh-aw/reference/compilation-process/) errors.
- **The log shows lots of thinking but no useful action** — your instructions may be too vague. Keep the run open, then refine the workflow body in a later step.
- **The run finishes but nothing changed in GitHub** — make sure your repository has an open issue and that the workflow had [permission](https://github.github.com/gh-aw/reference/permissions/#permission-scopes) to write.

Knowing what a failed run looks like helps you spot permission issues at a glance, before you spend time re-reading the brief:

```text
🤔 Planning...  Searching for open issues
🔧 Tool call:   github.list_issues
📥 Error:       403 Forbidden — insufficient permissions
❌ Failed
```

If these checks do not resolve the issue, the [Side Quest: Diagnosing Common Agent Output Patterns](side-quest-09-01-debug-output.md) covers additional cases.

<!-- /cracktro:scene -->
## Reflect

Before you mark the checkpoint, take two minutes to apply what you just read to your own run.

**Practice prompt 1 — trace the decision:** Find the first `Tool call` in your run log and answer: what question was the agent trying to answer at that moment, and what information did it get back?

**Practice prompt 2 — judge the outcome:** Compare the run summary to the actual GitHub change (the comment or issue). Did the agent do what you expected? Write one sentence saying what matched and, if anything, what was different.

Put your answers in a scratch file, your editor, or wherever you keep notes. You will refer back to this comparison when you refine the workflow in the next step.

## :white_check_mark: Checkpoint

- [ ] I opened the run summary and found the safe-output note
- [ ] I verified the real GitHub output that the workflow created
- [ ] I traced the first tool call and noted what the agent was trying to do
- [ ] I compared the run summary to the actual GitHub change and noted the result
- [ ] I know the first check to make if a run is missing, confused, or finished without writing anything
- [ ] I can identify whether a run failed due to a permission error, a vague brief, or a missing output

<!-- journey: all -->
**Next:** [Refine, Test, and Improve Your Workflow](09-agentic-editing.md)
<!-- /journey -->

