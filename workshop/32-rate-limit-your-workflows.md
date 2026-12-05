<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Rate limiting controls — preventing runaway runs with `stop-after`, `user-rate-limit`, and safe-output `max`</focus>
  <sources>
    <source>https://github.github.com/gh-aw/reference/rate-limiting-controls/</source>
    <source>https://github.github.com/gh-aw/reference/concurrency/</source>
  </sources>
  <rationale>Steps 14b, 22, and 26 cover event triggers, resilience, and cost budgets, but no step shows how to stop a chat-triggered workflow from being run too often. Enterprise teams that expose comment-triggered workflows to many users need per-user limits and an automatic end date.</rationale>
</research-metadata>
-->

# Rate Limit Your Workflows

> _Keep a popular workflow from running away with your budget by capping how often it can start._

## :dart: What You'll Do

You'll add two guardrails to an event-driven workflow: a per-user run limit and an automatic stop date. Then you'll trigger the workflow repeatedly and watch the limit cancel the extra runs. When you finish, a busy repository can't burn through your AI credits by accident.

## :clipboard: Before You Start

- The PR reviewer workflow from [Step 14b](14b-pr-reviewer-workflow.md) in your Codespace
- The budget settings from [Step 26](26-manage-costs-and-budgets.md)

## Steps

### Know the built-in protections

Agentic workflows already run one agent job per AI engine at a time, so runs queue instead of piling up. The `github-actions[bot]` account also doesn't trigger new workflow events, which stops loops where one workflow wakes another. You'll add limits on top of those.

### Ask your agent to add the limits

Start your AI agent in the Codespace terminal:

```bash
gh copilot
```

Then pass it this prompt:

```prompt
/agentic-workflows Update my pr-reviewer workflow so each person can trigger it at most 3 times per hour, and so it stops accepting new runs after 48 hours.
```

### Review the frontmatter

The agent should produce settings like these. Replace the trigger with whatever your workflow already uses.

```yaml
---
on:
  slash_command:
    name: review
    events: [pull_request_comment]
  stop-after: +48h
user-rate-limit:
  max-runs-per-window: 3
  window: 60
permissions:
  contents: read
  pull-requests: read
engine: copilot
safe-outputs:
  add-comment:
    max: 1
---

# Rate-limited reviewer

Read the pull request and post one short review comment.
```

Here is what each setting does:

- `on.stop-after: +48h` checks a deadline before each run and skips the run once 48 hours have passed.
- `user-rate-limit` counts recent runs per person. The run is cancelled when someone goes over `max-runs-per-window` within the `window` (in minutes).
- `max: 1` under `add-comment` caps how many comments one run can write.

> [!NOTE]
> `user-rate-limit` is experimental, so `gh aw compile` prints a warning. That's expected. People with write access or higher are exempt unless you set `ignored-roles: []`.

### Compile and commit

```bash
gh aw compile
```

Commit both the `.md` and `.lock.yml` files, then push to your repository.

### Try to exceed the limit

Open a pull request in your repository. Comment `/review` four times in a row. Then open the **Actions** tab on GitHub.com. The first runs finish normally, and the extra run is cancelled during its pre-activation check.

> [!TIP]
> If you have write access, your runs are exempt and nothing is cancelled. Test with `ignored-roles: []` temporarily, or ask a teammate with read access to comment.

## :white_check_mark: Checkpoint

- [ ] Your workflow has `stop-after` and `user-rate-limit` in its frontmatter
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] You saw a run cancelled in the **Actions** tab after exceeding the limit
- [ ] You can explain how `stop-after`, `user-rate-limit`, and `max` each limit a different kind of runaway behaviour

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
