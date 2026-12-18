// #merge-funnel: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "merge-funnel",
  build: ({ h, WF, AUTHORS, WINDOW, fmt, totals, bar, steps, notes }) => {
    const list = AUTHORS.map(id => WF[id]).filter(w => w.prs && w.prs.opened).sort((a, b) => b.prs.opened - a.prs.opened);
    const max = Math.max(...list.map(w => w.prs.opened));
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "Proposals, not commits"),
      h("h2", {}, `${fmt(totals.prs)} pull requests proposed, ${fmt(totals.merged)} merged`),
      h("div", { class: "gw-row" },
        h("div", { class: "gw-stat", "data-at": 0 }, h("b", {}, fmt(totals.prs)), h("span", {}, "opened by workflows")),
        h("div", { class: "gw-stat", "data-at": 1 }, h("b", { class: "ok" }, fmt(totals.merged)), h("span", {}, "merged by a person")),
        h("div", { class: "gw-stat", "data-at": 2 }, h("b", { class: "muted" }, fmt(totals.prClosed - totals.merged)), h("span", {}, "closed unmerged, mostly by expiry"))),
      h("div", { class: "gw-bars", "data-at": 1 }, list.map(w => bar(w.id, [[w.prs.merged, "var(--ok)"], [w.prs.opened - w.prs.merged, "#30363d"]], w.prs.opened, max, `${w.prs.merged} / ${w.prs.opened}`))),
      h("div", { class: "meas" }, h("b", {}, "MEASURED"), h("span", {}, `${WINDOW} · PRs whose body carries a gh-aw-workflow-id footer`), window.CracktroDeck.evidence({
        kind: "yaml",
        title: "workshop-author: drafts expire",
        file: ".github/workflows/workshop-author.md",
        first: 37,
        lines: [
          "      - \"workshop/**/*.md\"",
          "    if-no-changes: warn",
          "    expires: 1d",
        ],
        mark: [39],
        note: "Drafts close after a day, so an unreviewed idea never piles up.",
        href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-author.md?plain=1#L37-L39",
      })));
    return { group: "authors", notes: notes("How many proposals the author workflows opened and how many a person merged.", "The low merge rate is the design: drafts are cheap and expire; reviewers choose.", "After the author cards."), el, ...steps(el, 2) };
  },
});
