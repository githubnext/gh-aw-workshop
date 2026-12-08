# Cracktro deck mechanics

Talk content lives in `<deck>/deck.js`; the reusable engine is
`<skill-dir>/engine/runtime.js`, copied into the deck by the scaffold.
`<skill-dir>`, `<deck>` and `<slides>` come from `SKILL.md` and the host layout.
The authoritative API is `engine/runtime.d.ts`.

## Bands, order and stable ids

The runtime builds rows from each slide's `group`:

1. A group's **first appearance in the slide source** determines row order.
   The order of keys in `BANDS` or `THEME` does not reorder rows.
2. `create({ last: "finale" })` moves that group to the end, wherever its
   source appeared. `finale` is not otherwise a reserved last group.
3. Within a group, main-line slides keep source order. A slide with
   `under: "pattern"` moves immediately after its same-group
   `key: "pattern"` head, with sibling examples in source order. An orphan
   `under` throws. Columns work in any band.
4. A `BANDS` entry inserts a generated header before that group's slides.
   A group absent from `BANDS` has no header, even if named `intro` or
   `finale`. `SOLO` supplies row labels; it neither orders rows nor suppresses
   an entry in `BANDS`.

```js
const BANDS = {
  // group -> [visible header title, subtitle, optional pinned HEADER id]
  build: ["Build with the skill", "From a prompt to a published talk", "build-with-the-skill"],
};
```

The object key `build` is the slide `group` and theme key; the third tuple
element is the generated **header slide id**, hence `#build-with-the-skill`,
not a second group. Without the third element, normal heading-slug id
generation applies. Starter mappings are:

| Group | Visible header | Pinned header id |
|---|---|---|
| `features` | Features | `features` |
| `build` | Build with the skill | `build-with-the-skill` |
| `move` | Navigate | `navigate` |
| `show` | Present | `present` |

This table maps names, not runtime ordering: inspect the starter's slide
source for first appearances. The minimal starter uses a `story` group and
pins its header to `your-story`. Its `intro`/`finale` groups have no `BANDS`
entry.

Each slide gets an explicit `id` or a heading slug; duplicate slugs gain
`-2`, `-3`, etc. Pin important ids before changing headings. Generated headers
participate in numbering and `<slides>` metadata, so positions shift after
insertions; always link by stable `#id`. Keep `<slides>` in runtime order,
including headers and column examples.

Headers show tiles for main-line slides, not each example. A column head
shows its example count; header titles should be short enough for the large
display type. `prototypes: { group: "Product name" }` marks every slide in
that band, including its header, as a research prototype.

For a produced default talk, plan headed bands as 3–7 main-line slides around
one theme and dramatic question (`story-craft.md` §6); title, inspiration and
standalone finale are header-less `solo: true` entries in the **story
inventory**. That editorial `solo` field is not a slide-runtime option or the
runtime's `SOLO` label map. The tutorial/minimal starter illustrates APIs,
not a finished default talk's editorial band-size requirement.

### Worked examples from gh-aw, not host requirements

The reference deck pins the `cost` header to `cost-optimization`; copying the
group name alone would not preserve that link. In `process`, `prr` heads
review examples, `improvers` heads improvement loops and `docs` heads docs
auditors. In `platform`, Continuous AI hangs under `key: "continuous-ai"`;
guide slides hang under `key: "intent"`. These show the same-group
`key`/`under` mechanism, not mandatory bands, workflows or documentation paths.

## Navigation and steps

- Cmd+Left/Right on macOS, Alt+Left/Right on Windows/Linux, horizontal swipes
  and dock previous/next change slides without running steps. Left/Right
  follows the main line, skipping column examples.
- Right/Space/Enter and Left/Backspace first call `onNext`/`onPrev`; returning
  `true` consumes the key, otherwise navigation proceeds.
- Up/Down walks a column's head and examples; outside a column or past its
  ends it changes bands. PageUp/PageDown and Shift+Up/Down change bands.
  Down lands at the next band's start; Up preserves the intended main-line
  position, clamped to the shorter band. U returns from an example to its head.
- Shift+Home goes to the first slide of the band. Digits then Enter jump by
  position; search and stable hashes are safer for durable references.
- G opens the map. Header tiles and map tiles jump explicitly; ordinary
  canvas clicks do not advance. On touch, horizontal swipes skip steps and
  a two-finger pinch in opens the map; browser-zoomed pages retain native
  pinch behavior. Notes, dialogs and form fields keep their native gestures.

