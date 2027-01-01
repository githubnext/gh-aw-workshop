<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Writing a Clear Agent Brief

> _Optional: use this quick exercise to shape your brief before you return to [Step 10](09-agentic-editing.md) or move on to [Step 11](07-your-first-workflow.md)._

## :dart: What You'll Do

Build your brief in a scratch file in five steps. By the end, you'll have a daily status brief you can paste into your workflow and reuse.

You can optionally explore [Anatomy of a workflow](https://github.github.com/gh-aw/cracktro/#anatomy-of-a-workflow) in the interactive presentation (cracktro).

## :clipboard: Before You Start

- You've completed [Reading Workflow Output](08b-interpret-your-run.md)
- You have a practice repository created during [Set Up the GitHub Copilot App](02a-setup-copilot-app.md) or the [Codespaces backup appendix](appendix-codespaces.md)

---

## At a Glance

For each step: **write first, check your draft, then expand "Why this works" for the reasoning**.

| Step | Write first | Check before you move on |
|------|-------------|--------------------------|
| Goal | One sentence that starts with "Every day, I want the agent to..." | Describes one action with one outcome |
| Inputs | 3-5 bullets with the data you need | Every input supports a report field |
| Output | A literal report skeleton | Uses a consistent format with placeholders |
| Guardrails | Short rules for limits and fallbacks | Prevents duplicates and guessing |
| Review | A quick pass over the whole brief | Brief uses concrete, observable language throughout |

---

## State the Goal in One Sentence

Replace the bracketed example below with your own one-sentence goal.

```text
Every day, I want the agent to [summarize open pull requests and post a health report as an issue comment].
```

Before moving on, confirm your goal is one sentence that describes one action and says where the result will appear.

<details>
<summary>Why this works</summary>

A one-sentence goal forces scope. If you need multiple outcomes, you probably need multiple workflows or a tighter brief.

</details>

---

## List the Inputs

List the data the agent must collect before it can write the report. Mark uncertain items with a `?` so you can verify them later.

```md
- [input] — [why you need it]
- [input] — [why you need it]?
- [input] — [why you need it]?
```

Add a `?` only on the lines you are not sure about yet.

Before moving on, confirm you have at least three inputs, each linked to a field in your report, and that you've marked uncertain items with `?`.

<details>
<summary>Why this works</summary>

Inputs turn "summarize the repo" into a concrete data request. They also make it easier to spot missing [permissions](https://github.github.com/gh-aw/reference/permissions/) or [tools](https://github.github.com/gh-aw/reference/tools/) when you build the workflow.

</details>

---

## Sketch the Output

Show the agent the format you want instead of describing it loosely. Start with a simple skeleton and customize the fields you want to track.

```text
📊 Daily Repo Status — {date}
PRs: {count}
Issues: {count}
CI: {status}
Health check: {one sentence}
```

Before moving on, confirm your skeleton has a title or heading, every placeholder maps to one of your inputs, and you can scan the whole report in a few seconds.

<details>
<summary>Why this works</summary>

A literal skeleton gives the agent fewer format decisions to make. Consistent output is easier to scan, compare, and debug after the first run.

</details>

---

## Write the Guardrails

Add short rules that limit [write operations](https://github.github.com/gh-aw/reference/safe-outputs/), such as posting comments, and tell the agent what to do when data is missing.

```md
- Do not [undesired action].
- Post at most [number of comments or writes].
- If [data is missing or a prerequisite is absent], then [fallback].
```

> [!TIP]
> Skipping guardrails can lead to duplicate comments or guessed data.

Before moving on, confirm your guardrails include something the agent must not do, a maximum number of writes, and a fallback for missing data.

<details>
<summary>Why this works</summary>

Guardrails prevent duplicate posts, made-up numbers, and unclear fallback behavior. They are the fastest way to reduce noisy runs.

</details>

---

## Review the Brief

Read the draft once. Replace vague words like "recent" with "within the last 7 days" or "important" with "labeled priority-1".

Before moving on, confirm that your goal, inputs, output format, and guardrails all use concrete, observable language and that you've replaced at least one vague phrase.

<details>
<summary>Why this works</summary>

Most first-run problems come from ambiguity, not from the agent ignoring instructions. A final review usually reveals what still needs a concrete rule, field, or example.

</details>

---

## Put It Together

If you want a starter scaffold, paste this into your scratch file and fill in the blanks with your own choices.

```md
Goal:
Every day, I want the agent to [summarize X and post Y].

Inputs:
- [input]
- [input]
- [input]

Output:
📊 Daily Repo Status — {date}
[line 1]
[line 2]
[line 3]

Guardrails:
- Do not [undesired action].
- Post at most [number of comments or writes].
- If [data is missing or a prerequisite is absent], then [fallback].
```

> [!TIP]
> Once your brief is clear, you can ask Copilot to turn it into a workflow with the `agentic-workflows` [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/), which handles [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) syntax and [permission scopes](https://github.github.com/gh-aw/reference/permissions/) for you.

---

## :white_check_mark: Checkpoint

- [ ] I've written a one-sentence goal for my daily status report.
- [ ] I've listed at least three inputs the agent will need.
- [ ] I've sketched the report format with placeholders.
- [ ] I've written guardrails for limits and missing data.
- [ ] I've reviewed the full brief and removed vague wording.

---

<!-- journey: all -->
Return to [Design Your Daily Repo Status Report](09-agentic-editing.md) or continue to [Build Your Daily Repo Status Workflow](07-your-first-workflow.md).
<!-- /journey -->
