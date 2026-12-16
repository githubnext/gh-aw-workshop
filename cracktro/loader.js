// Slide loader: reads the canonical slide list (slides.md), then loads one deck/<id>.js module per slide in that order
// and finally deck.js, which calls create() and builds the registered modules in registration order. Band headers
// (Summary "Band header (...)") come from the bands config in deck.js and have no module. A slide whose module is
// missing or fails to load is still shown: the loader registers a plain slide from its slides.md title, summary and
// captions, so the talk always matches slides.md. Add a slide by adding its heading to slides.md and a deck/<id>.js file.
// The {#course} entry is a generator: before any module runs, the loader reads the course itself (workshop/README.md
// and each core step's Markdown) into CracktroLoader.course, and course.js registers one slide per step. Generators
// live outside deck/ because deck/<id>.js files hold exactly one hand-written slide each.
(() => {
  const base = new URL(".", document.currentScript ? document.currentScript.src : location.href);

  const parse = md => {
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
  const workshop = new URL("../workshop/", base);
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
  const loadCourse = () => fetchText(new URL("README.md", workshop))
    .then(md => Promise.all(parseCurriculum(md).map(part => Promise.all(part.steps.map(step =>
      fetchText(new URL(step.file, workshop))
        .then(src => ({ ...step, ...parseStep(src), title: step.title }))
        .catch(err => { console.warn("[cracktro loader]", err.message); return { ...step, tagline: "", lede: "", sections: [], checkpoint: [] }; })))
      .then(steps => ({ ...part, steps })))))
    .then(parts => ({ parts, url: workshop.href }))
    .catch(err => { console.warn("[cracktro loader] course content did not load:", err.message); return null; });

  // slides.md entries that stand for many generated slides, mapped to the script that registers them.
  const generators = { course: "course.js" };

  const load = (src, onerror) => new Promise(resolve => {
    const el = document.createElement("script");
    el.src = new URL(src, base).href;
    el.async = false;
    el.onload = () => resolve(true);
    el.onerror = () => { if (onerror) onerror(); resolve(false); };
    document.body.appendChild(el);
  });

  const ready = fetchText(new URL("slides.md", base))
    .then(md => {
      const slides = parse(md);
      return (slides.some(s => s.id === "course") ? loadCourse() : Promise.resolve(null))
        .then(course => { api.course = course; return slides; });
    })
    .then(slides => {
      // async=false keeps execution in insertion order, so fallbacks register in their slides.md position.
      const modules = slides.map(slide => load(generators[slide.id] || `deck/${slide.id}.js`, () => {
        console.warn(`[cracktro loader] ${generators[slide.id] || `deck/${slide.id}.js`} did not load; using its slides.md entry`);
        fallback(slide);
      }));
      return Promise.all([...modules, load("deck.js")]).then(() => slides.map(s => s.id));
    })
    .catch(err => { console.error("[cracktro loader]", err); throw err; });

  const api = window.CracktroLoader = { ready: null, parse, parseCurriculum, parseStep, course: null };
  api.ready = ready;
})();
