// #one-at-a-time: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "one-at-a-time",
  build: ({ h, D, SHORT, notes }) => {
    const skip = D.workflows.filter(w => w.skipIfMatch);
    return {
      group: "flow",
      notes: notes(`${skip.length} workflows skip their run while their previous proposal is still open.`, "This keeps reviewers from drowning in duplicate pull requests.", "After the compile slide."),
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, "One proposal at a time"),
        h("h2", {}, `${skip.length} workflows wait while their last proposal is open`),
        h("div", { class: "gw-q" }, skip.map(w => h("div", { class: w.id === "workshop-author" ? "hot" : "" }, h("span", {}, w.id), h("span", {}, w.skipIfMatch)))),
        h("div", { class: "meas" }, h("b", {}, "SOURCE"), h("span", {}, `on: skip-if-match at ${SHORT}`), window.CracktroDeck.evidence({
          kind: "yaml",
          title: "workshop-author: skip-if-match",
          file: ".github/workflows/workshop-author.md",
          first: 10,
          lines: [
            "        required: false",
            "        type: string",
            "  skip-if-match: \"is:pr is:open label:workshop\"",
          ],
          mark: [12],
          note: "The run is skipped while a PR labelled workshop is open.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-author.md?plain=1#L10-L12",
        }))),
    };
  },
});
