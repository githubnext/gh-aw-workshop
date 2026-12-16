// #security-side-quest: workflow card under the authors roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "security-side-quest",
  build: ({ wfCard, wfNotes }) => ({ group: "authors", under: "authors", notes: wfNotes("security-side-quest"), el: wfCard("security-side-quest", "authors") }),
});
