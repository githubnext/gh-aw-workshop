# Cracktro slide list

Ordered slides of this deck, linked by stable Id (`#<id>`), never by position. Format: one `###` section
`<Heading> {#<id>}` per slide, then `####` fields Notes (optional: `illustrative`), Summary, Keywords, Captions,
Visualization (optional, agent-only: `key: value` lines classifying the drawn visualization; see the skill's
`visual-language.md`).
Band headers are generated from `BANDS` in deck.js; list them too, with a Summary starting `Band header (<band>):`.
This starter is a tutorial about the deck itself: replace its sections together with the slides in deck.js.
For a new talk without the tutorial, run `scaffold.mjs --minimal` before editing. The scaffold never overwrites
existing talk files; it seeds captions.js once, and the docs build refreshes captions after changes to this list.

### %TITLE% {#title}

#### Summary

The title and install prompt for a starter deck that opens with a visual showcase, then teaches the controls and skill.

#### Keywords

cracktro, tutorial, starter, getting started, keyboard, demo scene

#### Captions

- Welcome to Cracktro.
- Install the skill, then ask it to build a deck for this repo.

### Features {#features}

#### Summary

Band header (Features): animated illustrations, moving diagrams, interactive scenes and synthetic data.

#### Keywords

features, showcase, stage, visuals, diagrams, interaction, data, demo

#### Captions

- First, a glimpse of the stage in action.
- Animated worlds, moving diagrams and interactive stories.

### Three checks wrap every workflow run {#feature-stage}

#### Notes

illustrative

#### Summary

Motion makes invisible layers visible: three illustrative checks wrap one workflow run, a travelling packet lights each as it crosses, and the labels still carry the story with motion off.

#### Keywords

opening, layers, rings, packet, workflow, input checks, token limits, output review, security, motion, reduced motion, illustration

#### Captions

- Picture one agent run: an issue goes in, a pull request comes out.
- The checks around it are invisible in a running system, so we wrap them on one at a time.
- Then one packet makes the trip, and every layer lights as it passes: that is the moment motion earns its place.
- Turn motion off and the labels still tell it; this is a picture, not a security assessment.

#### Reading

[
  {"type":"text","text":"In this illustrative diagram, an issue enters a workflow run and leaves as a pull request. Input checks filter what comes in, a token limit allows only what the run needs, and output review checks what goes out. A travelling packet lights each layer as it crosses; with motion off, the labelled layers carry the same story. It is a visual model, not a security assessment."}
]

#### Visualization

slide-type: diagram
analytical-intent: flow, hierarchy
narrative-pattern: accumulation, journey
techniques: custom:boundary-rings, illustration
composition: single
animation: progressive-reveal, custom:travelling-packet
devices: direct-labels, highlight

#### Rank

total: 75.8
scores: thesis 2, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 2
fingerprint: 7adc696b5523
rubric: 1
ranked: 2026-12-08
why: Strong layered build and packet peak, but the travelling dot sits on the WORKFLOW label and the 'every workflow run' claim rests only on an illustrative label.
fix: Boundary map with travelling packets: park the packet off the label and land the peak on a lit output ring — "Every agent run passes three checks before it ships".

### Agents propose, a person decides {#feature-sound-and-skins}

#### Notes

illustrative

#### Summary

Agents can fan one scheduled run out into parallel work, but every result rejoins at a maintainer who accepts, merges or sends it back; the stepped, moving flow lands on that human decision.

#### Keywords

flow, swimlane, hand-off, fan-out, fan-in, agents, trigger, maintainer, review, decision, ask for changes, travelling packet, motion

#### Captions

- One schedule can wake three agents at once; drawn all at once, that looks like chaos.
- Step by step, the work fans out, then every result travels back to the same place.
- The peak is the person at the end: each result gets a yes or a not yet, and nothing ships before that.
- Motion only shows where the work goes; the decision stays human.

#### Reading

[
  {"type":"text","text":"In this illustrative run, a schedule starts three agents in parallel: one investigates the issue, one drafts a fix and one updates the docs. Their findings, pull request and docs draft travel back to one maintainer. The maintainer accepts the findings, merges the fix and asks for changes on the docs, which go back to the agent for another pass. Moving packets show where the work goes; with motion off, the labelled paths carry the same story."}
]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey
techniques: swimlane, flow-diagram, illustration
composition: single
animation: progressive-reveal, custom:travelling-packet
devices: direct-labels, highlight, annotation

#### Rank

total: 87.9
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 2
fingerprint: 00d342bcb427
rubric: 1
ranked: 2026-12-08
why: Clear fan-out → rejoin → human decision; dense three-lane board and a second (amber) accent compete a little, and it repeats the flow shape of its neighbours.
fix: Swimlane hand-off loop: dim the agent lanes at the peak so only the maintainer and her three verdicts are lit — "Three agents propose; one maintainer decides what ships".

### An agent loops until the evidence answers {#feature-interaction}

#### Notes

illustrative

#### Summary

An agent's loop has no fixed length: in a simulated run the first tool output says what failed but not why, so the agent goes round again and answers only when the second lap's evidence explains the bug; presenter-controlled beats let the room follow each lap.

#### Keywords

reveal, steps, interaction, ArrowRight, Backspace, pacing, loop, agent loop, tool call, observation, laps, simulation

#### Captions

- An agent is not one question and one answer; it keeps choosing a tool, running it and reading what comes back.
- The first lap finds what failed, and that is the trap: it looks like an answer, but it does not say why.
- So it goes round again, and the second lap's evidence is what lets it stop: two laps here, but the evidence sets the count, not a script.
- Every press is one beat, so you can hold on a lap, or step back when someone missed it.

#### Reading

[
  {"type":"text","text":"In this simulated run, a user asks why a test failed. On the first lap the agent runs the tests and learns that 3 items were expected but 2 came back: what failed, not why. It goes round the loop again, reads the code, finds that items.slice(0, -1) drops the last item, and only then leaves the loop with an answer. Each beat is one press of the right arrow; the left arrow retraces it. Nothing was executed against a live system."}
]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: rhythm
techniques: custom:loop-ring, illustration
composition: juxtaposed
animation: progressive-reveal, custom:lap-marker
devices: direct-labels, annotation, highlight

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 4253a0036fc5
rubric: 1
ranked: 2026-12-08
why: Loop ring plus lap counter beside a transcript makes the second-lap answer an earned peak; ~98 words and key hints on the slide crowd focus slightly.
fix: Scenario console: move the keyboard hint to notes and keep the lap counter as the single accent — "An agent loops until the evidence answers".

