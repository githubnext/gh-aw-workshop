<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Control Concurrency for Your PR Reviewer

> _Optional: use this detour when several runs of the same workflow can start at once and you want to decide which ones finish._

## :dart: What You'll Do

You'll learn how agentic workflows group their runs, then find the group in your PR reviewer's compiled lock file. You'll add an explicit rule that cancels an older review when a newer one starts, and you'll decide whether that trade-off is right for your team.

## :clipboard: Before You Start

- The [PR reviewer](14b-pr-reviewer-workflow.md) compiled and pushed to your practice repository
- Familiarity with `gh aw compile` from [Step 7](07-your-first-workflow.md)

## Steps

### Learn the two concurrency levels

A **concurrency group** is a label that GitHub Actions uses to decide which runs may overlap. Agentic workflows set two levels of groups for you:

| Level | Default group | What it limits |
|-------|---------------|----------------|
| Per-workflow | `gh-aw-<workflow name>-<pull request number>` | Runs of one workflow on one pull request |
| Per-engine | `gh-aw-copilot` | Agent jobs for the Copilot engine, across every workflow |

The per-engine group allows only one agent job per engine at a time across all workflows, which limits AI resource use. Whether a new run cancels an older one or waits depends on the trigger, so read the rule instead of guessing.

### Find the concurrency block

Run this command from your practice repository:

```bash
grep -n -A3 "^concurrency:" .github/workflows/pr-reviewer.lock.yml
```

You should see a `group:` line and a `cancel-in-progress:` line. The group includes the workflow name and the pull request number, so each pull request gets its own group. If nothing prints, run `gh aw compile` again.

### Set an explicit rule

In your GitHub Copilot app session for the practice repository, ask:

```prompt
Use the `agentic-workflows` skill to make my PR reviewer cancel an older review when a newer review starts on the same pull request.
```

The agent adds a top-level `concurrency:` block to the frontmatter. It should look like this:

```yaml
concurrency:
  group: "gh-aw-${{ github.workflow }}-${{ github.event.pull_request.number || github.event.issue.number || github.ref }}"
  cancel-in-progress: true
```

Check that the group uses the pull request number, with the issue number as a fallback. Comment events such as `/review` carry the pull request number in `github.event.issue.number`, so a review on one pull request never cancels a review on another.

### Compile and commit

```bash
gh aw compile
grep -n -A3 "^concurrency:" .github/workflows/pr-reviewer.lock.yml
git add .
git commit -m "feat: cancel outdated PR reviews"
git push
```

The second `grep` should now show `cancel-in-progress: true`.

### Predict, then observe

Before you test, predict what happens when you comment `/review` twice on one pull request within a few seconds. Will the first run be cancelled, queued, or left alone? Then open the **Actions** tab and compare the result with the `group` and `cancel-in-progress` values in your lock file.

### Weigh the trade-off

> [!NOTE]
> A cancelled run stops early and never posts its review. Keep `cancel-in-progress` off when every review should finish; gh-aw's generated groups then queue back-to-back runs and run them in order.

## :white_check_mark: Checkpoint

- [ ] You can name the per-workflow and per-engine concurrency groups and what each one limits
- [ ] You found the `concurrency:` block in `pr-reviewer.lock.yml`
- [ ] Your workflow sets `cancel-in-progress`, and `gh aw compile` succeeded
- [ ] You committed both the `.md` and `.lock.yml` files
- [ ] You can explain why cancelling an older review can hide its result

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
