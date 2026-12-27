<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Trigger a Workflow with a Slash Command on Issues

> _Optional: use this detour when you want a workflow that runs on demand from an issue comment instead of on a schedule._

## :dart: What You'll Do

Add a `/triage` slash command to an agentic workflow. When you comment `/triage` on an issue, the workflow adds one label and one short reply. You'll see how `slash_command:` differs from the pull request triggers in the [PR reviewer](14b-pr-reviewer-workflow.md).

## :clipboard: Before You Start

- You built the [PR reviewer](14b-pr-reviewer-workflow.md), or you have another working agentic workflow in your practice repository.
- You have at least one open issue in your practice repository.

## Steps

### Understand the trigger

`slash_command:` starts a run when a comment or issue body begins with `/triage`. The command must be the **first word**. The `events:` field limits where the command works. Here, it works only on issues and issue comments, so it stays out of pull requests.

You can optionally explore [Slash commands compile into guarded triggers](https://github.github.com/gh-aw/cracktro/#repo-commands) in the interactive presentation (cracktro) to see how one `slash_command:` line compiles into the underlying comment and issue events plus a first-word guard.

### Create the triage workflow

In your GitHub Copilot app session for the practice repository, ask the agent to create the workflow:

```prompt
/agentic-workflows Create .github/workflows/triage.md. Trigger on the /triage slash command in issues and issue comments. Add one allowed label and one comment to the issue. Use read-only permissions.
```

Check that the frontmatter matches this example. Your agent's version may differ slightly.

```yaml
---
on:
  slash_command:
    name: triage
    events: [issues, issue_comment]
permissions:
  contents: read
  issues: read
safe-outputs:
  add-labels:
    allowed: [bug, enhancement, question, documentation]
    max: 1
  add-comment:
    max: 1
---
```

Check that the Markdown body below the closing `---` tells the agent to read the issue, pick exactly one label from the allowed list, and write a two-sentence comment that explains the choice.

Compile and push the workflow:

```bash
gh aw compile
git add .
git commit -m "feat: add /triage slash command"
git push
```

> [!NOTE]
> Triggers only fire from workflows on your default branch. If you are working on a branch, merge it first. The four labels in the example are GitHub's default labels, so they exist in a new repository.

### Test the command

1. Open an issue in your practice repository.
2. Comment `/triage please look at this`.
3. Open the **Actions** tab and wait for the run to finish.
4. Check the issue for one new label and one comment from the workflow.

If nothing happens, confirm that the comment starts with `/triage` and that the workflow is on the default branch. The [PR reviewer troubleshooting](side-quest-14-01-pr-reviewer-troubleshooting.md) covers similar trigger problems.

## :white_check_mark: Checkpoint

- [ ] You can explain why `events:` keeps a slash command out of pull requests
- [ ] Your workflow uses `slash_command:` with `events: [issues, issue_comment]`
- [ ] `gh aw compile` succeeded and you committed both the `.md` and `.lock.yml` files
- [ ] A `/triage` comment on an issue started a run
- [ ] The run added one allowed label and one comment to the issue

**Return to the main adventure:** [Build a PR Reviewer with an Agent and Skill](14b-pr-reviewer-workflow.md)