### One slow run stands out {#feature-data-story}

#### Notes

illustrative

#### Summary

A stepped synthetic chart compares eight run durations with an illustrative guide, median and outlier.

#### Keywords

chart, bars, data story, median, threshold, outlier, illustration, synthetic

#### Captions

- Can a few numbers reveal an outlier?
- In this synthetic example, the slowest run takes fourteen minutes, six above the fictional guide.

#### Reading

deck

#### Rank

total: 87.9
scores: thesis 3, arc 2, focus 3, encoding 3, evidence 3, voice 2, memorability 2
fingerprint: ebbc74c792e4
rubric: 1
ranked: 2026-12-08
why: Exemplary labelled bar chart with guide and median, but only two captions for three steps and no #### Visualization field, so the build and voice are thinner than the chart.
fix: Threshold story: add the Visualization field and a caption per step that names the 14-minute peak — "One slow run takes six minutes past the guide".

### Same runs, three drawings {#feature-visual-concepts}

#### Notes

illustrative

#### Summary

One synthetic dataset morphs through three visualization concepts, a bar chart, a strip plot and a unit chart, each answering a different question, and the slide's recorded Visualization field.

#### Keywords

visualization, encoding, bar chart, strip plot, unit chart, morph, analytical intent, comparison, distribution, part-to-whole, visual-language, synthetic

#### Captions

- Same eight runs, three different drawings.
- Bars compare runs, a strip shows the gap, units show the cost.
- Pick the drawing that answers your question.

#### Reading

deck

#### Visualization

slide-type: data
analytical-intent: comparison, distribution, part-to-whole
narrative-pattern: transformation
techniques: bar-chart, strip-plot, unit-chart
composition: sequential
animation: morph
devices: annotation, direct-labels, reference-line
continuity: redraws the eight runs of #feature-data-story to compare encodings

#### Rank

total: 86.4
scores: thesis 2, arc 3, focus 2, encoding 3, evidence 3, voice 2, memorability 3
fingerprint: d3951eee0c59
rubric: 1
ranked: 2026-12-08
why: Morph across bar, strip and unit chart is memorable, but the heading is a description not a finding and the printed Visualization code panel competes with the chart.
fix: Drillable unit chart by question: shrink the code panel to a reveal on the last step — "The question you ask picks the drawing".

### Agents join the crew; nobody leaves {#feature-crew}

#### Notes

illustrative

#### Summary

Agents join a project's crew without replacing its people: an illustrative aw.crew fills in a maintainer, a community contributor and three agents the maintainer directs, and work rings show code, docs and reviews each keep a person beside an agent.

#### Keywords

crew, teams, aw.crew, people, mascots, maintainers, community, contributors, agents, engines, host, legend, rings, bubbles, steps

#### Captions

- Who builds a project like this? It starts with one maintainer, then the community.
- Then three agents arrive, directed by Mona, and nobody steps out to make room.
- The rings show why: every kind of work still has a person on it.

#### Visualization

slide-type: diagram
analytical-intent: hierarchy
narrative-pattern: accumulation
techniques: custom:crew-clusters, illustration
composition: single
animation: progressive-reveal, ambient
devices: pictograms, direct-labels, annotation, highlight
continuity: the maintainer who decides in #feature-sound-and-skins now directs the agents inside her crew

#### Rank

total: 84.8
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 3
fingerprint: 9db28e15c8bd
rubric: 1
ranked: 2026-12-08
why: Accumulating crew lands a clear point, but work is encoded as conic ring colours (angle/hue) needing a legend, and bubble sizes are synthetic without a visible note.
fix: Stepped timeline and crew clusters: replace ring hues with a direct-labelled work × crew matrix at the last step — "Every kind of work keeps a person beside an agent".

### Click a node to explain it {#feature-tooltips}

#### Notes

illustrative

#### Summary

A flow from a developer to a workflow's agent, its pull request and a maintainer. The people open a tooltip explaining their role; the agent and the pull request carry their evidence on the node and open the Show evidence panel with the gh-aw workflow lines behind them.

#### Keywords

tooltip, explain, click, node, halo, show evidence, aw.agent, aw.box, developer, coding agent, pull request, maintainer

#### Captions

- What does each part of this flow mean?
- Click a person for a short explanation, or the agent and its pull request for the workflow lines behind them.

#### Reading

[
  {"type":"text","text":"A developer writes a workflow. Its agent, named by the workflow engine setting, works in a sandbox, and the workflow turns its output into a pull request. A maintainer reviews the diff and decides whether to merge. The people open a short explanation of their role; the agent and the pull request open the workflow source behind them."}
]

#### Rank

total: 48.5
scores: thesis 1, arc 1, focus 2, encoding 2, evidence 2, voice 1, memorability 1
fingerprint: a703eda2eed4
rubric: 1
ranked: 2026-12-08
why: Heading is an instruction, not a finding; static with no steps, captions recite the subtitle, it repeats the developer→agent→PR→maintainer flow of its neighbours, and the PR evidence (auto-merge: true) undercuts the maintainer's 'choose whether to merge' tooltip.
fix: Clickable explorer with evidence on the node: add steps that light each node and open its card, mark evidence-backed nodes visibly, drop the duplicate 'Click' label and reconcile auto-merge — "Every claim in the flow carries its own source".

### Build with the skill {#build-with-the-skill}

#### Summary

Band header (Build with the skill): prompting the agent skill to write slides, voices, themes and sound, then publishing.

#### Keywords

authoring, agent skill, editing, workflow

#### Captions

- Now let's build a deck.
- Prompts, slide anatomy, the voice, themes, sound and publishing.

### One prompt loads only the guides it needs {#prompt-the-skill}

#### Summary

The /cracktro skill keeps its SKILL.md core always loaded and lets each prompt pull only the guides its task needs; name the skill, the outcome and the slide id.

#### Keywords

/cracktro, slash command, prompt, SKILL.md, router, reference guides, on demand, lazy loading, brand.md, theme.md, a11y.md, speaker-notes.md, slide id

