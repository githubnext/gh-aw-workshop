// #one-run: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "one-run",
  build: ({ h, aw, D, WF, SHORT, ev, markOf, svgEl, meas, steps, notes }) => {
    const a = WF["workshop-author"];
    const x = D.excerpts.oneNode;
    const y = 120;
    const m = [
      aw.arrows("gwR"),
      aw.box({ id: "r-trig", x: 90, y, icon: "calendar", cls: "gw-at1", evidence: ev("workshop-author: trigger", a.path, a.on, "Every 6 hours, unless an open workshop PR is already waiting for review.", [markOf(a.on, /schedule/), markOf(a.on, /skip-if-match/)]) }),
      aw.wire({ d: `M145 ${y} L330 ${y}`, color: "b", prefix: "gwR" }),
      aw.agent({ id: "r-agent", x: 390, y, w: 210, label: "read-only", cls: "gw-at2", evidence: ev("workshop-author: one node per run", a.path, x, "The prompt limits each run to a single new workshop node.", x.first, "markdown") }),
      aw.wire({ d: `M640 ${y} L790 ${y}`, color: "p", prefix: "gwR" }),
      aw.box({ id: "r-threat", x: 850, y, icon: "shieldCheck", cls: "gw-at3", tooltip: { title: "Threat detection", text: "A separate job checks the agent's proposed outputs before anything is written." } }),
      aw.wire({ d: `M905 ${y} L1090 ${y}`, color: "p", prefix: "gwR" }),
      aw.box({ id: "r-pr", x: 1150, y, icon: "pr", cls: "gw-at4", evidence: ev("workshop-author: safe output", a.path, a.safe, "A draft pull request limited to workshop Markdown, closed after a day if nobody merges it.", [markOf(a.safe, /draft/), markOf(a.safe, /allowed-files/), markOf(a.safe, /expires/)]) }),
      aw.wire({ d: `M1205 ${y} L1390 ${y}`, color: "b", prefix: "gwR" }),
      aw.maintainer({ x: 1450, y, w: 190, label: "Maintainer", cls: "gw-at5" }),
    ];
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "workshop-author, one run"),
      h("h2", {}, "Trigger → agent → guardrails → proposal → person"),
      svgEl(1660, 240, "workshop-author: schedule, read-only agent, threat detection, draft pull request, maintainer review", ...m),
      h("div", { class: "gw-flow-cap" },
        h("div", { "data-at": 1 }, h("b", {}, "Schedule"), a.schedule, " · skipped while a workshop PR is open"),
        h("div", { "data-at": 2 }, h("b", {}, "Agent"), "Reads the repo with read-only permissions; adds exactly one node"),
        h("div", { "data-at": 3 }, h("b", {}, "Threat detection"), "Checks the proposed outputs first"),
        h("div", { "data-at": 4 }, h("b", {}, "Safe output"), "Draft PR, workshop/*.md only, expires in 1 day"),
        h("div", { "data-at": 5 }, h("b", {}, "Person"), "A maintainer merges or lets it expire")),
      meas(`.github/workflows/workshop-author.md at ${SHORT} · click a node for its source lines`));
    return { group: "flow", notes: notes("One workshop-author run, step by step, with the source behind each node.", "Every workflow in the fleet follows this shape.", "Step through; open a node's evidence if asked."), el, ...steps(el, 5) };
  },
});
