// #synthetic-learners: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "synthetic-learners",
  build: ({ h, D, WF, WINDOW, fmt, steps, notes }) => {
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
        window.CracktroDeck.evidence({
          kind: "markdown",
          title: "Persona traits",
          file: ".github/workflows/workshop-student-simulator.md",
          first: 240,
          lines: [
            "- `personality` — `curious` | `methodical` | `impatient` | `confused` | `skeptical`",
            "- `background` — role background: `no-coding` (no software development background) | `web-dev` (frontend/full-stack web developer) | `backend-dev` (backend/systems developer) | `devops` (DevOps engineer/SRE) | `data-science` (data scientist/ML engineer) | `enterprise-dev` (enterprise developer using GHE/GHES with self-hosted runners) | `enterprise-devops` (senior DevOps/platform engineer managing self-hosted runner fleets) | `program-manager` (program/product manager evaluating agentic workflows)",
            "- `goal` — `personal-learning` | `work-project` | `team-evaluation` | `teaching-others`",
          ],
          mark: [240],
          note: "Each synthetic learner combines a personality, a background and a goal.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-student-simulator.md?plain=1#L240-L242",
        }),
        window.CracktroDeck.evidence({
          kind: "yaml",
          title: "Monte Carlo step",
          file: ".github/workflows/workshop-student-simulator.md",
          first: 188,
          lines: [
            "  - name: Run Monte Carlo simulation (${{ env.MONTE_CARLO_RUNS }} runs per student)",
            "    run: |",
            "      node .github/skills/micro-environment-simulator/simulator.js \\",
          ],
          mark: [188],
          note: "A deterministic step runs the simulation before the agent reads its results.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-student-simulator.md?plain=1#L188-L190",
        })));
    return { group: "critics", notes: notes("The student simulator: personas, a Monte Carlo replay, then issues about where learners stall.", "Gives the course feedback before real learners hit the problem.", "After the critic cards."), el, ...steps(el, 4) };
  },
});
