<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Observe Your Agentic Workflow Activity

> _Read the dashboard as a set of questions: is work moving, what did it produce, and where should you look next?_

## :dart: What You'll Do

Use the Central Agentic Ops dashboard to observe the agentic workflows that already run in your repository. You read the **Overview**, drill into runs and workflows, and learn to tell missing evidence apart from a healthy result. By the end, you can answer "what did my agents do this week?" without opening individual Actions logs.

## :clipboard: Before You Start

- The dashboard is running from [Start the Central Agentic Ops Dashboard](cao-02-start-dashboard.md).
- At least one agentic workflow in the selected repository has run in the last seven days. If not, trigger one from the **Actions** tab as in [Run and Watch Your Workflow](08-run-your-workflow.md), then wait for the next refresh.

## Steps

### Read the Overview

The **Overview** page answers three questions: is work moving, what evidence has been retained, and where should you investigate next. Look at each area:

| Area | What it tells you |
|------|-------------------|
| **Status header** | Whether runs are queued or in progress right now |
| **Data ingestion** | Whether the latest refresh is current, still importing, rate limited, or failed |
| **Weekly rhythm** | How many agentic workflow runs happened on each day this week, compared with last week |
| **Factory health** | The share of your agentic workflows without a current failure streak |
| **Issues & PRs** | Issues, comments, and pull requests your workflows produced through safe outputs |

Find your daily status workflow in these numbers. Does the weekly rhythm match the schedule you set?

### Drill into runs

Open **Runs** from the navigation. Each row is one agentic workflow run, with its status, duration, and the evidence collected from its artifacts. Select a run to see its detail, such as tool calls, firewall domains, and safe outputs, when that evidence is available.

Compare one run with what you saw in `gh aw logs` and `gh aw audit` in [Audit and Monitor Your Agentic Workflows](25-audit-and-observability.md). The dashboard reads the same artifacts, then keeps them side by side across runs and repositories.

### Investigate a workflow

Open **Workflows** and select one of your agentic workflows. Use this view when **Factory health** shows a failure: it shows the workflow's recent run streak, so you can see whether a failure is a one-off or a pattern.

### Tell missing evidence apart from zero

The dashboard never turns missing information into a healthy zero. Read the status shown next to each result:

- **Empty** — the dashboard has evidence and found no matching activity.
- **Unavailable** — the dashboard could not obtain the evidence.
- **Partial** — the result may cover only part of the activity, for example because some artifacts expired.
- **Stale** — newer activity may not be included yet.

Treat each number as a starting point for investigation, not a scorecard. A successful run is not the same as a verified outcome.

### Ask your agent about the evidence

You can also ask your AI agent to interpret what you see. In the Codespace terminal, start Copilot:

```bash
gh copilot
```

Then paste this prompt:

```prompt
Use gh aw logs to summarize how my agentic workflows ran this week and point out any failures.
```

Compare the agent's summary with the dashboard. When they disagree, check the evidence status and the selected time range first.

## :white_check_mark: Checkpoint

- [ ] You found your own agentic workflow runs in the **Overview** weekly rhythm
- [ ] You opened at least one run's detail from **Runs**
- [ ] You opened a workflow from **Workflows** and read its recent run streak
- [ ] You can explain the difference between **Empty**, **Unavailable**, **Partial**, and **Stale**
- [ ] You stopped the dashboard with Ctrl+C when you were done

When you are ready to go further, the [CAO setup guide](https://github.com/githubnext/gh-cao/blob/main/docs/setup-quickstarts.md) shows how to prepare a control repository for shared monitoring and policy-governed execution.

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
