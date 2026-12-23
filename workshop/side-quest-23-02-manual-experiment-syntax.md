<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Add an A/B Experiment by Hand

> _Optional: take this detour if you want to read and edit the `experiments:` syntax yourself, instead of only asking your agent to write it, then return to [Step 23](23-ab-experiments.md)._

## :dart: What You'll Do

You'll write the `experiments:` frontmatter and the matching conditional prompt blocks by hand, so you can read and edit the syntax your agent generates.

## :clipboard: Before You Start

- You have a working agentic workflow such as `daily-status.md` from [Step 7](07-your-first-workflow.md).
- You can compile a workflow with `gh aw compile`, as covered in [Using `gh aw compile` to Catch Errors Early](side-quest-07-01-compile-workflow.md).
- You are comfortable editing a Markdown file in your editor.

## Steps

### Declare the variants in frontmatter

Add an `experiments:` block to the frontmatter of `.github/workflows/daily-status.md`:

```markdown .github/workflows/daily-status.md
---
experiments:
  output_style: [concise, detailed]
---
```

The key (`output_style`) names the experiment. The list holds the variants gh-aw can assign to each run.

### Swap the prompt with conditional blocks

Below the frontmatter, add conditional blocks that change the instructions based on the active variant:

```markdown .github/workflows/daily-status.md
Summarise the activity in ${{ github.repository }} since yesterday.

{{#if experiments.output_style }}
Write according to the output_style: ${{ experiments.output_style }}.
- concise: maximum 5 bullet points, one sentence each.
- detailed: structured report with sections: open issues, merged pull requests,
  CI status, and a one-paragraph summary at the top.
{{#endif}}

Always call the [safe output](https://github.github.com/gh-aw/reference/safe-outputs/) tool, even if there is no activity.
```

- `{{#if experiments.output_style }}` opens a block that only applies when that experiment is active.
- `${{ experiments.output_style }}` inserts the variant name assigned to the current run.
- `{{#endif}}` closes the block.

### Compile and commit

Compile the workflow, then commit both files:

```bash
gh aw compile daily-status
git add .
git commit -m "feat: add output_style A/B experiment to daily-status"
```

## :white_check_mark: Checkpoint

- [ ] My frontmatter has an `experiments:` block with at least two variants
- [ ] My task brief has a `{{#if experiments.<name> }}` block closed by `{{#endif}}`
- [ ] `gh aw compile daily-status` passes with no errors
- [ ] I can explain what `${{ experiments.<name> }}` inserts into the prompt

---

**Return to the main adventure:** [Step 23 — Test Your Prompt Ideas with A/B Experiments](23-ab-experiments.md)

<!-- journey: all -->
**Next:** [Step 23 — Test Your Prompt Ideas with A/B Experiments](23-ab-experiments.md)
<!-- /journey -->
