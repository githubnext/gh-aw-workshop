// #gaps: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "gaps",
  build: ({ h, D, clip, firstSentence, aboutText, runMeas, steps, notes }) => {
    const gaps = D.workflows.filter(w => w.runs && w.runs.total && w.runs.failure >= w.runs.success).sort((a, b) => b.runs.failure - a.runs.failure);
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "What is not working"),
      h("h2", {}, `${gaps.length} workflows failed more often than they succeeded`),
      h("div", { class: "gw-gaps" }, gaps.map((w, i) => h("div", { class: "gw-tile weak", "data-at": 1 + Math.floor(i / 3) },
        h("b", {}, w.id), h("span", {}, clip(firstSentence(aboutText(w)), 80)),
        h("div", { class: "r mono" }, h("span", {}, `${w.runs.success} ok`), h("em", {}, `${w.runs.failure} of ${w.runs.total} failed`))))),
      h("p", { class: "lede", "data-at": 1 + Math.ceil(gaps.length / 3) }, "Each failed run leaves logs; gh aw audit and gh aw logs are where the next fix starts."),
      runMeas());
    return { group: "fleet", notes: notes("The workflows that mostly fail, from the same measurement.", "Credibility: show the failures next to the successes.", "Last fleet slide before the finale."), el, ...steps(el, 1 + Math.ceil(gaps.length / 3)) };
  },
});
