// #critics-roster: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "critics-roster",
  build: ({ WF, CRITICS, fmt, roster, rosterNotes }) => {
    const list = CRITICS.map(id => WF[id]);
    const [title, sub] = ["The critics", "Workflows that read the course and file issues. They never edit a file."];
    return {
      group: "critics",
      key: "critics",
      notes: rosterNotes(title, sub, list),
      el: roster(title, sub, list, w => `${fmt(w.issues ? w.issues.opened : 0)} issues`, w => w.runs && w.runs.failure > w.runs.success, 4),
    };
  },
});
