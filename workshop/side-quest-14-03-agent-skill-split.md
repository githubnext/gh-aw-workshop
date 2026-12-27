<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Understand the Agent and Skill Split

> _Optional: take this detour to learn why the PR reviewer separates coordination, investigation, and review standards, then return to [Step 14b](14b-pr-reviewer-workflow.md)._

## :dart: What You'll Do

Learn the three layers behind the PR reviewer: the parent brief, the `pr-reviewer` agent, and the `pr-review-standards` skill. By the end, you'll know which layer to change when a review goes wrong.

## :clipboard: Before You Start

- You created `.github/workflows/pr-reviewer.md` in [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md), or you are reading along with that step.
- No tools or credentials are needed for this side quest.

## Steps

### Meet the three layers

The parent workflow should coordinate the run, not contain every review rule. It delegates the diff analysis to a focused [inline agent](https://github.github.com/gh-aw/reference/inline-sub-agents/). That agent applies an inline skill containing the review method.

| Part | Responsibility |
|---|---|
| Parent brief | Identify the pull request, call the reviewer, and submit the result |
| `pr-reviewer` agent | Read the diff and return prioritized, evidence-backed findings |
| `pr-review-standards` skill | Define what counts as a useful finding and how to format it |

The diagram below shows how these three layers connect at runtime. The safe output is the only step that writes to the repository.

<picture>
  <source srcset="images/14b-pr-reviewer-layers-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="images/14b-pr-reviewer-layers-light.svg" alt="PR Reviewer three-layer architecture: Parent Brief orchestrates, pr-reviewer Agent investigates the diff, pr-review-standards Skill defines quality, and a Safe Output submits the review" width="1200" height="560">
</picture>

### Predict where an instruction belongs

> :thinking: **Predict:** Which instruction belongs in the skill: “review pull request 42” or “cite a changed file and line for every finding”?

Write down your answer before you read on. The first is run-specific orchestration, so it belongs in the parent brief. The second is reusable review guidance, so it belongs in the skill.

### Pick the layer to change

Use this table when a review goes wrong:

| Symptom | Layer to change |
|---|---|
| Every review misses the same kind of problem or uses the wrong format | `pr-review-standards` skill |
| The reviewer investigates the wrong files or returns weak evidence | `pr-reviewer` agent |
| The run does not call the reviewer or submits the wrong kind of review | Parent brief |

### Extend the split

The same split lets you add behavior without rewriting the reviewer:

- Apply labels based on which files changed: [Pattern: Auto-Label PRs by Content](side-quest-13-01-pr-labeler-pattern.md).
- Post a structured summary that doubles as a release note draft: [Pattern: Generate a PR Summary Comment](side-quest-13-02-pr-summary-pattern.md).

## :white_check_mark: Checkpoint

- [ ] I can name the parent brief, the `pr-reviewer` agent, and the `pr-review-standards` skill, and say what each one does
- [ ] I can explain why the review method lives in the skill instead of the parent brief
- [ ] I can match a review problem to the layer that should change
- [ ] I know the safe output is the only step that writes to the repository

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
