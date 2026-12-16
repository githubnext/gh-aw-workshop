// Content parsers for CracktroDeck.load (deck.js). The engine fetches slides.md and workshop/README.md; parse() here
// owns both formats and returns the slides.md order of the registered deck/<id>.js modules. Band headers (Summary
// "Band header (...)") come from the bands config in deck.js and have no module. A slides.md entry whose module did
// not load is still shown: parse registers a plain slide from its title, summary and captions, so the talk always
// matches slides.md. The {#course} entry stands for one slide per core workshop step: parse reads each step's Markdown
// and course.js registers the slides. Content is data only; slide code comes from deck/<id>.js and course.js.
(() => {
  const parseSlides = md => {
    const slides = [];
    let cur = null, section = "";
    for (const line of md.split(/\r?\n/)) {
      const head = line.match(/^###\s+(.+?)\s*\{#([a-z0-9-]+)\}\s*$/);
      if (head) {
        cur = { title: head[1], id: head[2], summary: "", captions: [] };
        slides.push(cur);
        section = "";
        continue;
      }
      if (!cur) continue;
      const sub = line.match(/^####\s+(.+?)\s*$/);
      if (sub) { section = sub[1].toLowerCase(); continue; }
      const text = line.trim();
      if (!text) continue;
      if (section === "summary") cur.summary += (cur.summary ? " " : "") + text;
      else if (section === "captions" && text.startsWith("- ")) cur.captions.push(text.slice(2));
    }
    return slides.filter(s => !/^Band header \(/.test(s.summary));
  };

  // A stand-in for a slide whose module could not load, built from its slides.md entry.
  const fallback = slide => window.CracktroDeck.slide({
    id: slide.id,
    build: ({ h }) => ({
      notes: `What: ${slide.summary}\nWhy: deck/${slide.id}.js did not load; showing its slides.md entry.\nWhen: as listed in slides.md.`,
      el: h("section", { class: "slide gw" },
        h("p", { class: "k" }, slide.id),
        h("h2", {}, slide.title),
        h("p", { class: "lede" }, slide.summary),
        slide.captions.length ? h("ul", {}, slide.captions.map(c => h("li", {}, c))) : null),
    }),
  });

  // Course content: the curriculum tables in workshop/README.md list the core steps by part; each step's Markdown
  // gives its title, tagline, lede, section outline and checkpoint. course.js turns them into slides.
  const plain = t => t.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/:[a-z0-9_+-]+:/g, "").replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();
  const parseCurriculum = md => {
    const parts = [];
    let part = null;
    for (const line of md.split(/\r?\n/)) {
      const head = line.match(/^##\s+(.+?)\s*$/);
      if (head) {
        const m = head[1].match(/^Curriculum\s+[—-]\s+(Part\s+\d+):\s*(.+)$/);
        part = m ? { label: m[1], title: m[2], steps: [] } : null;
        if (part) parts.push(part);
        continue;
      }
      const row = part && line.match(/^\|\s*([^|]+?)\s*\|\s*\[(.+?)\]\(([^)#]+\.md)\)\s*\|/);
      if (row) part.steps.push({ n: row[1], title: row[2], file: row[3] });
    }
    return parts;
  };
  const parseStep = md => {
    const text = md.replace(/<!--[\s\S]*?-->/g, "").replace(/<picture>[\s\S]*?<\/picture>/g, "")
      .replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, "").replace(/<details>[\s\S]*?<\/details>/g, "");
    const out = { title: "", tagline: "", lede: "", sections: [], checkpoint: [] };
    let section = "", para = [];
    const flush = () => {
      const t = plain(para.join(" "));
      para = [];
      if (!t) return;
      if (!out.tagline && !section && /^_.+_$/.test(t)) out.tagline = t.replace(/^_|_$/g, "");
      else if (!out.lede && section !== "checkpoint" && section !== "before") out.lede = t;
    };
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      const h1 = line.match(/^#\s+(.+)$/), h2 = line.match(/^##\s+(.+)$/);
      if (h1 && !out.title) { flush(); out.title = plain(h1[1]); continue; }
      if (h2) {
        flush();
        const name = plain(h2[1]);
        section = /checkpoint/i.test(name) ? "checkpoint" : /before you start/i.test(name) ? "before" : name.toLowerCase();
        if (section !== "checkpoint" && section !== "before" && !/^what you('|’)ll do$/i.test(name)) out.sections.push(name);
        continue;
      }
      if (/^#{3,}\s/.test(line)) { flush(); continue; }
      const item = line.match(/^- \[[ x]\]\s+(.+)$/i);
      if (section === "checkpoint") { if (item) out.checkpoint.push(plain(item[1])); continue; }
      if (!line || /^[>|<!]/.test(line) || /^([-*+]|\d+\.)\s/.test(line)) { flush(); continue; }
      para.push(line);
    }
    flush();
    return out;
  };
  const fetchText = url => fetch(url).then(r => { if (!r.ok) throw new Error(`${url.pathname}: HTTP ${r.status}`); return r.text(); });
  // <!-- cracktro:scene {json} --> directives in the raw step (directives.js resolves them against the page and builds
  // kinetic configs). Problems are console warnings; a directive with an error is dropped and its host slide stays.
  const readScenes = (src, file) => {
    const D = window.GhawDirectives, K = window.CracktroKinetic;
    if (!D || !src.includes("cracktro:")) return [];
    const { directives, problems } = D.checkMarkdown(src, { kinetic: K || null });
    for (const p of problems) console.warn(`[cracktro directives] workshop/${file}:${p.line}: ${p.level}: ${p.msg}`);
    if (!K) { if (directives.length) console.warn("[cracktro directives] kinetic.js did not load; scenes skipped"); return []; }
    const bad = new Set(problems.filter(p => p.level === "error").map(p => p.line));
    return directives.filter(d => d.config && !bad.has(d.line));
  };
  // Reads every core step listed in the README; a step that fails to load keeps its curriculum title only.
  const readCourse = (readme, workshop) => Promise.all(parseCurriculum(readme).map(part => Promise.all(part.steps.map(step =>
    fetchText(new URL(step.file, workshop))
      .then(src => ({ ...step, ...parseStep(src), title: step.title, scenes: readScenes(src, step.file) }))
      .catch(err => { console.warn("[cracktro content]", err.message); return { ...step, tagline: "", lede: "", sections: [], checkpoint: [], scenes: [] }; })))
    .then(steps => ({ ...part, steps }))))
    .then(parts => ({ parts, url: workshop.href }));

  // CracktroDeck.load parse callback: content is [slides.md, workshop/README.md].
  const parse = async ([md, readme], { modules }) => {
    const order = [];
    for (const slide of parseSlides(md)) {
      if (slide.id === "course") {
        const course = await readCourse(readme, new URL("../workshop/", document.baseURI));
        order.push(...window.GhawCourse.register(course));
        continue;
      }
      if (!modules.includes(slide.id)) {
        console.warn(`[cracktro content] deck/${slide.id}.js did not load; using its slides.md entry`);
        fallback(slide);
      }
      order.push(slide.id);
    }
    return { order };
  };

  window.GhawContent = { parse, parseSlides, parseCurriculum, parseStep, readCourse };
})();
