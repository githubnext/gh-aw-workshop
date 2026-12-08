# First run: discover the deck layout

Run once per repository when `.github/cracktro.md` is missing. Explore the repository read-only, then write
`.github/cracktro.md` from the template below. Every later cracktro task reads it instead of assuming a layout.
gh-aw's own `.github/cracktro.md` is a worked example (Astro Starlight docs, `docs/public/`); many repositories
differ, so record what you find, cite evidence, and never invent a value.

## 1. Find the docs system

Look at the repository root and common docs folders (`docs/`, `website/`, `site/`, `www/`). Read only the
configuration you need.

| Evidence | System | Static files (copied as is) | Published base |
|---|---|---|---|
| `astro.config.*` | Astro / Starlight | `public/` | `site` + `base` |
| `docusaurus.config.*` | Docusaurus | `static/` | `url` + `baseUrl` |
| `.vitepress/config.*` | VitePress | `<srcDir>/public/` | `base` |
| `mkdocs.yml` | MkDocs | any non-Markdown file under `docs_dir` | `site_url` |
| `hugo.*`, `config.toml` with `baseURL` | Hugo | `static/` | `baseURL` |
| `_config.yml`, `Gemfile` with `jekyll` | Jekyll | any file not starting `_` or `.` | `url` + `baseurl` |
| `next.config.*` | Next.js (static export) | `public/` | `basePath` |
| `vite.config.*` | Vite | `publicDir` relative to Vite `root` (default `<root>/public`) | `base` |
| none | no docs site | a new top-level folder | Pages or none |

Several docs sites, or a monorepo: ask the user which one hosts the deck. No docs site: propose a standalone
folder (default `cracktro/`) and ask whether to publish it.

## 2. Find the deployment

- Workflows: `grep -rlE "deploy-pages|upload-pages-artifact|actions-gh-pages|gh-pages" .github/workflows`;
  note the build command, the uploaded directory and the trigger paths (a deck outside them never deploys).
- Pages settings: `. <skill-dir>/refresh/repo.sh && gh api "repos/$REPO/pages" --jq '{source, build_type, html_url, cname}'`
  (404: Pages is off; say so).
- Custom domain: `CNAME` in the static folder or Pages settings.
- Published deck URL = published base + the deck's path under the static folder + `/`.

## 3. Choose the paths

- `deck`: `<static folder>/cracktro` (index.html, runtime.js, deck.js, fonts/). Keep it out of folders the
  generator renders or rewrites (Markdown pipelines, `_`-prefixed Jekyll folders).
- `slides`: the slide list. Use `<deck>/slides.md` unless the generator would publish or render it (MkDocs,
  Jekyll, Hugo content); then put it outside the published tree, for example `.github/cracktro/slides.md`.
- `serve`: the folder a static server serves for preview, so the deck opens at `/<deck relative to serve>/`.
- Preview: the deck is static, so `python3 -m http.server --directory <serve>` works without building; also
  record the docs dev command (from `package.json` scripts or the generator) for checking the integrated page.

### Vite and monorepos

Read the resolved Vite configuration, not just the repository's folder names.
Vite's `root` may be a nested application; `publicDir` is relative to that root
(or an absolute path), and `publicDir: false` disables its static public tree.
Set layout `serve` to the actual public directory and `deck` beneath it. For
example, Vite `root: "website"` and `publicDir: "static"` mean
`serve: website/static` and `deck: website/static/cracktro`. Layout paths remain
relative to the repository root, not the Vite root or installed skill.
For the common `root: "src", publicDir: false` host, enable the repository's
public tree with `publicDir: "../public"`, then use `serve: public` and
`deck: public/cracktro`.

Vite copies public files unchanged. A source URL such as
`/cracktro/runtime.js` ignores a deployment `base: "/project/"`; use
deck-relative script, font, image and voice URLs. Check the integrated URL
`/project/cracktro/` as well as a direct static preview. The static server does
not add Vite's `base`, metadata or build output.

Keep the vendored deck out of application-only analysis. Add the configured
`<deck>/**` to the host's ESLint flat-config global ignores (or its existing
ignore mechanism), and exclude it from Vitest discovery if the host's patterns
would collect deck or copied skill files. Preserve Vitest's default excludes
when extending `test.exclude`. These are host configuration choices, not a
reason to suppress tests for the reusable skill itself.