#### Captions

- What should you actually say to the agent?
- Its core rules ride along on every task; the rest of the skill stays on disk until a prompt asks for it.
- Ask for a skin and the colour guides load. Ask about notes and they swap out for one notes guide. That swap is the whole trick.
- So say the skill, the outcome and the slide id, and let the core do the routing.

#### Reading

[
  {"type": "text", "text": "The /cracktro skill's core file, SKILL.md, is always loaded. Its reference-file table and rules route each task to the guides it needs; the other guides stay on disk. A prompt such as \"Use /cracktro to add a high-contrast skin for a bright projector\" matches colour, contrast, skins and themes, so brand.md, theme.md and a11y.md load. \"Use /cracktro to tighten the speaker notes on #kiosk-captions-and-voice\" swaps them for speaker-notes.md alone. A good prompt names the skill, the outcome and the slide id."},
  {"type": "table", "caption": "Two example prompts and the guides they load", "columns": ["Prompt", "Guides loaded besides SKILL.md"], "rows": [["Use /cracktro to add a high-contrast skin for a bright projector", "brand.md, theme.md, a11y.md"], ["Use /cracktro to tighten the speaker notes on #kiosk-captions-and-voice", "speaker-notes.md"]]}
]

#### Visualization

slide-type: diagram
narrative-pattern: contrast, journey
techniques: flow-diagram
composition: single
animation: progressive-reveal, staged-transition
devices: highlight, annotation

#### Rank

total: 91.2
scores: thesis 3, arc 3, focus 2, encoding 3, evidence -, voice 3, memorability 2
fingerprint: e5e56b5e8012
rubric: 1
ranked: 2026-12-08
why: Clean router arc (empty → skin prompt loads three guides → notes prompt swaps them → prompt anatomy); the 14-tile shelf and the release's tagged prompt make the last steps busy.
fix: Router / hub fan-out: fade the unlit shelf tiles further and move the skill/outcome/slide-id tags into the release only — "Name the outcome and the skill picks the guide".

### Every slide is two halves, changed together {#anatomy-of-a-slide}

#### Summary

Every slide is one object in deck.js that draws it and one section in slides.md that search, captions and voice read; reword both in one commit and keep the id so links still land.

#### Keywords

slide object, out.push, stable id, share link, rename, heading, group, notes, keywords, captions, slide list

#### Captions

- So when the agent edits a slide, what does it actually touch?
- Two halves: code that draws what you see, and words that search, captions and the voice read back.
- And when the title changes?
- Both halves move in one commit and the id stays put, so old links still land. That's how this slide lost its old name.

#### Reading

[
  {"type": "text", "text": "Every slide has two halves that share one id. The deck.js object draws it: group picks its band, el renders the stage, notes feed the speaker notes (N) and onNext walks its steps. The slides.md section describes it: its Heading matches the rendered heading, Summary and Keywords feed search (/), and Captions feed closed captions (C) and the voice (V). This slide was renamed from \"Anatomy of a slide\": both halves changed in one commit and the id stayed, so #anatomy-of-a-slide still opens it."},
  {"type": "code", "text": "out.push({\n  id: \"anatomy-of-a-slide\",\n  group: \"build\",\n  notes: \"What: … Why: … When: …\",\n  el: h(\"section\", …, h(\"h2\", {},\n    \"Every slide is two halves, changed together\")),\n  onNext() {…}, onPrev() {…},\n});"},
  {"type": "code", "text": "### Every slide is two halves, changed together {#anatomy-of-a-slide}\n\n#### Summary\n\nOne sentence: the takeaway.\n\n#### Keywords\n\nslide object, stable id, rename\n\n#### Captions\n\n- What does it touch?"}
]

#### Visualization

slide-type: diagram
narrative-pattern: transformation
techniques: code-listing, illustration
composition: juxtaposed
animation: progressive-reveal, staged-transition
devices: highlight, annotation

#### Rank

total: 87.7
scores: thesis 3, arc 3, focus 2, encoding 2, evidence -, voice 3, memorability 3
fingerprint: 110c8e1247c4
rubric: 1
ranked: 2026-12-08
why: Self-referential rename peak is memorable, but three dense code/stage panels compete at once and the wiring between fields and parts is mostly highlight, not drawn.
fix: Code ↔ consequence split: draw explicit wires from each lit field to the stage part it powers and mute the other half — "Rename the slide, keep the id, and every link still lands".

### Change the row, not the card {#data-driven-augmentation}

#### Notes

illustrative

#### Summary

Keep repeated content in a few checked rows and let one template draw every card: edit a row and only its card redraws; a measured figure is held until it carries a source, window, snapshot and refresh guide.

#### Keywords

data-driven, augmentation, rows, arrays, map, template, generated cards, check, measured figures, provenance, source, snapshot, refresh, illustrative

#### Captions

- Three cards, three keys. When the kiosk text changes, do you edit the card?
- No: fix the row and its card redraws; the other two never move.
- Now a measured number tries to slip in without a source, and the check holds it back.
- Give it a source, a window, a snapshot and a refresh guide, and it draws like the rest. Press G: Cracktro's own key list is drawn from rows the same way.

#### Reading

[
  {"type": "text", "text": "Illustrative example. A rows array in deck.js holds three key rows: G, Slide map, find any slide; K, Kiosk; Ctrl+3, Break timer, count down a break. One line, rows.map(row => card(check(row))), draws a card for each row that passes the check. The Kiosk row's text changes from \"run a loop\" to \"auto-advance; Esc stops\": only card 2 redraws, cards 1 and 3 are untouched. A fourth row adds a measured figure, a median run of 5.5 minutes, with no source; the check holds it and card 4 stays empty, listing what it needs: source, window, snapshot and refresh guide. Once the row gains source gh run list, window 30 days, snapshot Dec 1 and refresh guide refresh/runs.md, card 4 draws with that provenance underneath. The keys are real; the measured row and its provenance are synthetic."},
  {"type": "code", "text": "const rows = [\n  { key: \"G\", title: \"Slide map\", does: \"find any slide\" },\n  { key: \"K\", title: \"Kiosk\", does: \"auto-advance; Esc stops\" },\n  { key: \"Ctrl+3\", title: \"Break timer\", does: \"count down a break\" },\n  { title: \"Median run\", value: \"5.5 min\", measured: true,\n    source: \"gh run list\", window: \"30 days\", snapshot: \"Dec 1\", refresh: \"refresh/runs.md\" },\n];\nrows.map(row => card(check(row)));"}
]

