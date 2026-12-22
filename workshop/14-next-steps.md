<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# What's Next? Keep Exploring

> _You've built a real, scheduled AI workflow — here's how to keep growing from here._

## :dart: What You'll Do

Take stock of everything you've learned, then choose a direction for what to build or explore next. This node is a hub: it links to deeper dives, community resources, and ideas for your own projects.

## :clipboard: Before You Start

- You have a scheduled daily-status workflow running in GitHub Actions from [Refine, Test, and Improve Your Workflow](09-agentic-editing.md).

## Steps

### Celebrate what you've shipped

You've gone from zero to a fully automated, AI-powered workflow that:

- Runs on a [schedule](https://github.github.com/gh-aw/reference/triggers/#scheduled-triggers-schedule) in GitHub Actions
- Uses gh-aw to call an AI model from a simple YAML file
- Posts a daily summary without any manual intervention

That is a real, production-capable workflow. Nicely done.

### Reflect and Plan

Answer each question (in your notes or a new GitHub issue in your practice repository), then check the box:

- [ ] What was the hardest part of this workshop, and why?
- [ ] How would you change your daily-status workflow prompt to get better output?
- [ ] What is the next workflow you want to build, and what data source would it need?

<!-- cracktro:scene {
  "v": 1,
  "id": "recap-what-you-built",
  "use": "kinetic.diagram",
  "kicker": "Recap",
  "title": {"$heading": true},
  "notes": {
    "summary": {"$para": true},
    "say": "Everything you learned fits one picture: a file you compile, and a run that turns it into output.",
    "cue": "Build the picture top row first, then the run, then light it all for the refine loop."
  },
  "args": {
    "nodes": [
      {"id": "md", "label": ".md workflow", "sub": "you write it", "at": [0, 0]},
      {"id": "lock", "label": ".lock.yml", "sub": "gh aw compile", "at": [1, 0]},
      {"id": "trigger", "label": "Trigger", "sub": "on: schedule", "at": [1, 1]},
      {"id": "actions", "label": "GitHub Actions", "sub": "runs the job", "at": [2, 0.5]},
      {"id": "model", "label": "AI model", "sub": "your brief", "at": [3, 0.5]},
      {"id": "out", "label": "Safe output", "sub": "status issue", "at": [4, 0.5]}
    ],
    "edges": [["md", "lock"], ["lock", "actions"], ["trigger", "actions"], ["actions", "model"], ["model", "out"]],
    "steps": [
      {"node": "md", "say": "You wrote every workflow as a Markdown file: frontmatter on top, the brief below."},
      {"node": "lock", "say": "gh aw compile turned that file into a lock file that GitHub Actions can run."},
      {"node": "trigger", "say": "A trigger starts each run: schedule: daily on weekdays, or workflow_dispatch by hand."},
      {"node": ["actions", "model"], "say": "Actions runs the lock file, and the AI model follows the Markdown body as its brief."},
      {"node": "out", "say": "The agent's work lands as a safe output, like your daily status issue."},
      {"node": ["md", "lock", "trigger", "actions", "model", "out"], "say": "Then you iterated: run it, read the output, tweak the brief, and run it again."}
    ]
  }
} -->
### Review what you've learned

Here's a quick recap of the concepts you've touched. The diagram below shows how all the pieces connect in the workflow you just built.

<picture>
   <source media="(prefers-color-scheme: dark)" srcset="images/14-workflow-architecture-dark.svg">
   <source media="(prefers-color-scheme: light)" srcset="images/14-workflow-architecture-light.svg">
   <img alt="Agentic workflow architecture: schedule trigger flows through GitHub Actions and gh-aw to an AI model, which produces a safe output" src="images/14-workflow-architecture-light.svg">
</picture>

| Concept | Where you used it |
|---|---|
| [GitHub Actions triggers](https://github.github.com/gh-aw/reference/triggers/) | `on: schedule` and `workflow_dispatch` |
| [gh-aw workflow syntax](https://github.github.com/gh-aw/introduction/overview/) | Every `.md` workflow file you wrote |
| AI model calls | The Markdown body (agent instructions) of your daily-status workflow |
| Natural-language schedules | `schedule: daily on weekdays` |
| Iterative debugging | Running, reading output, tweaking, repeating |

<!-- /cracktro:scene -->

---

### Go deeper

> [!TIP]
> When you start your next workflow, use the [gh-aw wizard](https://githubnext.github.io/gh-aw-wizard/) to generate the prompt: answer a few questions about the trigger, data, and output, then paste the generated prompt into your [AI agent](https://github.github.com/gh-aw/reference/glossary/#ai-agent).

- :arrow_right: [Make Your Workflow Smarter with Conditional Logic](15-conditional-logic.md) — add conditions so your workflow only runs when there is meaningful activity to report.
- :arrow_right: [Connect a Live Data Source to Your Workflow](16-connect-data-source.md) — fetch live repository data and pass it into your AI prompt as workflow context.
- :arrow_right: [Give Your Agent More Tools with MCP](17-add-mcp-tools.md) — connect the GitHub MCP server so your agent can read live repository data as it runs.
- :arrow_right: [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md) — publish your workflow to a catalog so others can install it with one command.
- :arrow_right: [Make Your Workflow Remember Across Runs](20-persistent-memory.md) — add [cache-backed memory](https://github.github.com/gh-aw/reference/cache-memory/) so your workflow skips items it has already reported on.
- :arrow_right: [Split Complex Workflows with Inline Sub-Agents](21-inline-sub-agents.md) — use the planner-worker pattern to keep your main prompt lean and reduce token cost.
- :arrow_right: [Make Your Workflows Resilient to Failure](22-error-handling-and-resilience.md) — add defensive briefs, timeouts, and fallback outputs so unattended runs stay reliable.
- :arrow_right: [Test Your Prompt Ideas with A/B Experiments](23-ab-experiments.md) — compare prompt variants across runs and let data decide which one to keep.
- :arrow_right: [Run Your Agentic Workflow on a Self-Hosted Runner](24-self-hosted-runners.md) — target your organisation's runner fleet instead of GitHub-hosted machines (enterprise teams).
- :arrow_right: [Audit and Monitor Your Agentic Workflows](25-audit-and-observability.md) — read run [artifacts](https://github.github.com/gh-aw/reference/artifacts/), understand token usage, and build an audit trail for enterprise compliance.
- :arrow_right: [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md) — measure AIC consumption, set spending limits, and keep your workflows within budget (enterprise teams).
- :arrow_right: [Part 3: Central Agentic Ops](cao-01-install-gh-cao.md) — open a local dashboard to observe runs, costs, and outcomes across your agentic workflows.

<!-- journey: all -->
## :white_check_mark: Checkpoint

- [ ] Your scheduled workflow has completed at least one successful automated run
- [ ] You can describe, in plain English, what agentic workflows are and why they're useful
- [ ] You have at least one idea for the next workflow you want to build
- [ ] You drafted a two-sentence brief for your next agentic workflow
- [ ] You know where to find the gh-aw docs when you need them

You've reached the end of the scheduled-workflow path — but there is one more step on the main track before you head into advanced territory. Come back to explore any of the deeper topics when you're ready.

<!-- /journey -->

<!-- journey: all -->
**Next:** [Build Your First Event-Driven Workflow: PR Auto-Reviewer](14b-pr-reviewer-workflow.md)
<!-- /journey -->

