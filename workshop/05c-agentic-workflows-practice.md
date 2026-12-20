<!-- page-journey: all -->
<!-- page-adventure: core -->
# Practice: Recognize Agentic Workflows

## :clipboard: Before You Start

- You've read [What Are Agentic Workflows?](05-agentic-workflows-intro.md)

These exercises help you apply what you just learned — deciding when to use an [agentic workflow](https://github.github.com/gh-aw/introduction/overview/#what-is-an-agentic-workflow) and drafting your first [task brief](https://github.github.com/gh-aw/reference/markdown/).

## Try it: agentic or standard?

For each task below, decide whether it calls for an **agentic workflow** or a **standard Actions workflow**, then reveal the answer.

**Task A:** Run lint and unit tests on every pull request, fail if any check exits non-zero.

- [ ] I've made my decision for Task A

<details>
<summary>Reveal Task A answer</summary>

**Standard Actions workflow.** Every run follows the same fixed steps: run lint, run tests, report the exit code. No judgment is required.

</details>

**Task B:** Each morning, read all open issues, decide which ones look most urgent, and post a short triage summary.

- [ ] I've made my decision for Task B

<details>
<summary>Reveal Task B answer</summary>

**Agentic workflow.** The agent reads live issue data, applies judgment to assess urgency, and composes a summary that differs every run based on what it finds.

</details>

> [!TIP]
> Want to go deeper? [Side Quest: Agentic Workflows Deep Dive](side-quest-05-02-aw-deep-dive.md) covers more exercises, example output, the two-file structure, and concept checks.

<!-- cracktro:scene {
  "v": 1,
  "id": "brief-three-answers",
  "use": "kinetic.codeToTrace",
  "kicker": "One sentence, three answers",
  "title": {"$heading": true},
  "notes": {
    "summary": "A one-sentence task brief answers three questions: when the agent runs, what it reads and what it posts.",
    "say": "This is Task B from the first exercise: the agent reads live data and judges it.",
    "cue": "Ask a learner to read their brief aloud and point at each of the three answers."
  },
  "sources": {
    "brief": {"$fence": {}}
  },
  "args": {
    "code": {"title": "Task brief", "src": {"$src": "brief"}},
    "title": "One run",
    "say": {"$para": {"nth": 2}},
    "trace": [
      {"lines": {"$lines": {"in": "brief", "match": "^Each Monday"}},
       "t": "", "kind": "info", "text": "Wakes on Monday morning (cadence)",
       "say": "Cadence: the brief says when the agent wakes up."},
      {"lines": {"$lines": {"in": "brief", "match": "^Each Monday"}},
       "t": "", "kind": "tool", "text": "Reads last week's PRs (data source)",
       "say": "Data source: the brief says what the agent reads."},
      {"lines": {"$lines": {"in": "brief", "match": "^identify"}},
       "t": "", "kind": "agent", "text": "Picks the three most-reviewed",
       "say": "No fixed script picks these three. The agent judges."},
      {"lines": {"$lines": {"in": "brief", "match": "^identify", "through": "Digest"}},
       "t": "", "kind": "ok", "text": "Posts Weekly PR Digest (output format)",
       "say": "Output format: the brief says what the agent posts when it's done."}
    ]
  }
} -->
## Try it: write a one-sentence task brief

Pick any routine task you do today that involves reading some data and writing a summary — a daily standup note, a weekly inbox digest, or a triage of support tickets. Write a one-sentence task brief for an agent to do it automatically.

Your brief should answer all three of these: *what data should the agent read (data source), what should it post when it's done (output format), and when or how often should it run (cadence)?*

You can optionally explore [Turn Intent to Workflows](https://github.github.com/gh-aw/cracktro/#turn-intent-to-workflow) in the interactive presentation (cracktro).

Example:

```
Each Monday morning, read all pull requests opened in the past week,
identify the three with the most review comments, and post a summary
as an issue with the title "Weekly PR Digest".
```

- [ ] I've drafted a task brief for a real routine task
- [ ] My brief specifies what data the agent should read (data source)
- [ ] My brief specifies what the agent should post when done (output format)
- [ ] My brief specifies when or how often the agent should run (cadence)

> [!TIP]
> Struggling to think of a task? Browse the [gh-aw issue-ops pattern](https://github.github.com/gh-aw/patterns/issue-ops/) for inspiration. You will write a real version of your brief in Step 7. **Still unsure?** Pause here and work through [Side Quest: Agentic Workflows Deep Dive](side-quest-05-02-aw-deep-dive.md). It gives you more classification practice, a vocabulary check, and a sample `.md` / `.lock.yml` pair before you continue to Step 6. **Have an idea but not the words?** The [gh-aw wizard](https://githubnext.github.io/gh-aw-wizard/) turns a few answers about your idea into a generator prompt you can paste into your AI agent later.

<!-- /cracktro:scene -->

## :white_check_mark: Checkpoint

- [ ] I can decide whether a task calls for an agentic or a standard Actions workflow
- [ ] I have drafted a task brief that covers all three criteria: data source, output format, and cadence
- [ ] I can describe the three parts of an agentic workflow: [trigger](https://github.github.com/gh-aw/reference/triggers/) → agent → [safe output](https://github.github.com/gh-aw/reference/safe-outputs/)

<!-- journey: all -->
**Next:** [Install the gh-aw CLI Extension](06-install-gh-aw.md)
<!-- /journey -->