#### Visualization

slide-type: diagram
narrative-pattern: transformation, anomaly
techniques: code-listing, illustration
composition: single
animation: progressive-reveal, staged-transition
devices: highlight, annotation

#### Rank

total: 86.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: a1a6d93dc729
rubric: 1
ranked: 2026-12-08
why: Clearly labelled illustrative and the held measured row is a good anomaly, but it carries two messages (templated cards and the provenance gate) under a heading that names only one.
fix: Threshold story applied to a check: make the held fourth card the visual peak (empty slot with the four missing fields struck through) — "A number without a source never reaches the card".

### Each node carries the lines that prove it {#show-evidence}

#### Summary

Evidence belongs on the flow node it backs: an `aw.agent`, person or `aw.box` takes an `evidence` config that bundles verbatim source lines pinned to a commit, so each claim carries its own proof instead of one corner button for the slide. A click opens the Show evidence panel over a slide that holds still, and Esc returns focus to the same node and step.

#### Keywords

show evidence, evidence, node evidence, flow node, aw.agent, aw.box, source excerpt, pinned permalink, bundle, highlight, hold, Esc, focus, deprecated slide evidence, demo

#### Captions

- Cards can render from data, but how does someone reading alone check the claim behind one?
- A button in the corner can't say which of three claims it backs, so the proof rides on the node itself.
- The peak: click the agent, and four lines from its workflow open over a slide that waits for you.
- Close it and you're right where you left off, and the link still lands on the same lines next year.

#### Reading

[
  {"type":"text","text":"A vertical flow shows gh-aw's daily-doc-updater workflow: a schedule node claims it runs daily, an agent node claims it can only read, and a pull request node claims it asks for review. First, a single evidence button in the slide corner cannot say which of the three claims it proves. Next, the evidence config moves onto the agent node itself: bundled lines that open with no network, pinned to a full commit SHA and line range. At the peak, the agent's panel shows lines 8 to 11 of the workflow, its read-only permissions, with lines 9 to 11 highlighted, while the flow behind it holds still. Finally, Esc closes the panel and focus returns to the agent at the same step. All three nodes open their own real, pinned excerpt when clicked."}
]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: contrast, journey
techniques: flow-diagram, code-listing, custom:panel-replica
composition: juxtaposed
animation: staged-transition, progressive-reveal, ambient
devices: evidence-drill, highlight, annotation

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: f91c7ea651cd
rubric: 1
ranked: 2026-12-08
why: Strong contrast → journey arc (ambiguous corner button with ? ties → proof on the node → panel replica peak → Esc release) with real pinned lines; release step prints narration-like prose.
fix: Event timeline with drill-in pattern: cut the release prose to the Esc key and a one-line focus cue so the live nodes carry the step — "Every claim opens its own proof".

### A changed caption mutes its old recording {#how-the-voice-works}

#### Summary

The voice is built from the captions: each recording is stamped with a hash of its caption lines and plays only while that hash still matches, so a changed caption mutes the old take and a local browser voice reads the new words until voice.mjs rebuilds it.

#### Keywords

voice track, voice pipeline, text to speech, caption hash, FNV-1a, stale clip, voice/index.js, voice.mjs check, voice.mjs build, speechSynthesis, browser voice, V key, voice.md

#### Captions

- Last week you recorded the voice. Today you change one caption.
- Does the recording still say the old words?
- Never. It carries a fingerprint of its words; change one and a browser voice takes over.
- Then voice check names the clip to rebuild.

#### Reading

deck

#### Visualization

slide-type: diagram
narrative-pattern: journey, anomaly
techniques: flow-diagram, code-listing
composition: panels
animation: progressive-reveal, staged-transition
devices: highlight, annotation

#### Rank

total: 92.4
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 2, memorability 3
fingerprint: 121d3a5c6a23
rubric: 1
ranked: 2026-12-08
why: Live hashes of its own captions make the mismatch peak vivid; captions-read-slide is by design (the slide prints its captions), so voice adds little beyond the panels; 150+ words.
fix: Trace across panels: shrink the terminal strip to the release step and let the hash mismatch (red ≠) own the peak — "Change one word and the old recording falls silent".

### One data entry restyles the whole deck {#design-a-theme}

#### Summary

A skin is one data entry in SKINS; its background, chrome, type and sound keys restyle every band at once with no slide code changed, and T switches skins live.

#### Keywords

skin, theme, T key, palette, contrast, tokens, theme.md, SKINS, projector, dark, type, sound, every band, toast

#### Captions

- A bright conference projector washes out a dark deck. Do I restyle every slide?
- No. You add one entry to SKINS: background, chrome, type and sound, one key each.
- And the big moment?
- Every band flips at once while no slide's code changes. Press T and this deck does it for real.

#### Reading

deck

#### Visualization

slide-type: diagram
narrative-pattern: transformation, accumulation
techniques: illustration, code-listing
composition: juxtaposed
animation: staged-transition, progressive-reveal
devices: highlight, annotation

#### Rank

total: 84.8
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 2, memorability 2
fingerprint: e02d2b9affde
rubric: 1
ranked: 2026-12-08
why: One key per step onto a live miniature then every band is a good accumulation; config literals read as unlabelled numbers and the 'And the big moment?' caption is filler.
fix: Lockstep dashboard: one entry drives the miniature and all band thumbnails in sync, with a 'real SKINS entry' label — "Add one skin entry and every band follows".

### Sounds are notes, not audio code {#sound-is-data}

#### Summary

A named sound is a short list of voice events in CracktroDeck.synth's sounds; each step draws one real entry on a pitch-over-time score and plays it, then the runtime's overtones, filter and echo appear in grey.

#### Keywords

sound, synth, CracktroDeck.synth, sounds, voice events, bell, pad, osc, overtones, filter, echo, music, mute, M key, cue window, techno, techno bed, beat

#### Captions

