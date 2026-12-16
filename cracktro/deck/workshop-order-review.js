// #workshop-order-review: workflow card under the critics roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workshop-order-review",
  build: ({ wfCard, wfNotes }) => ({ group: "critics", under: "critics", notes: wfNotes("workshop-order-review"), el: wfCard("workshop-order-review", "critics") }),
});
