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

  // A scene slide from a <!-- cracktro:scene --> directive in the step (content.js resolved it with GhawDirectives):
  // the kinetic scene mounted under a course-style heading. `place` sets `opts`: { under } hangs it in the host's
  // column, { key } heads that column when it replaces the host. Returns its id, or null when it cannot register.
  // Workshop fences often hold one-line prose prompts, so scene code lines soft-wrap instead of clipping.
  // Kinetic's own text styles run 17–24px; they, the kicker and the footer are lifted to the deck's projector floor.
  // At that floor a node's mono subtitle passes the 460px node cap at about 24 characters, so node text wraps.
  const sceneCss = `.gw-scene { padding-bottom: 72px; gap: 22px; }
    .gw-scene h2 { font-size: 60px; }
    .gw-scene .gw-stage { position: relative; flex: 1; min-height: 0; }
    .gw-scene .kn-panel:is(.kn-code, .kn-text, .kn-trace) { max-height: max-content; }
    .gw-scene :is(.kn-code, .kn-text, .kn-trace) .kn-view { flex: 1 1 auto; }
    .gw-scene .kn-code .kn-l { white-space: pre-wrap; overflow-wrap: anywhere; }
    .gw-scene .kn-code .kn-t { display: inline; }
    .gw-scene :is(.kn-title, .kn-code .kn-list, .kn-trace .kn-list, .kn-label, .kn-note, .kn-packet, .kn-node small, .k, .meas) { font-size: var(--gw-min-text); }
    .gw-scene .kn-node { width: max-content; max-width: 460px; font-size: 32px; white-space: normal; text-wrap: balance; }
    .gw-scene .kn-note { max-width: 560px; }
    .gw-scene .meas { margin-top: 0; }`;
  const sceneSlide = (scene, { group, part, step, index, total, url }, opts) => {
    try {
      window.CracktroDeck.slide({
        id: scene.id,
        css: sceneCss,
        build: ({ h, notes }) => {
          const label = /^[A-Z]/.test(step.n) ? step.n : `Step ${step.n}`;
          const sc = window.CracktroKinetic.scene({ label: scene.title, ...scene.config });
          const stage = h("div", { class: "gw-stage" });
          sc.mount(stage);
          const n = scene.notes || {};
          return {
            group,
            ...opts,
            notes: notes(
              n.summary || `${label}: ${step.title}. ${scene.title}.`,
              n.say || "Step through the scene; each press shows one change.",
              n.cue || `Step ${index} of ${total}; the scene is read from a cracktro:scene directive in workshop/${step.file}.`),
            reading: sc.reading(),
            el: h("section", { class: "slide gw gw-scene" },
              h("p", { class: "k" }, scene.kicker || `${part.label} · ${label} · ${index}/${total}`),
              h("h2", {}, scene.title),
              stage,
              h("p", { class: "meas" }, h("b", {}, "LIVE"), h("a", { href: stepUrl(step.file, url), target: "_blank", rel: "noopener" }, `scene from workshop/${step.file}`))),
            ...sc.slide(),
          };
        },
      });
      return scene.id;
    } catch (err) {
      console.warn(`[cracktro directives] workshop/${step.file}: scene "${scene.id}" not added: ${err.message}`);
      return null;
    }
  };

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
        const host = id(step.file);
        const scenes = step.scenes || [];
        const replacer = scenes.find(s => s.place === "replace");
        const kids = scenes.filter(s => s.place === "under");
        const after = scenes.filter(s => s.place === "after" || (s.place === "replace" && s !== replacer));
        const ctx = { group, part, step, index, total, url: course.url };
        const extra = after.filter(s => s.place === "replace");
        if (extra.length) console.warn(`[cracktro directives] workshop/${step.file}: only one scene can replace ${host}; ${extra.map(s => s.id).join(", ")} placed after it`);
        const key = kids.length ? host : undefined;
        const head = replacer ? sceneSlide(replacer, ctx, { key }) : null;
        ids.push(head || host);
        ids.push(...[...kids.map(s => sceneSlide(s, ctx, { under: host })), ...after.map(s => sceneSlide(s, ctx, {}))].filter(Boolean));
        if (head) continue;
        window.CracktroDeck.slide({
          id: host,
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
              ...(key ? { key } : {}),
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