## 4. Check integrations

Each is optional; mark it available only with evidence.

- Captions, reading view metadata, JSON-LD and agent-guide slide index: wire the skill's Astro integration,
  Vite plugin or framework-neutral build API/CLI into the docs build. See
  [Build integration](#build-integration) for exact calls and options. Plain
  static preview uses the scaffold's `captions.js` (or `reading.js` on older
  pages that already load it). After editing the slide list, run
  `scaffold.mjs --reading` to refresh the generated script without changing
  talk files.
- Voice track: needs `voice.md` and its parser import.
- Deck tests: record an existing host browser spec in optional `tests`; do not
  assume `docs/tests/talk.spec.ts` exists. Record its runner and prerequisites.
- Story dossiers: optional `stories` points at the host's dossier file or
  directory. A single file such as `research/sample.json` may use a sibling
  `deck.json` inventory when present; dossier-only validation remains valid
  without one and reports the skipped band/deck checks. Without `stories`,
  discovery uses `<deck>/stories` only if that exists; bundled skill examples
  are not the host's stories.
- Show evidence and data refresh: need `refresh/` helpers and the repository from `refresh/repo.sh`.

## 5. Write `.github/cracktro.md`

Show the user the chosen `deck`, `url` and deployment, and confirm before
writing. Record these choices:

- People: `people: mascots` (default; Mona and Ducky), or `people: github`
  only when the author opts into real logins/avatars with people's consent.
