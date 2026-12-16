// #workshop-ui-screenshots: workflow card under the authors roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workshop-ui-screenshots",
  build: ({ wfCard, wfNotes }) => ({ group: "authors", under: "authors", notes: wfNotes("workshop-ui-screenshots"), el: wfCard("workshop-ui-screenshots", "authors") }),
});
