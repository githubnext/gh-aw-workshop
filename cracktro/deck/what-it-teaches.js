// #what-it-teaches: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "what-it-teaches",
  build: ({ h, D, fmt, SHORT, meas, notes }) => ({
    group: "context",
    notes: notes(`The course: ${D.nodes.total} Markdown nodes, ${D.nodes.core} core steps and ${D.nodes.side} side quests.`, "The audience needs to know what is being maintained.", "First slide of the context band."),
    el: h("section", { class: "slide gw" },
      h("p", { class: "k" }, "What it teaches"),
      h("h2", {}, "From zero to a scheduled agent in your own repository"),
      h("div", { class: "gw-row" },
        h("div", { class: "gw-stat" }, h("b", { class: "gw-big" }, fmt(D.nodes.total)), h("span", {}, "workshop nodes")),
        h("div", { class: "gw-box", style: "flex:1" },
          h("h3", {}, `${D.nodes.core} core steps · ${D.nodes.side} side quests`),
          h("p", {}, "Learners pick a route through the graph; every route ends with a workflow running on a schedule."))),
      h("div", { class: "gw-route" }, ["prerequisites", "first workflow", "safe outputs", "tools", "schedule"].flatMap((s, i) => [i ? h("i", {}, "→") : null, h("span", { class: i === 4 ? "end" : "" }, s)])),
      meas(`git ls-tree workshop/ at ${SHORT} · README excluded · side quests are side-quest-*.md`)),
  }),
});
