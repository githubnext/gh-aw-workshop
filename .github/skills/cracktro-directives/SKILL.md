---
name: cracktro-directives
description: Translate a cracktro slide module (cracktro/deck/<id>.js) into a cracktro:scene directive, an HTML comment with a JSON payload in a workshop Markdown page, so the deck can rebuild the visualization from live page content. Use when asked to author, convert, review or fix cracktro directives, or to remix workshop Markdown with kinetic scenes or diagrams.
---

# Cracktro scene directives

A cracktro scene directive is an HTML comment in a `workshop/*.md` page. It names a declarative cracktro API and passes it a JSON payload:

```markdown
<!-- cracktro:scene {"v": 1, "id": "memory-slot", "use": "kinetic.inputToOutput", "title": {"$heading": true}, "args": {...}} -->
### Add `cache-memory` to your frontmatter
...
<!-- /cracktro:scene -->
```

The page still renders as plain Markdown. At load time, a generic interpreter in the deck reads the comment, resolves its `$` references against the Markdown it wraps, and builds the scene. When the page changes, the slide follows it. Readers of the workshop site never see the directive.

This skill covers translating an existing slide (`slide.js`) into a directive. To design a new slide, author it first with the cracktro slide skills (`.agents/skills/cracktro/`), then translate it with this skill, or design it straight from the page (see [Designing from a page](#designing-from-a-page)).

- Format: [references/spec.md](references/spec.md)
- Two worked translations, each showing the slide before and the directive after: [references/examples.md](references/examples.md)
- Checker: [check.mjs](check.mjs); tests in [check.test.mjs](check.test.mjs)

> [!NOTE]
> The deck renders directives at load time. `cracktro/content.js` runs `cracktro/directives.js` (the same core as the checker) on each core step listed in `workshop/README.md`, and `cracktro/course.js` registers a kinetic slide for every directive without errors. A directive with errors is dropped with a console warning, and its page keeps its generated course slide. Pages outside the README curriculum tables, such as side quests, have no course slide, so their directives don't render.

## When a slide can become a directive

Translate a slide only when every piece of it is either content from the host page or a literal string. Stop and keep the `slide.js` when the slide relies on:

- Fleet data or computed values: `D`, `WF`, `SHORT`, `fmt`, counts, dates, `bar`, `meter`, `tile`, `wfCard`, `roster`.
- Layout the registry can't express: free-form coordinates (a node grid is fine, see `at`), custom CSS, SVG drawing, `group`, legends or tours.
- Evidence drawn from files that aren't on the host page, such as `ev()` excerpts from `.github/workflows/*.md`. You can drop the evidence and keep the slide, but say so.

If you'd have to drop the main idea of the slide, keep the `slide.js` and report why.

## Procedure

1. **Read the slide.** Open `cracktro/deck/<id>.js` and its `{#id}` entry in `cracktro/slides.md`; the summary and captions explain the intent. Note the kicker, the title, `notes(...)`, the step count from `steps(el, n)`, and the step captions (`data-at` or `gw-atN`).
2. **Choose `use`.** Match the slide's shape to the registry:

   | Slide shape | `use` |
   |---|---|
   | `aw.box`/`aw.agent`/`aw.pill` nodes joined by `aw.wire`, revealed step by step | `kinetic.diagram` |
   | A prompt or input that produces a file | `kinetic.inputToOutput` |
   | The same code shown before and after a change | `kinetic.beforeToAfter` |
   | Code with callouts for each line range | `kinetic.codeToExplanation` |
   | Code with a timeline of what happens at run time | `kinetic.codeToTrace` |
   | Code whose lines light up pipeline stages | `kinetic.codeToExecution` |
   | Code whose lines light up architecture nodes | `kinetic.codeToArchitecture` |
   | A `K.slide({ scene })` that matches no preset | `kinetic.scene` (the scene config as-is) |

3. **Find the host page and section.** Pick the `workshop/*.md` step that teaches what the slide shows, and the section that holds its content. That page's course slide (`course-<file>`) becomes the host. With the default `"place": "under"`, the new slide hangs below the host.
4. **Replace literals with references.** For every string in the slide, search the section for it. Wherever it appears, use a reference instead of copying the text:
   - A code block becomes a named source: `"sources": {"fm": {"$fence": {"file": ".github/workflows/daily-status.md"}}}`. Then point to it with `{"$src": "fm"}`.
   - Line numbers in `focus`/`mark`/`lines` become `{"$lines": {"in": "fm", "match": "^tools:", "through": "ttl:"}}`.
   - A table cell becomes `{"$table": {"row": "`key:`", "col": "Purpose"}}`.
   - The section heading becomes `{"$heading": true}`; the first paragraph becomes `{"$para": true}`; a blockquote becomes `{"$quote": true}`; a list becomes `{"$list": {}}`, and one of its items `{"$list": {"item": 2}}`; checkpoint items become `{"$checkpoint": true}`.
   - Keep strings that aren't on the page (kicker, step `say`, short node labels) as literals. Keep them short and in the workshop voice.
5. **Map the rest.** Use this table, and drop anything that has no row:

   | In `slide.js` | In the directive |
   |---|---|
   | `h("p", {class: "k"}, ...)` | `kicker` |
   | `h("h2", {}, ...)` | `title`, usually `{"$heading": true}` |
   | `notes(summary, say, cue)` | `notes: {summary, say, cue}` |
   | `K.slide({id, kicker, title, scene, notes})` | the same keys, with `scene` in `args` |
   | `aw.box`/`aw.agent`/`aw.pill`/`aw.maintainer` | `args.nodes[]`: `{id, label, sub, at?}` |
   | `aw.wire` between two nodes | `args.edges[]`: `[from, to, label?]` |
   | `steps(el, n)` with `gw-atN`/`data-at` | `args.steps[]` in reveal order |
   | Step caption text | the step's `say` |
   | `tooltip.text` | the node's `sub`, if short |
   | `ev()`/`markOf()` on page content | `$fence` plus `$lines` |
   | `K.code({src: "..."})` literal | a `sources` entry plus `$src` |
   | Nodes laid out in rows and columns | each node's `at: [column, row]` |
   | Icons, pixel coordinates, `meas`, legends, CSS, `group` | dropped |

6. **Place the comment.** Wrap the section it explains: put the opening comment on the line before the section's heading and `<!-- /cracktro:scene -->` before the next heading of the same level. References then resolve only inside that block. For a slide about the whole page, write the opening comment alone, after the H1 and tagline. On a page with no sections, such as an intro, wrap the paragraphs the scene reads instead, with a blank line on each side of both comments. Don't put it inside a list, table, fence or journey marker block. A directive block may wrap a journey block, but not the other way around.
7. **Run the checker** from the repository root until it reports 0 errors: `node .github/skills/cracktro-directives/check.mjs --print workshop/<page>.md`. When the cracktro skill is installed, the checker finds `.agents/skills/cracktro/engine/kinetic.js` and also builds the scene through `CracktroKinetic.resolve`. Otherwise it checks syntax and references only, and prints a note. Pass `--kinetic <path>` to point at a specific copy. Read the `--print` output: check that each resolved `say` and `title` reads well, and that each `focus` covers the lines you meant.
8. **Preview the slide.** With the cracktro skill installed (`node .agents/skills/cracktro/scaffold.mjs` copies `kinetic.js` into `cracktro/`), run `node .agents/skills/cracktro/verify/slide.mjs <id> course-<file> --diagnose --out <tmp-dir>` from the repository root. Open the captures and check that every step reads well and nothing is clipped. With `under`, the scene appears below its host. Step down from the course slide to reach it.
9. **Retire the module or keep it.** If the directive covers the slide, delete `cracktro/deck/<id>.js` and its `{#id}` section in `cracktro/slides.md`, then run `node .agents/skills/cracktro/scaffold.mjs --sync-scripts` to drop its script tag. The directive can then reuse the id. If you keep the module, give the directive a new id.
10. **Report.** List the directive, the host page, and what you dropped from the slide.

## Designing from a page

Most workshop pages have no `cracktro/deck/<id>.js` slide. Design the scene from the page itself, then follow steps 4–8:

1. Decide whether the page gains from a scene. A scene earns its place when it shows something the course slide can't: a flow between parts, code that changes, or lines mapped to what they do. A page that only links onward or repeats setup gets no directive; say why in your report. On a setup or checklist page, look past the checklist for the one idea behind it, often in a callout; for example, `01-prerequisites.md` checks Copilot access, and its tip explains that the engine is pluggable.
2. Pick the page content that carries the idea: a fence for code presets, a table or list for steps, or the pitch paragraph and blockquote for a `kinetic.diagram`. A callout often makes the best closing `say`: `{"$quote": {"alert": "TIP"}}`. A setup page that ends with a verify step, commands in one fence and the expected output in another, fits `kinetic.inputToOutput`: link each command line to the output lines it prints, and take each step's `say` from the matching "Confirm …" list item with `{"$list": {"nth": 2, "item": 1}}` (see `02a-setup-codespace.md`). Set `args.say` for the beat where the output types in, because the preset's own line ("Codespace terminal becomes What success looks like.") reads oddly for a terminal.
   A labeling exercise, a short fence followed by a list that names what each line does (often an answer list inside `<details>`), fits `kinetic.codeToExplanation`: one point per answer, with `lines` from `$lines` and `text` from `{"$list": {"nth": 2, "item": 1}}` (see `04-github-actions-intro.md`). Count every list in the block for `nth`, including a numbered prompt list before the answers. Keep each step's `say` a short literal so the narration doesn't read the panel aloud word for word.
3. Choose `use` from the table in step 2 by that content's shape. Write node labels and step `say` lines as short literals in the workshop voice, and reference page text wherever it reads well aloud. When the idea branches, such as one choice among alternatives, place the nodes on a grid with `at` instead of a single row.

## Constraints

- **One idea per step.** Use 3–6 steps. Each `say` should be a sentence you'd say out loud.
- **At most 18 lines per code panel.** Slice long fences with `"slice": {"from": "...", "through": "..."}`.
- **Leave room for edge labels.** At the projector floor an edge label needs about 17px per character, and a row of four nodes leaves about 100px between them. Label edges only when the nodes have room; otherwise let the arrows and step `say` lines carry the verbs.
- **Keep node subtitles short.** A node is at most 460px wide, so a mono subtitle over about 24 characters wraps to a second line. Wrapping is fine for one node but crowds a row.
- **Keep typed output short.** `inputToOutput` types its whole output panel.
- **Expect wraps past about 46 characters.** In a two-panel preset each code panel fits about 46 mono characters per line at the projector floor; longer lines soft-wrap, often at a hyphen. That's fine for one line; slice the fence if many lines wrap.
- **Regexes are plain JSON strings,** not `/.../`. Escape backslashes (`"\\d"`) and anchor them (`"^tools:"`) so each matches one line. In YAML, anchor on indentation to pick a key by depth, such as `"^  test:"` for a job name. When two fences or lines match, add `"nth"`; don't loosen the pattern.
- **Use JSON, not JavaScript.** Write double quotes, with no comments or trailing commas. Inside a string, write `-->` as `--\u003e`.
- **Don't edit page content to fit a directive.** If a reference can't reach the text, keep it as a literal. Workshop prose follows `.github/workflows/guidelines.md`, not the deck.
- **Keep ids unique.** `id` is a lowercase slug, unique across the deck. It can't match a `cracktro/deck/<id>.js` module or start with `course`, which the generated course slides use; the checker reports both. Reuse the original slide's id only after you retire the module.
