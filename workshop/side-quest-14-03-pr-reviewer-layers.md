<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: The Parent, Agent, and Skill Layers

> _Optional: learn what each layer of the PR reviewer does, so you know which layer to change before you edit it._

## :dart: What You'll Do

Learn how the PR reviewer from [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md) splits its work across three layers, then decide where a new rule belongs.

## :clipboard: Before You Start

- You created `.github/workflows/pr-reviewer.md` in [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md), or you are reading ahead to decide whether to build it.

## Steps

### Meet the three layers

The parent workflow should coordinate the run, not contain every review rule. It delegates the diff analysis to a focused [inline agent](https://github.github.com/gh-aw/reference/inline-sub-agents/). That agent applies an inline skill containing the review method.

| Part | Responsibility |
|---|---|
| Parent brief | Identify the pull request, call the reviewer, and submit the result |
| `pr-reviewer` agent | Read the diff and return prioritized, evidence-backed findings |
| `pr-review-standards` skill | Define what counts as a useful finding and how to format it |

The diagram below shows how these three layers connect at runtime, with the safe output performing the only repository write.

<picture>
  <source srcset="images/14b-pr-reviewer-layers-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="images/14b-pr-reviewer-layers-light.svg" alt="PR Reviewer three-layer architecture: Parent Brief orchestrates, pr-reviewer Agent investigates the diff, pr-review-standards Skill defines quality, and a Safe Output submits the review" width="1200" height="560">
</picture>

The agent can change how it investigates a pull request without changing the stable standards in the skill. You can also improve the skill without making the parent brief longer.

### Predict where a rule belongs

> :thinking: **Predict:** Which instruction belongs in the skill: "review pull request 42" or "cite a changed file and line for every finding"?

<details>
<summary>Reveal the answer</summary>

"Cite a changed file and line for every finding" belongs in the skill. It is reusable review guidance that applies to every pull request. "Review pull request 42" is run-specific orchestration, so it belongs in the parent brief.

</details>

### Find the layers in your reviewer

Open `.github/workflows/pr-reviewer.md` in your practice repository and find each layer:

1. The **parent brief** is the frontmatter and the Markdown above the first `## agent:` heading.
2. The ``## agent: `pr-reviewer` `` block investigates the diff and returns findings.
3. The ``## skill: `pr-review-standards` `` block defines the standard, including "omit style-only and speculative feedback."

Ask yourself: if the reviewer posts a style-only comment, which layer should change? The answer is the skill, because that is where the review standard lives.

### Where the split helps

The same split makes it straightforward to extend the reviewer without rewriting it:

- Apply labels based on which files changed. See [Pattern: Auto-Label PRs by Content](side-quest-13-01-pr-labeler-pattern.md).
- Post a structured summary that doubles as a release note draft. See [Pattern: Generate a PR Summary Comment](side-quest-13-02-pr-summary-pattern.md).

## :white_check_mark: Checkpoint

- [ ] You can name the job of the parent brief, the `pr-reviewer` agent, and the `pr-review-standards` skill
- [ ] You can explain why a review standard belongs in the skill rather than the parent brief
- [ ] You found all three layers in your `pr-reviewer.md`

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
