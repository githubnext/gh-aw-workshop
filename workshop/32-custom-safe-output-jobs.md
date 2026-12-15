<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Custom safe-output jobs — adding a typed, controlled post-processing job that runs after the agent finishes and honors staged mode</focus>
  <sources>
    <source>https://github.github.com/gh-aw/llms.txt</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/shared-safe-jobs.md</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/safe-outputs-runtime.md</source>
    <source>https://github.github.com/gh-aw/reference/custom-safe-outputs/</source>
    <source>https://github.github.com/gh-aw/reference/staged-mode/</source>
  </sources>
  <rationale>Step 30 links to custom safe output jobs for writes that built-in safe outputs do not cover, but no step teaches learners to write one. The LLMs.txt index lists shared-safe-jobs and safe-outputs-runtime as current guidance. The upstream reference says a custom job runs once per workflow run, reads items from GH_AW_AGENT_OUTPUT, filters them by type, and must check GH_AW_SAFE_OUTPUTS_STAGED itself. This step fills that gap with a hands-on job that records agent notes in the run summary. It needs no secrets or external accounts, and it uses the same typed input, minimal permissions, and staged-mode branch that production integrations such as chat posts or ticket updates use.</rationale>
</research-metadata>
-->

# Build a Custom Safe-Output Job

> _Give your agent one controlled write action of your own, and keep every other write under review._

## :dart: What You'll Do

You'll add a custom [safe-output job](https://github.github.com/gh-aw/reference/custom-safe-outputs/) named `record-note` to your `daily-status` workflow. The agent calls it as a tool. After the agent finishes, the job writes the note to the run summary, or shows a preview when [staged mode](https://github.github.com/gh-aw/reference/staged-mode/) is on. When you finish, you'll be able to add a post-processing step that the built-in [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/) don't cover.

Why this matters: built-in safe outputs handle common writes, but teams often need one more action, such as posting to a chat channel or updating a ticket. A custom job lets you add that action with a typed input schema, minimal [`permissions:`](https://github.github.com/gh-aw/reference/permissions/), and an explicit staged-mode check. The agent passes typed fields, and the job performs the write after the agent finishes.

## :clipboard: Before You Start

- You completed [Preview Your Workflow's Writes with Staged Mode](30-preview-with-staged-mode.md).
- You have a `daily-status` workflow from earlier steps that compiles with `gh aw compile`.

## Steps

### Define the job under safe-outputs

Open `.github/workflows/daily-status.md`. Keep your existing outputs, and add a `jobs:` entry under `safe-outputs:`:

```markdown .github/workflows/daily-status.md
safe-outputs:
  create-issue:
    title-prefix: "[status] "
    labels: [report]
  jobs:
    record-note:
      description: "Record one short note in the workflow run summary"
      runs-on: ubuntu-latest
      output: "Note recorded."
      permissions:
        contents: read
      inputs:
        note:
          description: "One sentence to record"
          required: true
          type: string
      steps:
        - name: Record the note
          run: |
            NOTES=$(jq -r '.items[] | select(.type == "record_note") | "- " + .note' "$GH_AW_AGENT_OUTPUT")
            if [ "$GH_AW_SAFE_OUTPUTS_STAGED" = "true" ]; then
              echo "### 🎭 Staged Mode: Note Preview" >> "$GITHUB_STEP_SUMMARY"
            else
              echo "### Agent Note" >> "$GITHUB_STEP_SUMMARY"
            fi
            echo "$NOTES" >> "$GITHUB_STEP_SUMMARY"
```

The job uses three pieces that you can reuse in any custom job:

- **Type matching:** the job name `record-note` becomes `record_note` in the agent output, so the `jq` filter selects only its own items.
- **Every item:** [`GH_AW_AGENT_OUTPUT`](https://github.github.com/gh-aw/reference/custom-safe-outputs/#accessing-agent-output) points to a JSON file with an `items` array. The job runs once per workflow run, so the filter returns all matching notes, not just the first.
- **Staged check:** [`GH_AW_SAFE_OUTPUTS_STAGED`](https://github.github.com/gh-aw/reference/custom-safe-outputs/#environment-variables) is `"true"` when staged mode is on. Writing to the run summary is harmless, so this example is safe to run. In a production job, the staged branch would print a preview instead of making the real API call.

> [!NOTE]
> Custom jobs run with their own `permissions:` and any secrets you pass in, so keep each job small and review its steps like any other code.

### Tell the agent when to call the job

The agent can only call `record_note` if the brief asks for it. Add this line to the end of the Markdown body in the same file:

```markdown
Before you finish, call the `record_note` tool once with one sentence that summarizes the most important activity you found.
```

### Compile, commit, and run

Recompile so the new job is included in the lock file:

```bash
gh aw compile
```

Commit both the `.md` and `.lock.yml` files, then run the workflow from the **Actions** tab or with `gh aw run daily-status`.

### Read the note in the run summary

Open the finished run and select the job that runs your custom `record-note` step. Its summary shows the heading **Agent Note** followed by the sentence the agent recorded.

### Check the staged preview (optional)

Add `staged: true` under `safe-outputs:`, recompile, and run the workflow again. The job's heading now reads **Staged Mode: Note Preview**. Remove `staged: true` and recompile when you finish, so the note reaches the summary again.

## :white_check_mark: Checkpoint

- [ ] Your `safe-outputs:` block has a `jobs:` entry with `inputs`, `permissions`, and `steps`
- [ ] Your job reads `$GH_AW_AGENT_OUTPUT` and filters for `record_note`
- [ ] You added the brief line that tells the agent to call `record_note`
- [ ] A run shows the agent's note in the custom job's run summary
- [ ] With staged mode on, the job shows the 🎭 preview heading instead of the normal heading
- [ ] You compiled and committed both the `.md` and `.lock.yml` files

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->
