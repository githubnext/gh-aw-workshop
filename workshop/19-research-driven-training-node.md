<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Build a Research-Driven Next Training Node

> _Strong workshop content comes from real product signals, not guesses._

## :dart: What You'll Do

In this step, turn `github/gh-aw` research into a concrete training plan update: review current gh-aw documentation signals, identify one meaningful learner gap, and draft a workshop node proposal ready to implement. By the end, you have a repeatable method for deciding what to teach next with confidence.

## :clipboard: Before You Start

- You completed [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md).
- You can open `workshop/README.md` and identify where new nodes belong in the curriculum table.
- You can run `gh aw compile` for workflow validation from earlier steps.

## Steps

<!-- cracktro:scene {
  "v": 1,
  "id": "research-metadata-trail",
  "use": "kinetic.codeToExplanation",
  "kicker": "Leave a research trail",
  "title": {"$heading": {"nth": 4}},
  "notes": {
    "summary": "The XML comment records which gap you picked, which sources you read and why the node exists, without showing up for learners.",
    "say": "Each tag in the comment traces back to one research step on this page.",
    "cue": "Ask the room which step fills each tag before you reveal it."
  },
  "sources": {
    "meta": {"$fence": {"file": "workshop/28-safe-outputs-selection.md"}}
  },
  "args": {
    "code": {"title": "workshop/28-safe-outputs-selection.md", "src": {"$src": "meta"}},
    "title": "Filled by",
    "sizes": [4, 1],
    "say": "An HTML comment keeps your reasoning in the file, hidden from learners.",
    "points": [
      {"lines": {"$lines": {"in": "meta", "match": "<focus>"}},
       "text": {"$heading": {"nth": 2}},
       "say": "The focus names the one narrow gap you picked."},
      {"lines": {"$lines": {"in": "meta", "match": "<sources>", "through": "</sources>"}},
       "text": {"$heading": {"nth": 1}},
       "say": {"$para": {"nth": 6}}},
      {"lines": {"$lines": {"in": "meta", "match": "<rationale>"}},
       "text": {"$heading": {"nth": 3}},
       "say": "The rationale says what a learner can do after this node that they couldn't before."}
    ]
  }
} -->
### Review current gh-aw signals

Start by collecting the most current signal from the source repository and its docs references:

```bash
for url in \
  "https://raw.githubusercontent.com/github/gh-aw/main/LLMs.txt" \
  "https://raw.githubusercontent.com/github/gh-aw/main/llms.txt" \
  "https://github.github.com/gh-aw/llms.txt"; do
  if curl -fsSL "$url" | head -n 40; then
    break
  fi
done
```

This gives you a compact index of what the gh-aw project currently emphasizes for model and documentation consumption.

### Pick one high-value learner gap

Read your existing workshop path and ask one practical question: _what can a learner do now that they could not do before this new node exists?_ Keep your answer narrow. Good gaps are concrete, such as "how to validate workflow constraints before opening a PR" or "how to select [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/) for automation."

### Draft a node proposal with clear scope

Write a one-paragraph node scope and list the exact [artifacts](https://github.github.com/gh-aw/reference/artifacts/) it should change:

- one new `workshop/<step>-<slug>.md` file
- one curriculum row in `workshop/README.md`
- optional wording refresh in `workshop/00-welcome.md` when total step count changes

### Capture research metadata in XML comments

Add XML comments to preserve reasoning without interrupting learner flow:

```markdown workshop/28-safe-outputs-selection.md
<!--
<research-metadata>
  <focus>safe outputs selection</focus>
  <sources>
    <source>https://raw.githubusercontent.com/github/gh-aw/main/LLMs.txt</source>
    <source>https://github.github.com/gh-aw/reference/safe-outputs/</source>
  </sources>
  <rationale>...</rationale>
</research-metadata>
-->
```

Keep the comment concise and traceable to real sources you used.

<!-- /cracktro:scene -->

### Validate before opening a pull request

Run markdown lint and [compile](https://github.github.com/gh-aw/reference/compilation-process/) checks so your proposal is production-ready:

```bash
npx --yes markdownlint-cli2 "workshop/**/*.md"
gh aw compile
```

## :white_check_mark: Checkpoint

- [ ] You reviewed current gh-aw direction signals from `LLMs.txt`
- [ ] You identified one concrete learner gap for a new training node
- [ ] You drafted a bounded node scope tied to specific repository files
- [ ] You captured supporting rationale in XML comments
- [ ] You ran lint and compile validation before preparing a PR

<!-- journey: all -->
**Next:** [Make Your Workflow Remember Across Runs](20-persistent-memory.md)
<!-- /journey -->


<!--
<research-node-metadata>
  <intent>Teach maintainers how to choose and justify the next workshop node using live gh-aw research.</intent>
  <primary-source>https://raw.githubusercontent.com/github/gh-aw/main/LLMs.txt</primary-source>
  <secondary-sources>
    <source>https://github.github.com/gh-aw/llms.txt</source>
    <source>https://github.github.com/gh-aw/patterns/memory-ops/</source>
  </secondary-sources>
</research-node-metadata>
-->