Every slide with `onNext` must supply `steps(): [done, total]`. `total` is the
number of **consumable presses**, not the count of nodes, cards, edges or
events. Keep `done < total` exactly while `onNext()` would return `true`;
the next press after completion navigates. The toolbar pips (or `done/total`
above 12) and presenter readout use this hook.

Helper contracts differ:

- `aw.history` has one stop per event **plus a final end stop**, so N events
  currently means N+1 stops. Use `history.steps()` directly rather than
  guessing from `events.length`; while autoplay runs, stopping it still
  consumes a press. `reset(1)` starts before the first event; `reset(-1)`
  starts at the end. `next`, `prev`, `key`, `tick` and `steps` wire to the
  corresponding slide hooks. A toggles autoplay and `.` jumps to the end.
- `aw.process` and `aw.cues` animate a timeline/cue sheet; neither creates a
  manual `onNext` contract or a universal press count. A stepped wrapper must
  implement and report its own actual consumed steps.
- `aw.tiles`, `aw.race` and `aw.crew` expose visual animation, not automatic
  slide-step counts. `aw.activity.show(date)` paints a count grid up to a date;
  it does not consume navigation presses. Synchronize it through the owning
  slide or `history`'s `onProgress`.

```js
const history = aw.history({ events });
slides.push({
  id: "project-history",
  group: "context",
  el: h("section", { class: "slide demo-history" }, history.el),
  enter: dir => history.reset(dir),
  tick: t => history.tick(t),
  onNext: () => history.next(),
  onPrev: () => history.prev(),
  onKey: e => history.key(e),
  steps: () => history.steps(),
});
```

`CracktroDeck.deck().step(direction = 1)` follows the same step-then-navigation
path and returns `true` only when a hook consumed the step.
`next()`/`prev()` intentionally skip in-slide steps.
`go(index, { restart: true })` explicitly replays forward `enter(1)`, even on
the current slide or when moving backwards. Ordinary `go(index)` retains
direction-dependent entry behavior.

## Transitions and slide lifecycle

Same-band main-line moves use horizontal pushes; crossing bands and moving
within a column use vertical up/down pushes. Direction follows destination
position. Ordinary entry/exit is **800 ms** with
`cubic-bezier(.26,.86,.44,.985)`; the old `.leaving` state is cleared after
800 ms.

Not every move finishes in 800 ms:

| Move | Normal-motion staging |
|---|---|
| Ordinary push | 800 ms |
| Forward entry into `red` from a non-red slide | 900 ms pre-cover, then 800 ms entry |
| Light/dark change, unless red-entry staging takes priority | 600 ms fade, 900 ms background swap, then 800 ms entry |

Concept helpers also have their own content choreography. Do not infer the
final visual frame from a 200 ms transform sample or a fixed 1 s sleep.
Reduced-motion behavior can bypass staging.

`enter(dir)` resets a slide, `tick(t)` runs only for the current unparked
slide, and `still()` optionally paints its finished export frame. Use
`CracktroDeck.now()` or `tick`'s `t`, never wall time, for timed state: tour
jumps park the slide without re-entering it and stop its clock until return.
Evidence dialogs also hold its clock and animations.

PDF export advances `onNext()` to the last step, calls `still()`, then holds
that frame without ticking. Looping and typewriter slides must provide a
synchronous, deterministic `still()` that populates the complete code, map
and cards; fast-forwarding their clock can land in an erase/retype phase.
Reuse an entry/reset helper only if it paints the fully populated frame.
Prefer batched SVG paths for dense static maps instead of large duplicate
canvas backing stores. If PDF picture settlement cannot allocate either
scratch context, export reports an error rather than saving a partial picture;
both scratch canvases are released on success or failure.

Hidden slides retain DOM. Their CSS animations (including pseudo-elements)
pause, but JavaScript timers, independent rAF loops and Web Animations need
their own lifecycle discipline (`perf.md`). Entry CSS usually belongs under
`.active .demo-part`; the runtime forces layout before reactivation to restart
it. Check `CracktroDeck.reducedMotion()` in slide code and use
`@media (prefers-reduced-motion: reduce)` so Q and OS preferences both work.
`tick` still runs with motion off: draw a final frame once instead of looping.

## Accessibility settings and reading view

The first Tab reveals **Accessibility settings**; Enter opens the dialog and
focuses **Low vision reading view**. The slide map (G or the dock grid button)
also has an **Accessibility** entry. The grid icon sits between Notes and
Search and stays visible when the dark dock dims. The Examples button hugs
the last visible control in its row, moving left on desktop only when Clear
drawings is visible.

**Disable animations** in the dialog and Q update the same saved viewer
preference as `controller.motion(false)`. A `motion=0` link applies without
saving the preference.

