// #one-at-a-time: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "one-at-a-time",
  build: ({ h, D, WF, SHORT, ev, markOf, notes }) => {
    const a = WF["workshop-author"];
    const skip = D.workflows.filter(w => w.skipIfMatch);
    return {
      group: "flow",
      notes: notes(`${skip.length} workflows skip their run while their previous proposal is still open.`, "This keeps reviewers from drowning in duplicate pull requests.", "After the compile slide."),
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, "One proposal at a time"),
        h("h2", {}, `${skip.length} workflows wait while their last proposal is open`),
        h("div", { class: "gw-q" }, skip.map(w => h("div", { class: w.id === "workshop-author" ? "hot" : "" }, h("span", {}, w.id), h("span", {}, w.skipIfMatch)))),
        h("div", { class: "meas" }, h("b", {}, "SOURCE"), h("span", {}, `on: skip-if-match at ${SHORT}`), window.CracktroDeck.evidence(ev("workshop-author: skip-if-match", a.path, a.on, "The run is skipped while a PR labelled workshop is open.", markOf(a.on, /skip-if-match/))))),
    };
  },
});
