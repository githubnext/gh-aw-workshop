<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: The `dispatch-workflow` Safe Output

> _Optional: learn how an orchestrator safely starts a specialist workflow, and why every dispatch has an explicit allowlist and cap._

## :dart: What You'll Do

You'll read how the [`dispatch-workflow`](https://github.github.com/gh-aw/reference/safe-outputs/#workflow-dispatch-dispatch-workflow) safe output works, then configure its `workflows` allowlist and `max` cap for one orchestrator. You'll also prepare a specialist workflow so that it can be dispatched at all.

## :clipboard: Before You Start

- You completed [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md) through the design step.
- You have a specialist workflow that you can run manually, such as `daily-status` or `pr-reviewer`.

## Steps

### Understand what a dispatch is

`dispatch-workflow` lets your agent ask GitHub to start another workflow in the same repository. Under the hood, the safe-output handler calls the GitHub API to fire a `workflow_dispatch` event for the workflow you name.

Three properties matter for a learner:

- **The agent does not run the specialist itself.** It emits a request, and the safe-output job performs the dispatch after the agent finishes.
- **The specialist runs as a separate workflow run.** Your orchestrator does not wait for it to finish, and its result appears in its own run.
- **Attribution changes.** The specialist's `github.actor` is replaced by the actor that triggered the dispatch.

> :thinking: **Predict:** If your orchestrator dispatches `pr-reviewer` and the review fails, which run shows the failure: the orchestrator run, the `pr-reviewer` run, or both? Write down your answer before you continue.

### Compare dispatch with a direct call

`dispatch-workflow` is one of two ways to chain workflows. The other is `call-workflow`, which runs the specialist inside the same run as a reusable job.

| | `dispatch-workflow` | `call-workflow` |
|---|---|---|
| Mechanism | Runtime `workflow_dispatch` API call | Compile-time `uses:` job |
| Specialist trigger | `workflow_dispatch` | `workflow_call` |
| Runs in the parent run? | No, it starts a separate run | Yes, as a job in the same run |
| Actor attribution | Replaced by the dispatching actor | Preserved |

Choose `dispatch-workflow` when the specialist can run on its own schedule or outlives the orchestrator. Choose `call-workflow` when the orchestrator must wait for the result.

### Configure the allowlist and cap

In your orchestrator's frontmatter, `workflows` lists the only workflows the agent may dispatch, and `max` limits how many dispatches one run may make:

```markdown .github/workflows/repo-orchestrator.md
---
safe-outputs:
  dispatch-workflow:
    workflows:
      - daily-status
      - pr-reviewer
    max: 1
---
```

- `workflows` is an **allowlist**. An agent request for any other workflow is rejected.
- `max` defaults to `1`. Keep it low for orchestrators so one bad decision cannot fan out into many runs.

When `workflows` lists exactly one workflow, the agent may omit the name and gh-aw uses the only allowed target. With two or more, the agent must name the target explicitly.

### Make the specialist dispatchable

A workflow can be dispatched only if it declares the `workflow_dispatch` trigger. Open the specialist's frontmatter and confirm it has this trigger:

```markdown .github/workflows/daily-status.md
---
on:
  schedule: daily
  workflow_dispatch: {}
---
```

Recompile the specialist after you change its trigger with `gh aw compile`. If you want the orchestrator to pass values into the specialist, declare them as `workflow_dispatch` inputs on the specialist:

```markdown .github/workflows/pr-reviewer.md
---
on:
  workflow_dispatch:
    inputs:
      pr_number:
        description: "Pull request number to review"
        required: true
        type: string
---
```

> [!NOTE]
> The compiler checks each listed workflow at compile time. It fails if a name does not exist, if the target lacks `workflow_dispatch`, or if a workflow dispatches itself.

### Check the dispatch in the Actions tab

After your orchestrator run finishes, open the **Actions** tab and look for a new run of the specialist workflow. It was started by a `workflow_dispatch` event, and it runs separately from the orchestrator.

If no specialist run appears, check these in order:

1. The workflow name the agent requested is listed in `workflows`.
2. The specialist's `.lock.yml` is committed and declares `workflow_dispatch`.
3. The `max` cap has not already been used in the same run.

## :white_check_mark: Checkpoint

- [ ] You can explain why the agent does not run the specialist directly
- [ ] You can name one difference between `dispatch-workflow` and `call-workflow`
- [ ] Your orchestrator's `dispatch-workflow` block has an explicit `workflows` list and a `max` value
- [ ] Your specialist declares a `workflow_dispatch` trigger
- [ ] You confirmed a specialist run was started by the dispatch, or you can explain why it was skipped

---

<!-- journey: all -->
**Return to the main adventure:** [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md)
<!-- /journey -->