Open reading view with `controller.setView("reading")` or
`?view=reading#slide-id`. `setView()` reads the mode; pass `"stage"` or use
**Back to stage** to return. The reflowing reader offers light and dark
palettes, authored captions, and labeled navigation. It keeps the current
slide and tour and pauses stage animation, audio and kiosk rotation without
changing the motion preference. Presenter windows and embeds stay in stage
mode. See `slides.md` for authoring equivalent reading content.

## CSS namespace and layout pitfalls

Runtime-owned **chrome uses `cr-*`**. Do not use that prefix for authored slide
classes or override it with broad selectors. Old unprefixed chrome selectors
have no compatibility aliases. Public slide/helper contracts remain
`.slide`, `.active`, `.leaving`, `.bh`, `.ch`, `.kicker`, `.line`, plus
`fm-*` (flows), `cn-*` (concepts), `cw-*` (crew), `hs-*` (history) and
`ac-*` (activity). Use an unused deck/slide-specific prefix for your own
classes and keyframes; do not treat these helper families as free names.

- Scope selectors to your slide. Global `text`, `svg`, `button`, `.on`,
  `.big`, `.head` or `.lbl` rules can damage helpers or chrome.
- `grid-template-rows: none` clears explicit tracks; it does **not** disable
  Grid or prevent implicit `auto` rows stretching. Choose explicit tracks,
  set `align-content: start` when appropriate, or switch the layout to flex.
- Lengths need units: `grid-auto-rows: 120px`, not `120`. The same applies
  when passing CSS strings through `h(..., { style: ... })`. For a shrinkable
  body track use `minmax(0, 1fr)` and `min-height: 0`; verify that fixed pixel
  rows plus gaps/padding fit the 1920×1080 frame.
- `:not(.lbl)` excludes only elements carrying the exact `lbl` class; it does
  not exclude `.demo-lbl`, descendants with a label or every SVG text node.
  A rule like `text:not(.lbl)` can accidentally style labels you meant to
  protect. Use explicit prefixed label/body selectors and inspect the
  computed style rather than broadening the selector.
- Typography comes from `var(--sans)`, `var(--display)`, `var(--mono)` and
  `"wdth" var(--wdth)`; canvas text uses `CracktroDeck.font(role)`.

## SVG icons and workflow builders

`aw.icon(name, x, y, size, fill?)` returns SVG markup centered at `(x, y)`;
the default fill is `#f0f6fc`, while `null` or `""` inherits. `aw.iconSvg(name,
fill?)` returns a standalone SVG. Accepted names are the `AwIconName` union:

```text
copilot claude codex pi agy
tag comment pr issue repo discussion tasklist stopwatch merge person
calendar key lock repoLocked github globe package xCircle shieldCheck
file star branch check
```

These are Cracktro's exact keys, not arbitrary Octicon package names.
For example, use `pr`, not `git-pull-request`, and `repoLocked`, not
`repo-locked`. Both icon builders throw on unknown names. Inspect
`Object.keys(CracktroDeck.aw.icons)` for the loaded runtime version.

Builders return markup strings, not nodes. Use `innerHTML` or `aw.svg` to
insert them; escape untrusted labels with `aw.esc`. `aw.svg` and `iconSvg`
do not supply width/height: use a sized wrapper and size its inner SVG.
`h()` sets DOM properties when they exist; pass CSS custom properties as
`{ "--w": "40%" }` or inside `style`.

Prefer the shared builders to hand-drawn engine discs or clip paths:
`agent`, `badge`, `developer`/`maintainer`/`contributor`, `avatarClip`, `box`,
`pill`, `chip`, `wire`, `arrow`/`arrows`, `svg`, `ease` and `esc`.
`pickEngine()` follows the layout's workflow/random mode; `who` and `crew`
follow its mascots/GitHub people policy (`content-rules.md`).

### Animated processes

- `aw.lanes(rows, { id, width, height })` draws swimlane headers from
  `[x0, x1, title]`; lane ids are `<id><index>` and light with `.on`.
- `aw.edges(rows, { prefix | marker, id })` draws `.fm-wire` paths from
  `[id, svgPath, class, label, lx, ly, anchor, labelClass]`. Labels light while
  their edge is `.hot`; escape text included in markup labels.
- `aw.process({ svg, seq, ... })` loops `[edgeId|null, nodeOnArrival,
  durationMs?]` entries. Default `start` is 900 ms, `step` 1000 ms, `hold`
  1200 ms and arrival fraction `arrive` 0.8. The cycle is
  `start + sum(entry duration || step) + hold`, not always
  `start + seq.length * step + hold`. Read `flow.cycle` rather than duplicating
  that calculation. Call `reset()` in `enter` and `tick(t)` in `tick`.
