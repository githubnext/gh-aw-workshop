<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest 09-03: Concurrency and Queued Runs

> _Optional: use this guide if you want to control what happens when your workflow runs more than once at the same time, then return to [Refine, Test, and Improve Your Workflow](09-agentic-editing.md)._

## :clipboard: Before You Start

- You have completed [Refine, Test, and Improve Your Workflow](09-agentic-editing.md), including at least one manual run from the **Actions** tab.
- You know how to run `gh aw compile` to regenerate a workflow's lock file.

## :dart: What You'll Do

You'll learn what a concurrency group is, why runs can collide, and how to choose between cancelling and queueing. You'll finish by adding a `concurrency:` block to your own workflow and confirming that it compiles.

## Why runs overlap

Each time your workflow starts, GitHub Actions creates a **run**. If you click **Run workflow** twice in a row, two runs can work on the same thing at the same time.

A **concurrency group** is a label. Runs that share a label wait for each other or cancel each other. Runs with different labels run side by side.

## Default groups

`gh aw compile` sets a default group based on the trigger:

| Trigger | Default group | Cancels older runs? |
|---------|---------------|---------------------|
| Schedule or manual dispatch | `gh-aw-${{ github.workflow }}` | No |
| Pull request | One group per pull request | Yes, when a newer commit arrives |
| Issue | One group per issue | No |

For schedule and manual runs, a second run waits in a queue until the first run finishes. Nothing is dropped.

gh-aw also limits AI agent jobs per engine. Every agentic workflow that uses the same engine shares one group, so a busy workflow cannot use up all of your AI capacity.

## Steps

### Add a custom group

1. Ask the GitHub Copilot app agent to make the change:

```prompt
Use the agentic-workflows skill to add a concurrency group to my daily status workflow so that runs wait in a queue.
```

2. Review the change. The agent adds a top-level block like this to the frontmatter:

```yaml
concurrency:
  group: daily-status
  cancel-in-progress: false
```

3. Compile in your terminal:

```bash
gh aw compile
```

4. Commit the `.md` and `.lock.yml` files:

```bash
git add .
git commit -m "feat: queue daily status runs"
git push
```

5. Open the **Actions** tab on GitHub.com and click **Run workflow** twice. The second run shows a **Queued** status until the first run finishes.

## Choose cancel or queue

| Setting | What happens to a new run | Good for |
|---------|---------------------------|----------|
| `cancel-in-progress: true` | Cancels the run already in progress | Pull request checks, where only the latest commit matters |
| `cancel-in-progress: false` | The new run waits until the current run finishes | Reports, where every run should finish |

> [!NOTE]
> The per-engine limit is separate from your workflow's group. It caps AI agent jobs across all workflows that use the same engine, so a custom workflow group does not remove that cap.

## :white_check_mark: Checkpoint

- [ ] Your workflow frontmatter has a `concurrency:` block with a `group` name
- [ ] `gh aw compile` succeeded and the `.lock.yml` contains a `concurrency:` block
- [ ] A second manual run showed **Queued** while the first run was still active
- [ ] You can explain when to choose `cancel-in-progress: true` instead of `false`

<!-- journey: all -->
Return to the main adventure: [Refine, Test, and Improve Your Workflow](09-agentic-editing.md).
<!-- /journey -->
