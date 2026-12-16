# Cracktro scene directive format, v1

A directive is an HTML comment in Markdown that names a declarative cracktro API and passes it a JSON payload. A generic interpreter resolves the payload's `$` references against the page and builds the slide. `cracktro/directives.js` implements the parser, the references and the registry. The deck (`cracktro/content.js` and `cracktro/course.js`) and the checker (`check.mjs`) both load it, so a directive that passes the checker renders the same way in the deck.

## Comment syntax

```markdown
<!-- cracktro:scene {JSON payload} -->
...Markdown the directive covers...
<!-- /cracktro:scene -->
```

- The opening comment starts a line. The payload may span several lines. Nothing may follow `-->` on its last line.
- **Block form:** the opening comment and a matching `<!-- /cracktro:scene -->`. References resolve only against the lines between them.
- **Point form:** an opening comment with no close before the next directive. References resolve against the whole page.
- Directives don't nest. A close comment with no open directive is an error.
- Comments inside fenced code blocks are ignored, so you can document directives in code samples.
- The payload is strict JSON. It can't contain `-->`, because that ends the comment; write `--\u003e` inside strings instead.

## Envelope

| Key | Required | Value |
|---|---|---|
| `v` | yes | `1` |
| `id` | yes | Lowercase slug (`^[a-z0-9][a-z0-9-]*$`), unique in the deck |
| `use` | yes | A registry entry (see [Registry](#registry)) |
| `title` | yes | A string or a reference that resolves to a string |
| `args` | yes | An object passed to `use` after references resolve |
| `place` | no | `under` (default), `after` or `replace`: where the slide goes relative to the host course slide `course-<file>` |
| `kicker` | no | Short label above the title |
| `notes` | no | `{summary, say, cue}`, the arguments of the deck's `notes()` |
| `sources` | no | Named sources: `{"name": {"$fence": {...}}}` |

Unknown keys are errors, so typos fail early.

## References

A reference is an object whose only key starts with `$`. References resolve in `title`, `kicker`, `notes` and anywhere in `args`. Named `sources` resolve first, so `$src` and `$lines` can use them. Text comes back plain: links keep their text, code-span backticks, emphasis (including emphasis that wraps a code span) and inline HTML are removed, and code keeps its own `*` and `_`. Headings drop `:emoji:` shortcodes. Other text turns the shortcodes that carry meaning in prose (`:white_check_mark:`, `:heavy_check_mark:`, `:x:`, `:warning:`, `:arrow_right:`) into the emoji GitHub renders and drops the rest; code spans keep theirs.

| Reference | Returns |
|---|---|
| `{"$fence": {"lang"?, "file"?, "nth"?, "slice"?, "comments"?, "blanks"?}}` | The source text of one fenced code block in scope. `lang` is the first token of the info string and `file` the second (```` ```yaml .github/workflows/x.md ````). It must match exactly one fence unless `nth` (1-based) is given. `slice: {"from": regex, "through"?: regex}` keeps the lines from the first line matching `from` through the first line matching `through` at or after it. `"comments": false` cuts each trailing `#` comment that follows code on its line (a `#` with whitespace on both sides), so annotated YAML fits beside a second panel; whole-line comments and Markdown headings stay. `"blanks": false` drops empty lines. Both apply after `slice`, and `$lines` counts the result. Define fences in `sources` so `$src` and `$lines` can share them. |
| `{"$src": "name"}` | The text of a named source |
| `{"$lines": {"in": "name", "match": regex, "through"?: regex, "nth"?}}` | A 1-based line range in that source, such as `"4"` or `"9-12"`, counted after `slice`. `match` must hit exactly one line unless `nth` is given; `through` extends to the first matching line at or after it. |
| `{"$table": {"row": text, "col": text, "nth"?}}` | One cell: the row whose first column equals `row` and the column whose header equals `col`, both compared as plain text |
| `{"$list": {"nth"?, "item"?}}` | The items of one list as an array of strings, with task boxes (`[ ]`) removed. `item` (1-based) returns that one item as a string, for a step's `say`. A list ends where its marker changes kind (`-` to `*`, or `1.` to `-`), as in CommonMark, so a numbered list and the bullets after it are two lists. |
| `{"$checkpoint": true}` or `{"$checkpoint": {"item"?}}` | The items of the list after the page's Checkpoint heading, wherever the directive sits; `item` picks one |
| `{"$heading": true}` or `{"$heading": {"level"?, "nth"?}}` | Heading text; defaults to the first heading in scope |
| `{"$para": true}` or `{"$para": {"nth"?}}` | Paragraph text; defaults to the first paragraph in scope. HTML lines, HTML comments (including the lines of a multi-line directive payload), image-only paragraphs and blockquotes are skipped. |
| `{"$quote": true}` or `{"$quote": {"alert"?, "nth"?}}` | Blockquote text; defaults to the first blockquote in scope. A GitHub alert's `[!TYPE]` marker is removed. `alert` keeps only alerts of that type (`"NOTE"`, `"TIP"`, any case), or only plain quotes when `false`. |

Regexes are JavaScript regular expressions written as JSON strings, without slashes or flags. A reference that matches nothing, or matches more than one item where one is required, is an error that lists the candidates.

## Registry

| `use` | `args` | Builds |
|---|---|---|
| `kinetic.scene` | A kinetic scene config: `{layout?, panels: {id: {kind, ...}}, beats}` | The scene as given. Panel kinds are `code`, `text`, `trace` and `diagram`. A beat may set `layout`, `links`, `note`, `transfer`, `say` and per-panel changes (`show`, `focus`, `mark`, `lit` on diagrams). Anchors are `panel`, `panel:3`, `panel:2-4`, `panel:/regex/`, or `panel:node` for a diagram node. A `layout` column of `{"stack": ["flow", "terms"], "sizes": [3, 2]}` stacks a diagram over a text panel. |
| `kinetic.diagram` | `{title?, nodes: [{id, label?, sub?, at?}], edges?: [[from, to, label?]], direction?: "row" or "column", steps?: [{node: id or [ids], say?}]}` | One diagram panel, `flow`. Each step reveals its nodes (they accumulate) and lights them. With no `steps`, it reveals one node per beat. `direction` defaults to `row` and lays nodes out in one line. For a branch or fan-out, give every node `at: [column, row]`, a grid cell counted from 0; fractions such as `0.5` centre a node between cells. Give every node an `at` or none. |
| `kinetic.codeToExecution` | `{code, stages, steps, label?, edges?, events?, sizes?, say?}` | `CracktroKinetic.presets.codeToExecution(args)`. The first beat shows the code alone; each step (`{lines, stage, event?, packet?, say?}`) focuses its `lines`, reveals the column diagram up to its `stage`, sends a packet there and, when it has an `event` (a string or `{t?, kind?, text}`), appends it to a log panel named by `events` (default "Runtime events") stacked under the diagram. `say` sets the first beat's line, as for `codeToExplanation`. |
| `kinetic.codeToArchitecture` | `{code, nodes, steps, label?, edges?, direction?, sizes?, say?}` | `presets.codeToArchitecture(args)`. `say` sets the first, code-only beat's line, as for `codeToExplanation`. |
| `kinetic.inputToOutput` | `{input, output, label?, via?, say?, steps?: [{from, to, label?, say?}]}` | `presets.inputToOutput(args)`. Its second beat types the output and says "`input.title` becomes `output.title`.", which fits a prompt that writes a file. `say` replaces that line, for example when the input is commands and the output is what they print; the directive layer applies it, and kinetic never sees it. |
| `kinetic.beforeToAfter` | `{before, after, label?, title?, say?, compare?}` | `presets.beforeToAfter(args)` |
| `kinetic.codeToExplanation` | `{code, points: [{lines, text, say?}], label?, sizes?, title?, say?}` | `presets.codeToExplanation(args)`. The first beat shows the code alone; each point then focuses its `lines`, reveals its `text` in a side panel named by `title` (default "Why"), and links the two. `say` sets the first beat's line; the directive layer applies it, as for `inputToOutput`. |
| `kinetic.codeToTrace` | `{code, trace: [{lines, t?, kind?, text, say?}], label?, sizes?, title?, say?}` | `presets.codeToTrace(args)`. The first beat shows the code beside an empty trace panel named by `title` (default "Trace"); each event then focuses its `lines`, appends its item and links the two. `kind` colours the item's dot: `info`, `tool`, `agent`, `ok`, `warn` or `err`. `say` sets the first beat's line, as for `codeToExplanation`. |

The preset argument shapes are the ones in the cracktro kinetic guide (`.agents/skills/cracktro/engine/kinetic.md`, release v0.5.8). A code argument is a string or `{title?, src}`. Line ranges (`focus`, `mark`, `lines`, `from`, `to`) are kinetic range strings; produce them with `$lines`. Kinetic accepts only numeric ranges.

## Placement and the host slide

The deck places each slide relative to a host: the course slide generated for the page, `course-<file>`, where `<file>` is the Markdown file name lowercased without `.md`. Only core steps listed in the `workshop/README.md` curriculum tables have a host, so directives on other pages don't render.

- `under` adds the slide as a child of the host, so you reach it by stepping down from the host.
- `after` inserts it after the host in the main sequence.
- `replace` shows it in place of the host's generated text slide. Only the first `replace` on a page replaces the host; the deck places any others `after`, with a console warning.

Directives on one page appear in page order: the host (or its replacement), then the `under` slides in its column, then the `after` slides.

## Rendering

`content.js` reads each step, runs `checkMarkdown` on the raw Markdown with `window.CracktroKinetic`, and logs every problem as a `[cracktro directives]` console warning. A directive with an error is dropped, and the host slide stays. `course.js` registers each remaining directive as a slide with `CracktroKinetic.scene(config)` mounted below the kicker and title, the step's band as its `group`, and the scene's step hooks. The footer names the source page. The scene's kicker, footer and every kinetic text style (panel titles, code, node subtitles, edge labels, notes) render at or above the deck's 28px projector floor (`--gw-min-text`). Diagram nodes size to their text up to 460px and wrap beyond it, which a mono subtitle reaches at about 24 characters. Long lines in code panels soft-wrap instead of clipping, because workshop fences often hold one-line prompts. Code, text and trace panels shrink to their content, up to the height the layout gives them, so a short fence doesn't leave an empty panel, and a text or trace panel grows as each step reveals an item. Diagram panels keep the full height. When `kinetic.js` doesn't load, the deck skips all scenes and shows only the course slides.

`id` becomes the slide id. It must not repeat across pages, match a `cracktro/deck/<id>.js` module or start with `course`. The checker reports all three; the deck warns and skips a slide whose id is already registered.

## Checker

```bash
node .github/skills/cracktro-directives/check.mjs [--print] [--warn] [--kinetic path/to/kinetic.js] file.md...
```

| Option | Effect |
|---|---|
| none | Prints `file:line: level: message` for each problem. Exits 1 on errors and 2 on usage errors. |
| `--print` | Also prints each directive with its references resolved and its scene config built |
| `--warn` | Prints GitHub Actions `::warning` annotations and always exits 0, so CI warns without failing |
| `--kinetic` | Loads this kinetic.js instead of searching `cracktro/kinetic.js` and `.agents/skills/cracktro/engine/kinetic.js` |

With kinetic, the checker runs each preset and `CracktroKinetic.resolve` on the result, which catches bad anchors, ranges and layouts. Without kinetic, it checks syntax, the envelope, references and the diagram wrapper. It warns when a code panel has more than 18 lines.

## Versioning and upstream

`v` versions the payload. New registry entries and reference kinds are additive within v1. Any change that alters how an existing directive renders needs `v: 2`. The format and `directives.js` are meant to move into githubnext/cracktro. Until then, this skill and `directives.js` are the source of truth.
