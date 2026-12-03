<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>IssueOps — triggering an agentic workflow when a new issue is opened and replying with a safe-output comment</focus>
  <sources>
    <source>https://github.github.com/gh-aw/patterns/issue-ops/</source>
    <source>https://github.github.com/gh-aw/reference/triggers/</source>
    <source>https://github.github.com/gh-aw/reference/safe-outputs/</source>
  </sources>
  <rationale>Steps 7 to 31 mostly run on a schedule or by manual dispatch. No core step shows an event-driven workflow that reacts to a new issue, even though Step 5c and the gh-aw docs point to IssueOps as the natural next pattern. This step adds a hands-on exercise that triggers on `issues: opened`, reads the issue text as input, and posts one comment through `add-comment`.</rationale>
</research-metadata>
-->

# Respond to New Issues Automatically

> _Let your workflow react the moment something happens, instead of waiting for a schedule._

## :dart: What You'll Do

You'll turn a workflow into an event-driven one that wakes up when someone opens an issue. The agent reads the issue and posts one short, friendly first reply. When you finish, you'll have your first IssueOps workflow: a workflow that treats issues as its input and output.

## :clipboard: Before You Start

- A compiled workflow from [Step 7](07-your-first-workflow.md) in your Codespace
- Familiarity with safe outputs from [Step 30](30-preview-with-staged-mode.md)

## Steps

### Understand the trigger

So far your workflow ran on a timer or when you clicked **Run workflow**. The `on:` key accepts any standard GitHub Actions [trigger](https://github.github.com/gh-aw/reference/triggers/), so you can also run when an issue is opened. This is the same Actions YAML you already know. Only the Markdown body below the frontmatter is new.

### Ask your agent for an issue responder

Start your AI agent in the Codespace terminal:

```bash
gh copilot
```

Then pass it this prompt:

```prompt
/agentic-workflows Create a workflow that posts a short welcome comment on every new issue.
```

### Review the frontmatter

Your agent should produce a file like `.github/workflows/issue-welcome.md`. Check that it matches this shape:

```yaml
---
on:
  issues:
    types: [opened]
permissions:
  contents: read
  issues: read
engine: copilot
safe-outputs:
  add-comment:
    max: 1
---

# Welcome New Issues

Read the new issue and write a friendly, two-sentence reply.
Thank the author, restate the problem in your own words, and say a maintainer will follow up.
```

Look at three details:

- `types: [opened]` limits the run to brand-new issues, not edits or comments.
- `permissions` stays read-only. The agent never holds write access.
- `add-comment` with `max: 1` lets a separate, controlled step post exactly one comment.

> [!NOTE]
> The agent receives the issue title and body as untrusted text. Keep the brief focused on writing a reply, and avoid telling it to run commands from the issue. See [Side Quest: Prompt Injection](side-quest-17-03-prompt-injection.md) for why.

### Compile and commit

Compile in the terminal, then commit the `.md` and `.lock.yml` files and push them to your default branch:

```bash
gh aw compile
```

### Open a test issue

On GitHub.com, open your practice repository and select the **Issues** tab. Choose **New issue**, give it the title `Test: welcome workflow`, add one sentence of description, and select **Submit new issue**.

### Read the result

Open the **Actions** tab and wait for the **Welcome New Issues** run to finish. Then return to your issue. You should see a single comment written by the workflow.

> [!TIP]
> Want to preview the comment before it posts? Set `staged: true` under `safe-outputs`, as in [Step 30](30-preview-with-staged-mode.md), run again, and read the preview in the run summary.

### Narrow it down

Ask your agent to refine the behavior with one more sentence:

```prompt
/agentic-workflows Only reply when the issue has no labels.
```

Compile again and open a second test issue to confirm the change.

## :white_check_mark: Checkpoint

- [ ] Your workflow's `on:` section uses `issues` with `types: [opened]`
- [ ] `permissions` is read-only and the comment comes from `safe-outputs: add-comment`
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] Opening a test issue started a run in the **Actions** tab
- [ ] The test issue received exactly one comment from the workflow

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
