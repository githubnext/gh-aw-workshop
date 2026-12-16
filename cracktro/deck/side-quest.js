// #side-quest: workflow card under the authors roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "side-quest",
  build: ({ wfCard, wfNotes }) => ({ group: "authors", under: "authors", notes: wfNotes("side-quest"), el: wfCard("side-quest", "authors") }),
});
