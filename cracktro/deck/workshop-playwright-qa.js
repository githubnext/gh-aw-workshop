// #workshop-playwright-qa: workflow card under the critics roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workshop-playwright-qa",
  build: ({ wfCard, wfNotes }) => ({ group: "critics", under: "critics", notes: wfNotes("workshop-playwright-qa"), el: wfCard("workshop-playwright-qa", "critics") }),
});
