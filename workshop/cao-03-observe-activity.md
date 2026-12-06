<!-- page-journey: all -->
<!-- page-adventure: cao -->
# Observe Your Agentic Workflow Activity

> _Read the dashboard as a set of questions: is work moving, what did it produce, and where should you look next?_

## :dart: What You'll Do

Use the Central Agentic Ops dashboard to observe the [agentic workflows](https://github.github.com/gh-aw/introduction/overview/#what-is-an-agentic-workflow) that already run in your repository. You read the **Overview**, drill into runs and workflows, and learn to tell missing evidence apart from a healthy result. By the end, you can investigate what your agents did this week and recognize when the evidence is incomplete.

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
| **Weekly rhythm** | How many agentic workflow runs happened on each day this week, with previous-week context for upcoming weekdays |
| **Factory health** | The share of registered workflows without current observed runtime failures; no observed failure is not proof of success |
| **Issues & PRs** | Retained issue and pull request [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/) |

Consider whether the weekly rhythm fits the activity you expect. The totals combine workflows, so open a run to identify your daily status workflow.

### Drill into runs

Open **Repositories** and select your practice repository. Open **Runs** and select a recent run to see its status, duration, and evidence from its [artifacts](https://github.github.com/gh-aw/reference/artifacts/), such as tool calls, firewall domains, and safe outputs, when available.

For a deeper [audit](https://github.github.com/gh-aw/reference/audit/#gh-aw-audit), compare a run with `gh aw logs` and `gh aw audit` in [Audit and Monitor Your Agentic Workflows](25-audit-and-observability.md). The dashboard brings available artifacts together across runs and repositories.

### Investigate a workflow

Open **Workflows** and select one of your agentic workflows. Use this view when **Factory health** shows a failure: it shows the workflow's recent run streak, so you can see whether a failure is a one-off or a pattern.

### Tell missing evidence apart from zero

The dashboard never turns missing information into a healthy zero. Read the status shown next to each result:

- **Empty** — the dashboard has evidence and found no matching activity.
- **Unavailable** — the dashboard could not obtain the evidence.
- **Partial** — the result may cover only part of the activity, for example because some artifacts expired.
- **Stale** — newer activity may not be included yet.

Treat each number as a starting point for investigation, not a scorecard. A successful run is not the same as a verified outcome.

### Browse the Marketplace

Optionally, open **Updates > Marketplace** and inspect a workflow or campaign that interests you. Check what it reads, where its outputs go, and whether it has a schedule. Browsing does not install anything.

If you select **Add** and confirm, CAO installs the item in the local control checkout; it does not commit, push, enable, or run it. Follow the [optional first automation guide](https://githubnext.github.io/gh-cao/onboarding-first-automation/) before publishing or running it.

### Ask your agent about the evidence

You can also ask your AI agent to interpret what you see. Open another Codespace terminal so the dashboard keeps running, then start Copilot:

```bash
gh copilot
```

Then paste this prompt:

```prompt
Use gh aw logs to summarize how my agentic workflows ran this week and point out any failures.
```

Compare the agent's summary with the dashboard. When they disagree, check the evidence status and the selected time range first.

You can optionally explore [Agents that debug agents](https://github.github.com/gh-aw/cracktro/#agents-that-debug-agents) in the interactive presentation (cracktro).

## :white_check_mark: Checkpoint

- [ ] You inspected the **Overview** weekly rhythm and its collection status
- [ ] You opened at least one run's detail from **Runs**
- [ ] You opened a workflow from **Workflows** and read its recent run streak
- [ ] You can explain the difference between **Empty**, **Unavailable**, **Partial**, and **Stale**

<!-- journey: all -->
**Next:** [Update and Upgrade Workflows from the Dashboard](cao-04-maintain-workflows.md)
<!-- /journey -->
