// #one-run: see slides.md for its summary and captions.
window.CracktroDeck.slide({
  id: "one-run",
  build: ({ h, aw, WF, SHORT, svgEl, meas, steps, notes }) => {
    const a = WF["workshop-author"];
    const y = 120;
    const m = [
      aw.arrows("gwR"),
      aw.box({
        id: "r-trig", x: 90, y, icon: "calendar", cls: "gw-at1",
        evidence: {
          kind: "yaml",
          title: "workshop-author: trigger",
          file: ".github/workflows/workshop-author.md",
          first: 4,
          lines: [
            "on:",
            "  schedule: every 6 hours",
            "  workflow_dispatch:",
            "    inputs:",
            "      focus:",
            "        description: \"Optional: topic hint for the next step (e.g. 'codespace path', 'prerequisites'), or 'status' to list workshop progress\"",
            "        required: false",
            "        type: string",
            "  skip-if-match: \"is:pr is:open label:workshop\"",
          ],
          mark: [5, 12],
          note: "Every 6 hours, unless an open workshop PR is already waiting for review.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-author.md?plain=1#L4-L12",
        },
      }),
      aw.wire({ d: `M145 ${y} L330 ${y}`, color: "b", prefix: "gwR" }),
      aw.agent({
        id: "r-agent", x: 390, y, w: 210, label: "read-only", cls: "gw-at2",
        evidence: {
          kind: "markdown",
          title: "workshop-author: one node per run",
          file: ".github/workflows/workshop-author.md",
          first: 83,
          lines: [
            "# Workshop Author",
            "",
            "You are an expert workshop author and instructional designer specialising in developer education. Your mission is to **add exactly one new node per execution** — never more — to a hands-on workshop called **\"Learning GitHub Agentic Workflows\"**.",
          ],
          mark: [85],
          note: "The prompt limits each run to a single new workshop node.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-author.md?plain=1#L83-L85",
        },
      }),
      aw.wire({ d: `M640 ${y} L790 ${y}`, color: "p", prefix: "gwR" }),
      aw.box({ id: "r-threat", x: 850, y, icon: "shieldCheck", cls: "gw-at3", tooltip: { title: "Threat detection", text: "A separate job checks the agent's proposed outputs before anything is written." } }),
      aw.wire({ d: `M905 ${y} L1090 ${y}`, color: "p", prefix: "gwR" }),
      aw.box({
        id: "r-pr", x: 1150, y, icon: "pr", cls: "gw-at4",
        evidence: {
          kind: "yaml",
          title: "workshop-author: safe output",
          file: ".github/workflows/workshop-author.md",
          first: 30,
          lines: [
            "      policy: request-review",
            "      exclude:",
            "        - \"README.md\"",
            "    allowed-files:",
            "      - \"README.md\"",
            "      - \"readme.md\"",
            "      - \"workshop/*.md\"",
            "      - \"workshop/**/*.md\"",
            "    if-no-changes: warn",
            "    expires: 1d",
          ],
          mark: [36, 39],
          note: "The safe output limits changes to workshop Markdown and expires in one day.",
          href: "https://github.com/githubnext/gh-aw-workshop/blob/1f4a5b34f8a94cf3921df1ddebd55c4754c251b8/.github/workflows/workshop-author.md?plain=1#L30-L39",
        },
      }),
      aw.wire({ d: `M1205 ${y} L1390 ${y}`, color: "b", prefix: "gwR" }),
      aw.maintainer({ x: 1450, y, w: 190, label: "Maintainer", cls: "gw-at5" }),
    ];
    const el = h("section", { class: "slide gw" },
      h("p", { class: "k" }, "workshop-author, one run"),
      h("h2", {}, "Trigger → agent → guardrails → proposal → person"),
      svgEl(1660, 240, "workshop-author: schedule, read-only agent, threat detection, draft pull request, maintainer review", ...m),
      h("div", { class: "gw-flow-cap" },
        h("div", { "data-at": 1 }, h("b", {}, "Schedule"), a.schedule, " · skipped while a workshop PR is open"),
        h("div", { "data-at": 2 }, h("b", {}, "Agent"), "Reads the repo with read-only permissions; adds exactly one node"),
        h("div", { "data-at": 3 }, h("b", {}, "Threat detection"), "Checks the proposed outputs first"),
        h("div", { "data-at": 4 }, h("b", {}, "Safe output"), "Draft PR, workshop/*.md only, expires in 1 day"),
        h("div", { "data-at": 5 }, h("b", {}, "Person"), "A maintainer merges or lets it expire")),
      meas(`.github/workflows/workshop-author.md at ${SHORT} · click a node for its source lines`));
    return { group: "flow", notes: notes("One workshop-author run, step by step, with the source behind each node.", "Every workflow in the fleet follows this shape.", "Step through; open a node's evidence if asked."), el, ...steps(el, 5) };
  },
});
