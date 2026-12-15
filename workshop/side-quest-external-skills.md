<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Install External Skills with `skills:`

> _Optional: use this guide if you want to reuse a skill maintained in another repository, before you return to [Step 29](29-skills-and-domain-knowledge.md)._

## :dart: What You'll Do

Learn how the top-level `skills:` key in your workflow frontmatter installs a skill at run time, how local and external entries differ, and how the compiler resolves refs. By the end, you'll be able to read a `skills:` list and predict which entries get a compile warning.

## :clipboard: Before You Start

- You are working through [Teach Your Agent Domain Knowledge with Skills](29-skills-and-domain-knowledge.md).
- You have a workflow you can edit and recompile with `gh aw compile`.

## Steps

### Know what `skills:` does

The top-level `skills:` array lists the skills a workflow needs. The compiler installs them in the activation job, before the agent runs. You do not run a separate install command.

### Compare local and external entries

A local entry points to a skill folder in your own repository:

```yaml
skills:
  - .github/skills/my-skill
```

An external entry uses the `owner/repo/skill/path@ref` form to point at a skill in another repository:

```yaml
skills:
  - owner/repo/skills/some-skill@801dca688564c529fa84f247f64472520d9ebe28
```

Use local paths for skills you write and maintain in this repository. Use external entries for skills maintained elsewhere.

### Understand how refs resolve

A ref can be a branch, a tag, or a full 40-character lowercase commit SHA. At compile time, the compiler rewrites branch and tag refs to commit SHAs. If it cannot resolve a ref, it keeps the original ref and prints a warning.

An omitted ref (`owner/repo@`) tracks the default branch on every run. The compiler warns about this, because the skill content can change between runs. Pin to a full commit SHA when you want the same skill content every time.

### Predict the warnings

Read this list and decide which entries the compiler warns about before you check the answer.

```yaml
skills:
  - .github/skills/issue-triage
  - owner/repo/skills/triage@801dca688564c529fa84f247f64472520d9ebe28
  - owner/repo/skills/triage@
```

<details>
<summary>Reveal the answers</summary>

- `.github/skills/issue-triage` is a local path. It does not produce an unpinned-ref warning.
- The middle entry uses a full commit SHA, so it is fully pinned.
- The last entry omits the ref. The compiler warns that it tracks the default branch.

</details>

### Check a complete frontmatter block

This complete frontmatter block combines a local skill with a pinned external skill. Compare it with your own workflow's frontmatter:

```yaml
---
on:
  workflow_dispatch:
permissions:
  contents: read
engine: copilot
skills:
  - .github/skills/issue-triage
  - owner/repo/skills/triage@801dca688564c529fa84f247f64472520d9ebe28
---
```

## :white_check_mark: Checkpoint

- [ ] I can explain when the compiler installs skills listed under `skills:`
- [ ] I can tell a local skill path from an external `owner/repo/skill/path@ref` entry
- [ ] I know that branch and tag refs are rewritten to commit SHAs at compile time
- [ ] I can explain why an omitted ref triggers a compiler warning

**Return to the main adventure:** [Teach Your Agent Domain Knowledge with Skills](29-skills-and-domain-knowledge.md)
