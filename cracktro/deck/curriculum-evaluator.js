// #curriculum-evaluator: workflow card under the critics roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "curriculum-evaluator",
  build: ({ wfCard, wfNotes }) => ({ group: "critics", under: "critics", notes: wfNotes("curriculum-evaluator"), el: wfCard("curriculum-evaluator", "critics") }),
});
