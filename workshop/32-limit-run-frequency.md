<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Run-frequency guardrails — `user-rate-limit`, `stop-after`, and concurrency controls that stop a workflow from running too often</focus>
  <sources>
    <source>https://github.github.com/gh-aw/reference/rate-limiting-controls/</source>
    <source>https://github.github.com/gh-aw/reference/concurrency/</source>
  </sources>
  <rationale>Step 26 caps cost per run and per day, and Step 22 covers failure handling, but no step teaches learners to limit how often an event-driven workflow can be triggered. Teams that expose a workflow to issue comments or pull requests need a hands-on step for per-user rate limits and an expiry date.</rationale>
</research-metadata>
-->

# Limit How Often Your Workflow Runs

> _Event-driven workflows can fire many times in an hour — set a ceiling so one busy afternoon never becomes a surprise bill._

## :dart: What You'll Do

You'll add two guardrails to an event-driven workflow: a per-user rate limit and an automatic expiry. Then you'll trigger the workflow repeatedly and watch the extra runs get cancelled. When you finish, you'll know how to keep a popular workflow predictable.

## :clipboard: Before You Start

- The PR reviewer workflow from [Step 14b](14b-pr-reviewer-workflow.md), or any workflow that runs on events
- The cost settings from [Step 26](26-manage-costs-and-budgets.md) are helpful but not required

## Steps

### Understand the three controls

Each control answers a different question:

| Control | Question it answers |
|---------|---------------------|
| `user-rate-limit` | How many times can one person trigger this workflow per window? |
| `stop-after` | When should this workflow stop running altogether? |
| Concurrency | Can two runs happen at the same time? |

Concurrency is already handled for you. gh-aw adds a concurrency group to every compiled workflow, so runs of the same workflow queue instead of overlapping. You'll focus on the first two. See the [rate limiting controls reference](https://github.github.com/gh-aw/reference/rate-limiting-controls/) for the full list.

### Ask your agent to add the limits

Start your AI agent in the Codespace terminal:

```bash
gh copilot
```

Then pass it this prompt:

```prompt
/agentic-workflows Limit my pr-reviewer workflow to 3 runs per user per hour and stop it automatically after 7 days.
```

### Review the frontmatter

Your agent should produce settings like these. The `user-rate-limit` key is experimental, so `gh aw compile` prints a warning. That's expected.

```yaml
---
on:
  issue_comment:
    types: [created]
  stop-after: +7d
permissions:
  contents: read
  issues: read
  pull-requests: read
engine: copilot
user-rate-limit:
  max-runs-per-window: 3
  window: 60
---

# Rate-limited helper

Reply to the comment with a one-sentence summary of the discussion.
```

Here, `window` is measured in minutes. Users with `admin`, `maintain`, or `write` roles are exempt by default, so set `ignored-roles: []` if you want the limit to apply to everyone.

> [!NOTE]
> `stop-after` lives under `on:` and accepts absolute dates or relative values such as `+48h`. The smallest unit is hours.

### Recompile

Compile in the terminal, then commit the `.md` and `.lock.yml` files:

```bash
gh aw compile
```

### Trigger it more than three times

Using an account that isn't exempt, such as a test user without write access, post four comments on an issue within an hour. Open the **Actions** tab on GitHub.com and find the runs.

### Read the result

The first three runs go through. The fourth is cancelled by the pre-activation job before the agent starts, so it costs no AI credits.

> [!TIP]
> If a run is cancelled unexpectedly, open its **pre_activation** job log first. It tells you whether the rate limit, concurrency queue, or `stop-after` date caused it.

## :white_check_mark: Checkpoint

- [ ] Your workflow frontmatter includes `user-rate-limit` with `max-runs-per-window` and `window`
- [ ] Your workflow frontmatter includes a `stop-after` value
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] You saw an over-limit run cancelled in the **Actions** tab
- [ ] You can explain why an exempt role (such as `write`) never hits the limit by default

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