- Do I have to write audio code to give a slide a sound?
- No. A sound is a line of data: a bell on note eighty-four, a pad chord, a sliding oscillator.
- So who makes it sound good?
- The runtime. Everything in grey, the overtones, the filter sweep, the echo, is work you never wrote.

#### Reading

deck

#### Visualization

slide-type: diagram
narrative-pattern: accumulation, reveal
techniques: illustration, code-listing
composition: superposed
animation: progressive-reveal
devices: annotation, highlight, direct-labels

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: a39f75daa75e
rubric: 1
ranked: 2026-12-08
why: Pitch-over-time score with grey runtime layer is a truthful, distinctive encoding; ~26 numeric annotations crowd the peak and are not marked as derived from the config.
fix: Before / after slope idea as layers: keep only note names on the score and move Hz/overtone figures into the grey runtime peak — "You write three notes; the runtime writes the rest".

### One layout file ships the deck {#preview-and-publish}

#### Summary

A layout file written once tells the scaffold, a no-build static preview and the docs site where the deck lives, so the same static files go live and engine updates never overwrite the talk.

#### Keywords

.github/cracktro.md, setup.md, scaffold.mjs, deck, slides, serve, url, static files, no build step, local preview, http.server, publishing, Before publishing, canonical URL, Open Graph, pull request, 16:9 capture, engine update

#### Captions

- Does a deck need its own build pipeline to reach the web?
- No, it is just static files: one layout file, written once, tells the scaffold, the preview server and your docs site where they live.
- So the big moment is publishing?
- Yes, the same files you previewed go live at the layout's address, and rerunning the scaffold later updates the engine without touching your talk.

#### Reading

[{"type":"text","text":"Every stage reads one layout file, .github/cracktro.md. Its deck and slides keys tell scaffold.mjs where to write: it refreshes the engine (runtime.js, fonts) and keeps existing talk files (index.html, deck.js, slides.md). The serve key is the folder a static server previews with no build step, and the url key is the published address: follow the layout's Before publishing steps, point canonical and Open Graph links at it, and attach a 16:9 capture of each changed slide to the pull request. For an engine update, rerun the scaffold; the talk stays."},{"type":"code","text":"---\ndeck: docs/public/cracktro\nslides: docs/public/cracktro/slides.md\nserve: docs/public\nurl: https://OWNER.github.io/REPO/cracktro/\n---\n\npython3 -m http.server 4329 --directory docs/public\n# open http://127.0.0.1:4329/cracktro/"}]

#### Visualization

slide-type: diagram
narrative-pattern: journey
techniques: flow-diagram, code-listing
composition: juxtaposed
animation: progressive-reveal
devices: highlight, annotation

#### Rank

total: 63.2
scores: thesis 2, arc 2, focus 2, encoding 2, evidence -, voice 2, memorability 1
fingerprint: f70c6e60bf1e
rubric: 1
ranked: 2026-12-08
why: Memorability: a generic three-box scaffold → preview → publish pipeline interchangeable with any deploy slide; publish is a weak peak and the 'ships' title overstates what the file does.
fix: Transform pipeline with travelling packets: send the same deck.js file through all three stages unchanged, peaking on the rerun loop that leaves it untouched — "The files you preview are the files that go live".

### Navigate {#navigate}

#### Summary

Band header (Navigate): moving through bands, steps and columns, and finding any slide by search, map or link.

#### Keywords

navigation, keys, arrows, shortcuts, movement

#### Captions

- First up, how to get around.
- Bands, in-slide steps, columns, search and the slide map.

### → reads a band, ↓ skips to the next {#bands-lines-and-columns}

#### Summary

The deck is a grid of bands: → reads every slide and wraps into the next band, ↓ skips to the next band's header and ↑ comes back to the same spot, so a few ↓ presses visit every band.

#### Keywords

grid, band, band header, main line, right arrow, down arrow, up arrow, page down, skip a band, skim, column, slide map, structure

#### Captions

- Every row on this map is a band and every square a slide; the bright one is where we are now.
- The right arrow reads on, square by square, and wraps into the next band. The down arrow skips the rest of this band in one press, and up brings you straight back.
- Here's the payoff: from the top, a handful of down presses visit every band, while the right arrow walks every single slide.

#### Reading

[
  {"type":"text","text":"The stage shows a live map of this deck: one row per band, its themed header first, one square per slide, and small squares for examples hanging below their pattern. The steps trace each arrow from this slide."},
  {"type":"table","caption":"Moving through the grid","columns":["Key","Goes to"],"rows":[["→","The next slide on this band's main line; after the last one, the next band's header"],["↓ or PgDn","The next band's header, skipping the rest of this band (inside a column, ↓ walks its examples first; PgDn always jumps)"],["↑ or PgUp","Back up to the same position in the band above"]]},
  {"type":"text","text":"From the first slide, one ↓ per band visits every band, while → walks every slide on the way. Read across, skim down."}
]

#### Visualization

slide-type: diagram
narrative-pattern: journey, contrast
techniques: custom:live-slide-map, illustration
composition: single
animation: progressive-reveal
devices: highlight, annotation, perspective

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 6e2dfe8e88c6
rubric: 1
ranked: 2026-12-08
why: Live map of the deck itself traces →, ↓, ↑ then lands the ↓×5 vs →×28 contrast; counts are read off the visible map; the small PgDn/column footnote crowds the ↓ row.
fix: Predict, then reveal recipe: ask how many presses tour every band before the ↓×5 vs →×28 lands, and move the PgDn/column footnote to Reading — "Five ↓ presses tour the deck; → needs 28".

### → finishes the steps, then turns the page {#steps-before-slides}

#### Summary

→ asks the slide first: it runs the slide's next step while one is left and only then turns the page, while Command or Alt with an arrow skips the remaining steps and changes slide at once.

#### Keywords

in-slide steps, reveal, build, step pips, onNext, onPrev, return true, right arrow, space, enter, backspace, left arrow, command arrow, alt arrow, skip steps

#### Captions

- A slide that builds its argument piece by piece needs the right arrow to mean "next piece" until there are none left.
- Each press is a question to the slide: while it has a step to show it keeps the press, and when it runs out it lets the deck turn the page.
- Here's the escape hatch: Command or Alt with the arrow never asks the slide at all, so a long build or a stuck demo is always one press from the next slide.

#### Reading

