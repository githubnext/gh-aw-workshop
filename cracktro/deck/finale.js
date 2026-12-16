// #finale: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "finale",
  build: ({ h, WINDOW, SHORT, meas, notes }) => ({
    group: "finale",
    notes: notes("Where to take the workshop and read the docs.", "End with one action: start the course.", "Close the talk."),
    el: h("section", { class: "slide gw gw-finale" },
      h("p", { class: "k" }, "Your turn"),
      h("h1", {}, "Take the workshop. Then let it take care of itself."),
      h("div", { class: "links" },
        h("a", { href: "https://gh.io/gh-aw-workshop", target: "_blank", rel: "noopener" }, "gh.io/gh-aw-workshop"),
        h("a", { href: "https://github.github.com/gh-aw/", target: "_blank", rel: "noopener" }, "github.github.com/gh-aw")),
      meas(`numbers in this deck: ${WINDOW}, workflows at ${SHORT}; refresh with cracktro/refresh/`)),
  }),
});
