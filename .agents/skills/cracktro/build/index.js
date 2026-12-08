// Public, dependency-free build API. Every import stays inside this vendorable directory.
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { findLayoutRoot, LAYOUT, loadLayout } from "./layout.js";
import { injectSlideMetadata, loadSlides, renderCaptions } from "./slides.js";

export { findLayoutRoot, loadLayout, readLayout } from "./layout.js";
export { captionHash, injectSlideMetadata, loadSlides, parseSlides, renderCaptions, renderSlideIndex, serializeJsonLd, slideParts } from "./slides.js";

/**
 * @typedef {object} BuildOptions
 * @property {string} [root] Repository root; defaults to the nearest layout above cwd, otherwise cwd.
 * @property {string} [deck] Source deck directory, relative to root.
 * @property {string} [slides] Canonical slides file, relative to root.
 * @property {string | false} [publicDir] Static directory, relative to root; defaults to layout.serve or public.
 * @property {string} [page] Deck directory under publicDir, e.g. "talks/demo/".
 * @property {string} [base] Deployment base, e.g. "/project/"; defaults to "/".
 * @property {string} [outDir] Static build output, relative to root; defaults to "dist".
 * @property {string} [site] HTTP(S) site origin used with base and page when pageUrl/layout.url is absent.
 * @property {string} [pageUrl] Exact canonical deck URL; defaults to layout.url.
 */

const inside = path => path !== "" && path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);

function trimTrailingSlashes(value) {
  let end = value.length;
  while (end > 0 && value.charCodeAt(end - 1) === 47) end--;
  return value.slice(0, end);
}

function pagePath(value) {
  const page = trimTrailingSlashes(value);
  if (!page || page.startsWith("/") || page.split("/").some(part => !part || part === "." || part === "..") || /[\\?#%]/.test(page)) {
    throw new Error('cracktro: page must be a relative directory without traversal, e.g. "talks/demo/"');
  }
  return `${page}/`;
}

function basePath(value) {
  if (value === "" || value === "./") return "/";
  const base = /^https?:\/\//.test(value) ? new URL(value).pathname : value;
  if (!base.startsWith("/") || base.startsWith("//") || /[\\?#%]/.test(base) || base.split("/").some(part => part === "." || part === "..")) {
    throw new Error('cracktro: base must be an absolute URL path, e.g. "/project/"');
  }
  return `${trimTrailingSlashes(base)}/`;
}

function canonicalUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("cracktro: provide an absolute HTTP(S) pageUrl, layout url, or site");
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error("cracktro: canonical deck URL must use HTTP(S), without credentials, query, or fragment");
  }
  return url.href;
}

/** Resolve filesystem paths against the host repository, never the skill's install location.
 * @param {BuildOptions} [options]
 */
export function resolveBuildOptions(options = {}) {
  const root = resolve(options.root ?? (findLayoutRoot(process.cwd()) || process.cwd()));
  const layout = existsSync(join(root, LAYOUT)) ? loadLayout(root) : undefined;
  if (options.publicDir === false) throw new Error("cracktro: a publicDir containing the static deck is required");
  const publicDir = resolve(root, options.publicDir ?? layout?.serve ?? "public");
  const deck = resolve(root, options.deck ?? (options.page ? join(publicDir, options.page) : layout?.deck ?? join(publicDir, "cracktro")));
  const relativeDeck = relative(publicDir, deck);
  if (!inside(relativeDeck)) throw new Error("cracktro: deck must be inside publicDir");
  const page = pagePath(options.page ?? relativeDeck.split(sep).join("/"));
  const base = basePath(options.base ?? "/");
  let url = options.pageUrl || layout?.url;
  if (!url && options.site) url = new URL(`${base}${page}`, canonicalUrl(options.site)).href;
  const pageUrl = canonicalUrl(url);
  return {
    root,
    deck,
    publicDir,
    page,
    base,
    pageUrl,
    slidesFile: resolve(root, options.slides ?? layout?.slides ?? join(deck, "slides.md")),
    indexFile: join(deck, "index.html"),
    outDir: resolve(root, options.outDir ?? "dist"),
  };
}

/**
 * Framework-independent adapter. Reads slides fresh, validates before writing, and never edits source HTML.
 * @param {BuildOptions} [options]
 */
export function createBuild(options = {}) {
  const config = resolveBuildOptions(options);
  const render = html => {
    const slides = loadSlides(config.slidesFile);
    return { html: injectSlideMetadata(html, slides, config.pageUrl), captions: renderCaptions(slides), slides };
  };
  const validate = async () => render(await readFile(config.indexFile, "utf8"));
  const write = async (outDir = config.outDir) => {
    const output = resolve(config.root, outDir);
    const indexFile = join(output, config.page, "index.html");
    const captionsFile = join(output, config.page, "captions.js");
    if (resolve(indexFile) === resolve(config.indexFile)) throw new Error("cracktro: outDir must not overwrite the source deck");
    const result = render(await readFile(indexFile, "utf8"));
    await writeFile(indexFile, result.html);
    await writeFile(captionsFile, result.captions);
    return { ...result, indexFile, captionsFile };
  };

  const paths = new Set([`${config.base}${config.page}`, `/${config.page}`]);
  const indices = new Set([...paths].flatMap(path => [path, `${path}index.html`]));
  const captions = new Set([...paths].map(path => `${path}captions.js`));
  const redirects = new Set([...paths].map(path => path.slice(0, -1)));
  const createMiddleware = (transformHtml = html => html) => async (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      if (redirects.has(url.pathname)) {
        res.statusCode = 308;
        res.setHeader("Location", `${config.base}${config.page}${url.search}`);
        return res.end();
      }
      const caption = captions.has(url.pathname);
      if (!caption && !indices.has(url.pathname)) return next();
      const body = caption ? renderCaptions(loadSlides(config.slidesFile)) : await transformHtml((await validate()).html, req);
      res.setHeader("Content-Type", caption ? "text/javascript; charset=utf-8" : "text/html; charset=utf-8");
      res.setHeader("Content-Length", Buffer.byteLength(body));
      res.setHeader("Cache-Control", "no-cache");
      res.end(req.method === "HEAD" ? undefined : body);
    } catch (error) {
      next(error);
    }
  };
  return { config, render, validate, write, middleware: createMiddleware(), createMiddleware };
}

/** Enhance an existing static build's deck index and emit captions.js.
 * @param {BuildOptions} [options]
 */
export async function buildDeck(options = {}) {
  return createBuild(options).write();
}
