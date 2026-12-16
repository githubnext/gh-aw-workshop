// #fleet-on-a-clock: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "fleet-on-a-clock",
  build: ({ h, s, D, fmt, sum, days, totals, svgEl, runMeas, steps, notes }) => {
    const W = 760, C = W / 2;
    const ring = (r, n, colour, cls, size = 9) => s("g", { class: `gw-ring ${cls}` }, Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 2 * Math.PI - Math.PI / 2;
      return s("circle", { cx: C + r * Math.cos(a), cy: C + r * Math.sin(a), r: size, fill: colour });
    }));
    const by = f => D.workflows.filter(f);
    const tiers = [
      ["hourly", by(w => w.schedule === "hourly"), 24, 350, "#3fb950"],
      ["every 6 hours", by(w => w.schedule === "every 6 hours"), 4, 290, "#4493f8"],
      ["daily", by(w => w.schedule === "daily"), null, 220, "#ab7df8"],
      ["weekly", by(w => w.schedule === "weekly"), null, 150, "#d29922"],
      ["on demand", by(w => !w.schedule), null, 0, "#9198a1"],
    ];
    const m = [s("circle", { cx: C, cy: C, r: 372, fill: "none", stroke: "#30363d", "stroke-width": 2 })];
    tiers.forEach(([, list, n, r, c], i) => {
      m.push(r
        ? ring(r, n || list.length, c, `gw-at${i + 1}`, n === 24 ? 11 : 14)
        : s("g", { class: `gw-ring gw-at${i + 1}` }, list.map((_, j) => s("circle", { cx: C + (j - (list.length - 1) / 2) * 44, cy: C, r: 14, fill: c }))));
    });
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "The fleet on a clock"),
      h("h2", {}, `${D.workflows.length} workflows, ${fmt(totals.runs)} runs in ${days} days`),
      h("div", { class: "gw-clock" },
        svgEl(W, W, `Rings by cadence: ${tiers.map(([n, l]) => `${l.length} ${n}`).join(", ")}`, ...m),
        h("ul", { class: "gw-tiers" }, tiers.map(([name, list, , , c], i) =>
          h("li", { "data-at": i + 1, style: `--c:${c}` }, h("i"), h("span", {}, `${list.length} ${name}`), h("b", {}, `${fmt(sum(list, w => w.runs ? w.runs.total : 0))} runs`),
            h("small", {}, list.map(w => w.id).join(" · ")))))),
      runMeas());
    return { group: "context", notes: notes("The 23 workflows grouped by cadence, with measured runs per group.", "Shows the scale: an hourly conductor, one 6-hourly author, many daily jobs.", "Step through the rings; dots show cadence, not clock times."), el, ...steps(el, tiers.length) };
  },
});