- `lane` maps nodes to lane indices; `lanePrefix` resolves their ids.
  A null edge or one named in `stages` is a custom stage. `resolve`, `still`
  and hooks (`onCycle`, `onFrame`, `onMove`, `onArrive`, `onRest`, `onLight`)
  carry slide-specific drawing.
- A process clears its `clear` classes (default `.on`, `.hot`) across the SVG
  each cycle. Keep persistent counters outside those classes. Scope DOM
  queries to the slide's SVG, since other slides may reuse node ids.
- `aw.cues({ svg, dot, pop })` supports branching scripts. Start a cycle with
  `const { at, flight } = cues.clear()`, schedule `at(ms, fn)` and
  `flight(ms, edgeId, durationMs, colour, k)`, then call `cues.play(elapsed)`.
  The slide owns restart rules and any manual steps.

## Themes, sound and audio isolation

`THEME[group]` controls a band's canvas, header and music:
`{ base, pal, grid, ang, cell, accent, light?, red?, music, prog }`.
`ang` is in **radians** (the starter converts degrees).
`prog[step % prog.length]` transposes music in semitones along the band.
`light` changes text/chrome treatment; `red` enables security-wash staging.
Keep contrast against the brightest glow overlap, not just the base.

Skins overlay theme data in order: band theme, `skin.band`, `skin.dark` or
`skin.light`, then `skin.bands[group]`; `fixed` theme keys resist overrides.
T/Shift+T cycles skins; link `skin=...` and `aw-skin` storage select one.
Skin typography/tokens/sound are overlays too (`theme.md`).

Prefer `CracktroDeck.synth({ music, sounds, ... })` for the `sound` passed to
`create`. Event lists use runtime voices (`tone`, `bell`, `pad`, `osc`,
`click`, etc.), or kit functions schedule through `K.cue`, `K.play` and
`K.later`; see `SynthDef`/`SynthKit` in the declaration file.

The persistent `master` feeds compressor/delay; `out` is a replaceable
per-slide bus. Every slide change calls `cut()`, fading and replacing `out`
so themes cannot leak. New slide sounds belong on `out`; only intentionally
persistent audio (such as techno) uses `master`. Timer ticks/rings use the
echo-free `dry` bus and `play`, not a slide-scoped cue.

Audio unlock happens on a user gesture, respecting persisted mute.
M toggles sound; a slide's optional `techno: 0..1` controls the built-in bed
until the next slide without it. Keep custom `Sound` implementations aligned
with the declared interface.

## Tours, presentation and overlays

`tours` maps names to `{ title, summary, bands?, slides? }`; list a column
head when including its examples. Unknown ids/groups and orphan examples
warn. `#id&tour=name` opens a tour; custom views use the share/map builder.
Leaving a tour by a jump parks its current slide; B resumes it, X forgets it.

S opens sharing (links, embed, PDF and video). Kiosk launch links open a
gesture-gated lobby before starting audio/fullscreen. K rotates main-line
slides; captions and voice are optional integrations. P opens a linked
presenter window; its paired audience/presenter state synchronizes navigation,
steps, ink and evidence panels. Embedded slides (`embed=1`) hide chrome and
autoplay locally without modifying saved mute state.

N opens speaker notes; Ctrl+1/2/3 provide zoom, drawing and timer.
Leaving zoom erases the arrows and boxes on the slide (and on any slide drawn
on while zoomed), as in ZoomIt.
Evidence opens from the flow node that represents its source (an `aw` node's
`evidence` option) or a `CracktroDeck.evidence` button; a slide's `evidence`
config is deprecated (still rendered, `create` warns);
the phone dialog is `CracktroDeck.phone`. Both hold deck interaction while
open. New controls need a title/shortcut, accessible name and keyboard
behavior; runtime key changes also update its keyboard-map documentation.

## Desktop layout in narrow preview panes

`create({ forceDesktop: true })` uses the design width/height as a virtual CSS
viewport. A link can instead set `?viewport=1920x1080` (or `&viewport=...` when
a query already exists). Valid axes are 320–16384 px; it does not change the
slide's design `width`/`height` or normal stage scaling.

This remaps accessible CSSOM width/height media features expressed in px
(including min/max and forward ranges) and orientation, including styles
inserted later into the head. It is not a full browser viewport emulator:
unsupported media queries, cross-origin stylesheets and JavaScript
`matchMedia` keep normal behavior. Mobile viewport metadata is set too.
Without the option/link parameter, responsive behavior is unchanged.

