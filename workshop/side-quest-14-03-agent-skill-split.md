<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: The Agent and Skill Split

> _Optional: use this detour when you want to decide which layer of the PR reviewer should hold each rule before you change it._

## :dart: What You'll Do

Learn the three layers of the PR reviewer from [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md): the parent brief, the `pr-reviewer` agent, and the `pr-review-standards` skill. You'll practice deciding where a rule belongs and which layer to edit when a review goes wrong.

## :clipboard: Before You Start

- You're working through [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md) and have reached the **Understand the Agent and Skill Split** section.
- You don't need `pr-reviewer.md` yet. If you already created it, you can match each part to the file as you go.

## Steps

### Know the three layers

Each layer has one responsibility:

| Part | Responsibility |
|---|---|
| Parent brief | Identify the pull request, call the reviewer, and submit the result |
| `pr-reviewer` agent | Read the diff and return prioritized, evidence-backed findings |
| `pr-review-standards` skill | Define what counts as a useful finding and how to format it |

The parent coordinates the run, but it doesn't review. The agent investigates, and the skill defines review quality. The safe output performs the only repository write.

### Predict where a rule belongs

> :thinking: **Predict:** Which instruction belongs in the skill: "review pull request 42" or "cite a changed file and line for every finding"? The first is run-specific orchestration; the second is reusable review guidance.

Now sort these four instructions into the parent brief, the agent, or the skill. Commit to an answer before you open the reveal.

1. Read the diff and list every changed file.
2. Submit one review as a comment or a change request, never as an approval.
3. Rank each finding as blocking or non-blocking.
4. Review pull request 42.

<details>
<summary>Reveal the answers</summary>

1. **Agent.** Reading and listing the diff is investigation work.
2. **Parent brief.** Submitting the review is orchestration.
3. **Skill.** Ranking and formatting findings is a reusable review standard.
4. **Parent brief.** Naming a specific pull request is run-specific.

</details>

### Choose the layer to edit

When a review goes wrong, change the layer that owns the problem:

| Symptom | Layer to edit |
|---|---|
| Findings are vague or don't cite changed lines | Skill |
| The reviewer skips a file it should read | Agent |
| The review targets the wrong pull request or uses the wrong event type | Parent brief |

Pick one symptom from your own reviews and name the layer before you ask your agent to change anything.

### Extend the split

The same split makes it easy to add behavior without rewriting the reviewer. Add labels with [Pattern: Auto-Label PRs by Content](side-quest-13-01-pr-labeler-pattern.md), or post a structured summary with [Pattern: Generate a PR Summary Comment](side-quest-13-02-pr-summary-pattern.md). Each addition goes into the layer that owns that behavior.

## :white_check_mark: Checkpoint

- [ ] You can name the job of the parent brief, the `pr-reviewer` agent, and the `pr-review-standards` skill
- [ ] You can explain why "cite a changed file and line" belongs in the skill, not the parent brief
- [ ] You can name the layer to edit for a vague finding, a skipped file, and a wrong submission
- [ ] You know that the safe output is the only step that writes to the repository

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
