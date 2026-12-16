// #docs-linker: workflow card under the authors roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "docs-linker",
  build: ({ wfCard, wfNotes }) => ({ group: "authors", under: "authors", notes: wfNotes("docs-linker"), el: wfCard("docs-linker", "authors") }),
});
