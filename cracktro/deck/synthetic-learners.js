// #synthetic-learners: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "synthetic-learners",
  build: ({ h, D, WF, WINDOW, fmt, ev, steps, notes }) => {
    const sim = WF["workshop-student-simulator"];
    const p = D.excerpts.personas;
    const vals = re => (p.lines.find(l => re.test(l)) || "").split("—")[1]?.match(/`([^`]+)`/g)?.map(v => v.slice(1, -1)) || [];
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "workshop-student-simulator"),
      h("h2", {}, "Synthetic learners take the course every day"),
      h("p", { class: "lede" }, "A Monte Carlo step replays the curriculum for personas built from these traits; the agent turns where they drop out into issues."),
      h("div", { "data-at": 1 }, h("p", { class: "k", style: "color:var(--purple)" }, "personality"), h("div", { class: "gw-chips" }, vals(/personality/).map(v => h("span", {}, v)))),
      h("div", { "data-at": 2 }, h("p", { class: "k", style: "color:var(--blue)" }, "background"), h("div", { class: "gw-chips" }, vals(/`background`/).map(v => h("span", {}, v)))),
      h("div", { "data-at": 3 }, h("p", { class: "k" }, "goal"), h("div", { class: "gw-chips g" }, vals(/`goal`/).map(v => h("span", {}, v)))),
      h("div", { class: "gw-row", "data-at": 4 },
        h("div", { class: "gw-stat" }, h("b", {}, fmt(sim.runs.total)), h("span", {}, "simulation runs")),
        h("div", { class: "gw-stat" }, h("b", { class: "ok" }, fmt(sim.issues.opened)), h("span", {}, "issues filed")),
        h("div", { class: "gw-stat" }, h("b", { class: "muted" }, fmt(sim.issues.closed)), h("span", {}, "closed since"))),
      h("div", { class: "meas" }, h("b", {}, "MEASURED"), h("span", {}, WINDOW),
        window.CracktroDeck.evidence(ev("Persona traits", sim.path, p, "Each synthetic learner combines a personality, a background and a goal.", p.first, "markdown")),
        window.CracktroDeck.evidence(ev("Monte Carlo step", sim.path, D.excerpts.monteCarlo, "A deterministic step runs the simulation before the agent reads its results.", D.excerpts.monteCarlo.first))));
    return { group: "critics", notes: notes("The student simulator: personas, a Monte Carlo replay, then issues about where learners stall.", "Gives the course feedback before real learners hit the problem.", "After the critic cards."), el, ...steps(el, 4) };
  },
});
