// #workshop-student-simulator: workflow card under the critics roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workshop-student-simulator",
  build: ({ wfCard, wfNotes }) => ({ group: "critics", under: "critics", notes: wfNotes("workshop-student-simulator"), el: wfCard("workshop-student-simulator", "critics") }),
});
