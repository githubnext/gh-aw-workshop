<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Build a PR Reviewer with an Agent and Skill

_Turn pull request review into a small team: an orchestrator, a focused reviewer, and reusable review guidance._

<!-- cracktro:scene {
  "v": 1,
  "id": "pr-reviewer-layers",
  "use": "kinetic.scene",
  "kicker": "Three layers, one write",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "One file, three layers: the parent coordinates, the agent investigates, and the skill defines review quality.",
    "cue": "Before the skill beat, ask the room where \"cite a changed file and line\" belongs."
  },
  "sources": {
    "trigger": {"$fence": {"file": ".github/workflows/pr-reviewer.md", "nth": 1, "slice": {"from": "^  pull_request:", "through": "^    name: review"}}},
    "agent": {"$fence": {"file": ".github/workflows/pr-reviewer.md", "nth": 2, "slice": {"from": "^Inspect the pull", "through": "^with evidence"}}},
    "agentHead": {"$fence": {"file": ".github/workflows/pr-reviewer.md", "nth": 2, "slice": {"from": "^## agent:", "through": "^## agent:"}}},
    "skill": {"$fence": {"file": ".github/workflows/pr-reviewer.md", "nth": 2, "slice": {"from": "^Report only", "through": "^specific next step"}}},
    "skillHead": {"$fence": {"file": ".github/workflows/pr-reviewer.md", "nth": 2, "slice": {"from": "^## skill:", "through": "^## skill:"}}},
    "write": {"$fence": {"file": ".github/workflows/pr-reviewer.md", "nth": 1, "slice": {"from": "^safe-outputs:", "through": "allowed-events:"}}},
    "improve": {"$fence": {"lang": "prompt", "nth": 2}}
  },
  "args": {
    "layout": {"cols": [{"stack": ["code", "flow"], "sizes": [1, 1]}]},
    "panels": {
      "code": {"kind": "code", "title": "pr-reviewer.md", "src": {"$src": "trigger"}},
      "flow": {
        "kind": "diagram",
        "title": "One review run",
        "nodes": [
          {"id": "trigger", "label": "Trigger", "sub": "ready or /review", "at": [0, 0.5]},
          {"id": "parent", "label": "Parent brief", "sub": "coordinates", "at": [1, 0.5]},
          {"id": "agent", "label": "pr-reviewer", "sub": "agent", "at": [2, 0]},
          {"id": "skill", "label": "pr-review-standards", "sub": "skill", "at": [3, 0]},
          {"id": "safe", "label": "Safe output", "sub": "one review", "at": [2, 1]}
        ],
        "edges": [["trigger", "parent"], ["parent", "agent"], ["agent", "skill"], ["parent", "safe"]],
        "show": []
      }
    },
    "beats": [
      {
        "flow": {"show": ["trigger", "parent"], "lit": ["trigger", "parent"]},
        "say": "Marking a draft ready, or commenting /review, starts the parent brief. It coordinates the run; it doesn't review."
      },
      {
        "code": {"src": {"$src": "agent"}, "title": {"$src": "agentHead"}},
        "flow": {"show": ["trigger", "parent", "agent"], "lit": ["agent"]},
        "say": "The parent hands the diff to the pr-reviewer agent, which investigates and returns findings with evidence."
      },
      {
        "code": {"src": {"$src": "skill"}, "title": {"$src": "skillHead"}},
        "flow": {"show": ["trigger", "parent", "agent", "skill"], "lit": ["skill"]},
        "say": "The agent applies the pr-review-standards skill: what counts as a useful finding, and how to cite it."
      },
      {
        "code": {"src": {"$src": "write"}, "title": "pr-reviewer.md"},
        "flow": {"show": ["trigger", "parent", "agent", "skill", "safe"], "lit": ["parent", "safe"]},
        "transfer": [{"from": "flow:agent", "to": "flow:parent", "text": "findings"}, {"from": "flow:parent", "to": "flow:safe", "text": "review"}],
        "say": "The agent job only reads. After it finishes, the safe output submits one review: a comment or a change request, never an approval."
      },
      {
        "code": {"src": {"$src": "improve"}, "title": {"$heading": {"level": 2, "nth": 8}}},
        "flow": {"lit": ["skill"]},
        "say": {"$list": {"nth": 4, "item": 1}}
      }
    ]
  }
} -->

## :dart: What You'll Do

You'll use your [AI agent](https://github.github.com/gh-aw/reference/glossary/#ai-agent) and the `/agentic-workflows` [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) to create an event-driven PR reviewer. The workflow will define:

- an inline `pr-reviewer` agent that inspects one pull request
- an inline `pr-review-standards` skill that keeps findings evidence-based
- a parent brief that turns the reviewer's findings into one safe pull request review

By the end, you'll have a reviewer that runs when a draft becomes ready, can be rerun with `/review`, and keeps its review method separate from its orchestration.