[
  {"type":"text","text":"The stage films a slide with two steps, press by press, beside the onNext() handler that answers each press. This slide has five steps of its own, counted by the pips at the bottom of the screen."},
  {"type":"table","caption":"What each press does","columns":["Keys","What happens"],"rows":[["→, Space or Enter","Runs the slide's next step (onNext returns true); with none left, turns to the next slide (onNext returns false)"],["← or Backspace","Steps back (onPrev); at the first step, turns to the previous slide"],["⌘+→ or ⌘+← (macOS), Alt+→ or Alt+← (Windows, Linux)","Changes slide at once, skipping any remaining steps"]]},
  {"type":"text","text":"Use steps for reveals and demos, one new idea per press; the skip keys mean a presenter is never stuck inside one."}
]

#### Visualization

slide-type: diagram
narrative-pattern: contrast, journey
techniques: custom:press-filmstrip, code-listing
composition: juxtaposed
animation: progressive-reveal
devices: highlight, direct-labels, annotation

#### Rank

total: 84.2
scores: thesis 3, arc 2, focus 2, encoding 3, evidence -, voice 3, memorability 2
fingerprint: 46f81edbfa09
rubric: 1
ranked: 2026-12-08
why: Filmstrip plus lit onNext() lines encode the press protocol truthfully, but step 5 adds the ← keys after the ⌘/Alt peak instead of releasing, and two films, code, callout and back keys crowd the last step.
fix: Code ↔ consequence split archetype: end on the ⌘/Alt escape as the peak, release with one line, and move the ← keys to Reading — "Every → asks the slide before it turns the page".

### Hang examples below: the main line stays short {#columns-hold-examples}

#### Summary

Give a pattern slide a key and its worked examples the same under value: they drop into a column below it, so → and kiosk mode step past them and the main line stays short.

#### Keywords

key, under, column, examples, pattern slide, worked example, main line, down arrow, same group, authoring, depth

#### Captions

- Every slide on the main line is a stop the whole room has to make, even a worked example only some of them need.
- Give the pattern a key and the example the same under value, and it drops into a column below.
- That's the payoff: the line closes up, the right arrow goes straight past the column, and the down arrow waits for anyone who wants the detail.

#### Reading

[
  {"type":"text","text":"The stage shows this band's main line, live: the slide before, this pattern slide, its real worked example and the slide after. The steps hang the example below and close the line up."},
  {"type":"table","caption":"Hanging an example below its pattern","columns":["Step","What changes"],"rows":[["Before","The worked example sits on the main line, so → stops on it for everyone"],["key: \"examples\"","The pattern slide names a column"],["under: \"examples\"","The example, in the same group, drops into the column below the pattern"],["The line closes up","→ from the pattern goes straight to the next main-line slide; ↓ opens the column, and the dock's ↓ button shows how many examples wait below"]]},
  {"type":"text","text":"Hang worked cases, variants and deep dives below; keep on the line anything the next slide builds on. An under value with no matching key stops the deck with an error."}
]

#### Visualization

slide-type: diagram
narrative-pattern: transformation
techniques: custom:live-band-strip, illustration
composition: single
animation: morph, progressive-reveal
devices: highlight, direct-labels, annotation

#### Rank

total: 91.2
scores: thesis 3, arc 3, focus 2, encoding 3, evidence -, voice 3, memorability 2
fingerprint: da791cd999f8
rubric: 1
ranked: 2026-12-08
why: Live band strip morphs the real example down into its column (key → under → line closes → rule), but the two-line title and long subtitle crowd the board, and its tiles look like the neighbouring example slide.
fix: Side-by-side race / strike-out archetype: count the → stops on this band before and after the drop so the closed-up line is a visible saving — "A column takes a stop off everyone's walk".

### Examples are a detour: every arrow rejoins the main line {#column-example}

#### Summary

An example slide is a detour one level below its pattern: ↑ or U climbs back, ← and → rejoin the main line beside the pattern, and kiosk mode never lands here.

#### Keywords

example slide, under, U key, up arrow, main line, detour, kiosk skips examples, column, one level down, optional depth

#### Captions

- You came down here on purpose: this example hangs one level below its pattern.
- Up or U climbs back to the pattern; left or right rejoin the main line on either side of it.
- Kiosk mode rides only the main line, so it never lands here. That's why worked cases belong down here.

#### Reading

[
  {"type":"text","text":"The stage shows a live crop of the deck grid: this slide's pattern above it, the main-line slides on either side of the pattern, and this example one level down. The steps draw each way out, then kiosk mode's route."},
  {"type":"table","caption":"Ways out of an example slide","columns":["Key","Goes to"],"rows":[["↑ or U","The pattern this example hangs under"],["→ (after any in-slide steps)","The next main-line slide after the pattern"],["←","The main-line slide before the pattern"],["↓ past the last example","The first slide of the next band"],["Kiosk mode","Never lands here: it rides only the main line"]]},
  {"type":"text","text":"Put worked cases down here. The main line has to make sense without them."}
]

#### Visualization

slide-type: diagram
narrative-pattern: contrast
techniques: custom:live-grid-crop, illustration
composition: single
animation: progressive-reveal
devices: highlight, direct-labels, annotation

#### Rank

total: 87.7
scores: thesis 3, arc 3, focus 2, encoding 3, evidence -, voice 2, memorability 2
fingerprint: c2d66bd89958
rubric: 1
ranked: 2026-12-08
why: Live grid crop draws each exit then kiosk's route past the example, but it reuses its pattern slide's tiles (memorability), its own heading is truncated, and the last caption echoes the printed closing line.
fix: Boundary map with travelling packets archetype: run a kiosk packet along the main line past this example while the presenter's cursor detours down and back — "Kiosk never comes down here, so the main line must stand alone".

### Find any slide by name, never by number {#search-map-and-links}

#### Summary

Search finds a slide by its words and an #id link keeps pointing at it when slides are added, while its number shifts.

#### Keywords

search, slash, Ctrl K, fuzzy search, stable id, share link, S key, anchor, slide number, renumbering

#### Captions

- This slide's number changes every time someone adds a slide above it.
- So find it by name with slash, and share its id with S.
- Add a slide in front, and the number link opens the wrong slide; the id link still lands here.

#### Reading

