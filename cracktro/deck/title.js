// #title: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "title",
  build: ({ h, D, notes }) => {
    const crew = h("div", { class: "crew", "aria-hidden": "true" }, D.workflows.map((w, i) => h("span", { style: `--i:${i}` }, w.id)));
    return {
      group: "intro",
      notes: notes("The title: a workshop maintained by its own fleet of agentic workflows.", "Sets the claim the rest of the talk measures.", "Open here; the names below are the 23 workflows."),
      el: h("section", { class: "slide gw gw-title" },
        h("p", { class: "k" }, "githubnext/gh-aw-workshop"),
        h("h1", {}, "The workshop that ", h("em", {}, "writes itself")),
        h("p", { class: "lede" }, `A course about GitHub Agentic Workflows, kept current by ${D.workflows.length} of them.`),
        crew),
    };
  },
});
