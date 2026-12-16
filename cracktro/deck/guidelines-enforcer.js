// #guidelines-enforcer: workflow card under the ask roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "guidelines-enforcer",
  build: ({ wfCard, wfNotes }) => ({ group: "ask", under: "ask", notes: wfNotes("guidelines-enforcer"), el: wfCard("guidelines-enforcer", "ask") }),
});
