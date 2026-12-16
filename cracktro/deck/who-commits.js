// #who-commits: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "who-commits",
  build: ({ h, aw, D, fmt, pct, SHORT, reduced, meas, notes }) => {
    const act = aw.activity({ start: D.commits.start, counts: D.commits.perDay, cell: 30, gap: 6, caption: "Commits to main per day", unit: "commits" });
    const people = D.commits.total - D.commits.agents;
    const total = D.commits.perDay.length;
    let t0 = null;
    return {
      group: "context",
      notes: notes("Commits to main per day since the repository started, and how many name an agent as git author.", "Shows the agents doing the bulk of the writing, with people reviewing.", "Let the grid fill, then make the point."),
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, "Who commits"),
        h("h2", {}, `${fmt(D.commits.agents)} of ${fmt(D.commits.total)} commits have an agent as author`),
        h("div", { class: "gw-act" }, act.el,
          h("div", { class: "gw-tiers" },
            h("div", { class: "gw-stat" }, h("b", { class: "ok" }, `${pct(D.commits.agents, D.commits.total)}%`), h("span", {}, "Copilot and GitHub Actions bots")),
            h("div", { class: "gw-stat" }, h("b", {}, fmt(people)), h("span", {}, "commits by people")))),
        meas(`git log at ${SHORT} · ${D.commits.start} → ${D.commits.end} · by git author name; people still review and merge`)),
      enter() { t0 = null; act.show(reduced() ? null : D.commits.start); },
      tick(t) {
        if (reduced()) return;
        if (t0 == null) t0 = t;
        const k = Math.min(total, Math.floor((t - t0) / 18));
        act.show(Date.parse(D.commits.start) + k * 864e5);
      },
      still() { act.show(null); },
    };
  },
});
