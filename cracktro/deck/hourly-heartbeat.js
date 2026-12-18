// #hourly-heartbeat: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "hourly-heartbeat",
  build: ({ h, WF, WINDOW, days, fmt, pct, onEv, notes }) => {
    const builder = WF["workshop-builder"];
    const r = builder.runs;
    const cells = [...Array(r.success).fill("var(--ok)"), ...Array(r.failure).fill("var(--bad)"), ...Array(Math.max(0, r.total - r.success - r.failure)).fill("var(--muted)")];
    const heat = h("div", { class: "gw-heat", role: "img", "aria-label": `${r.total} runs: ${r.success} succeeded, ${r.failure} failed` }, cells.map((c, i) => h("i", { style: `--c:${c};--i:${i}` })));
    return {
      group: "conductor",
      notes: notes("The conductor's run record: every run in the window as one square.", "It is the heartbeat; its reliability bounds the rest of the fleet.", "First conductor slide."),
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, "workshop-builder"),
        h("h2", {}, `Every hour: ${fmt(r.total)} runs in ${days} days`),
        h("div", { class: "gw-act" }, heat,
          h("div", { class: "gw-tiers" },
            h("div", { class: "gw-stat" }, h("b", { class: "ok" }, fmt(r.success)), h("span", {}, "succeeded")),
            h("div", { class: "gw-stat" }, h("b", { class: "bad" }, fmt(r.failure)), h("span", {}, "failed")),
            h("div", { class: "gw-stat" }, h("b", {}, `${pct(r.success, r.total)}%`), h("span", {}, "success rate")))),
        h("div", { class: "meas" }, h("b", {}, "MEASURED"), h("span", {}, `${WINDOW} · one square per run, grouped by outcome, not by time`), window.CracktroDeck.evidence({
          kind: "yaml",
          title: "workshop-builder: hourly schedule",
          file: ".github/workflows/workshop-builder.md",
          first: 9,
          lines: ["on:", "  schedule: hourly", "  workflow_dispatch:"],
          mark: [10],
          note: "The builder wakes every hour and can also be started manually.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-builder.md?plain=1#L9-L11",
        }))),
      enter() { heat.classList.remove("on"); void heat.offsetWidth; heat.classList.add("on"); },
      still() { heat.classList.add("on"); },
    };
  },
});
