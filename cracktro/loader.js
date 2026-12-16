// Slide loader: reads the canonical slide list (slides.md), then loads one deck/<id>.js module per slide in that order
// and finally deck.js, which calls create() and builds the registered modules in registration order. Band headers
// (Summary "Band header (...)") come from the bands config in deck.js and have no module. A slide whose module is
// missing or fails to load is still shown: the loader registers a plain slide from its slides.md title, summary and
// captions, so the talk always matches slides.md. Add a slide by adding its heading to slides.md and a deck/<id>.js file.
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

  const load = (src, onerror) => new Promise(resolve => {
    const el = document.createElement("script");
    el.src = new URL(src, base).href;
    el.async = false;
    el.onload = () => resolve(true);
    el.onerror = () => { if (onerror) onerror(); resolve(false); };
    document.body.appendChild(el);
  });

  const ready = fetch(new URL("slides.md", base))
    .then(r => { if (!r.ok) throw new Error(`slides.md: HTTP ${r.status}`); return r.text(); })
    .then(md => {
      const slides = parse(md);
      // async=false keeps execution in insertion order, so fallbacks register in their slides.md position.
      const modules = slides.map(slide => load(`deck/${slide.id}.js`, () => {
        console.warn(`[cracktro loader] deck/${slide.id}.js did not load; using its slides.md entry`);
        fallback(slide);
      }));
      return Promise.all([...modules, load("deck.js")]).then(() => slides.map(s => s.id));
    })
    .catch(err => { console.error("[cracktro loader]", err); throw err; });

  window.CracktroLoader = { ready, parse };
})();
