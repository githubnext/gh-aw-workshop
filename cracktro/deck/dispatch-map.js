// #dispatch-map: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "dispatch-map",
  build: ({ h, s, aw, D, WF, AUTHORS, SHORT, ev, markOf, svgEl, notes }) => {
    const builder = WF["workshop-builder"];
    const targets = D.dispatched;
    const X = 1050, top = 20, gap = 58, mid = top + (targets.length * gap) / 2;
    const m = [aw.arrows("gwD")];
    targets.forEach((id, i) => {
      const y = top + i * gap + 26;
      m.push(s("path", { class: "gw-spoke", style: `--i:${i}`, d: `M470 ${mid} C760 ${mid} 760 ${y} ${X - 46} ${y}` }));
    });
    m.push(aw.agent({ x: 200, y: mid, w: 250, label: "workshop-builder", cls: "on", evidence: ev("workshop-builder: gather repository state", builder.path, D.excerpts.gather, "A deterministic step counts nodes and lists workflows before the agent decides what to dispatch.", D.excerpts.gather.first) }));
    targets.forEach((id, i) => m.push(aw.pill({ x: X, y: top + i * gap + 26, w: 430, label: id, cls: AUTHORS.includes(id) ? "" : "b" })));
    const H = targets.length * gap + 40;
    const map = svgEl(1520, H, `workshop-builder can dispatch one of: ${targets.join(", ")}`, ...m);
    map.setAttribute("width", Math.round((1520 * 650) / H));
    map.setAttribute("height", 650);
    return {
      group: "conductor",
      notes: notes("The builder's dispatch list: 17 workflows, at most one per run.", "The builder decides what the fleet works on next, one workflow at a time.", "After the heartbeat."),
      el: h("section", { class: "slide gw gw-dispatch" },
        h("p", { class: "k" }, "dispatch-workflow · max: 1"),
        h("h2", {}, `Each hour it may start one of ${targets.length} workflows`),
        h("div", { class: "gw-row", style: "align-items:center" },
          map,
          h("div", { class: "gw-legend", style: "flex-direction:column;gap:14px" }, h("span", { style: "--c:var(--purple)" }, h("i"), "authors"), h("span", { style: "--c:var(--blue)" }, h("i"), "critics and helpers"))),
        h("div", { class: "meas" }, h("b", {}, "SOURCE"), h("span", {}, `safe-outputs.dispatch-workflow at ${SHORT}`), window.CracktroDeck.evidence(ev("workshop-builder: dispatch list", builder.path, D.excerpts.dispatch, "The builder may dispatch at most one of these workflows per run.", markOf(D.excerpts.dispatch, /max:/))))),
    };
  },
});
