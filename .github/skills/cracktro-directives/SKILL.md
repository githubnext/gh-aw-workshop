---
name: cracktro-directives
description: Author cracktro:scene directives, HTML comments with a JSON payload in a workshop Markdown page, so the cracktro deck builds a kinetic scene or diagram from live page content. Design a scene straight from a workshop page, or translate an existing cracktro slide module (cracktro/deck/<id>.js). Use when asked to author, convert, review, preview or fix cracktro directives, or to remix workshop Markdown with kinetic scenes or diagrams.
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

Most pages have no slide module, so you usually design the scene from the page itself ([Procedure](#procedure)). When a `cracktro/deck/<id>.js` slide already shows the idea, translate it instead ([Translating an existing slide](#translating-an-existing-slide)).

- Format and reference syntax: [references/spec.md](references/spec.md)
- Worked translations, each showing the slide before and the directive after: [references/examples.md](references/examples.md)
- Checker: [check.mjs](check.mjs), with tests in [check.test.mjs](check.test.mjs)
- Preview: [preview.mjs](preview.mjs) renders and measures every step

> [!NOTE]
> The deck renders directives at load time. `cracktro/content.js` runs `cracktro/directives.js` (the same core as the checker) on each core step listed in `workshop/README.md`, and `cracktro/course.js` registers a kinetic slide for every directive without errors. A directive with errors is dropped with a console warning, and its page keeps its generated course slide. Pages outside the README curriculum tables, such as side quests, have no course slide, so their directives don't render.

## Setup in a fresh worktree

The cracktro engine files in `cracktro/` (`runtime.js`, `kinetic.js`, `fonts/`, `assets/` and others) are gitignored, so a new worktree starts without them. `preview.mjs` copies any missing files from another worktree of the repository that has them, and prints what it copied. If no worktree has them, run `node .agents/skills/cracktro/scaffold.mjs`. Without `cracktro/kinetic.js`, the checker checks syntax and references only, and prints a note.

`preview.mjs` serves the repository on a free loopback port and stops the server before it exits, so you don't start a server yourself. It needs `playwright-core`; set `PLAYWRIGHT_CORE` to its `index.mjs` if Node can't resolve it.

## Procedure

1. **Decide whether the page gains from a scene.** A scene earns its place when it shows something the course slide can't: a flow between parts, code that changes, or lines mapped to what they do. A page that only links onward, or that repeats an earlier scene, gets no directive; say why in your report. On a setup or checklist page, look past the checklist for the one idea behind it, often in a callout.
2. **Pick the content and `use`.** Find the section whose content carries the idea, then match its shape:

   | Page content | `use` | Recipe | Example |
   |---|---|---|---|
   | A pitch paragraph that names parts joined in a flow | `kinetic.diagram` | Short literal node labels, `$para` for a `say`, a callout as the closing `say` | `00-welcome.md` |
   | One choice among alternatives, explained by a callout | `kinetic.diagram` | Nodes on a grid with `at: [column, row]`; `{"$quote": {"alert": "TIP"}}` as the last `say` | `01-prerequisites.md` |
   | Commands in one fence, their expected output in another | `kinetic.inputToOutput` | `link` each command line to the output it prints; `say` from the matching "Confirm …" item, `{"$list": {"nth": 2, "item": 1}}`; set `args.say` for the output beat | `02a-setup-codespace.md` |
   | A short fence plus a list that names what each line does | `kinetic.codeToExplanation` | One point per answer: `lines` from `$lines`, `text` from `$list` with `item`; short literal `say` lines | `04-github-actions-intro.md` |
   | The same file before and after an edit | `kinetic.beforeToAfter` | `before` and `after` from two `$fence` sources; a literal or `$para` `say`. The preset marks only added lines, so an edit that only removes lines shows "0 lines changed"; don't invent the file when the page only describes the edit in prose. Two identical fences (a manual-edit path and a "here is what it adds" copy) or snippets that show only the added keys aren't a before and after | |
   | A fence and a description of what happens when it runs | `kinetic.codeToTrace` | One `trace[]` event per beat: `lines` from `$lines`, `text` from the page or a short literal, `"t": ""`; `args.say` (often `$para`) for the code-only first beat | `05c-agentic-workflows-practice.md` |
   | A brief that tells the agent which tools to use, and a later section on reading the tool calls in the run log | `kinetic.codeToTrace` | Wrap the brief's section through the log section and take the later heading as the title (`{"$heading": {"nth": 3}}`); one trace item per brief line, `kind: "tool"` for each tool call (`"list_commits: last 5 commits"`, the tool name then what it fetched) and `kind: "agent"` for the reasoning between them, so the dot colours show the interleave; `info` for the server start and `ok` for the posted output; the "decide which tool calls to make" `$para` as `args.say` | `17-add-mcp-tools.md` |
   | Commands in one fence that run as stages, each leaving a result | `kinetic.codeToExecution` | Short literal `stages` (labels only, no `sub`) joined by `edges`; one step per stage with `lines` from `$lines`, an `event` `{"t": "", kind, text}` for the log and a `say`; `events` names the log; `args.say` (often `$para`) for the code-only first beat | `06-install-gh-aw.md` |
   | Frontmatter whose keys map to pipeline stages or components | `kinetic.codeToArchitecture` (or `codeToExecution` for stages) | `nodes` as short literals joined by `edges`; one step per block (`on:`, `permissions:`, `safe-outputs:`, the brief) lighting its node, with lines from `$lines` and a literal `say`; `$para` that explains the file for `args.say`; `$fence` with `"comments": false, "blanks": false` when trailing comments or a blank line overflow the code panel | `07-your-first-workflow.md` |
   | A table of terms that name the stages of a flow | `kinetic.scene` | A `diagram` panel (`show: []`) stacked over a `text` panel (`show: "none"`) whose items are `$table` cells; each beat reveals one node, shows and focuses its term, and links `terms:N` to `flow:<node>` when the wire clears the rows above | `05-agentic-workflows-intro.md` |
   | A table of paths to choose between, each with its own setting, that join back into shared steps | `kinetic.scene` | A grid `diagram` (`at`, the start and shared steps on half rows such as `[0, 0.5]`) stacked over a `text` panel (`show: "none"`) whose items are the table's setting cells; one beat per path reveals its node, shows and focuses its cell and links `terms:N` to `flow:<node>` when the wire clears the rows above; a callout such as `{"$quote": {"alert": "NOTE"}}` as one path's `say`; the last beat lights the shared nodes | `07d-confirm-model-access.md` |
   | Defences, then scenarios that each one stops | `kinetic.scene` | A grid `diagram` (`at`) beside a `trace` panel (`cols`, sizes `[3, 2]`); first beats reveal the defences, then each scenario beat shows a `warn` item (`$para` of the scenario) and an `ok` item, sends a `transfer` packet at the node that stops it and links the item to that node | `05b-agentic-workflows-security.md` |
   | A run or process that moves through states while a log fills in | `kinetic.scene` | A grid `diagram` of the states (a failure branch on its own row) stacked over a `trace` panel (`show: "none"`, sizes `[1, 1]`) of short literal log lines; each beat reveals and lights its state and shows a rolling window of at most three log items (`"2-4"`, `"3,5-6"`), with `$para` lines from the page as the `say`; no `links` into the stacked log | `08-run-your-workflow.md` |
   | A log fence whose lines walk a loop of phases, and a second fence of the same log when it fails | `kinetic.scene` | A `code` panel of the log (`$fence` with `nth`) stacked over a grid `diagram` (`show: []`, sizes `[1, 1]`) of the phases in one row, with the end states on two rows of the last column; each beat focuses one phase's lines and reveals and lights its node; a `transfer` from the last phase back to the first shows the loop; the last beat swaps the code panel's `src` and `title` to the failed log and lights the failure node | `08b-interpret-your-run.md` |
   | Alternative modes, each with its own prompt fence, that feed one shared commit-and-rerun loop | `kinetic.scene` | A page-level directive: a `code` panel of the generic prompt stacked over a grid `diagram` (`show: []`, sizes `[2, 3]` so three rows fit) that fans out from the start node to one node per mode in a column and joins back into the shared steps; each mode beat swaps the code panel's `src` to that mode's fence and its `title` to the mode's `{"$heading": {"level": 2, "nth": N}}`; the last beat lights the end and start nodes and sends a `transfer` back to start | `09-agentic-editing.md` |
   | One workflow file split into layers (a parent brief plus `## agent:` and `## skill:` blocks), with a table of each layer's responsibility | `kinetic.scene` | A page-level directive: a `code` panel stacked over a grid `diagram` (`show: []`, sizes `[1, 1]`) of the trigger, the parent, the agent, the skill and the safe output; each beat swaps the code panel's `src` to one layer's lines (at most five) and reveals and lights its node; for an inline block, slice its body as `src` and its `## agent:` line, a one-line `$fence` slice, as the panel `title`; a `transfer` carries the findings back to the parent and on to the safe output | `14b-pr-reviewer-workflow.md` |
   | A deterministic step whose output feeds a frontmatter `if:` that runs or skips the agent job | `kinetic.scene` | A `code` panel beside a grid `diagram` (`cols`, sizes `[1, 1]`, `show: []`) of the step, the gate and two outcomes on rows 0 and 1 of the last column, with the step and gate on row 0 so code links stay short; the first beats focus the step's lines and link them to the step node, with `$list` items of the page's approach as the `say`; one beat swaps the code panel's `src` to the `if:` fence and lights the gate; then one beat per run sends a `transfer` packet with the value (`"5"`, `"0"`) from the gate to the outcome it picks | `15-conditional-logic.md` |
   | Deterministic steps that each save data to `$GITHUB_OUTPUT`, then a prompt fence that reads them through `${{ steps.<id>.outputs.… }}` | `kinetic.scene` | A `code` panel beside a grid `diagram` (`cols`, sizes `[1, 1]`, `show: []`): one node per step in column 0 (rows 0 and 1), the prompt on half row `0.5` of column 1 and the agent beside it; one beat per step focuses its output lines and links one to its node; then the code panel's `src` swaps to the prompt (sliced, `"blanks": false`) and each expression beat sends a `transfer` with the output name from its step node to the prompt; the last beat sends `"plain text"` from the prompt to the agent, with the page's "resolves before the AI sees it" `$para` as the `say` | `16-connect-data-source.md` |
   | A command that copies a file from your repo into a teammate's, the steps they still run, and a frontmatter flag that blocks the copy | `kinetic.diagram` | Wrap the steps' H2 and pick the command's H3 as the title (`{"$heading": {"level": 3, "nth": N}}`); a grid (`at`) with the source, the command, the destination and the run on row 0 and the blocked outcome on row 1 under the destination, joined from the command; one step per node, with the "already a template" `$para` for the source and the "still needs to compile" `{"$quote": {"alert": "NOTE", "nth": 2}}` for the run; fold a pin or version tip into the command's literal `say` | `18-share-and-reuse.md` |
   | A recap: an architecture figure (an image) and a table of concepts and where you used them | `kinetic.diagram` | Rebuild the figure as a grid (`at`): the compile-time files on row 0, the trigger on row 1, and the run nodes on half row `0.5` so both rows fan into it; one step per concept, lighting the node where you used it, with a short literal `say` that names the use; a last step that lights every node for the iterate loop; `$heading` title and `$para` notes summary | `14-next-steps.md` |
   | Anything else the kinetic scene config can express | `kinetic.scene` | The scene config as-is | |

   Prefer a `use` the deck doesn't already lean on, when two fit equally well.
3. **Reference the page instead of copying it.** For every string the scene shows, search the section for it, and wherever it appears use a reference:
   - A code block becomes a named source: `"sources": {"fm": {"$fence": {"file": ".github/workflows/daily-status.md"}}}`. Then point to it with `{"$src": "fm"}`.
   - Line numbers in `focus`, `mark` or `lines` become `{"$lines": {"in": "fm", "match": "^tools:", "through": "ttl:"}}`.
   - A table cell becomes `{"$table": {"row": "`key:`", "col": "Purpose"}}`.
   - The section heading becomes `{"$heading": true}`. The first paragraph becomes `{"$para": true}`; image-only paragraphs are skipped. A blockquote becomes `{"$quote": true}`, or one callout `{"$quote": {"alert": "TIP"}}`. A list becomes `{"$list": {}}`, one of its items `{"$list": {"item": 2}}`, and a later list `{"$list": {"nth": 2}}`; `nth` counts every list in the block. Checkpoint items become `{"$checkpoint": true}`.
   - Keep strings that aren't on the page (kicker, step `say`, short node labels) as literals. Keep them short and in the workshop voice, and don't make a `say` read the panel aloud word for word.
4. **Place the comment.** Wrap the section it explains: put the opening comment on the line before the section's heading and `<!-- /cracktro:scene -->` before the next heading of the same level. References then resolve only inside that block. For a scene about the whole page, write the opening comment alone, after the H1 and tagline; its references then count across the whole page, so `{"$heading": {"level": 2, "nth": 2}}` picks the second H2 and `$para` `nth` counts every paragraph on the page. When the scene needs text from two adjacent sections, such as a definition just above the section it explains, wrap both and pick the title with `{"$heading": {"nth": 2}}`. On a page with no sections, such as an intro, wrap the paragraphs the scene reads instead, with a blank line on each side of both comments. Don't put it inside a list, table, fence or journey marker block. A directive block may wrap a journey block, but not the other way around.
5. **Check it** from the repository root until it reports 0 errors: `node .github/skills/cracktro-directives/check.mjs --print workshop/<page>.md`. Read the `--print` output: check that each resolved `say` and `title` reads well, and that each `focus` covers the lines you meant. Then run the checker on all pages (`workshop/*.md`) so ids stay unique.
6. **Preview it:** `node .github/skills/cracktro-directives/preview.mjs --out <tmp-dir> workshop/<page>.md`. It opens the deck at 1920×1080, walks every step of each scene on the page, and writes `<id>-<step>.png`. It fails when the scene isn't registered, the console logs a warning or error, visible text is below the 28px projector floor (`--min`), text spills out of the slide or out of a clipping box, two visible diagram nodes overlap or sit closer than 8px, or a link wire crosses visible code, trace or text lines, or a node it doesn't connect. Open the screenshots too: the script can't judge whether a step reads well. Pass scene ids instead of pages to preview one scene, or no arguments to preview every scene.
7. **Report.** List the directive, the host page, the `use` you chose and why, and anything you left out.

## Translating an existing slide

Translate a slide only when every piece of it is either content from the host page or a literal string. Stop and keep the `slide.js` when the slide relies on:

- Fleet data or computed values: `D`, `WF`, `SHORT`, `fmt`, counts, dates, `bar`, `meter`, `tile`, `wfCard`, `roster`.
- Layout the registry can't express: free-form coordinates (a node grid is fine, see `at`), custom CSS, SVG drawing, `group`, legends or tours.
- Evidence drawn from files that aren't on the host page, such as `ev()` excerpts from `.github/workflows/*.md`. You can drop the evidence and keep the slide, but say so.

If you'd have to drop the main idea of the slide, keep the `slide.js` and report why.

1. **Read the slide.** Open `cracktro/deck/<id>.js` and its `{#id}` entry in `cracktro/slides.md`; the summary and captions explain the intent. Note the kicker, the title, `notes(...)`, the step count from `steps(el, n)`, and the step captions (`data-at` or `gw-atN`).
2. **Find the host page and section** that teach what the slide shows. That page's course slide (`course-<file>`) becomes the host. With the default `"place": "under"`, the new slide hangs below the host.
3. **Map the slide** with this table, and drop anything that has no row. Then follow steps 3–7 of the [Procedure](#procedure).

   | In `slide.js` | In the directive |
   |---|---|
   | `h("p", {class: "k"}, ...)` | `kicker` |
   | `h("h2", {}, ...)` | `title`, usually `{"$heading": true}` |
   | `notes(summary, say, cue)` | `notes: {summary, say, cue}` |
   | `K.slide({id, kicker, title, scene, notes})` | the same keys, with `scene` in `args` and `use: "kinetic.scene"` |
   | `aw.box`/`aw.agent`/`aw.pill`/`aw.maintainer` joined by `aw.wire` | `kinetic.diagram`: `args.nodes[]` (`{id, label, sub, at?}`) and `args.edges[]` (`[from, to, label?]`) |
   | `steps(el, n)` with `gw-atN`/`data-at` | `args.steps[]` in reveal order, each caption as its `say` |
   | `tooltip.text` | the node's `sub`, if short |
   | `ev()`/`markOf()` on page content | `$fence` plus `$lines` |
   | `K.code({src: "..."})` literal | a `sources` entry plus `$src` |
   | Nodes laid out in rows and columns | each node's `at: [column, row]` |
   | Icons, pixel coordinates, `meas`, legends, CSS, `group` | dropped |

4. **Retire the module or keep it.** If the directive covers the slide, delete `cracktro/deck/<id>.js` and its `{#id}` section in `cracktro/slides.md`, then run `node .agents/skills/cracktro/scaffold.mjs --sync-scripts` to drop its script tag. The directive can then reuse the id. If you keep the module, give the directive a new id.

## Constraints

- **One idea per step.** Use 3–6 steps. Each `say` should be a sentence you'd say out loud.
- **Make every step change the slide.** A `kinetic.diagram` step that names a node already lit shows the same frame as the step before, so the audience sees nothing move. Fold the extra point into that node's `say`, or give it a node of its own. Paragraphs that lead into a fence end in a colon (`… this one-liner to add it to their own repository:`), so they make a poor `say`; write a literal instead.
- **At most 18 lines per code panel.** Slice long fences with `"slice": {"from": "...", "through": "..."}`.
- **Leave room for edge labels.** At the projector floor an edge label needs about 17px per character, and a row of four nodes leaves about 100px between them. Label edges only when the nodes have room; otherwise let the arrows and step `say` lines carry the verbs.
- **Keep node subtitles short.** A node is at most 460px wide, so a mono subtitle over about 24 characters wraps to a second line. Wrapping is fine for one node but crowds a row. A three-column grid in a diagram beside a second panel (`cols`, sizes `[3, 2]`) has about 320px per column, so keep its subtitles to one or two words (about 13 characters) or the nodes touch. A full-width grid with five columns has about the same room per column, so the same limit applies. The preview fails when nodes sit closer than 8px.
- **Drop stage subtitles when `codeToExecution` logs events.** With any step `event`, the preset stacks its column diagram over the log, which leaves the diagram about 280px of body. Three label-only stages fit; with subtitles they overflow and the preview reports the diagram clipped. Put the detail in the event text instead.
- **Don't link into a stacked trace or code panel.** A `trace` item's text and a code line both fill their row, so when the panel spans the slide in a `stack`, a link from the item or line starts at the centre of the full-width row, far from its start and across its text. Link trace items and code lines only from a side panel (`cols`, as in `05b`); in a stack, let `focus`, the panel `title` and the lit node pair them. Short `text` items in a stack link fine from the top row. From a lower row, the link often curves up through the rows above it, which the preview flags; light the node there instead (`05`, `07d`).
- **Don't link a code line across a node.** A link runs from the end of the line to the node's left side, so when an earlier node sits between them on the same row, the link crosses it. Light the node instead, or put the linked nodes in the column nearest the code panel.
- **Link a code line that ends near the panel edge and sits level with its node.** A link leaves the end of the line's first visual row, so from a wrapped line it starts mid-line, and towards a node well below the line it curves down across the lines beneath. Link a line that doesn't wrap, such as the `echo "$ISSUE_LIST"` line rather than the wrapped `open_issues<<EOF` one. When no line is level with the node, light the node and let a `transfer` carry the pairing.
- **Keep a stacked code panel to five lines.** A `code` panel stacked over a two-row diagram with sizes `[1, 1]` has about 283px of body, which fits five lines; six overflow by a pixel and the preview reports the panel clipped. Slice to the lines the beat explains, and move a heading line such as `## agent:` into the panel `title` with a one-line `$fence` slice (`"from"` and `"through"` the same regex).
- **Keep a stacked log to three items.** A `trace` panel stacked under a two-row diagram with sizes `[1, 1]` fits three items at the projector floor; show a rolling window of the latest ones instead of the whole log.
- **Give a three-row diagram the larger share of a stack.** Under a code panel with sizes `[1, 1]`, a three-row grid of nodes with subtitles clips by a few pixels; use `[2, 3]`. The code panel shrinks to its content, so a four-line prompt still fits.
- **Leave the trace time column empty.** A `trace` item's `t` prints in a dim column that doesn't line up across items, and a link from the item lands on its dot, across the `t` text. Write `"t": ""`, and put a label such as a criterion in the item's `text` instead, for example `"Reads last week's PRs (data source)"`.
- **Name real tools in a trace.** A trace item that shows a tool call names a tool the configured server provides, such as the GitHub MCP server's `list_commits` or `list_issues`, which the page doesn't list. When you can't confirm the name, describe the call in words instead (`Fetches the open bugs`).
- **Keep typed output short.** `inputToOutput` types its whole output panel.
- **Cut trailing comments that the steps already narrate.** Annotated YAML such as `schedule: daily   # compiled to …` wraps in a two-panel preset and can push the last lines out of the panel. Add `"comments": false` to the `$fence`, and `"blanks": false` if one more line is needed; the page keeps its comments.
- **Expect wraps past about 46 characters.** In a two-panel preset each code panel fits about 46 mono characters per line at the projector floor; longer lines soft-wrap, often at a hyphen. That's fine for one line; slice the fence if many lines wrap.
- **Regexes are plain JSON strings,** not `/.../`. Escape backslashes (`"\\d"`) and anchor them (`"^tools:"`) so each matches one line. In YAML, anchor on indentation to pick a key by depth, such as `"^  test:"` for a job name. When two fences or lines match, add `"nth"`; don't loosen the pattern.
- **Use JSON, not JavaScript.** Write double quotes, with no comments or trailing commas. Inside a string, write `-->` as `--\u003e`.
- **Don't edit page content to fit a directive.** If a reference can't reach the text, keep it as a literal. Workshop prose follows `.github/workflows/guidelines.md`, not the deck.
- **Draw a loop with a `transfer`, not a back edge.** Edges leave a node's right side and enter the target's left side, so an edge back to an earlier column reads as a second arrow out of the earlier node. Lay the phases out in one row and send a `transfer` packet from the last phase to the first on the beat that loops.
- **Keep ids unique.** `id` is a lowercase slug, unique across the deck. It can't match a `cracktro/deck/<id>.js` module or start with `course`, which the generated course slides use; the checker reports both. Reuse the original slide's id only after you retire the module.
