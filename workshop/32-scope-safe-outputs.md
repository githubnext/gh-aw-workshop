<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Scoping safe outputs — choosing the write surface for each goal and constraining it with max, target, label, title, and file limits</focus>
  <sources>
    <source>https://github.github.com/gh-aw/llms.txt</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/safe-outputs.md</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/safe-outputs-content.md</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/safe-outputs-management.md</source>
    <source>https://github.github.com/gh-aw/reference/safe-outputs/</source>
  </sources>
  <rationale>Safe outputs are the only write path for an agentic workflow, and the upstream guidance says to choose the most specific output and always bound it. The workshop introduces safe-outputs in Step 7 with a single create-issue, adds staged mode in Step 30, and covers individual constraints such as required-labels, allowed-files, and max in side quests. No main-path step teaches learners to pick an output type and scope it deliberately, so a reviewer cannot tell from the workflow alone how far the agent can write. This step fills that gap: learners inventory their write surface, scope each output with explicit limits, and confirm the result with a compile and a staged preview.</rationale>
</research-metadata>
-->

# Scope Safe Outputs So Your Agent Writes Only What You Mean

> _Every write the agent can make is a decision you wrote into the frontmatter. Make each one as narrow as the task allows._

## :dart: What You'll Do

You'll review the [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/) in one of your workflows, choose the output type that fits the goal, and add explicit limits on how many items it creates, where it can act, and which labels it can apply. When you finish, a reviewer can read the `safe-outputs:` block and know the agent's maximum write footprint.

Why this matters: the agent's main job stays read-only, and `safe-outputs:` is the only thing that lets it write. Defaults exist, but they are not chosen for your repository. An unbounded output can create many issues, comment on the wrong thread, or touch files you never intended. Scoping each output is the cheapest way to keep a prompt change from becoming a flood of noise.

## :clipboard: Before You Start

- You completed [Write Your First Agentic Workflow](07-your-first-workflow.md), so you have a workflow with a `safe-outputs:` block.
- You completed [Preview Your Workflow's Writes with Staged Mode](30-preview-with-staged-mode.md), or you know how to set `staged: true`.
- You can run `gh aw compile`.

## Steps

### Inventory your write surface

Open your daily status workflow in `.github/workflows/` and list every key under `safe-outputs:`. For each one, answer two questions before you change anything:

1. What is the most this output can create or change in one run?
2. Which issue, pull request, or file could it touch?

Write your answers down. If a key has no `max`, or uses `target: "*"`, flag it for the next step.

### Pick the most specific output

Choose the output that matches the goal. The [reference](https://github.github.com/gh-aw/reference/safe-outputs/) groups them by surface: [issues](https://github.github.com/gh-aw/reference/safe-outputs/#issue-creation-create-issue), [comments](https://github.github.com/gh-aw/reference/safe-outputs/#comment-creation-add-comment), [labels](https://github.github.com/gh-aw/reference/safe-outputs/#add-labels-add-labels), and [pull requests](https://github.github.com/gh-aw/reference/safe-outputs/#pull-request-creation-create-pull-request). Prefer the narrowest one. For example, if the agent only needs to tag an existing item, use `add-labels` rather than letting it post a comment.

### Scope each output explicitly

Add limits to the output you keep. This daily report opens one issue per run, expires after a week, and can apply only two labels:

```markdown .github/workflows/daily-status.md
safe-outputs:
  create-issue:
    title-prefix: "[status] "
    labels: [report]
    allowed-labels: [report, status]
    max: 1
    expires: 7d
```

Here is what each limit does:

| Limit | What it constrains |
|-------|--------------------|
| `max` | The most items the output may create or change in one run. Set it explicitly. |
| `title-prefix` | A fixed prefix on every title, so your reports are easy to filter. |
| `allowed-labels` | The only labels the agent may set. Without it, any label is allowed. |
| `expires` | Closes the issue automatically after the period, such as `7d`, so reports do not pile up. |
| `target` | Which item an action may affect: `"triggering"` (default), `"*"` (any item), or a fixed number. |

> [!TIP]
> Use `target: "*"` only when the task truly needs to pick its own items. For a workflow that acts on the item that triggered it, keep the default `"triggering"`. For a fixed tracker issue, set its number.

### Add conditions to comments and labels

A scheduled workflow has no triggering item, so an output that acts on existing threads needs an explicit `target`. If the thread is always the same, set `target` to its issue number. If the agent must choose among threads, use [`target: "*"`](https://github.github.com/gh-aw/reference/safe-outputs/#comment-creation-add-comment) and pair it with `required-labels`, so the agent can post only to items that already carry every listed label:

```markdown .github/workflows/daily-status.md
safe-outputs:
  add-comment:
    max: 1
    target: "*"
    required-labels: [daily-status]
```

`required-title-prefix` works the same way for title matching on comments and [label](https://github.github.com/gh-aw/reference/safe-outputs/#add-labels-add-labels) operations.

### Compile and check the result

Recompile so the limits take effect:

```bash
gh aw compile
```

If the compile fails, the most common cause is indentation. Each option belongs one level under its output key, as in the examples above. Then preview the scoped workflow with staged mode from [Step 30](30-preview-with-staged-mode.md) before you remove `staged: true` and push.

> [!NOTE]
> Scoping limits what the agent may write. It does not change what the agent reads. Read access is set by [`permissions:`](https://github.github.com/gh-aw/reference/permissions/), and the [compilation process](https://github.github.com/gh-aw/reference/compilation-process/) checks your frontmatter before the run starts.

## :white_check_mark: Checkpoint

- [ ] You listed every `safe-outputs:` key in your workflow and stated its maximum footprint
- [ ] Each output you kept sets `max` explicitly
- [ ] Your `create-issue` block sets `title-prefix`, `allowed-labels`, and `expires`
- [ ] Any output that uses `target: "*"` has a reason written in the task brief
- [ ] `gh aw compile` succeeded and you committed both the `.md` and `.lock.yml` files
- [ ] You can explain how `max`, `allowed-labels`, and `target` each narrow what the agent can write

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
