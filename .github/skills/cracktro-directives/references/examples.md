# Worked translations

Each example shows a slide module, the directive that replaces it, and what the checker resolves it to. Both directives pass `check.mjs` against the current pages with kinetic v0.5.8 loaded.

## Prompt to frontmatter with `kinetic.inputToOutput`

**Host:** `workshop/20-persistent-memory.md`, section `### Add cache-memory to your frontmatter`.

### Before: the `memory-slot` module

```js
const K = window.CracktroKinetic;
K.slide({
  id: "memory-slot-from-prompt",
  kicker: "cache-memory",
  title: "Add cache-memory to your frontmatter",
  notes: { summary: "One prompt adds a cache-memory slot to the frontmatter.", say: "Each field in the block comes from a phrase in the prompt.", cue: "Step through the three links." },
  scene: K.inputToOutput({
    input: { title: "gh copilot", src: "/agentic-workflows update .github/workflows/daily-status.md to add `cache-memory`\nunder the `tools:` key ..." },
    output: { title: ".github/workflows/daily-status.md", src: "---\nname: Daily Status Report\n...\ntools:\n  cache-memory:\n    key: daily-status-seen-issues\n    ttl: 7d\n---" },
    via: "/agentic-workflows",
    steps: [
      { from: "1", to: "9-10", label: "tools:", say: "Tells gh-aw to back this memory slot with the GitHub Actions cache. Nested under tools:." },
      { from: "2", to: "11", say: "A unique name for this memory slot. ..." },
      { from: "3", to: "12", say: "How long to keep cached data without a refresh. ..." },
    ],
  }),
});
```

Everything in this slide except the kicker, the notes and `via` is already on the page: the prompt fence, the frontmatter fence, the heading, and the Purpose column of the field table.

### After: the directive in `20-persistent-memory.md`

The directive opens before `### Add cache-memory to your frontmatter` and closes before `### Update your task brief to use the memory`:

```markdown
<!-- cracktro:scene {
  "v": 1,
  "id": "memory-slot-from-prompt",
  "use": "kinetic.inputToOutput",
  "kicker": "cache-memory",
  "title": {"$heading": {"level": 3}},
  "notes": {
    "summary": "One prompt adds a cache-memory slot to the frontmatter.",
    "say": "Each field in the block comes from a phrase in the prompt.",
    "cue": "Step through the three links."
  },
  "sources": {
    "prompt": {"$fence": {"lang": "prompt"}},
    "frontmatter": {"$fence": {"file": ".github/workflows/daily-status.md"}}
  },
  "args": {
    "input": {"title": "gh copilot", "src": {"$src": "prompt"}},
    "output": {"title": ".github/workflows/daily-status.md", "src": {"$src": "frontmatter"}},
    "via": "/agentic-workflows",
    "steps": [
      {"from": {"$lines": {"in": "prompt", "match": "cache-memory"}},
       "to": {"$lines": {"in": "frontmatter", "match": "^tools:", "through": "cache-memory:"}},
       "label": "tools:",
       "say": {"$table": {"row": "`cache-memory:`", "col": "Purpose"}}},
      {"from": {"$lines": {"in": "prompt", "match": "daily-status-seen-issues"}},
       "to": {"$lines": {"in": "frontmatter", "match": "key:"}},
       "say": {"$table": {"row": "`key:`", "col": "Purpose"}}},
      {"from": {"$lines": {"in": "prompt", "match": "ttl"}},
       "to": {"$lines": {"in": "frontmatter", "match": "ttl:"}},
       "say": {"$table": {"row": "`ttl: 7d`", "col": "Purpose"}}}
    ]
  }
} -->
### Add `cache-memory` to your frontmatter
...
<!-- /cracktro:scene -->
```

### What the checker resolves for the memory slot

`--print` shows the title `Add cache-memory to your frontmatter` and steps that link prompt lines 1, 2 and 3 to frontmatter lines `9-10`, `11` and `12`. Each `say` is the Purpose cell for its field. If someone adds a field to the frontmatter fence or rewrites a Purpose cell, the slide follows on the next load, and the line numbers move with the text.

Notes on the choices:

- The block scope makes `{"file": ".github/workflows/daily-status.md"}` unique. Written as a point directive, it matches two fences on the page and the checker asks for `"nth"`.
- `"match": "^tools:"` is anchored because `tools:` also appears in the prompt text.
- The output is 13 lines, under the 18-line panel limit, and short enough to type.

## Box-and-wire flow to `kinetic.diagram`

**Host:** `workshop/05b-agentic-workflows-security.md`, section `## Safe by design: sandbox + guardrailed outputs`.

### Before: a `one-run.js`-style flow module

