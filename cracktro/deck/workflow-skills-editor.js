// #workflow-skills-editor: workflow card under the authors roster; content comes from fleet-data.js via kit.wfCard.
window.CracktroDeck.slide({
  id: "workflow-skills-editor",
  build: ({ wfCard, wfNotes }) => ({ group: "authors", under: "authors", notes: wfNotes("workflow-skills-editor"), el: wfCard("workflow-skills-editor", "authors") }),
});
