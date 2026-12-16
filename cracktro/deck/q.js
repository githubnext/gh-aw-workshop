// #q: workflow card under the ask roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "q",
  build: ({ wfCard, wfNotes }) => ({ group: "ask", under: "ask", notes: wfNotes("q"), el: wfCard("q", "ask") }),
});
