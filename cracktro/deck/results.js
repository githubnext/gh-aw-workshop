// #results: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "results",
  build: ({ h, D, fmt, pct, totals, bar, runMeas, notes }) => {
    const list = [...D.workflows].filter(w => w.runs).sort((a, b) => b.runs.total - a.runs.total);
    const max = Math.max(...list.map(w => w.runs.total));
    return {
      group: "fleet",
      notes: notes(`Every workflow's runs in the window: ${fmt(totals.ok)} succeeded, ${fmt(totals.fail)} failed.`, "The honest scoreboard, sorted by volume.", "Before the gaps."),
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, "Thirty days of runs"),
        h("h2", {}, `${fmt(totals.runs)} runs · ${pct(totals.ok, totals.runs)}% succeeded`),
        h("div", { class: "gw-legend" }, h("span", { style: "--c:var(--ok)" }, h("i"), "success"), h("span", { style: "--c:var(--bad)" }, h("i"), "failure"), h("span", { style: "--c:var(--muted)" }, h("i"), "skipped or cancelled")),
        h("div", { class: "gw-bars tight" }, list.map(w => bar(w.id, [[w.runs.success, "var(--ok)"], [w.runs.failure, "var(--bad)"], [w.runs.total - w.runs.success - w.runs.failure, "var(--muted)"]], w.runs.total, max))),
        runMeas()),
    };
  },
});
