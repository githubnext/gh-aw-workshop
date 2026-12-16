// #authors-roster: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "authors-roster",
  build: ({ WF, AUTHORS, fmt, roster, rosterNotes }) => {
    const list = AUTHORS.map(id => WF[id]);
    const [title, sub] = ["The authors", "Workflows that open draft pull requests. Nothing lands without a person merging it."];
    return {
      group: "authors",
      key: "authors",
      notes: rosterNotes(title, sub, list),
      el: roster(title, sub, list, w => `${w.prs ? w.prs.opened : 0} PRs`, w => w.runs && w.runs.failure > w.runs.success, 5, "", 52),
    };
  },
});
