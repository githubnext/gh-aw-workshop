---
description: Edit, preview, and verify a standalone interactive cracktro talk deck (slides, SVG diagrams, transitions, WebAudio sound, skins, voice track, speaker notes); on first use in a repository, discover its docs layout and can generate a default deck of its agentic workflows.
license: MIT
metadata:
    github-path: skills/cracktro
    github-ref: refs/tags/v0.1.0
    github-repo: https://github.com/githubnext/cracktro
    github-tree-sha: 10e03ee9d2a0975de9178677d54e049da2ab74a7
name: cracktro
---
# Cracktro talk deck

Use Claude Opus 5.5 (`claude-opus-5.5`) for deck work, including subagents.

A dependency-free browser deck of horizontal bands, published at the layout's
`url`. The skill implementation is separate from the consuming repository's
talk content. To install, see [Install in another repository](#install-in-another-repository).

## Deck layout (mandatory, first)

- Read `.github/cracktro.md` at the repository root: front matter `deck` (deck
  folder), `slides` (slide list), `serve` (static preview root), `url` (published
  deck), then docs system, deployment, preview, integrations and publishing.
- Missing: follow `setup.md` to discover and confirm a layout before creating a
  deck. Never guess a docs framework, static folder, deployment base or tests.
- Throughout this guide, `<skill-dir>` means the active installed skill
  directory; `<deck>`, `<slides>` and `<serve>` mean the layout values.
  `<tests>` means its optional host browser-spec path, not a bundled test.
  Run commands from the consuming repository root unless stated otherwise.
- Skip unavailable integrations and report them as not run. Generic hosts do
  not inherit gh-aw's voice requirements, asset/URL allowlists or test suite.

## Repository context

- Resolve the consuming repository rather than hard-coding its owner, slug,
  Pages URL or deployment base. Shell: `. <skill-dir>/refresh/repo.sh`; Node:
  import `repo` from `<skill-dir>/refresh/repo.mjs` and call `repo()`.
  Resolution uses `$REPO`, `$GH_REPO`, `$GITHUB_REPOSITORY`, `gh repo view`, then
  the `origin` remote. Use `-R "$REPO"`, `repos/$REPO/...`, `repo:$REPO`.
- Installed skill paths vary by agent. The examples below use
  `.agents/skills/cracktro`; do not assume `.github/skills/cracktro` exists.
- Published URLs come from layout `url` and the host's deployment settings.
  A reference-deck example is not evidence for the current host's layout.

## Agent navigation and maintenance

- Find slides in `<slides>` by Id and read their Summary before opening the
  relevant section of `<deck>/deck.js`. Link as `#<id>`, never `#N`.
- `#### Frozen` locks a slide against automatic ranking/remakes/reordering;
  only an explicit request naming that slide unlocks work on it.
- `#### Rank` is agent-only cached story scoring with a fingerprint.
  Only `story/rank.mjs store` writes it; changed content makes it stale.
  See `story-rank.md`.
- Add, remove, move, rename or reword a slide: update its `<slides>` section
  (Heading, Summary, Keywords, Captions and any Visualization) in the same
  change. Summaries are durable public takeaways, not aging counts or dates.
  Band headers start `Band header (<band>):`; keywords are accurate,
  comma-separated search terms.
- When the host has recorded voice, caption or slide changes require its voice
  update too (`voice.md`). Remove/rename matching clips with their slides;
  run the voice check and report a blocked build explicitly. No voice
  integration means no mandatory voice generation.
- When build metadata is wired, `<slides>` generates JSON-LD `hasPart`, the
  `AGENT GUIDE` slide index and `captions.js`; do not maintain a second list
  in `index.html`. Invalid metadata must fail the integrated build.
- Speaker notes follow `speaker-notes.md`: concise What/Why/When cues for
  technical newcomers, with evidence caveats.
- Before public content, read `content-rules.md` and the host's policy.
  Verify through the preview loop and available tests.

## Files and ownership

- `<deck>/index.html`: classic deferred scripts, the HTML/CSS
  `#cracktro-loader`, canonical/Open Graph/Twitter meta and `AGENT GUIDE`
  markers. Source HTML stays hand-written; build metadata changes the served
  or emitted copy. Use deck-relative asset URLs.
- `<deck>/captions.js`: generated captions and low-vision reading metadata from
  the canonical slide list, seeded by the scaffold only when missing.
  A build integration refreshes it after edits; rerunning the scaffold does
  not overwrite it.
- `<deck>/runtime.js` and `runtime.d.ts`: copies of canonical
  `<skill-dir>/engine/` files. Keep runtime defects in the reusable engine,
  then refresh the copy with the scaffold; never hide a fix only in a talk.
- `<deck>/deck.js`: deck CSS, slide builders, band themes, tours, skins and
  sound. It can be large: search `// ---------- <section> ----------` and
  slide-title comments, then read a bounded range, not the whole file.
- `<slides>`: the canonical ordered slide metadata, including generated band
  headers; optional agent-only Frozen, Visualization and Rank fields.
- `<deck>/fonts/`, `assets/avatars/`, `pdf.js`: shipped engine assets and
  licences. Host-owned diagrams, social cards, voice clips or extensions
  follow its own content policy, not gh-aw's asset whitelist.
- `<skill-dir>/build/`: layout/parser helpers, framework-neutral metadata
  API/CLI, Vite plugin and Astro adapter; see `setup.md` Build integration.
- `<skill-dir>/tts/`, `perf/`, `refresh/`, `story/`, `starter/`: voice tooling,
  performance guard, data/evidence helpers, story validation and starter
  sources. These are implementation files, not a second host deck.

## Reference files (load only what the task needs)

| File | Load when |
|---|---|
| `setup.md` | Discovering or changing layout, docs hosting, preview or deployment. |
| `default-deck.md` | Researching and producing a repository's agentic-workflow talk. |
| `storytelling.md` | Workflow-slide intent, evidence, narrative, concepts and review; routes to `story-*.md`. |
| `mechanics.md` | Bands, stable header ids, steps, navigation, transitions, CSS, sound or workflow diagrams. |
| `content-rules.md` | Public copy, data, people, images or links; links to the separate gh-aw-only historical appendix. |
| `workflow-prompts.md` | Optional `/agentic-workflows` prompt lines and phone dialogs. |
| `data-refresh.md` | Reproducible measurements and per-slide refresh plans. |
| `refresh/evidence.md` | Creating, checking, mining or re-pinning Show evidence excerpts. |
| `brand.md`, `theme.md` | Colour, contrast, skins, typography, glows and gradients. |
| `concept-style.md`, `guide-style.md` | Header-less concept interludes or guide-slide examples. |
| `brand-grid.md` | Optional product/customer logo grids and their brand constraints. |
| `slide-patterns.md` | Archetypes and step engines; examples come from the [gh-aw deck](https://github.github.com/gh-aw/cracktro/). |
| `data-stories.md`, `visual-language.md` | Honest encoding, accessibility, visualization preference and the Visualization field. |
| `story-rank.md` | Cached scoring and focused slide/band improvement passes. |
| `asset-generator.md` | Optional asset-generator MCP setup and output policy. |
| `voice.md` | Recorded voice integration and caption synchronization when available. |
| `a11y.md` | Accessibility reviews and changes to content, controls, themes, media or motion; bundled axe scan and manual WCAG checks. |
| `perf.md` | Runtime rendering, animations, timers or tick work; browser prerequisites and budgets. |

## People, content and colour

Default `people: mascots` draws Mona and Ducky, not real identities. The runtime
reads `<meta name="cracktro-people">`, which the scaffold mirrors from the
layout. Other hosts may explicitly choose `people: github` with consent.
Use role icons for serious topics; never generate or redraw GitHub mascots.
See `content-rules.md` for reusable policy and separately scoped gh-aw rules.

Default `engines: workflow` preserves each workflow's declared engine;
`engines: random` is a seeded diversity mode for talks about engines, not an
accurate claim about a workflow's configuration.

Keep a neutral canvas/text with one accent hue per slide (`brand.md`).
Use resolved typography variables (`theme.md`), not hard-coded font families.
Never distinguish opposing states by red/green alone: prefer blue/orange with
a label, icon, dash or other non-colour cue.

## Preview loop

A direct static preview needs no build, but does not apply metadata injection:

```bash
python3 -m http.server 4329 --bind 127.0.0.1 --directory <serve>
# Open http://127.0.0.1:4329/<deck-relative-to-serve>/#<id>
```

Keep the server running using the host's supported process mechanism. Also
check the host's integrated dev/build preview, including its deployment base.
After each edit:

1. `node --check <deck>/deck.js` and each other edited JavaScript file.
2. Reload; check the browser console and network failures.
3. Jump by stable hash or an accessible slide control. Right/Space runs
   in-slide steps; Cmd/Alt+Right changes slides without stepping.
4. Await `CracktroDeck.deck().whenSettled({ timeout: 10000 })` after navigation
   or `deck.step(1)`. It waits for finite transitions, assets and finite
   `slide.remaining()` holds, not infinite loops or clocks.
   `deck.state()` reports the settled slide/step.
   Ordinary pushes take 800 ms, with additional light/dark or security
   staging; see `mechanics.md`, not a fixed sleep.
5. Capture the `.stage` element (fixed 1920×1080, scaled to the viewport) for a
   16:9 slide image. Capture chrome separately when checking controls.
   Wait for two matching captures when necessary, and verify the hash has not
   advanced after the final step.

Arriving from a later slide calls `enter(-1)`; many slides use that to show
their last step. `deck.go(index, { restart: true })` explicitly restarts at
forward `enter(1)`, even on the current or a preceding slide. Browser-injected helpers and
error collectors disappear on reload; reinstall them. Do not overlap browser
evaluation calls or run long blocking loops.

For a narrow preview pane, `create({ forceDesktop: true })` or
`?viewport=1920x1080` opts into virtual desktop CSS media dimensions without
changing the design canvas. See `mechanics.md` for limits and the optional
`verify/shoot.mjs` step-aware screenshot CLI.

## Tests and pull requests

Use the layout's integrations and optional `<tests>` path. Run the host's
documented runner against that spec and its integrated build; no universal
`docs/` working directory, package install or Playwright config is assumed.
Missing dependencies, layout, browser or voice assets are blocked checks, not
passes. The separate performance guard needs Node and Chrome (`perf.md`).

A PR changing a slide should show a 16:9 `.stage` capture of each changed
slide at the step carrying its message. Upload and embed captures inline;
do not commit screenshots. If attachment upload is unavailable, state that
clearly. Follow the host's publishing instructions, not a reference deck's.

## Install in another repository

```bash
gh skills add githubnext/cracktro cracktro
```

The usual GitHub Copilot install is `.agents/skills/cracktro`; substitute the
actual installed path for `<skill-dir>`.

1. Follow `setup.md` and write `.github/cracktro.md` from repository evidence.
2. Run `node <skill-dir>/scaffold.mjs [--title TEXT] [--minimal]`. It copies the
   engine and creates missing starter talk files without replacing content.
   The default is the tutorial; `--minimal` creates a title, generated band
   header, one content slide and a finale. Missing captions are seeded once.
   Rerun after `gh skill update cracktro` to refresh engine files. `--dir DIR`
   bypasses layout discovery; it does not configure deployment or a host build.
3. Replace the tutorial with your own talk, or follow `default-deck.md` for an
   evidence-backed repository workflow deck.
4. Preview statically, then through the host integration; publish according to
   the layout's Before publishing entry.

For generated captions, JSON-LD and the agent-guide index, use one of:

- Astro: default import from `<skill-dir>/build/integration.js`.
- Vite: default plugin import from `<skill-dir>/build/vite.js`; it follows
  resolved Vite `root`, `publicDir`, `base` and `build.outDir`.
- Other generators/static builds: `createBuild` or `buildDeck` from
  `<skill-dir>/build/index.js`, or
  `node <skill-dir>/build/cli.mjs --root . --out-dir dist`.

See `setup.md` Build integration for options, canonical URL validation and wiring.
In monorepos, set the build option `root` to the consuming repository when
layout discovery would otherwise start at a nested app. Do not import a
layout belonging to the installed skill itself.

Write your own slides, prompts, tours, optional extensions, voice, social card,
refresh plans and host policy. Do not copy gh-aw's measurements, URL allowlist,
workflow prompt provenance or test fixtures.

## Slide object and runtime reference

The authoritative API is `<skill-dir>/engine/runtime.d.ts`. Typical slide:

```js
slides.push({
  id: "review-loop",
  group: "process",
  key: "review",          // optional column head
  // under: "review",    // alternatively, a same-group example of that head
  notes: "What: ...\nWhy: ...\nWhen: ...",
  el: h("section", { class: "slide demo-review" }, /* content */),
  enter(dir) {},          // 1 forward, -1 back; reset local state here
  tick(t) {},             // current-slide clock, paused while parked
  onNext() {},            // true only when an in-slide step was consumed
  onPrev() {},
  steps() { return [done, total]; }, // required when onNext is supplied
  still() {},             // optional finished frame for export
});
```

Use `CracktroDeck.now()` or `tick(t)`, not wall time, for timed slide state.
`h`, `letters`, `font`, `aw`, `synth` and `create` are runtime helpers; see
`mechanics.md` for CSS namespaces, icons and diagram/step contracts.
`experimental` is an optional badge string; any feature-registry validation
belongs to the host, not to a universal gh-aw registry.

## Runtime bug scribe and end-of-run reflection

For a suspected reusable-runtime defect, keep one sanitized bug record per
run; if coordinated child chats are available, a single read-only scribe may
maintain it. No scribe is needed for ordinary deck edits or feature work.
Record suspected/confirmed/disproved status, synthetic repro, observation vs
hypothesis, local fix and verification; never relay consumer content or raw
logs. If messaging is unavailable, keep the same record in the parent and
state that limitation at handoff.

Before changing the runtime, record installed upstream provenance from active
skill metadata (`metadata.github-repo`, `metadata.github-ref`,
`metadata.github-tree-sha`) or the matching installed-skill entry. A tree SHA
is not a commit SHA; absent or non-upstream provenance is unknown, never the
consumer's HEAD or the latest upstream release. Compare vendored and canonical
engine files where possible and record divergence.

At handoff, review whether a runtime bug was actually fixed. If none, do not
invent an issue suggestion. Otherwise review the diff and verification, obtain
and check the scribe's final draft if available, and suggest a copy-ready
issue-as-intent for [githubnext/cracktro](https://github.com/githubnext/cracktro/issues):
problem, desired outcome, minimal synthetic repro, expected/actual behavior,
public upstream area, provenance or unknown, implementation-independent
acceptance criteria including regression coverage, verification and uncertainty.
A local fix is evidence, not a prescribed implementation or proof of an
upstream repro. Remove all consumer/user content, identifiers, paths, URLs,
screenshots and code; never invent missing evidence or create an issue without
an explicit request.
