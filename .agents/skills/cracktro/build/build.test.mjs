import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildDeck, createBuild, resolveBuildOptions } from "./index.js";
import cracktro from "./vite.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const PAGE = "talks/portable/";
const PAGE_URL = `https://example.test/project/${PAGE}`;
const HTML = readFileSync(join(HERE, "fixtures/host-index.html"), "utf8");
const SLIDES = `# A framework-independent host deck

### A portable opening {#opening}

#### Summary

The host and the skill can live in different directories.

#### Keywords

portable, host

#### Captions

- The deck is a static page.
- Its metadata comes from these slides.

### A useful ending {#ending}

#### Summary

The same build API works after any static site generator.

#### Keywords

build, metadata

#### Captions

- Copy the public files into your output.
- Then enhance the index and emit captions.
`;

// Project-local fixtures never rely on the source checkout's demo or OS scratch directories.
function fixture(t, { layout = true } = {}) {
  const root = join(HERE, "fixtures", `.host-${randomUUID()}`);
  const put = (path, body) => {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, body);
    return file;
  };
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const deck = put(`web/static/${PAGE}index.html`, HTML);
  const slides = put("content/talk.md", SLIDES);
  const output = put(`web/output/${PAGE}index.html`, HTML.replace("<body>", "<body data-built>"));
  if (layout) put(".github/cracktro.md", `---\ndeck: web/static/${PAGE.slice(0, -1)}\nslides: content/talk.md\nserve: web/static\nurl: ${PAGE_URL}\n---\n`);
  return { root, put, deck, slides, output, options: { root, outDir: "web/output", base: "/project/" } };
}

function vendor(f) {
  const dir = join(f.root, ".agents/skills/cracktro/build");
  mkdirSync(dir, { recursive: true });
  const { files } = JSON.parse(readFileSync(join(HERE, "package.json"), "utf8"));
  for (const name of [...files, "package.json"]) {
    copyFileSync(join(HERE, name), join(dir, name));
  }
  return dir;
}

