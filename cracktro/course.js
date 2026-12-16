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
    items.slice(0, max).map(t => h("li", {}, inline(h, clip(t, 88)))),
    items.length > max ? h("li", { class: "more" }, `+${items.length - max} more`) : null);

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
              step.sections.length ? h("div", { class: "gw-box" }, h("h3", {}, "You work through"), list(h, clip, step.sections, 5)) : null,
              step.checkpoint.length ? h("div", { class: "gw-box" }, h("h3", {}, "Checkpoint"), list(h, clip, step.checkpoint, 5)) : null,
            ].filter(Boolean);
            return {
              group,
              notes: notes(
                `${part.label} (${part.title}), ${label}: ${step.title}.${step.tagline ? " " + step.tagline : ""}`,
                lede ? clip(lede, 240) : "One step of the course, read live from its Markdown.",
                `Step ${index} of ${total}; the checkpoint is what a learner has when the step is done.`),
              el: h("section", { class: "slide gw gw-course" },
                h("p", { class: "k" }, `${part.label} · ${label} · ${index}/${total}`),
                h("h2", {}, step.title),
                lede ? h("p", { class: "lede" }, inline(h, clip(lede, 230))) : null,
                boxes.length ? h("div", { class: "gw-row gw-steprow" }, boxes) : null,
                h("p", { class: "meas" }, h("b", {}, "LIVE"), h("span", {}, `read at load time from workshop/${step.file}`))),
            };
          },
        });
      }
    });
    return ids;
  };

  window.GhawCourse = { register };
})();