## Drive a deck with WebMCP

Normal deck pages register these tools automatically through the browser's
[WebMCP API](https://developer.chrome.com/docs/ai/webmcp/). Open the deck on
HTTPS or localhost in a WebMCP-enabled browser, then use its agent to discover
the tools on that tab. In Chrome, enable `chrome://flags/#enable-webmcp-testing`
for local use, and inspect or try the tools in
[DevTools → Application → WebMCP](https://developer.chrome.com/docs/devtools/application/webmcp/).
For agents already using Chrome DevTools MCP, enable
`--categoryExperimentalWebmcp` to discover and call the tools. Cracktro itself
requires no separate MCP server, package, or deck configuration. Embeds,
presenter windows, and browsers without the API do not register tools.

| Tool | Behavior |
| --- | --- |
| `cracktro_list_slides` | List slide IDs, headings, current-view membership, and named tours with their slide IDs. |
| `cracktro_get_state` | Read the current slide and steps, whether the deck has settled, and the active display mode, tour, captions, and kiosk state. |
| `cracktro_snap_slide` | Return the current stage slide as an `image/png` content block (base64, up to 1280 px on the longest side). Keeps the current reveal step and leaves out browser chrome, dialogs, and speaker notes. |
| `cracktro_navigate` | Use `next`, `previous`, `step_forward`, `step_backward`, or `jump` with a `slideId`. Steps behave like stage arrow keys; skipping steps uses normal stage or reading-view navigation. Jumping outside a tour leaves it. |
| `cracktro_set_tour` | Start a tour by `name` or pass `null` to clear the filter. |
| `cracktro_set_mode` | Switch `mode` to `stage` or `reading` without saving a preference. |
| `cracktro_set_captions` | Set `enabled` to turn stage captions on or off. Turning them on starts auto-advancing kiosk mode; turning them off does not stop it. Reading view already includes any authored captions. |

Mutation tools return the settled deck state. While a dialog, export, or
staged transition is active, wait before changing the deck. WebMCP does not
expose editing, PDF or video exports, or speaker notes.

Snapshots use the same slide renderer as PDF export, not browser screen
sharing. They require stage mode, do not download a file, and do not advance
the deck. Clients that show only JSON can decode the image block's `data`
field as base64 PNG. If a slide changes during capture, retry on the new slide.

## Settled state and screenshot automation

Use the controller instead of fixed transition sleeps:

```js
const deck = CracktroDeck.deck();
deck.go(deck.list().find(slide => slide.id === "review-loop").index, { restart: true });
await deck.whenSettled({ timeout: 10000 });
const state = deck.state();
// { index, id, steps: [done, total] | null, revision, settled }
const consumed = deck.step(1); // true only for an actual in-slide step
await deck.whenSettled();
```

`whenSettled()` defaults to 10 seconds and rejects on timeout. It waits for
loader removal, fonts, current-slide images and finite stage/wash/progress
animations, plus any finite positive `slide.remaining()` reaching zero, then
two quiet frames. `window` also receives
`cracktro:settled`, whose `CustomEvent.detail` has the same state shape.
Infinite animation and JavaScript slide clocks are **not frozen**; use Q,
reduced motion or slide-specific still-state logic for a still image.
Embedded preview panels can throttle animation frames enough to cause
`whenSettled()` to time out even when a slide eventually settles. For reliable
captures in that situation, prefer the headless screenshot CLI below.

An optional screenshot CLI uses these contracts:

```bash
node <skill-dir>/verify/shoot.mjs \
  "http://127.0.0.1:4329/<deck-relative-to-serve>/" \
  title,review-loop --out screenshots --timeout 10000 --max-steps 1000
```

Omit ids for all slides. It captures the initial frame and every step
actually consumed by `onNext`, at 1280×720 with reduced motion and forward
restart for every selected slide. Kiosk/embed/presenter launch flags are
removed from the input URL; skin/viewport options are preserved, and tours
are off. `--max-steps` is a safety bound, not a guessed press count. Current output
is a viewport PNG, including visible chrome; use a `.stage` element capture
for chrome-free PR images. Keep captures uncommitted.

The CLI uses an existing `playwright`, `@playwright/test` or `playwright-core`
installation from the project or skill location; it installs nothing.
Set `CHROME_PATH` for an existing browser (`playwright-core` needs one);
`CRACKTRO_SHOOT_CHROME_ARGS` optionally supplies launch flags. `--help` works
without browser packages. Report missing package/browser prerequisites
separately from successful Node tests.