```js
window.CracktroDeck.slide({
  id: "security-jobs",
  build: ({ h, aw, svgEl, steps, notes }) => {
    const y = 120;
    const m = [
      aw.arrows("gwS"),
      aw.box({ id: "s-act", x: 120, y, icon: "person", cls: "gw-at1", tooltip: { title: "activation", text: "authorized to run?" } }),
      aw.wire({ d: `M175 ${y} L420 ${y}`, color: "b", prefix: "gwS" }),
      aw.agent({ id: "s-agent", x: 480, y, w: 210, label: "read-only", cls: "gw-at2" }),
      aw.wire({ d: `M730 ${y} L960 ${y}`, color: "p", prefix: "gwS" }),
      aw.box({ id: "s-det", x: 1020, y, icon: "shieldCheck", cls: "gw-at3" }),
      aw.wire({ d: `M1075 ${y} L1320 ${y}`, color: "p", prefix: "gwS" }),
      aw.box({ id: "s-safe", x: 1380, y, icon: "pr", cls: "gw-at4" }),
    ];
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "One run, four jobs"),
      h("h2", {}, "Safe by design: sandbox + guardrailed outputs"),
      svgEl(1660, 240, "activation, agent, detection, safe-outputs", ...m),
      h("div", { class: "gw-flow-cap" },
        h("div", { "data-at": 1 }, h("b", {}, "activation"), "Checks the agent is authorized to run."),
        h("div", { "data-at": 2 }, h("b", {}, "agent"), "Runs sandboxed behind the firewall."),
        h("div", { "data-at": 3 }, h("b", {}, "detection"), "Scans the proposed outputs for malicious behavior."),
        h("div", { "data-at": 4 }, h("b", {}, "safe-outputs"), "Applies changes within the guardrails.")));
    return { notes: notes("The security jobs ... map to these boundaries ...", "Only the last job can write, and only what the guardrails allow.", "Step through the four jobs."), el, ...steps(el, 4) };
  },
});
```

Mapping:

- Each `aw.box`/`aw.agent` becomes a node. The `<b>` caption becomes `label`, and the short tooltip or agent label becomes `sub`.
- Each `aw.wire` joins the two nodes whose `x` it spans, so it becomes an edge.
- `data-at` 1–4 gives the step order. Each caption becomes the step's `say`.
- The `notes` summary repeats the section's first paragraph, so it becomes `{"$para": true}`.
- Icons, coordinates, wire colors and the `svgEl` description are dropped.

### After: the directive in `05b-agentic-workflows-security.md`

The directive opens before `## Safe by design` and closes before `## Try it: sandbox`:

```markdown
<!-- cracktro:scene {
  "v": 1,
  "id": "security-jobs",
  "use": "kinetic.diagram",
  "kicker": "One run, four jobs",
  "title": {"$heading": {"level": 2}},
  "notes": {
    "summary": {"$para": true},
    "say": "Only the last job can write, and only what the guardrails allow.",
    "cue": "Step through the four jobs."
  },
  "args": {
    "nodes": [
      {"id": "activation", "label": "activation", "sub": "authorized to run?"},
      {"id": "agent", "label": "agent", "sub": "sandboxed, read-only"},
      {"id": "detection", "label": "detection", "sub": "scans the outputs"},
      {"id": "safe-outputs", "label": "safe-outputs", "sub": "writes within limits"}
    ],
    "edges": [["activation", "agent"], ["agent", "detection", "request"], ["detection", "safe-outputs"]],
    "steps": [
      {"node": "activation", "say": "Activation checks the agent is authorized to run."},
      {"node": "agent", "say": "The agent runs sandboxed behind the firewall."},
      {"node": "detection", "say": "Detection scans the proposed outputs for malicious behavior."},
      {"node": "safe-outputs", "say": "Safe outputs applies changes within the guardrails."}
    ]
  }
} -->
## Safe by design: sandbox + guardrailed outputs
...
<!-- /cracktro:scene -->
```

The checker builds one `flow` diagram panel in row direction with four beats. Each beat reveals one more node and lights only the newest one.

## When to keep the slide: `cracktro/deck/one-run.js`

`one-run.js` has the same box-and-wire shape, but it doesn't translate cleanly:

- Its first caption reads `a.schedule` from the fleet data (`WF["workshop-author"]`), a computed value no reference can reach.
- Its evidence (`ev()`/`markOf()`) cites `.github/workflows/workshop-author.md`, which isn't a workshop page.
- No workshop step teaches the `workshop-author` workflow, so there's no host page.

Keep it as a `slide.js`. Stop the same way whenever the slide's point depends on fleet data or on files outside `workshop/`.
