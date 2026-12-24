<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Inline sub-agents — the `## agent: \`name\`` syntax in gh-aw that lets a workflow define specialised worker agents directly inside a single Markdown file, with per-agent `model:` overrides</focus>
  <sources>
    <source>https://github.github.com/gh-aw/llms.txt</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/subagents.md</source>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/.github/aw/token-optimization.md</source>
  </sources>
  <rationale>
    The existing curriculum covers MCP tools, shared workflow reuse, persistent memory, and conditional logic — but nothing on how to decompose a workflow into multiple agents within a single file. Learners who follow the full path end up with one monolithic prompt running on an expensive frontier model even for trivial per-item tasks. This step closes that gap by introducing the planner-worker pattern.
  </rationale>
</research-metadata>
-->

# Split Complex Workflows with [Inline Sub-Agents](https://github.github.com/gh-aw/reference/inline-sub-agents/)

> _One workflow file, multiple specialised agents — each doing exactly one thing, at the right cost._

## :dart: What You'll Do

You'll add a sub-agent to your daily-status workflow so the parent agent can stay focused on planning and final writing while a focused sub-agent handles one repeated task. By the end of this step, your workflow will be easier to scale without turning the whole prompt into one long, repetitive brief.

## :clipboard: Before You Start

- You have a working agentic workflow from the build steps ([Step 7](07-your-first-workflow.md) or equivalent).
- You understand YAML [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) from [Write Your First Agentic Workflow](07-your-first-workflow.md).
- You know how to compile a workflow from [Side Quest: Using `gh aw compile` to Catch Errors Early](side-quest-07-01-compile-workflow.md).

## Understand the parent agent and sub-agent split

When your workflow repeats the same small job for many items, keep the parent agent focused on the overall plan and final output. Move the repeated item-by-item work into a sub-agent.

<picture>
   <source media="(prefers-color-scheme: dark)" srcset="images/21-inline-sub-agents-dark.svg">
   <source media="(prefers-color-scheme: light)" srcset="images/21-inline-sub-agents-light.svg">
   <img alt="Inline sub-agent pattern: parent agent plans and delegates repeated tasks to sub-agents, then assembles the final output" src="images/21-inline-sub-agents-light.svg">
</picture>

A sub-agent is just a helper you define inside the same workflow file. In this step, you only need one syntax rule: start the helper with a level-2 heading that begins with `## agent:` and a backtick-wrapped name. Put the helper brief under that heading. If you want, add a short frontmatter block with fields such as `description` or `model`. Then call that helper by name from the parent workflow brief.

