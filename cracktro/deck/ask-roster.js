// #ask-roster: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "ask-roster",
  build: ({ WF, ASK, fmt, roster, rosterNotes }) => {
    const list = ASK.map(id => WF[id]);
    const [title, sub] = ["On request", "A chat assistant, a pull request reviewer, a guideline gate and a release writer."];
    return {
      group: "ask",
      key: "ask",
      notes: rosterNotes(title, sub, list),
      el: roster(title, sub, list, w => `${fmt(w.runs ? w.runs.total : 0)} runs`, w => w.runs && w.runs.failure > w.runs.success, 4, "gw-ask"),
    };
  },
});