You can optionally explore [Pull Request Review²](https://github.github.com/gh-aw/cracktro/#pull-request-review-squared) in the interactive presentation (cracktro).

## :clipboard: Before You Start

- You have a working workflow from [Refine, Test, and Improve Your Workflow](09-agentic-editing.md).
- You have pushed the files created by `gh aw init`, including `.github/skills/agentic-workflows/`.
- The `gh aw` command works in a terminal available to your GitHub Copilot app session.

## Understand the Agent and Skill Split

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

The agent can change how it investigates a pull request without changing the stable standards in the skill. You can also improve the skill without making the parent brief longer. The same split makes it straightforward to extend the reviewer to apply labels based on which files changed (see [Pattern: Auto-Label PRs by Content](side-quest-13-01-pr-labeler-pattern.md)) or to post a structured summary that doubles as a release note draft (see [Pattern: Generate a PR Summary Comment](side-quest-13-02-pr-summary-pattern.md)).

> :thinking: **Predict:** Which instruction belongs in the skill: “review pull request 42” or “cite a changed file and line for every finding”? The first is run-specific orchestration; the second is reusable review guidance.

## Ask Your Agent to Create the Workflow

Open your AI agent in the practice repository and pass this prompt:

```prompt
Use the `agentic-workflows` skill to create a PR reviewer workflow at .github/workflows/pr-reviewer.md with an inline pr-reviewer agent and pr-review-standards skill, triggering on pull_request ready_for_review and the /review slash command.
```

Review the agent's diff before accepting it. The source should contain one parent brief plus both inline blocks near the bottom of the file.

> [!TIP]
> For workflows beyond this workshop, the [gh-aw wizard](https://githubnext.github.io/gh-aw-wizard/) can generate a similar prompt for you from a short questionnaire.

## Inspect the Generated Structure

The workflow [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/#frontmatter-elements) should follow this shape:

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

Notice that the agent job has no repository or pull request write permission. `copilot-requests: write` only authenticates Copilot. The `submit-pull-request-review` [safe output](https://github.github.com/gh-aw/reference/safe-outputs/) performs the controlled repository write after the agent finishes. `APPROVE` is intentionally absent because the default [GitHub Actions](https://github.github.com/gh-aw/guides/github-actions-primer/) token cannot approve pull requests.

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

## Compile and Push

In a terminal available to your GitHub Copilot app session, run:

```bash
gh aw compile
git add .
git commit -m "feat: add agent and skill PR reviewer"
git push
```

Optional while your agent edits: run `gh aw compile --watch` in a separate terminal for immediate compiler feedback.

## Test the Ready-for-Review Trigger

1. Create a branch with a small code change that has an obvious, non-security bug.
2. Open a **draft** pull request against your default branch.
3. Select **Ready for review**.
4. Open the **Actions** tab and inspect the **PR Reviewer** run.
5. Return to the pull request and inspect the submitted review.

In the run log, confirm that the parent calls `pr-reviewer` and that the reviewer loads the review skill before returning findings.

To test the manual path, add a `/review` comment to the pull request. After pushing another commit, use `/review` again instead of moving the pull request back to draft.

> **Optional Side Quest:** If no run starts, or the review does not cite changed lines or mention the `pr-review-standards` skill, work through [Side Quest: Troubleshoot Your PR Reviewer](side-quest-14-01-pr-reviewer-troubleshooting.md), then come back here.

## Improve One Layer

Choose one change and ask the app agent to use the `agentic-workflows` skill:

- Update the **skill** if the review standard needs to change across every review.
- Update the **agent** if its investigation or returned evidence needs to change.
- Update the **parent brief** if review submission or orchestration needs to change.

For example:

```prompt
Use the `agentic-workflows` skill to update the pr-review-standards skill in .github/workflows/pr-reviewer.md to distinguish blocking findings from non-blocking observations.
```

Run `/review` again and compare the new result with the first review. Once you have run a few variations, use the [Observe and Reduce Token Costs](side-quest-13-04-token-optimization.md) side quest to measure the [AIC](https://github.github.com/gh-aw/reference/cost-management/#ai-credits-aic) impact of each change and identify the highest-value optimizations.

## :white_check_mark: Checkpoint

- [ ] You created `.github/workflows/pr-reviewer.md` through the GitHub Copilot app and `agentic-workflows` skill
- [ ] The workflow contains a `pr-reviewer` inline agent and a `pr-review-standards` inline skill
- [ ] The parent brief calls the reviewer, and the reviewer applies the skill
- [ ] The agent job has read-only repository and pull request [permissions](https://github.github.com/gh-aw/reference/permissions/)
- [ ] The safe output allows one `COMMENT` or `REQUEST_CHANGES` review, but not `APPROVE`
- [ ] `gh aw compile` completed and both workflow files are committed and pushed
- [ ] Marking a draft ready or commenting `/review` triggered the workflow
- [ ] The submitted review cites evidence from the changed lines
- [ ] You changed one layer and compared the rerun with the first review

<!-- journey: all -->
**Next:** [Make Your Workflow Smarter with Conditional Logic](15-conditional-logic.md)
<!-- /journey -->
