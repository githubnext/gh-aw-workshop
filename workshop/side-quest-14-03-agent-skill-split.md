<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Understand the Agent and Skill Split

> _Optional: use this primer to see which layer of the PR reviewer owns each instruction before you change it._

## :dart: What You'll Do

Learn how the three layers of the PR reviewer divide the work: the parent brief coordinates the run, the `pr-reviewer` agent investigates the diff, and the `pr-review-standards` skill defines what a useful finding looks like. By the end, you'll know which layer to change when a review needs improvement.

## :clipboard: Before You Start

- You are working through [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md).
- You are comfortable reading a workflow file with `---` frontmatter and a Markdown body.

## Steps

### Meet the three layers

The parent workflow should coordinate the run, not contain every review rule. It delegates the diff analysis to a focused [inline agent](https://github.github.com/gh-aw/reference/inline-sub-agents/). That agent applies an inline skill containing the review method.

| Part | Responsibility |
|---|---|
| Parent brief | Identify the pull request, call the reviewer, and submit the result |
| `pr-reviewer` agent | Read the diff and return prioritized, evidence-backed findings |
| `pr-review-standards` skill | Define what counts as a useful finding and how to format it |

### See how the layers run together

The diagram below shows how these three layers connect at runtime, with the safe output performing the only repository write.

<picture>
  <source srcset="images/14b-pr-reviewer-layers-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="images/14b-pr-reviewer-layers-light.svg" alt="PR Reviewer three-layer architecture: Parent Brief orchestrates, pr-reviewer Agent investigates the diff, pr-review-standards Skill defines quality, and a Safe Output submits the review" width="1200" height="560">
</picture>

The agent can change how it investigates a pull request without changing the stable standards in the skill. You can also improve the skill without making the parent brief longer. The same split makes it straightforward to extend the reviewer to apply labels based on which files changed (see [Pattern: Auto-Label PRs by Content](side-quest-13-01-pr-labeler-pattern.md)) or to post a structured summary that doubles as a release note draft (see [Pattern: Generate a PR Summary Comment](side-quest-13-02-pr-summary-pattern.md)).

### Predict which layer owns an instruction

> :thinking: **Predict:** Which instruction belongs in the skill: “review pull request 42” or “cite a changed file and line for every finding”? The first is run-specific orchestration, so it belongs in the parent brief. The second is reusable review guidance, so it belongs in the skill.

## :white_check_mark: Checkpoint

- [ ] You can name the job of the parent brief, the `pr-reviewer` agent, and the skill
- [ ] You can explain why run-specific orchestration belongs in the parent brief and reusable review guidance belongs in the skill
- [ ] You know that the safe output is the only layer that writes to the repository

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
