<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Control Overlapping Runs with Concurrency and Queues

> _Two review requests arrive at once. Decide what your workflow should do, then make it do exactly that._

## :dart: What You'll Do

In this step, you'll see how overlapping runs of your PR reviewer behave, choose a [concurrency](https://github.github.com/gh-aw/reference/concurrency/) policy, and add it to `pr-reviewer.md` with the `/agentic-workflows` skill. By the end, a second `/review` on the same pull request either replaces the first run or waits its turn, and you can explain which one you chose and why.

## :clipboard: Before You Start

- You completed [Build Your First Event-Driven Workflow: PR Auto-Reviewer](14b-pr-reviewer-workflow.md), and `.github/workflows/pr-reviewer.md` exists in your practice repository.
- You can run `gh aw compile` in your Codespace terminal.

## :bulb: Why This Matters

Your PR reviewer starts from two triggers: a draft becoming ready for review and a `/review` comment. Those can overlap. When no explicit policy is set, the compiler's default [queue](https://github.github.com/gh-aw/reference/concurrency/#queue-behavior-queue) applies. For a workflow with mixed triggers, that default keeps only the latest pending run, so an earlier review you asked for can be discarded before it runs. A `concurrency` block turns that accident into a decision you can name and test.

> :thinking: **Predict:** If two `/review` comments arrive one minute apart on the same pull request, should the second one cancel the first, wait behind it, or run alongside it? Pick an answer before you read on.

## Steps

### Learn the three concurrency fields

A `concurrency` block in gh-aw frontmatter uses three fields that matter here:

| Field | What it controls |
|---|---|
| `group` | Runs that share a group key compete with each other. Runs with different keys proceed independently. |
| `cancel-in-progress` | `true` cancels a running job when a newer run in the same group starts. |
| `queue` | `max` keeps every pending run and runs them in arrival order. `single`, the Actions default, keeps only the latest pending run. |

Use `queue: max` only when `cancel-in-progress` is `false`. GitHub Actions rejects the combination of `queue: max` with `cancel-in-progress: true`.

### Choose a policy for overlapping reviews

Pick one policy for the reviewer:

| Policy | Frontmatter | What you see |
|---|---|---|
| Newest review wins | `cancel-in-progress: true` | The latest `/review` replaces an older review that is still running. Best for a pull request that keeps changing. |
| Every review runs in order | `cancel-in-progress: false` and `queue: max` | Each `/review` completes in arrival order, and none are dropped. Best when every request needs an answer. |

This workshop uses **newest review wins**. A review of an outdated commit is less useful than the review of the current one.

### Ask your agent to add the block

In your AI agent, run:

```prompt
/agentic-workflows Add a concurrency block to the pr-reviewer workflow so each pull request has one review run at a time, and a newer /review cancels an older one.
```

### Review the concurrency block

The top level of `.github/workflows/pr-reviewer.md` frontmatter should contain a block like this:

```markdown .github/workflows/pr-reviewer.md
concurrency:
  group: "gh-aw-${{ github.workflow }}-${{ github.event.pull_request.number || github.event.issue.number }}"
  cancel-in-progress: true
```

The group key uses `github.event.pull_request.number` for the `ready_for_review` trigger, and falls back to `github.event.issue.number` for `/review` comments, which GitHub delivers as issue comment events. Each pull request therefore gets its own group. Do not add `queue` here, because `queue: max` cannot be combined with `cancel-in-progress: true`.

> [!TIP]
> The concurrency reference also covers `job-discriminator` for fan-out runs with different inputs, and `engine.concurrency` for capping AI execution across workflows. You don't need either for this step.

### Compile and push

In your Codespace terminal, run:

```bash
gh aw compile
git add .
git commit -m "feat: cancel superseded PR reviews with concurrency"
git push
```

### Test an overlapping review

1. Open a pull request with a small change. You can reuse the draft from [Build Your First Event-Driven Workflow: PR Auto-Reviewer](14b-pr-reviewer-workflow.md).
2. Comment `/review`, then comment `/review` again within a minute.
3. Open **Actions** and select **PR Reviewer**. If the first run was still running when the second started, it should end as **Cancelled**, and the second run should complete.
4. Open the pull request and confirm that the submitted review comes from the newer run.

If both runs complete instead, check that the concurrency block is in the compiled `.lock.yml` file and that you pushed both files.

## :white_check_mark: Checkpoint

- [ ] You can explain what `group`, `cancel-in-progress`, and `queue` each control
- [ ] You chose a policy for overlapping `/review` requests and can say why
- [ ] `.github/workflows/pr-reviewer.md` has a `concurrency` block keyed by pull request number
- [ ] `gh aw compile` succeeded, and both workflow files are committed and pushed
- [ ] Two quick `/review` comments produced a cancelled run and a completed run

<!-- journey: all -->
**Next:** [Make Your Workflow Smarter with Conditional Logic](15-conditional-logic.md)
<!-- /journey -->

<!--
<research-metadata>
  <focus>Concurrency control and queueing for event-driven agentic workflows: concurrency groups, cancel-in-progress, and queue behavior, applied to the PR reviewer.</focus>
  <sources>
    <source>https://github.github.com/gh-aw/llms.txt (LLMs.txt download source, saved to /tmp/gh-aw/data/llms.txt)</source>
    <source>https://github.github.com/gh-aw/reference/concurrency/</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/workflow-patterns.md</source>
    <source>https://github.github.com/gh-aw/reference/triggers/</source>
  </sources>
  <rationale>Research compared gh-aw concepts against the workshop curriculum. Safe outputs, MCP tools, skills, and reuse are already covered in steps 17, 18, 29, and the side quests. Concurrency control had zero coverage in the workshop, even though the PR reviewer from step 14b runs on both ready_for_review and /review triggers, so overlapping runs are a real learner risk. The upstream concurrency reference documents the default mixed-trigger queue behavior, which can discard an earlier pending run, and the rule that queue max cannot be combined with cancel-in-progress true. This step turns that behavior into an explicit, testable choice.</rationale>
</research-metadata>
-->