- Engines: `engines: workflow` (default; the workflow's declared engine), or
  `engines: random` for a seeded diversity demonstration about engines.
- Visualizations: `visualization: editorial` (default; clear, memorable and
  varied), `analytical` for quantitative precision with familiar encodings and
  little animation, or `experimental` for bespoke metaphors, SVG, data comics
  and cinematic transitions. Accuracy rules still apply.
  `visual-language.md` §6 defines the modes.

Front matter keys are read by `scaffold.mjs` and `build/layout.js` (docs
build, voice, performance guard). Keep each `key: value` on one line, with
filesystem paths relative to the repository root.

```markdown
---
deck: website/static/cracktro
slides: website/static/cracktro/slides.md
serve: website/static
url: https://OWNER.github.io/REPO/cracktro/
people: mascots
engines: workflow
visualization: editorial
tests: website/tests/deck.spec.ts
stories: cracktro-stories
---

# Cracktro deck layout

Generated by the cracktro skill (setup.md); update when the docs or deployment change.

## Docs system

<system and version, config file, static folder, base URL; evidence `path:line`>

## Deployment

<workflow and job, build command, uploaded folder, trigger paths, Pages source and URL; or "not published">

## Preview

<static server command and URL; docs dev command and the deck URL under it>

## Integrations

<one line each: captions/JSON-LD, voice, tests, stories, evidence/refresh:
available (how) or unavailable; omit optional tests/stories front matter above
when there is no corresponding host path>

## Before publishing

<steps to deploy a change: trigger paths, required build, links to fix (canonical, Open Graph)>
```

The paths in the template are a worked example, not defaults to copy blindly.
`tests` and `stories` are optional; remove them when unavailable. Then run
`node <skill-dir>/scaffold.mjs` from the repository root; it creates the tutorial
at `deck` without replacing existing talk content. Add `--minimal` for a title,
one generated band header, one content slide and a finale instead. Missing
captions are seeded once in either mode; a host build refreshes them after
slide-list edits. For a static-only deck, run `scaffold.mjs --reading` after
edits to regenerate the script.

## Build integration

The reusable `build/` subtree has no framework or third-party runtime
dependency. Use it from the installed skill, vendor that directory (including
its `package.json`, which preserves ES-module semantics), or use its local
package/pack workflow. This does not imply a published npm registry package.
The host still copies the deck's static files to its output; these helpers
enhance the served/emitted HTML and captions, never source HTML.

For a local package install, use `npm install --save-dev ./path/to/build`.
Imports then use `cracktro-build`, `cracktro-build/vite`,
`cracktro-build/astro`, `cracktro-build/slides` or `cracktro-build/layout`;
the installed executable is `cracktro-build`. Direct relative imports below
do not require that install.

Choose **one** adapter for a deck:

### Vite

```js
// vite.config.mjs — use the actual installed skill path.
import { defineConfig } from "vite";
import cracktro from "./.agents/skills/cracktro/build/vite.js";

export default defineConfig({
  root: "website",
  publicDir: "static",
  base: "/project/",
  build: { outDir: "output" },
  plugins: [cracktro()],
});
```

With the earlier layout's `deck: website/static/cracktro`, this serves
`/project/cracktro/` and enhances `website/output/cracktro/index.html` plus
`captions.js`. Set layout `url` to the actual published absolute URL, including
`/project/`. The deployment `base` is a URL prefix, not an extra output folder.
The plugin honors resolved Vite paths and finds the nearest host layout above
Vite's root, never the installed skill's layout. Use
`cracktro({ root: "/path/to/repository" })` to select an explicit repository
root in a monorepo. `publicDir: false` is unsupported.

Dev middleware runs before Vite's public-file handler, supports GET/HEAD,
redirects the bare deck path to its trailing-slash URL (preserving queries),
and refreshes slide metadata/captions. Restart after layout/deployment changes.
Build validation runs before output and against the emitted index; that index
must exist (`build.write: false` is not a post-build target).

### Astro

Keep the existing Astro adapter; do not install the Vite adapter alongside it
for the same deck:

```js
import { defineConfig } from "astro/config";
import cracktroMetadata from "./.agents/skills/cracktro/build/integration.js";

export default defineConfig({
  site: "https://example.com",
  base: "/project/",
  integrations: [cracktroMetadata()],
});
```

Adjust the import relative to the config file and set layout `serve` to
Astro's actual `publicDir`. Its `site`, `base` and output directory determine
the built page URL and location.

### Other static builds: CLI or JavaScript API

Run the CLI **after** the host build copies the deck to its output:

```bash
npm run build
node .agents/skills/cracktro/build/cli.mjs --root . --out-dir website/output --base /project/
```

`--check` validates source without writing; `--help` lists all flags.
Filesystem arguments are relative to `--root` (nearest layout above cwd,
otherwise cwd, when omitted). `--site https://example.com` and `--base
/project/` can derive an absolute URL when layout `url` is unavailable.

```js
import { createBuild, buildDeck } from "./.agents/skills/cracktro/build/index.js";

const options = {
  root: process.cwd(),
  publicDir: "website/static",
  deck: "website/static/cracktro",
  slides: "website/static/cracktro/slides.md",
  outDir: "website/output",
  base: "/project/",
  pageUrl: "https://example.com/project/cracktro/",
};
const build = createBuild(options);
await build.validate(); // { html, captions, slides }; no writes
const generated = await buildDeck(options);
// { html, captions, slides, indexFile, captionsFile }; absolute output paths
```

Explicit options work without a layout. `createBuild()` returns resolved
`config`, synchronous `render(html)`, asynchronous `validate()` and
`write(outDir?)`, plus Connect-compatible `middleware(req, res, next)`.
`createMiddleware(transformHtml)` optionally creates a middleware with an
asynchronous or synchronous `(html, req)` transform for dev HTML only.
`buildDeck(options)` is shorthand for `createBuild(options).write()`.
`resolveBuildOptions` and the existing parser/rendering/layout helpers are
also exported from `build/index.js`; existing direct imports still work.

| Option | Default |
|---|---|
| `root` | Nearest layout above cwd, otherwise cwd |
| `publicDir` | Layout `serve`, otherwise `<root>/public` |
| `deck` | Layout `deck`, otherwise `<publicDir>/cracktro` |
| `slides` | Layout `slides`, otherwise `<deck>/slides.md` |
| `page` | Deck path relative to `publicDir`, with trailing slash |
| `base` | `/`; `./` is supported for relative Vite deployment |
| `outDir` | `<root>/dist` |
| `pageUrl` | Layout `url`, otherwise `site` + `base` + `page` |
| `site` | No default; an HTTP(S) origin for URL derivation |

Filesystem options accept absolute paths or paths relative to `root`. Vite
supplies resolved public/output paths. An explicit `page` selects the served
and emitted path; without explicit `deck`, it also selects source under
`<publicDir>/<page>`. An HTTP(S) asset `base` uses its pathname for routing.

### Required metadata hooks

Both source and emitted index need exactly one JSON-LD script with
`"@type": "PresentationDigitalDocument"` and its `url` exactly equal to
`pageUrl`, plus exactly one `@slide-index-begin` / `@slide-index-end` marker
pair in the agent-guide comment. Other JSON-LD and page content are preserved.
Fresh scaffolds provide these hooks. Without a layout URL, the scaffold does
not invent one: configure source JSON-LD/canonical URLs before enabling a
build adapter. Do not strip the marker comment with a minifier first.

Malformed slides, duplicate ids, missing hooks and URL mismatches fail the
build. The API refuses to use source deck files as output.

## Runtime release bundle

Hosts that want local runtime files without vendoring the skill can pin a
release asset instead. Each release from `v0.0.4` onwards attaches:

- `cracktro-runtime-vX.Y.Z.tar.gz`: runtime files only, reproducible, with a
  GitHub build-provenance attestation.
- `SHA256SUMS`: the archive's SHA-256 in `sha256sum -c` format.

The archive has no top-level folder; its paths match a scaffolded deck
directory, so unpack it straight into the deck folder (layout `deck`):

| Path | Contents |
|---|---|
| `runtime.js`, `runtime.d.ts` | Browser runtime and TypeScript declarations |
| `pdf.js` | PDF exporter, loaded by `runtime.js` from beside it |
| `brand-grid.js` | Opt-in Brand Grid engine (`window.CracktroBrandGrid`) |
| `fonts/` | Mona Sans and Monaspace Neon with their licences |
| `assets/avatars/` | Mona and Ducky mascots |
| `LICENSE` | Cracktro's MIT licence |
| `manifest.json` | `version`, `tag` and each file's `path`, `size`, `sha256` |

```bash
TAG=v0.0.4
gh release download "$TAG" --repo githubnext/cracktro --pattern 'cracktro-runtime-*' --pattern SHA256SUMS
sha256sum -c SHA256SUMS   # macOS: shasum -a 256 -c SHA256SUMS
gh attestation verify "cracktro-runtime-$TAG.tar.gz" --repo githubnext/cracktro
tar -xzf "cracktro-runtime-$TAG.tar.gz" -C website/static/cracktro
```

Pin the archive's SHA-256 in the host rather than trusting a downloaded
`SHA256SUMS` alone. The bundle carries no talk files (`index.html`, `deck.js`,
slides, captions) and no build helpers; those still come from the scaffold
and `build/`.

## Host browser smoke test

If the host already uses Playwright, adapt this inline template to its
configured `baseURL`, integrated preview command and deck path. This is not a
new universal spec location: record the chosen file in optional layout
`tests`. For TypeScript checking, include the shipped `runtime.d.ts`.

```ts
import { expect, test } from "@playwright/test";

test("Cracktro renders its slide inventory", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/project/cracktro/"); // actual base + deck path
  await page.waitForFunction(() => !!window.CracktroDeck?.deck());
  const state = await page.evaluate(() =>
    window.CracktroDeck.deck().whenSettled({ timeout: 10000 })
  );
  const slides = await page.evaluate(() => window.CracktroDeck.deck().list());
  expect(state.settled).toBe(true);
  expect(slides.length).toBeGreaterThan(0);
  expect(slides.every(slide => !!slide.id)).toBe(true);
  expect(errors).toEqual([]);
});
```

Keep browser tests out of Vitest's unit-test collection (for example
`**/*.spec.ts` if that convention is exclusively browser tests in this host).
When extending Vitest `test.exclude`, retain `configDefaults.exclude` from
`vitest/config` and append that pattern plus the configured deck directory.
Also exclude installed skill copies (`.agents/**` and `.github/skills/**`)
from the consuming application's lint/unit-test discovery, since those
copies include the skill's own Node tests. Add those paths and the actual
`<deck>/**` as global ESLint ignores rather than applying application-only
rules to vendored code. These host excludes do not disable the reusable
skill implementation's own test commands.
