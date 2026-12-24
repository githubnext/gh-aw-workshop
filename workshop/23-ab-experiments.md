<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Test Your Prompt Ideas with [A/B Experiments](https://github.github.com/gh-aw/experimental/experiments/)

> _Stop guessing which prompt works better — let alternating runs tell you._

## :dart: What You'll Do

You'll add an [A/B experiment](https://github.github.com/gh-aw/experimental/experiments/) using `experiments:` and compare outcomes across runs.

You can optionally explore [Experiments, graders & evals](https://github.github.com/gh-aw/cracktro/#experiments-graders-and-evals) in the interactive presentation (cracktro) to compare variant assignment, run measurement, and evaluation in this experimental feature.

## :clipboard: Before You Start

- You have a working agentic workflow from the build steps ([Step 7](07-your-first-workflow.md) or equivalent).
- You are comfortable editing YAML [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) and task briefs.
- You know how to compile a workflow from [Side Quest: Using `gh aw compile` to Catch Errors Early](side-quest-07-01-compile-workflow.md).

## Add an experiment to your workflow

> [!TIP]
> Prefer asking an agent with the `/agentic-workflows` [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) to add the experiment — terminal users can run `gh aw compile --watch` for continuous recompilation.

### Choose one dimension to test

Start with one change to isolate its effect: output length (`concise` vs `detailed`). Add third variant later.

### Use an agent to add the experiment (recommended)

In your AI agent, run this prompt:

```prompt
Add an A/B experiment to `.github/workflows/daily-status.md`.
Use the `/agentic-workflows` skill.
Set `experiments: { output_style: [concise, detailed] }`.
Add conditional prompt blocks for `concise` and `detailed`.
Run `gh aw compile daily-status` and fix any errors.
Commit both workflow files.
```

### Add the experiment manually (alternative)

If you prefer to edit directly, add this to the frontmatter in `.github/workflows/daily-status.md`:

```markdown .github/workflows/daily-status.md
---
experiments:
  output_style: [concise, detailed]
---
```

Below the frontmatter, add conditional blocks that swap the prompt instructions based on the active variant:

```markdown .github/workflows/daily-status.md
Summarise the activity in ${{ github.repository }} since yesterday.

{{#if experiments.output_style }}
Write according to the output_style: ${{ experiments.output_style }}.
- concise: maximum 5 bullet points, one sentence each.
- detailed: structured report with sections: open issues, merged pull requests,
  CI status, and a one-paragraph summary at the top.
{{#endif}}

Always call the [safe output](https://github.github.com/gh-aw/reference/safe-outputs/) tool — even if there is no activity.
```

Compile and commit:

```bash
gh aw compile daily-status
git add .
git commit -m "feat: add output_style A/B experiment to daily-status"
```

## Run and inspect the experiment

### Trigger two manual runs

1. Go to **Actions → Daily Status Report → Run workflow** and click **Run workflow**.
2. Open the run log once it completes. In the activation job, find the assigned variant (for example, `experiment output_style: concise`).
3. Check your [safe output](https://github.github.com/gh-aw/reference/safe-outputs/) surface — confirm the output matches the concise variant.
4. Trigger a second manual run. This time the `detailed` variant should be assigned.
5. Compare the two outputs side by side.

### Compare assignment counts from [artifacts](https://github.github.com/gh-aw/reference/artifacts/)

1. Open your first run, scroll to **[Artifacts](https://github.github.com/gh-aw/reference/artifacts/)**, and download `experiment`.
2. Open the JSON file and note the counts for `concise` and `detailed`.
3. Repeat for your second run and compare the two files.
4. Confirm both variants now have one assignment each.

<!-- cracktro:scene {
  "v": 1,
  "id": "variant-round-robin",
  "use": "kinetic.codeToTrace",
  "kicker": "Predict the next variant",
  "title": {"$heading": true},
  "notes": {
    "summary": "Each run gets the variant with the lowest invocation count so far, and ties go to the variant listed first, so you can predict every assignment before you run the workflow.",
    "say": "The assignment isn't random: lowest count wins, and the array order breaks ties.",
    "cue": "Pause before run 4 and ask the room which variant it gets."
  },
  "sources": {
    "brief": {"$fence": {"file": ".github/workflows/daily-status.md", "nth": 2}}
  },
  "args": {
    "code": {"title": "Task brief", "src": {"$src": "brief"}},
    "title": "Assignments",
    "sizes": [3, 2],
    "say": {"$para": true},
    "trace": [
      {"lines": {"$lines": {"in": "brief", "match": "^- concise:"}},
       "t": "", "kind": "info", "text": "Run 1: concise, first in array",
       "say": "Both counts start at zero, so the tie goes to concise, the first variant listed."},
      {"lines": {"$lines": {"in": "brief", "match": "^- detailed:", "through": "^  and CI status"}},
       "t": "", "kind": "info", "text": "Run 2: detailed, lowest count",
       "say": "Concise now has one run, so detailed has the lowest count."},
      {"lines": {"$lines": {"in": "brief", "match": "^- executive:"}},
       "t": "", "kind": "ok", "text": "Run 3: executive, count 0",
       "say": "You add executive with a count of zero, so it goes next."},
      {"lines": {"$lines": {"in": "brief", "match": "^- concise:"}},
       "t": "", "kind": "ok", "text": "Run 4: concise, three-way tie",
       "say": "All three variants sit at one run, so the tie goes back to concise."},
      {"lines": {"$lines": {"in": "brief", "match": "^- detailed:", "through": "^  and CI status"}},
       "t": "", "kind": "ok", "text": "Run 5: detailed, ties executive",
       "say": "Detailed and executive tie at one run, and detailed is listed first."}
    ]
  }
} -->
## Add a third variant and predict the order

1. Update the frontmatter variants to include a third option:

```markdown .github/workflows/daily-status.md
---
experiments:
  output_style: [concise, detailed, executive]
---
```

1. Update the task brief so each variant has explicit instructions:

```markdown .github/workflows/daily-status.md
{{#if experiments.output_style }}
Write a report according to the output_style: ${{ experiments.output_style }}.
- concise: Write a maximum of 5 bullet points. Each bullet is one sentence.
- detailed: Write a structured report with sections: open issues, merged pull requests,
  and CI status. Include a one-paragraph summary at the top.
- executive: Write an executive summary with exactly 3 bullets and one "Watch next" line.
{{#endif}}
```

1. Using your confirmed 1:1 counts for `concise` and `detailed`, predict the next three assignments.
2. Run the workflow three times and compare your prediction with activation logs and `experiment` counts.

On each run, gh-aw picks the variant with the lowest invocation count so far (ties are broken by first-in-array order), then saves the updated counts and uploads them as the `experiment` [artifact](https://github.github.com/gh-aw/reference/artifacts/).

> [!TIP]
> Need the full five-step mechanism and worked prediction tables? Jump to [Side Quest: How A/B Experiment Round-Robin Assignment Works](side-quest-23-01-ab-roundrobin.md).

<!-- /cracktro:scene -->
## Analyse the results

After enough runs (10+ per variant reduces variation), compare usefulness and [token cost](https://github.github.com/gh-aw/reference/cost-management/#cost-components). When one variant wins, keep it as baseline. Remove the `experiments:` frontmatter field and recompile.

> [!TIP]
> Keep the experiment running until your target sample size. Removing `experiments:` early resets counts.

## :white_check_mark: Checkpoint

- [ ] Your workflow frontmatter has an `experiments:` block with at least two variants
- [ ] Your task brief uses `{{#if experiments.<name> }}` blocks to swap instructions (the active variant is available as `${{ experiments.<name> }}`)
- [ ] `gh aw compile daily-status` passes with no errors
- [ ] The first manual run log shows the `concise` variant was assigned
- [ ] The second manual run log shows the `detailed` variant was assigned
- [ ] You can compare `experiment` artifact counts across runs
- [ ] You can predict and verify third-variant assignment order from lowest-count selection with first-in-array tie breaks
- [ ] You can explain what you would do once a winning variant is identified

<!-- journey: all -->
**Next:** [Run Your Agentic Workflow on a Self-Hosted Runner](24-self-hosted-runners.md)
<!-- /journey -->