[
  {"type":"text","text":"The stage shows this slide in a strip of its real neighbours, each with its current number and stable id, then walks three steps."},
  {"type":"table","caption":"Find, share, then add a slide in front","columns":["Step","What you do","What happens"],"rows":[["Search","Press / or Ctrl+K (⌘+K) and type a few words","Matches headings, slide text and notes; Enter opens this slide"],["Share","Press S","The link carries ?slide=search-map-and-links; the address bar already reads #search-map-and-links"],["Add a slide in front","Insert a new slide before this one","Every later number shifts by one, so an old #N link opens the new slide, while #search-map-and-links still lands here"]]},
  {"type":"text","text":"Search by name, share by id. Without an id, the heading's slug is used, so set an id to keep old links working after a rename."}
]

#### Visualization

slide-type: diagram
narrative-pattern: journey, contrast
techniques: custom:live-deck-strip, illustration
composition: panels
animation: progressive-reveal, staged-transition
devices: highlight, annotation, direct-labels

#### Rank

total: 84.8
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 2, memorability 2
fingerprint: eca137d5cf0a
rubric: 1
ranked: 2026-12-08
why: Live strip with real numbers shifts when a slide is inserted (strong peak), but the inserted slide is hypothetical with no visible illustrative label, and captions largely recite the three printed cards.
fix: Hypothetical → measured morph recipe: label the inserted tile "illustrative", let the #24 and #id links race to their targets as it lands, and voice why links break in shared docs — "Insert one slide and every number link breaks; ids never do".

### Present {#present}

#### Summary

Band header (Present): running the deck unattended or live, with captions, voice and pointing tools.

#### Keywords

presenting, booth, live talk, speaker tools

#### Captions

- Next, presenting.
- Kiosk mode, captions and voice, then drawing and zoom.

### A booth screen runs this talk without you {#kiosk-captions-and-voice}

#### Summary

K turns the deck into an unattended screen that shows the next main-line slide every 15 seconds; captions (C) and voice (V) stretch each stay until the last line is read, and P hands control to a presenter window.

#### Keywords

kiosk, K key, booth, lobby screen, auto-advance, kioskInterval, closed captions, CC, C key, voice, V key, text to speech, presenter window, P key, share link

#### Captions

- Picture a conference lobby screen: nobody is standing next to it to press the arrow.
- One key and the talk plays itself, captioned like a muted TV over a busy hall.
- The part people miss: it never cuts a sentence off. The screen waits for the last caption, and for the last spoken word.
- And when you walk up, a presenter window takes the wheel without stopping the show.

#### Reading

[{"type":"text","text":"A mock booth monitor sits above a bar labelled How long the screen stays on one slide. At first the deck waits in a browser window for the arrow key. K makes it fullscreen and rotates this deck's real next main-line slides, one every 15 seconds. C adds roll-up closed captions in black boxes, and a slide stays until its captions finish. V reads the same lines aloud, from a recorded voice track or a local browser voice, and holds the slide until the last word, at most 60 seconds more. P links a presenter window with notes, the next slide and a timer; the screen then holds while the presenter drives."},{"type":"text","text":"The bar grows one segment per key: 0 to 15 seconds for K, then extra time for captions and for the last spoken word, then a dashed hold for the presenter. Lengths past 15 seconds are illustrative. A line under the bar reports what this copy of the deck has: authored or fallback captions, and a recorded or browser voice."}]

#### Visualization

slide-type: guide
narrative-pattern: rhythm
techniques: timeline, illustration
composition: juxtaposed
animation: staged-transition, progressive-reveal
devices: annotation, highlight, direct-labels

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: 7302b45622b3
rubric: 1
ranked: 2026-12-08
why: Clear K→C→V peak→P release arc with labelled illustrative lengths, but monitor, presenter notes and bar compete and the bar's segment widths are not proportional to time.
fix: Stepped timeline and crew clusters: make the bar a true (illustrative) time axis and shrink the presenter mock to a cue — "The screen waits for the last word, not the clock".

### Point and zoom without leaving the slide {#draw-and-zoom}

#### Summary

Ctrl+2 draws and Ctrl+1 zooms over any slide; the two combine on one point, and Esc releases the zoom while the ink stays with its slide.

#### Keywords

pointing, annotate, ink, draw mode, arrow, box, ink colour, Ctrl 2, zoom, magnify, Ctrl 1, Esc, ZoomIt

#### Captions

- Ever watched a room hunt for the one bar you were talking about?
- Here the slide itself is your pointer: an arrow and a zoom land on the same point, and nothing underneath changes.
- And when the moment has passed?
- Escape lifts the zoom, but the arrow stays on that slide until you press it again.

#### Reading

[{"type":"text","text":"The stage shows a sample slide with no data while three tool rows build up beside it. Ctrl+2 enters draw mode: drag to draw an arrow, Ctrl+drag to draw a box, and press R, G, B, O, Y or P to change the ink colour. Ctrl+1 magnifies around the pointer; + and - set the zoom level."},{"type":"text","text":"At the peak, the arrow and the zoom land on the same point of the sample slide. Esc then turns off the zoom while the ink stays with that slide; a second Esc clears the ink and leaves draw mode."}]

#### Visualization

slide-type: guide
narrative-pattern: accumulation
techniques: illustration
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 82.5
scores: thesis 2, arc 3, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: c9fba6864390
rubric: 1
ranked: 2026-12-08
why: Heading names a capability (point and zoom) rather than the audience payoff the captions set up, and the key table carries most of the meaning while the mock only illustrates it.
fix: Side-by-side race / strike-out (slide-patterns.md): an unmarked sample chart where the room hunts versus the same chart with ink and zoom landing on one bar — "Two keys end the room's hunt for your bar".

### Jump anywhere; B brings you back {#slide-map-and-timer}

#### Summary

This deck's own slide map plays its Five-minute tour: Enter on any tile jumps off the tour, B returns to the same stop and step, and Ctrl+3 lays a break timer over the deck.

#### Keywords

slide map, G, tours, T, detour, return point, B, X, design a view, D, keyboard manual, break timer, Ctrl 3, countdown, orientation

#### Captions