You can optionally explore [Inlined Skills & Agents](https://github.github.com/gh-aw/cracktro/#inlined-skills-and-agents) in the interactive presentation (cracktro) to see focused work delegated to smaller-model agents.

> :thinking: **Predict:** Look at your current workflow. Which instruction repeats once per issue, pull request, or file? Keep that answer in mind for the next section.
>
> [!TIP]
> Want the full rules for names, frontmatter, [model aliases](https://github.github.com/gh-aw/reference/engines/#available-coding-agents), and block placement? See the existing [Side Quest: Sub-Agent Syntax Reference](side-quest-21-01-sub-agent-syntax.md). Stay on this page if you only want the main path.

## Apply the pattern to your workflow

### Pick one repeated task

Open your workflow file and choose one bounded task that repeats for each item, such as summarizing one issue or classifying one pull request.

**Action:** Before you edit, choose these two things:

- the sub-agent name you want to use
- the one-sentence job that sub-agent should do

<!-- cracktro:scene {
  "v": 1,
  "id": "sub-agent-block",
  "use": "kinetic.codeToArchitecture",
  "kicker": "Inline sub-agents",
  "title": {"$heading": true},
  "notes": {
    "summary": "The issue-summarizer block defines a helper inside daily-status.md: its heading names it, its frontmatter picks a small model, and its brief takes one issue and returns one sentence. The parent brief calls it by name once per open issue.",
    "say": "Each part of the block defines one part of the helper the parent calls.",
    "cue": "Ask learners which repeated instruction in their own workflow they would move into a block like this."
  },
  "sources": {
    "sub": {"$fence": {"file": ".github/workflows/daily-status.md", "nth": 1}}
  },
  "args": {
    "code": {"title": "daily-status.md", "src": {"$src": "sub"}},
    "say": {"$para": {"nth": 2}},
    "nodes": [
      {"id": "agent", "label": "issue-summarizer", "sub": "sub-agent"},
      {"id": "model", "label": "Small model", "sub": "lower cost"},
      {"id": "out", "label": "One sentence", "sub": "per issue"},
      {"id": "parent", "label": "Parent agent", "sub": "numbered list"}
    ],
    "edges": [["agent", "model"], ["model", "out"], ["out", "parent"]],
    "steps": [
      {"lines": {"$lines": {"in": "sub", "match": "^## agent:"}}, "node": "agent",
       "say": "A level-2 heading that starts with agent: begins the block and names the helper."},
      {"lines": {"$lines": {"in": "sub", "match": "^---$", "nth": 1, "through": "^model: small"}}, "node": "model",
       "say": "Its own frontmatter sets model: small, so each per-issue call runs on a cheaper model."},
      {"lines": {"$lines": {"in": "sub", "match": "^Read the title", "through": "current status"}}, "node": "out",
       "say": {"$para": {"nth": 4}}},
      {"lines": {"$lines": {"in": "sub", "match": "^## agent:", "through": "current status"}}, "node": "parent",
       "say": "The parent brief calls the helper by this name once per open issue, then numbers the summaries."}
    ]
  }
} -->
### Add one sub-agent block

In your AI agent, run this prompt:

```prompt
/agentic-workflows update .github/workflows/daily-status.md to add an inline
sub-agent named `issue-summarizer` that reads one GitHub issue and returns a
one-sentence summary. Use model: small. Also update the parent brief to call
this sub-agent once per open issue and compile the summaries into a numbered list.
```

The [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) appends the sub-agent block at the bottom of the file and updates the parent brief. Review the diff before committing.

Here is the sub-agent syntax the skill will add:

```markdown .github/workflows/daily-status.md
## agent: `issue-summarizer`
---
description: Summarizes a single open issue in one sentence
model: small
---

Read the title and body of one GitHub issue. Return exactly one sentence
that explains what the issue is asking for and its current status.
```

Keep the sub-agent brief narrow. If it processes one item at a time and returns a single result, it belongs here.

<details>
<summary>:desktop_computer: Terminal path</summary>

After your parent workflow brief, at the bottom of the file, add the sub-agent block shown above. Then update the parent brief to call it by name. For example:

```markdown .github/workflows/daily-status.md
For each issue, use the `issue-summarizer` agent to produce a one-sentence summary.
```

After editing both, run `gh aw compile` to regenerate the [lock file](https://github.github.com/gh-aw/reference/compilation-process/).

</details>

<!-- /cracktro:scene -->
### Verify the diff and commit

The skill edits both the sub-agent block and the parent brief in one step. Review the diff, then commit:

```bash
git add .
git commit -m "feat: add issue-summarizer sub-agent to daily-status"
git push
```

### Run and verify

Trigger a manual run. In the Actions log, confirm the parent agent calls your sub-agent and then uses the sub-agent result in the final summary.

## :white_check_mark: Checkpoint

- [ ] You identified one repeated task in your workflow that fits a sub-agent
- [ ] You wrote a sub-agent name and one-sentence job before editing the file
- [ ] Your workflow file now includes at least one `## agent: \`name\`` block
- [ ] You updated the main brief to call the sub-agent by name
- [ ] The compiled lock file was updated and committed alongside the workflow source
- [ ] A manual run completed and the Actions log showed the sub-agent being called
- [ ] The final workflow output used the sub-agent result

<!-- journey: all -->
**Next:** [Make Your Workflows Resilient to Failure](22-error-handling-and-resilience.md)
<!-- /journey -->