async function serve(t, middleware) {
  const server = createServer((req, res) => {
    middleware(req, res, error => {
      res.statusCode = error ? 500 : 404;
      res.end(error ? error.message : "host fallback");
    });
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  return `http://127.0.0.1:${server.address().port}`;
}

test("public API resolves host layout, enhances only output, and is idempotent", async t => {
  const f = fixture(t);
  const build = createBuild(f.options);
  assert.equal(build.config.deck, dirname(f.deck));
  assert.equal(build.config.slidesFile, f.slides);
  assert.equal(build.config.publicDir, join(f.root, "web/static"));
  assert.equal(build.config.page, PAGE);
  assert.equal(build.config.base, "/project/");
  assert.equal(build.config.pageUrl, PAGE_URL);
  const validated = await build.validate();
  assert.equal(validated.slides.length, 2);
  assert.match(validated.html, /#opening  A portable opening/);
  assert.match(validated.html, /"url":"https:\/\/example.test\/project\/talks\/portable\/#ending"/);
  assert.match(validated.html, /"@type":"WebSite","name":"The host"/);
  assert.match(validated.captions, /window.CracktroCaptions = /);
  assert.equal(readFileSync(f.deck, "utf8"), HTML);
  const result = await buildDeck(f.options);
  assert.equal(result.indexFile, f.output);
  assert.match(readFileSync(result.indexFile, "utf8"), /<body data-built>/);
  assert.equal(readFileSync(result.captionsFile, "utf8"), result.captions);
  assert.equal((await buildDeck(f.options)).html, result.html);
  assert.equal(readFileSync(f.deck, "utf8"), HTML);
  await assert.rejects(() => build.write("web/static"), /must not overwrite the source deck/);
});

test("standalone API needs no layout or whole skill", async t => {
  const f = fixture(t, { layout: false });
  const standalone = await import(pathToFileURL(join(vendor(f), "index.js")).href);
  const build = standalone.createBuild({
    root: f.root,
    publicDir: "web/static",
    page: PAGE,
    slides: "content/talk.md",
    outDir: "web/output",
    site: "https://example.test",
    base: "/project",
  });
  assert.equal(build.config.pageUrl, PAGE_URL);
  assert.equal((await build.write()).slides.length, 2);
  assert.equal(readFileSync(f.deck, "utf8"), HTML);
});

test("standalone package exports resolve from only the production file whitelist", t => {
  const f = fixture(t);
  const result = spawnSync(process.execPath, ["--input-type=module", "--eval", `
    import assert from "node:assert/strict";
    import { buildDeck, createBuild } from "cracktro-build";
    import vite from "cracktro-build/vite";
    import astro from "cracktro-build/astro";
    import { parseSlides } from "cracktro-build/slides";
    import { loadLayout } from "cracktro-build/layout";
    for (const fn of [buildDeck, createBuild, vite, astro, parseSlides, loadLayout]) assert.equal(typeof fn, "function");
  `], { cwd: vendor(f), encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
});

test("explicit root wins over the source skill's unrelated layout", async t => {
  const f = fixture(t);
  const standalone = await import(pathToFileURL(join(vendor(f), "index.js")).href);
  const result = await standalone.buildDeck(f.options);
  assert.equal(result.indexFile, f.output);
  assert.match(result.html, /A portable opening/);
  assert.doesNotMatch(result.html, /gh-aw/);
});

test("default layout and slide loading prefer cwd over a different configured skill repository", t => {
  const source = fixture(t);
  const host = fixture(t);
  writeFileSync(host.slides, SLIDES.replace("A portable opening", "The current host"));
  const moduleUrl = pathToFileURL(join(vendor(source), "index.js")).href;
  const result = spawnSync(process.execPath, ["--input-type=module", "--eval", `
    import { loadLayout, loadSlides } from ${JSON.stringify(moduleUrl)};
    console.log(JSON.stringify({ root: loadLayout().root, heading: loadSlides()[0].heading }));
  `], { cwd: join(host.root, "web"), encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), { root: host.root, heading: "The current host" });
});

test("validates deployment paths and requires a canonical URL", t => {
  const f = fixture(t, { layout: false });
  const options = { ...f.options, publicDir: "web/static", deck: `web/static/${PAGE}`, slides: "content/talk.md", pageUrl: PAGE_URL };
  for (const page of ["/outside/", "../outside/", "a/../outside/", "a//b/", "a\\b/", "a?b/", "%2e%2e/outside/"]) {
    assert.throws(() => resolveBuildOptions({ ...options, page }), /page must be a relative directory/, page);
  }
  for (const base of ["relative/", "//example.test/", "/a/../b/", "/a?b/"]) {
    assert.throws(() => resolveBuildOptions({ ...options, base }), /base must be an absolute URL path/, base);
  }
  for (const pageUrl of ["relative", "file:///deck/", "https://example.test/deck/#slide", "https://example.test/?q=1"]) {
    assert.throws(() => resolveBuildOptions({ ...options, pageUrl }), /HTTP\(S\)|credentials, query, or fragment/, pageUrl);
  }
  assert.throws(() => resolveBuildOptions({ ...options, deck: "outside" }), /deck must be inside publicDir/);
  assert.throws(() => resolveBuildOptions({ ...options, publicDir: false }), /publicDir.*required/);
  assert.throws(() => resolveBuildOptions({ ...options, pageUrl: undefined }), /provide an absolute HTTP\(S\)/);
  assert.equal(resolveBuildOptions({ ...options, base: "./" }).base, "/");
  assert.equal(resolveBuildOptions({ ...options, base: "https://assets.test/project/" }).base, "/project/");
});

test("normalizes long slash runs in linear time and preserves root base semantics", t => {
  const f = fixture(t);
  const options = { ...f.options, publicDir: "web/static", deck: `web/static/${PAGE}`, slides: "content/talk.md", pageUrl: PAGE_URL };
  const result = spawnSync(process.execPath, ["--input-type=module", "--eval", `
    import assert from "node:assert/strict";
    import { resolveBuildOptions } from ${JSON.stringify(pathToFileURL(join(HERE, "index.js")).href)};
    const options = ${JSON.stringify(options)};
    const slashes = "/".repeat(200_000);
    assert.equal(resolveBuildOptions({ ...options, page: "talks/portable" + slashes }).page, "talks/portable/");
    assert.throws(() => resolveBuildOptions({ ...options, page: "talks/" + slashes + "tail" }), /page must be a relative directory/);
    assert.equal(resolveBuildOptions({ ...options, base: "/project" + slashes }).base, "/project/");
    const interior = "/project/" + slashes + "tail";
    assert.equal(resolveBuildOptions({ ...options, base: interior }).base, interior + "/");
    for (const base of ["/", "", "./"]) assert.equal(resolveBuildOptions({ ...options, base }).base, "/");
    assert.throws(() => resolveBuildOptions({ ...options, base: "//" }), /base must be an absolute URL path/);
  `], { cwd: f.root, encoding: "utf8", timeout: 5000 });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
});

test("parses whitespace-heavy slide headings and layout lines in linear time", () => {
  const result = spawnSync(process.execPath, ["--input-type=module", "--eval", `
    import assert from "node:assert/strict";
    import { parseSlides } from ${JSON.stringify(pathToFileURL(join(HERE, "slides.js")).href)};
    import { readLayout } from ${JSON.stringify(pathToFileURL(join(HERE, "layout.js")).href)};
    const pad = " \\t".repeat(100_000);
    assert.throws(() => parseSlides("### Title" + pad + "{#t}" + pad + "\\n#### Notes" + pad + "\\nHello\\n"), /missing "#### Summary" for "Title"/);
    assert.throws(() => parseSlides("### " + pad + "x\\n"), /expected "### <Heading> \\{#<id>\\}"/);
    assert.throws(() => parseSlides("### A {#a{#b}\\n"), /invalid Id "a\\{#b" for "A"/);
    assert.deepEqual(readLayout("---\\ndeck:" + pad + "x" + pad + "# note" + pad + "\\nurl:" + pad + "\\n---"), { deck: "x" });
  `], { encoding: "utf8", timeout: 5000 });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
});

test("source and emitted HTML validation fail without partial metadata writes", async t => {
  const f = fixture(t);
  const build = createBuild(f.options);
  writeFileSync(f.slides, SLIDES.replace("### A useful ending {#ending}", "### A useful ending {#opening}"));
  await assert.rejects(() => build.validate(), /duplicate Id "opening"/);
  await assert.rejects(() => build.write(), /duplicate Id "opening"/);
  assert.match(readFileSync(f.output, "utf8"), /placeholder/);
  writeFileSync(f.slides, SLIDES);
  writeFileSync(f.deck, HTML.replace(PAGE_URL, "https://wrong.test/").replace(`"url":"${PAGE_URL}"`, '"url":"https://wrong.test/"'));
  await assert.rejects(() => build.validate(), /does not match/);
  writeFileSync(f.deck, HTML.replace("@slide-index-end", "@missing-index-end"));
  await assert.rejects(() => build.validate(), /exactly one @slide-index/);
  writeFileSync(f.output, HTML.replace('"@type":"PresentationDigitalDocument"', '"@type":"WebPage"'));
  await assert.rejects(() => build.write(), /exactly one PresentationDigitalDocument/);
  assert.doesNotMatch(readFileSync(f.output, "utf8"), /#opening/);
});

test("dev middleware handles redirects, index aliases, captions, HEAD, and host fallthrough", async t => {
  const f = fixture(t);
  const base = await serve(t, createBuild(f.options).middleware);
  const redirect = await fetch(`${base}/project/talks/portable?mode=kiosk`, { redirect: "manual" });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), "/project/talks/portable/?mode=kiosk");
  const bareRedirect = await fetch(`${base}/talks/portable?mode=kiosk`, { redirect: "manual" });
  assert.equal(bareRedirect.headers.get("location"), "/project/talks/portable/?mode=kiosk");
  for (const path of ["/project/talks/portable/", "/project/talks/portable/index.html?preview=1", "/talks/portable/"]) {
    const response = await fetch(`${base}${path}`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /text\/html/);
    assert.equal(response.headers.get("cache-control"), "no-cache");
    const html = await response.text();
    assert.equal(Number(response.headers.get("content-length")), Buffer.byteLength(html));
    assert.match(html, /#ending  A useful ending/);
  }
  const head = await fetch(`${base}/project/${PAGE}index.html`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.ok(Number(head.headers.get("content-length")) > 0);
  assert.equal(await head.text(), "");
  const captions = await fetch(`${base}/project/${PAGE}captions.js?v=1`);
  assert.match(captions.headers.get("content-type"), /text\/javascript/);
  assert.match(await captions.text(), /The deck is a static page/);
  const captionHead = await fetch(`${base}/project/${PAGE}captions.js`, { method: "HEAD" });
  assert.equal(captionHead.status, 200);
  assert.equal(await captionHead.text(), "");
  for (const [path, method] of [["/unrelated/", "GET"], [`/project/${PAGE}`, "POST"], [`/project/${PAGE}deck.js`, "GET"]]) {
    const response = await fetch(`${base}${path}`, { method });
    assert.equal(response.status, 404);
    assert.equal(await response.text(), "host fallback");
  }
  assert.equal(readFileSync(f.deck, "utf8"), HTML);
});

test("dev middleware rereads slides and forwards validation errors to the host", async t => {
  const f = fixture(t);
  const base = await serve(t, createBuild(f.options).middleware);
  writeFileSync(f.slides, SLIDES.replace("The deck is a static page.", "The updated deck is still static."));
  let response = await fetch(`${base}/project/${PAGE}captions.js`);
  assert.match(await response.text(), /The updated deck is still static/);
  writeFileSync(f.slides, SLIDES.replace("### A useful ending {#ending}", "### A useful ending {#opening}"));
  response = await fetch(`${base}/project/${PAGE}index.html`);
  assert.equal(response.status, 500);
  assert.match(await response.text(), /duplicate Id/);
});

test("Vite adapter uses resolved root/publicDir/base/outDir and runs before public middleware", async t => {
  const f = fixture(t);
  const plugin = cracktro();
  assert.equal(plugin.enforce, "pre");
  plugin.configResolved({
    root: join(f.root, "web"),
    publicDir: join(f.root, "web/static"),
    base: "/project/",
    build: { outDir: "output" },
  });
  const watched = [];
  await plugin.buildStart.call({ addWatchFile: file => watched.push(file) });
  assert.deepEqual(watched, [f.slides, f.deck]);
  const events = new Map();
  const reloads = [];
  const middleware = [];
  const server = {
    watcher: {
      add(files) { assert.deepEqual(files, [f.slides, f.deck]); },
      on(event, handler) { events.set(event, handler); },
      off(event, handler) { assert.equal(events.get(event), handler); events.delete(event); },
    },
    middlewares: { use: handler => middleware.push(handler) },
    ws: { send: message => reloads.push(message) },
    httpServer: { once: (event, handler) => events.set(event, handler) },
    transformIndexHtml() { assert.fail("public deck asset paths must not be transformed by Vite"); },
  };
  assert.equal(await plugin.configureServer(server), undefined, "must register directly, not after Vite's static handler");
  assert.equal(middleware.length, 1);
  const base = await serve(t, middleware[0]);
  const response = await fetch(`${base}/project/${PAGE}`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<head>\n<script type="module" src="\/project\/@vite\/client"><\/script>/);
  assert.match(html, /<script defer src="\.\/captions.js"><\/script>/);
  assert.match(html, /#opening  A portable opening/);
  const captionResponse = await fetch(`${base}/project/${PAGE}captions.js`);
  assert.doesNotMatch(await captionResponse.text(), /@vite\/client/);
  events.get("change")(f.slides);
  events.get("change")(f.deck);
  events.get("change")(join(f.root, "unrelated.md"));
  assert.deepEqual(reloads, [
    { type: "full-reload", path: "/project/talks/portable/" },
    { type: "full-reload", path: "/project/talks/portable/" },
  ]);
  events.get("close")();
  assert.equal(events.has("change"), false);
  await plugin.writeBundle();
  assert.match(readFileSync(f.output, "utf8"), /#opening  A portable opening/);
  assert.doesNotMatch(readFileSync(f.output, "utf8"), /@vite\/client/);
  assert.match(readFileSync(join(dirname(f.output), "captions.js"), "utf8"), /window.CracktroCaptions/);
});

test("Vite adapter supports explicit layout-free settings and fails early on malformed source", async t => {
  const f = fixture(t, { layout: false });
  const plugin = cracktro({ root: f.root, deck: `web/static/${PAGE}`, slides: "content/talk.md", pageUrl: PAGE_URL });
  plugin.configResolved({
    root: join(f.root, "web"),
    publicDir: join(f.root, "web/static"),
    base: "/project/",
    build: { outDir: "output" },
  });
  writeFileSync(f.slides, "invalid slides");
  await assert.rejects(() => plugin.buildStart.call({ addWatchFile() {} }), /no slides/);
  await assert.rejects(() => plugin.configureServer({ middlewares: { use() { assert.fail("must validate first"); } } }), /no slides/);
});

test("vendored Node CLI discovers .agents host layout from cwd and runs after any build", t => {
  const f = fixture(t);
  const cli = join(vendor(f), "cli.mjs");
  let result = spawnSync(process.execPath, [cli, "--base", "/project/", "--out-dir", "web/output", "--check"], { cwd: join(f.root, "web"), encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /validated 2 slides/);
  assert.match(readFileSync(f.output, "utf8"), /placeholder/);
  result = spawnSync(process.execPath, [cli, "--base", "/project/", "--out-dir", "web/output"], { cwd: join(f.root, "web"), encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /enhanced .*generated .*captions.js \(2 slides\)/);
  assert.match(readFileSync(f.output, "utf8"), /#ending/);
  assert.equal(readFileSync(f.deck, "utf8"), HTML);
  assert.equal(relative(f.root, f.output), `web/output/${PAGE}index.html`);
});

test("CLI exposes help, rejects bad flags, and fails on invalid canonical slides", t => {
  const f = fixture(t);
  const cli = join(HERE, "cli.mjs");
  for (const args of [["--unknown"], ["--out-dir"], ["--out-dir", "--check"]]) {
    const result = spawnSync(process.execPath, [cli, ...args], { cwd: f.root, encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /unknown option|needs a value/);
  }
  const help = spawnSync(process.execPath, [cli, "--help"], { cwd: f.root, encoding: "utf8" });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /--public-dir/);
  writeFileSync(f.slides, "invalid slides");
  const result = spawnSync(process.execPath, [cli, "--out-dir", "web/output"], { cwd: f.root, encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no slides/);
  assert.match(readFileSync(f.output, "utf8"), /placeholder/);
});

test("existing Astro integration remains usable from an .agents installation", t => {
  const f = fixture(t);
  const moduleUrl = pathToFileURL(join(vendor(f), "integration.js")).href;
  const result = spawnSync(process.execPath, ["--input-type=module", "--eval", `
    import assert from "node:assert/strict";
    import { pathToFileURL } from "node:url";
    import astroMetadata from ${JSON.stringify(moduleUrl)};
    const root = process.cwd();
    const integration = astroMetadata();
    let devPlugin;
    integration.hooks["astro:config:setup"]({
      config: { root: pathToFileURL(root + "/"), publicDir: pathToFileURL(root + "/web/static/"), site: "https://example.test", base: "/project/" },
      updateConfig: config => { devPlugin = config.vite.plugins[0]; },
    });
    assert.equal(devPlugin.apply, "serve");
    const handlers = [];
    devPlugin.configureServer({ middlewares: { use: handler => handlers.push(handler) } });
    let body;
    await handlers[0](
      { method: "GET", url: "/project/talks/portable/" },
      { setHeader() {}, end(value) { body = value; } },
      error => { throw error || new Error("unexpected fallthrough"); }
    );
    assert.match(body, /#opening  A portable opening/);
    const logs = [];
    await integration.hooks["astro:build:done"]({ dir: pathToFileURL(root + "/web/output/"), logger: { info: message => logs.push(message) } });
    assert.equal(logs.length, 2);
  `], { cwd: f.root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(readFileSync(f.output, "utf8"), /#ending/);
  assert.match(readFileSync(join(dirname(f.output), "captions.js"), "utf8"), /window.CracktroCaptions/);
  assert.equal(readFileSync(f.deck, "utf8"), HTML);
});
