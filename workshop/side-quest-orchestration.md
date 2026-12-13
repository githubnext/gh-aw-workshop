<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Understand Workflow Orchestration

> _Optional: take this primer if you want the orchestration model explained before you build an orchestrator in [Step 28](28-orchestrate-workflows.md), then return to the main adventure._

## :dart: What You'll Do

You'll learn how an orchestrator reads repository signals and hands work to specialist workflows using the `dispatch-workflow` safe output. By the end, you'll be able to explain the pattern and sketch a routing table for your own repository.

## :clipboard: Before You Start

- You're working through [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md), or you're familiar with the idea of running more than one agentic workflow.
- You have at least one working agentic workflow, such as `daily-status`.

## Steps

### Understand workflow orchestration

When a repository needs different kinds of AI work — status reports, PR reviews, cost audits — you can keep each concern in its own focused workflow. An orchestrator connects them: it reads signals from the repository and dispatches the right specialist.

The key primitive is `dispatch-workflow` in [`safe-outputs`](https://github.github.com/gh-aw/reference/safe-outputs/). It lets your orchestrator trigger another workflow in the same repository and optionally pass inputs to it.

You can optionally explore [Agents Trigger Agents](https://github.github.com/gh-aw/cracktro/#agents-trigger-agents) in the interactive presentation (cracktro) to trace safe-output dispatches and completion signals across separate workflow runs.

<picture>
   <source media="(prefers-color-scheme: dark)" srcset="images/28-orchestrator-routing-dark.svg">
   <source media="(prefers-color-scheme: light)" srcset="images/28-orchestrator-routing-light.svg">
   <img alt="Diagram: an orchestrator workflow reads repository signals and dispatches exactly one specialist workflow, or logs a summary and exits when no condition matches." src="images/28-orchestrator-routing-light.svg">
</picture>

> :thinking: **Predict:** Look at your existing workflows. Which one handles the broadest task? Which handles the narrowest? The broadest is a natural orchestration candidate; the narrowest is a natural specialist.

### Sketch a routing table

Use the decision table idea from [Design your orchestrator](28-orchestrate-workflows.md#design-your-orchestrator) to write one row per specialist for your own repository. Each row needs a signal the orchestrator can read and the specialist it should dispatch. Keep the list short; one dispatch per run keeps routing predictable.

## :white_check_mark: Checkpoint

- [ ] I can explain the difference between an orchestrator and a specialist workflow
- [ ] I can explain why the `dispatch-workflow` safe output uses an explicit `workflows` allowlist
- [ ] I sketched a routing table with one condition for each specialist

**Return to the main adventure:** [Orchestrate Multiple Agentic Workflows](28-orchestrate-workflows.md)
