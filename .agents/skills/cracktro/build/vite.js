import { resolve } from "node:path";
import { createBuild } from "./index.js";
import { findLayoutRoot } from "./layout.js";

/**
 * Ready Vite adapter; no Vite runtime import and no Astro requirement.
 * @param {import("./index.js").BuildOptions} [options]
 */
export default function cracktro(options = {}) {
  let build;
  return {
    name: "cracktro-metadata",
    enforce: "pre",
    configResolved(config) {
      const viteRoot = resolve(config.root);
      build = createBuild({
        ...options,
        root: options.root ?? (findLayoutRoot(viteRoot) || viteRoot),
        publicDir: options.publicDir ?? (config.publicDir === false || config.publicDir === "" ? false : resolve(viteRoot, config.publicDir)),
        base: options.base ?? config.base,
        outDir: options.outDir ?? resolve(viteRoot, config.build.outDir),
      });
    },
    async buildStart() {
      await build.validate();
      this.addWatchFile(build.config.slidesFile);
      this.addWatchFile(build.config.indexFile);
    },
    async configureServer(server) {
      await build.validate();
      const clientUrl = `${build.config.base}@vite/client`.replace(/[&"<]/g, char => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;" })[char]);
      const client = `<script type="module" src="${clientUrl}"></script>`;
      // Only add Vite's reload listener: transforming this public HTML would rewrite its static asset URLs.
      server.middlewares.use(build.createMiddleware(html => {
        if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, head => `${head}\n${client}`);
        if (/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i, tag => `${tag}\n<head>${client}</head>`);
        return html.replace(/^(\s*<!doctype\b[^>]*>\s*)?/i, prefix => `${prefix}${client}\n`);
      }));
      server.watcher.add([build.config.slidesFile, build.config.indexFile]);
      const reload = file => {
        if (file === build.config.slidesFile || file === build.config.indexFile) {
          server.ws.send({ type: "full-reload", path: `${build.config.base}${build.config.page}` });
        }
      };
      server.watcher.on("change", reload);
      server.httpServer?.once("close", () => server.watcher.off("change", reload));
    },
    async writeBundle() {
      await build.write();
    },
  };
}