- Someone asks about a slide twenty minutes back. Do you lose your route to answer?
- Not here: jump straight to it from the map, and the tour quietly keeps your place.
- One key, B, and you are back on the same stop, at the very step you left.
- And when the room needs a break, Ctrl+3 puts a countdown over the deck without leaving the slide.

#### Reading

[{"type":"text","text":"A miniature of this deck's slide map shows one row per band, one tile per slide, and outlines this slide. G opens the real map; T picks a tour, and the Five-minute tour lights its five stops in deck order with a route between them, while the tour pill reads 3 of 5."},{"type":"text","text":"Enter on a tile outside the tour jumps to it: the pill turns dashed and reads Back to the tour at 3 of 5. At the peak, B returns to stop 3 at the same step; X instead forgets the way back. Ctrl+3 then lays a ten-minute break timer over the deck, with the arrow keys changing its length. In the map, D designs a custom view with a share link, and the keyboard manual lists every key."}]

#### Visualization

slide-type: diagram
narrative-pattern: journey
techniques: custom:live-slide-map, illustration
composition: single
animation: progressive-reveal, staged-transition
devices: highlight, annotation, direct-labels

#### Rank

total: 87.7
scores: thesis 3, arc 2, focus 2, encoding 3, evidence -, voice 3, memorability 3
fingerprint: dee7307153a9
rubric: 1
ranked: 2026-12-08
why: The live map's out-and-back detour is a strong peak, but the Ctrl+3 break timer adds a second idea as the release and covers the route at the last step.
fix: Boundary map with travelling packets: let the release be the tour resuming from stop 3 and move the break timer to a footnote — "A detour never costs you the tour".

### Every slide is also a page {#accessibility-reading-and-voice}

#### Summary

Tab, Enter, Enter turns any slide into a low vision reading page: its heading, summary, drawing in words and captions, in Light or Dark, rewrapping at any browser zoom. Back on stage, Q turns animations off.

#### Keywords

accessibility, low vision, reading view, Tab, color palette, browser zoom, contrast, reduced motion, Q, captions, kiosk voice

#### Captions

- Slides are made for the room, at the room's size. What about someone who needs the text twice as big, or still?
- Behind every slide sits a plain page: the same words, and the drawing told in a sentence.
- Push the zoom to double and nothing gets cut off; the lines just rewrap. That's the moment the slide stops being a picture.
- Back on stage, Q stills every animation; and if you'd rather listen, kiosk voice reads these same captions aloud.

#### Reading

[
  {"type":"text","text":"On the left, a miniature of this slide sits on the fixed stage; on the right, the same slide as its reading page. Both are mock-ups. Tab reveals a hidden Accessibility settings button, Enter opens it with Low vision reading view already focused, and Enter again swaps the stage for a page: Back to stage and Color palette controls, then the heading, the summary, this text describing the drawing, and the closed captions. Accessibility is also in the slide map header, and a link with ?view=reading opens the page directly."},
  {"type":"text","text":"At the peak the page switches to the Dark palette and the browser zoom doubles: the text grows to twice its size and the lines rewrap with nothing cut off. Back on stage, Q, or Disable animations in Accessibility settings, stills every animation, and the deck remembers both the palette and the motion choice. To listen instead, kiosk voice reads the same captions aloud."}
]

#### Visualization

slide-type: guide
narrative-pattern: transformation
techniques: illustration
composition: juxtaposed
animation: staged-transition, progressive-reveal
devices: annotation, highlight

#### Rank

total: 78.9
scores: thesis 3, arc 3, focus 1, encoding 2, evidence -, voice 2, memorability 3
fingerprint: 6b96f81d8b72
rubric: 1
ranked: 2026-12-08
why: Focus: the reading-page mock prints the summary and captions verbatim (245 words, captions-read-slide), so the 200% rewrap peak drowns in text.
fix: Side-by-side race / strike-out: placeholder lines in the page mock, then at 200% show the stage cropping while the page rewraps — "At double size the page rewraps; the slide would crop".

### Your talk replaces this tutorial; the engine stays {#make-it-yours}

#### Summary

This tutorial is scaffolding: delete its slides with their slide list sections and ask the skill for your talk. runtime.js, the skins and themes, and the skill stay, and rerunning the scaffold updates the engine without overwriting deck.js or slides.md.

#### Keywords

next steps, replace, your talk, customize, scaffold, engine update, prompt, finale

#### Captions

- Every band you just walked through, from the features to presenting, lives in two files you are about to empty.
- What you keep is everything that made them move: the runtime, the skins, and the skill that wrote them.
- And here's the turn: one sentence to the skill, and that blank slide has your topic on it.
- Later, when the engine improves, rerun the scaffold; it refreshes the runtime and never touches your talk.

#### Reading

[{"type":"text","text":"A miniature of this tutorial, read live from the deck, shows one row per band and one tile per slide, with this closing slide outlined. Beside it, under Stays: runtime.js for the keys, map, kiosk and voice; the SKINS and THEME data in deck.js, beside the slides; and the cracktro skill, which writes your next slide."},{"type":"text","text":"The tiles collapse into one blank slide while the Stays side is unchanged: delete each slide with its slides.md section, keeping one as a reference if you like. At the peak the prompt types in, Use the cracktro skill to replace the tutorial with a talk about your topic, and the blank slide takes your topic as its title. Finally, rerunning the scaffold refreshes runtime.js and never overwrites deck.js or slides.md."}]

#### Visualization

slide-type: diagram
narrative-pattern: transformation
techniques: custom:live-slide-map, illustration
composition: juxtaposed
animation: morph, progressive-reveal
devices: highlight, annotation, direct-labels
continuity: reuses the live slide-map tiles from the slide map slide as a callback to the whole tutorial

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: 382852a5967e
rubric: 1
ranked: 2026-12-08
why: Clean Establisher (live tutorial map) → collapse to one blank slide → peak prompt titles it → release rerun note; the collapse is a truthful metaphor, but the last step stacks the headline, two notes, three Stays cards and the prompt (~93 words), and the release step is a printed note rather than something drawn.
fix: Code ↔ consequence split: at the release step, draw the ↻ rerun as a pulse that refreshes only the runtime.js card while the blank-slide side stays still, dim the Stays cards during the peak, and move the two printed notes into captions (no horizontal rules); title: "One prompt starts your talk; rerunning the scaffold only refreshes the engine".
