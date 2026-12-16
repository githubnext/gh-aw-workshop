// #stale-by-default: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "stale-by-default",
  build: ({ h, steps, notes }) => {
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "The problem"),
      h("h2", {}, "A course about a moving target goes stale"),
      h("div", { class: "gw-cards" },
        [["The tool moves", "gh-aw keeps shipping; a step written last month can already be out of date."],
          ["Links and screens rot", "Docs pages move and screenshots stop matching the product."],
          ["Order breaks", "A new step can assume something the learner has not met yet."],
          ["Learners get lost", "Nobody hears about the confusing step until someone gives up."]]
          .map(([t, p], i) => h("div", { class: "gw-box", "data-at": i + 1 }, h("h3", {}, t), h("p", {}, p)))));
    return { group: "context", notes: notes("Four ways a course decays without a maintainer.", "Each one is a job a workflow in this repo now does.", "Step through the four cards."), el, ...steps(el, 4) };
  },
});
