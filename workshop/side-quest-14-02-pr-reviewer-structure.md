<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Read the PR Reviewer's Generated Structure

> _Optional: use this detour when you want to understand each frontmatter key and reusable block in your PR reviewer before you compile it._

## :dart: What You'll Do

Read the frontmatter and the two reusable blocks in the PR reviewer workflow, and identify which layer owns each rule. By the end, you'll be able to explain why the agent job has no write permission and where the one repository write happens.

## :clipboard: Before You Start

- You asked your AI agent to create `.github/workflows/pr-reviewer.md` in [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md).
- You have the file open in your Codespace or on GitHub.

## Steps

### Read the frontmatter

The workflow frontmatter should follow this shape:

```markdown .github/workflows/pr-reviewer.md
---
on:
  pull_request:
    types: [ready_for_review]
  slash_command:
    strategy: centralized
    name: review
    events: [pull_request_comment, pull_request_review_comment]
permissions:
  contents: read
  pull-requests: read
  copilot-requests: write
tools:
  github:
    mode: gh-proxy
    toolsets: [pull_requests, repos]
safe-outputs:
  submit-pull-request-review:
    max: 1
    allowed-events: [COMMENT, REQUEST_CHANGES]
---
```

Notice that the agent job has no repository or pull request write permission. `copilot-requests: write` only authenticates Copilot. The `submit-pull-request-review` [safe output](https://github.github.com/gh-aw/reference/safe-outputs/) performs the controlled repository write after the agent finishes. `APPROVE` is intentionally absent because the default GitHub Actions token cannot approve pull requests.

### Read the reusable blocks

Near the bottom, look for the two reusable blocks:

```markdown .github/workflows/pr-reviewer.md
## agent: `pr-reviewer`
---
description: Reviews one pull request for actionable problems
model: small
---

Inspect the pull request diff. Discover the relevant skill under the available
skills directories and apply its review guidance. Return prioritized findings
with evidence for the parent agent.

## skill: `pr-review-standards`
---
description: Produces evidence-based pull request review findings
---

Report only actionable problems introduced by the changed lines. For every
finding, cite the changed file and line, explain the impact, and suggest a
specific next step. Omit style-only and speculative feedback.
```

The exact wording may differ. Confirm that the responsibilities stay separated: the parent coordinates, the agent investigates, and the skill defines review quality. If your team works from a shared checklist rather than open-ended criteria, [Pattern: PR Review Checklist](side-quest-13-03-pr-checklist-pattern.md) shows how to restructure the skill around that format.

## :white_check_mark: Checkpoint

- [ ] You can name the trigger and the slash command that start the reviewer
- [ ] You can explain why the agent job has no repository or pull request write permission
- [ ] You can name the one safe output that performs the repository write
- [ ] You can explain why `APPROVE` is absent from `allowed-events`
- [ ] You can state which layer owns orchestration, investigation, and review quality

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
