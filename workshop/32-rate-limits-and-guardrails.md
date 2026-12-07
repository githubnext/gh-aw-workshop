<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Rate limiting controls — stopping runaway runs with timeouts, per-user limits, and daily AI credit caps</focus>
  <sources>
    <source>https://github.github.com/gh-aw/reference/rate-limiting-controls/</source>
    <source>https://github.github.com/gh-aw/reference/concurrency/</source>
  </sources>
  <rationale>Steps 22 and 26 touch timeouts and budgets, but no step teaches the full set of guardrails that stop an event-driven workflow from running too often. Enterprise teams with shared runners and shared AI budgets need a hands-on step for limiting how often, how long, and how much a workflow can run.</rationale>
</research-metadata>
-->

# Stop Runaway Runs with Rate Limits and Guardrails

> _An event-driven workflow can fire dozens of times in an hour — guardrails make sure it never costs more than you planned._

## :dart: What You'll Do

You'll add three guardrails to a workflow that reacts to events, such as the PR reviewer. Each one limits a different thing: how long a run lasts, how often one person can trigger it, and how many AI credits it can use per day. When you finish, you'll know which guardrail fits which risk.

## :clipboard: Before You Start

- A compiled event-driven workflow from [Build Your First Event-Driven Workflow: PR Auto-Reviewer](14b-pr-reviewer-workflow.md)
- Familiarity with AI credits (AIC) from [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md)

## Steps

### Know what is already built in

gh-aw protects you by default. Runs started by `github-actions[bot]` don't trigger other workflows, so a workflow can't start itself in a loop. Each workflow also uses [concurrency groups](https://github.github.com/gh-aw/reference/concurrency/), which allow only one agent run per engine at a time. Safe outputs that start other agents have a default `max` of 1. You don't need to configure any of this.

### Add a timeout

A timeout stops a run that is stuck. The agent step defaults to 20 minutes. Open your workflow's `.md` file in the Codespace and add this line to the frontmatter:

```yaml
timeout-minutes: 10
```

### Limit how often each person can trigger it

On a busy repository, one person can post many `/review` comments. Add a per-user limit below `timeout-minutes`:

```yaml
user-rate-limit:
  max-runs-per-window: 3
  window: 60
```

This allows each user three runs per 60 minutes. A run over the limit is cancelled before the agent starts. Users with `admin`, `maintain`, or `write` roles are exempt by default.

> [!NOTE]
> `user-rate-limit` is an experimental feature. `gh aw compile` prints a warning when you use it. That's expected.

### Cap daily AI credits

Add a daily budget so a busy day can't surprise you:

```yaml
max-daily-ai-credits: 2000
```

If the workflow has used more than 2000 AIC in the last 24 hours, new automatic runs fail before the agent starts. Manual `workflow_dispatch` runs and slash commands skip this check, so you can still run the workflow on purpose.

### Compile and commit

Compile the workflow, then commit the `.md` and `.lock.yml` files:

```bash
gh aw compile
```

### Test the limit

Post `/review` on a pull request four times in a row. Open the **Actions** tab and look at the most recent run. The over-limit run should show as cancelled, and the earlier runs should have completed.

## :twisted_rightwards_arrows: Choose Your Path

| If you… | Go to… |
|---------|--------|
| Want to see all the limits your runs hit | ➡️ [Audit and Monitor Your Agentic Workflows](25-audit-and-observability.md) |
| Want to forecast the right daily AIC value | ➡️ [Project Future AI Credit Costs with `gh aw forecast`](side-quest-26-01-forecast-costs.md) |
| Are finished for now | ➡️ [What's Next? Keep Exploring](14-next-steps.md) |

## :white_check_mark: Checkpoint

- [ ] Your workflow frontmatter includes `timeout-minutes`, `user-rate-limit`, and `max-daily-ai-credits`
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] You saw an over-limit run cancelled in the **Actions** tab
- [ ] You can explain which guardrail limits duration, frequency, and cost
