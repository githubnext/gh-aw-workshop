// #guardrails: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "guardrails",
  build: ({ h, D, meas, SHORT, steps, notes }) => {
    const writes = new Set(D.workflows.flatMap(w => w.writes));
    const outCount = {};
    D.workflows.forEach(w => w.outputs.forEach(o => (outCount[o] = (outCount[o] || 0) + 1)));
    const withNet = D.workflows.filter(w => w.network.length).length;
    const expiring = D.workflows.filter(w => w.expires.length).length;
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "Guardrails, fleet-wide"),
      h("h2", {}, "The agents read; declared outputs write"),
      h("div", { class: "gw-cards" },
        h("div", { class: "gw-box", "data-at": 1 }, h("h3", {}, `${D.workflows.length} of ${D.workflows.length} agent jobs`), h("p", {}, `request only ${[...writes].join(", ")} write permission; repository writes go through safe outputs.`)),
        h("div", { class: "gw-box", "data-at": 2 }, h("h3", {}, "Safe outputs in use"), h("div", { class: "gw-chips" }, Object.entries(outCount).sort((a, b) => b[1] - a[1]).map(([o, n]) => h("span", {}, `${o} ×${n}`)))),
        h("div", { class: "gw-box", "data-at": 3 }, h("h3", {}, `${withNet} with a network allowlist`), h("p", {}, "The agent sandbox only reaches the domains each workflow lists.")),
        h("div", { class: "gw-box", "data-at": 4 }, h("h3", {}, `${expiring} with expiring outputs`), h("p", {}, "Issues and draft PRs close themselves when nobody acts on them."))),
      meas(`frontmatter of ${D.workflows.length} workflows at ${SHORT}`));
    return { group: "fleet", notes: notes("The guardrails every workflow shares: read-only agents, declared outputs, allowlists and expiry.", "This is why maintainers can let 23 agents run unattended.", "First slide of the fleet band."), el, ...steps(el, 4) };
  },
});
