// #issue-ledger: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "issue-ledger",
  build: ({ h, D, WINDOW, fmt, totals, bar, meas, notes }) => {
    const list = D.workflows.filter(w => w.issues && w.issues.opened).sort((a, b) => b.issues.opened - a.issues.opened);
    const max = Math.max(...list.map(w => w.issues.opened));
    return {
      group: "critics",
      notes: notes("Issues opened by each workflow in the window, and how many have closed.", "Critics create a lot of signal; most of it is triaged or expires quickly.", "Close of the critics band."),
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, "The issue ledger"),
        h("h2", {}, `${fmt(totals.issues)} issues filed, ${fmt(totals.issuesClosed)} closed`),
        h("div", { class: "gw-legend" }, h("span", { style: "--c:var(--ok)" }, h("i"), "closed"), h("span", { style: "--c:var(--amber)" }, h("i"), "still open")),
        h("div", { class: "gw-bars" }, list.map(w => bar(w.id, [[w.issues.closed, "var(--ok)"], [w.issues.opened - w.issues.closed, "var(--amber)"]], w.issues.opened, max, `${w.issues.closed} / ${fmt(w.issues.opened)}`))),
        meas(`${WINDOW} · issues whose body carries a gh-aw-workflow-id footer; state at ${D.snapshot}`)),
    };
  },
});
