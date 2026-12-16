// #workshop-sync-check: workflow card under the critics roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workshop-sync-check",
  build: ({ wfCard, wfNotes }) => ({ group: "critics", under: "critics", notes: wfNotes("workshop-sync-check"), el: wfCard("workshop-sync-check", "critics") }),
});
