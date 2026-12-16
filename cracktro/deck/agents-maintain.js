// #agents-maintain: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "agents-maintain",
  build: ({ aw, notes }) => aw.concept({
    id: "agents-maintain",
    group: "idea",
    kicker: "The idea",
    problem: "One maintainer cannot keep a fast-moving course current by hand.",
    answer: ["Agents propose the edits.", "People review what they propose."],
    visual: aw.tiles({ n: 7, glyphs: ["pr", "issue", "comment", "check", "calendar", "md", "yml"], rand: aw.rand(0x6a77) }),
    notes: notes("The thesis: agents maintain the workshop; people stay the reviewers.", "Frames every workflow that follows as a proposal, never a direct write.", "Between the context and the mechanics."),
  }),
});
