<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Understand the `dispatch-workflow` Safe Output

> _Optional detour: learn exactly what the `dispatch-workflow` allowlist and `max` cap protect, so you can tune your orchestrator with confidence._

## :dart: What You'll Do

You'll read the `dispatch-workflow` block in your orchestrator, learn what each field controls, and check that your allowlist and cap match the routing you designed.

## :clipboard: Before You Start

- You created `repo-orchestrator.md` in [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md).

## Steps

### Confirm the frontmatter

Open `.github/workflows/repo-orchestrator.md` and confirm the frontmatter contains:

```markdown .github/workflows/repo-orchestrator.md
safe-outputs:
  dispatch-workflow:
    workflows:
      - daily-status
      - pr-reviewer
    max: 1
```

### Read each field

| Field | What it does |
|-------|--------------|
| `workflows` | An allowlist — your orchestrator can only dispatch workflows named here. |
| `max: 1` | Caps one run to a single dispatch, so it can't trigger many specialists at once. |

The agent never gets a token that can start arbitrary workflows. It declares which specialist it wants, and the safe-output layer checks the declaration against the allowlist and cap.

> [!NOTE]
> `dispatch-workflow` triggers the named workflow with a `workflow_dispatch` event. The specialist runs asynchronously in its own Actions job. Your orchestrator does not wait for it to complete.

### Check your allowlist against your routing

1. List every specialist your task brief can dispatch.
2. Confirm each one appears under `workflows:`.
3. Confirm each specialist workflow supports `workflow_dispatch` so it can be triggered.
4. Remove any workflow from the list that your brief never dispatches.

Run `gh aw compile repo-orchestrator` after any change.

## :white_check_mark: Checkpoint

- [ ] You can explain what the `workflows` allowlist prevents
- [ ] You can explain why `max: 1` keeps orchestrator behavior predictable
- [ ] Every dispatched specialist is listed in the allowlist and nothing extra is listed

**Return to the main adventure:** [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md)
