// #workshop-author: workflow card under the authors roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workshop-author",
  build: ({ wfCard, wfNotes }) => ({ group: "authors", under: "authors", notes: wfNotes("workshop-author"), el: wfCard("workshop-author", "authors") }),
});
