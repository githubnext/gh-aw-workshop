// #course: slide generator (not a deck/ module). GhawCourse.register(course) registers one slide per core workshop
// step and returns their ids; content.js calls it from the CracktroDeck.load parse callback with the course it read
// from workshop/README.md (curriculum tables) and each step's Markdown. Editing a step in workshop/ changes its slide
// on the next load; no deck file needs to change.
(() => {
  const id = file => "course-" + file.replace(/\.md$/, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-");

  // Inline Markdown already reduced to plain text by the loader; backticks become <code>.
  const balance = t => ((t.match(/`/g) || []).length % 2 ? t.replace(/`(?=[^`]*$)/, "") : t);
  const inline = (h, t) => balance(t).split(/`([^`]+)`/).map((part, i) => (i % 2 ? h("code", {}, part) : part)).filter(Boolean);
  const list = (h, clip, items, max) => h("ul", { class: "gw-steplist" },
    items.slice(0, max).map(t => h("li", {}, inline(h, clip(t, 72)))),
    items.length > max ? h("li", { class: "more" }, `+${items.length - max} more`) : null);
  // The footer links to the step on the live workshop site (one page, one #<file> section per step), resolved from the
  // deck's canonical URL so a local preview links there too; without one it falls back to the Markdown it read.
  const site = document.querySelector('link[rel="canonical"]')?.href;
  const stepUrl = (file, base) => (site ? new URL(`../#${file.replace(/\.md$/, "")}`, site) : new URL(file, base)).href;

  const register = course => {
    const total = course.parts.reduce((n, p) => n + p.steps.length, 0);
    if (!total) {
      window.CracktroDeck.slide({
        id: "course",
        build: ({ h, notes }) => ({
          group: "part1",
          notes: notes("The course could not be read from workshop/.", "The deck renders the course live from the workshop Markdown.", "Serve the repository root (or dist/) so ../workshop/ resolves."),
          el: h("section", { class: "slide gw" },
            h("p", { class: "k" }, "The course"),
            h("h2", {}, "The course did not load"),
            h("p", { class: "lede" }, "The deck reads ../workshop/README.md and each step at load time. Serve the repository root over HTTP and reload.")),
        }),
      });
      return ["course"];
    }

    const ids = [];
    let at = 0;
    course.parts.forEach((part, p) => {
      const group = `part${p + 1}`;
      for (const step of part.steps) {
        at += 1;
        const index = at;
        ids.push(id(step.file));
        window.CracktroDeck.slide({
          id: id(step.file),
          build: ({ h, clip, notes }) => {
            const label = /^[A-Z]/.test(step.n) ? step.n : `Step ${step.n}`;
            const lede = step.lede && !/:$/.test(step.lede) ? step.lede : step.tagline || step.lede;
            const boxes = [
              step.sections.length ? h("div", { class: "gw-box" }, h("h3", {}, "You work through"), list(h, clip, step.sections, 4)) : null,
              step.checkpoint.length ? h("div", { class: "gw-box" }, h("h3", {}, "Checkpoint"), list(h, clip, step.checkpoint, 4)) : null,
            ].filter(Boolean);
            // Sparse steps get their own layout: no boxes centres a larger lede, one box sits beside the lede.
            const shape = ["gw-solo", "gw-pair", ""][boxes.length];
            const ledeEl = lede ? h("p", { class: "lede" }, inline(h, clip(lede, boxes.length === 2 ? 180 : 320))) : null;
            return {
              group,
              notes: notes(
                `${part.label} (${part.title}), ${label}: ${step.title}.${step.tagline ? " " + step.tagline : ""}`,
                lede ? clip(lede, 240) : "One step of the course, read live from its Markdown.",
                `Step ${index} of ${total}; the checkpoint is what a learner has when the step is done.`),
              el: h("section", { class: `slide gw gw-course ${shape}`.trim() },
                h("p", { class: "k" }, `${part.label} · ${label} · ${index}/${total}`),
                h("h2", {}, step.title),
                boxes.length === 1 ? h("div", { class: "gw-row gw-steprow" }, ledeEl, boxes) : ledeEl,
                boxes.length === 2 ? h("div", { class: "gw-row gw-steprow" }, boxes) : null,
                h("p", { class: "meas" }, h("b", {}, "LIVE"), h("a", { href: stepUrl(step.file, course.url), target: "_blank", rel: "noopener" }, `read at load time from workshop/${step.file}`))),
            };
          },
        });
      }
    });
    return ids;
  };

  window.GhawCourse = { register };
})();
