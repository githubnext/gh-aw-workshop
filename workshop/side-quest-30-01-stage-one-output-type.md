<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Stage One Output Type

> _Preview only the risky write while the rest of your workflow keeps running for real._

## :dart: What You'll Do

You'll set `staged: true` on a single safe-output type so that one write is previewed in the step summary while your other outputs stay active.

## :clipboard: Before You Start

- You completed [Stage all safe outputs](30-preview-with-staged-mode.md) in the main step, or are working through it.
- You have a workflow with more than one entry under `safe-outputs:`.

## Steps

### Stage the risky output

When a workflow has several outputs, preview just the risky one. Set `staged: true` on that type and leave the rest active:

```markdown .github/workflows/daily-status.md
safe-outputs:
  create-issue:
    title-prefix: "[status] "
    staged: true
  add-comment:
```

Recompile and run it:

```bash
gh aw compile
```

The issue creation appears as a 🎭 preview in the step summary, while `add-comment` still writes to GitHub.

### Know how the two settings combine

A built-in output is staged when either the global setting or its own type-level setting is `true`. A type-level `staged: false` can't override a global `staged: true`.

| Global `staged` | Type-level `staged` | Result |
|-----------------|---------------------|--------|
| `true` | any | Previewed |
| unset or `false` | `true` | Previewed |
| unset or `false` | unset or `false` | Written for real |

## :white_check_mark: Checkpoint

- [ ] You staged one output type while leaving another active
- [ ] You can explain why a type-level `staged: false` can't override a global `staged: true`

**Return to the main adventure:** [Preview Your Workflow's Writes with Staged Mode](30-preview-with-staged-mode.md)
