<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Rate limiting and concurrency controls that keep event-driven agentic workflows from running away</focus>
  <sources>
    <source>https://github.github.com/gh-aw/reference/rate-limiting-controls/</source>
    <source>https://github.github.com/gh-aw/reference/concurrency/</source>
  </sources>
  <rationale>Steps 22 and 26 mention timeouts and cost caps, but no step teaches learners to limit how often an event-driven workflow can start. Enterprise teams with busy repositories need a hands-on step for concurrency groups and per-user rate limits before enabling comment or PR triggers widely.</rationale>
</research-metadata>
-->

# Prevent Runaway Workflows with Rate Limits

> _Keep a busy repository from starting dozens of agent runs at once, so one noisy afternoon never becomes a surprise bill._

## :dart: What You'll Do

You'll add a concurrency group and a per-user rate limit to an event-driven workflow, such as your PR reviewer. Then you'll trigger it several times quickly and watch the extra runs get cancelled or queued. When you finish, you'll know which control to reach for when a trigger fires too often.

## :clipboard: Before You Start

- The PR reviewer workflow from [Step 14b](14b-pr-reviewer-workflow.md) compiled in your Codespace
- Familiarity with run summaries from [Step 8b](08b-interpret-your-run.md)

## Steps

### Know the built-in protections

Agentic workflows ship with safeguards already switched on. The `github-actions[bot]` account does not start new workflow events, so an issue your workflow creates can't trigger another run. Each workflow also gets its own **concurrency group**, which is a named lane that lets only one run use it at a time. Read more in [Rate Limiting Controls](https://github.github.com/gh-aw/reference/rate-limiting-controls/).

### Ask your agent to add limits

Start your AI agent in the Codespace terminal:

```bash
gh copilot
```

Then pass it this prompt:

```prompt
/agentic-workflows Update my pr-reviewer workflow so a new push cancels the older review for the same pull request, and so each user can start at most 3 runs per hour.
```

### Review the frontmatter

The agent should produce settings like these. `cancel-in-progress` stops an outdated run when a newer one arrives. `user-rate-limit` caps how often each person can trigger the workflow.

```yaml
---
on:
  pull_request:
    types: [opened, synchronize]
permissions:
  contents: read
  pull-requests: read
engine: copilot
concurrency:
  group: pr-review-${{ github.event.pull_request.number }}
  cancel-in-progress: true
user-rate-limit:
  max-runs-per-window: 3
  window: 60
safe-outputs:
  add-comment:
    max: 1
---

# PR reviewer

Review the pull request and leave one helpful comment.
```

> [!NOTE]
> `user-rate-limit` is experimental, so `gh aw compile` prints a warning. That is expected. Users with write access or higher are exempt by default.

### Compile and commit

Compile so the limits take effect in the lock file:

```bash
gh aw compile
```

Commit and push both the `.md` and `.lock.yml` files.

### Test the limits

Push two commits to a pull request within a minute. On the **Actions** tab, the first review run should show as cancelled and the second should finish.

### Choose the right control

| Problem | Control |
|---------|---------|
| Duplicate runs for the same PR or issue | `concurrency` with `cancel-in-progress` |
| One person triggering too often | `user-rate-limit` |
| A run that never finishes | `timeout-minutes` (see [Step 22](22-error-handling-and-resilience.md)) |
| Spending too much overall | AI credit budgets (see [Step 26](26-manage-costs-and-budgets.md)) |

> [!TIP]
> Add one limit at a time and run again. That way you know which control changed the behavior.

## :white_check_mark: Checkpoint

- [ ] Your workflow has a `concurrency:` block with `cancel-in-progress: true`
- [ ] Your workflow has a `user-rate-limit:` block with `max-runs-per-window` set
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] Two quick pushes produced one cancelled run and one completed run
- [ ] You can name the control that fits each row of the table above

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
