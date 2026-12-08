#!/usr/bin/env node
import { buildDeck, createBuild } from "./index.js";

const HELP = `Usage: node <build>/cli.mjs [options]

Enhance an existing static build: JSON-LD, agent slide index and captions.js.
Run after your site's build, which must copy the deck into outDir/<page>/.

  --root DIR         Repository root (default: nearest layout above cwd)
  --deck DIR         Source deck directory, relative to root
  --slides FILE      Canonical slides file, relative to root
  --public-dir DIR   Static source directory (default: layout serve or public)
  --out-dir DIR      Static build output (default: dist), relative to root
  --page PATH        Deck directory under the output root (default: layout)
  --base PATH        Deployment base, e.g. /project/ (default: /)
  --page-url URL     Exact canonical deck URL (default: layout url)
  --site URL         Site origin, used with base and page if no canonical URL
  --check            Validate source slides/index only; write nothing
  --help             Show this help
`;

const flags = new Map([
  ["--root", "root"], ["--deck", "deck"], ["--slides", "slides"],
  ["--public-dir", "publicDir"], ["--out-dir", "outDir"], ["--page", "page"],
  ["--base", "base"], ["--page-url", "pageUrl"], ["--site", "site"],
]);

try {
  const options = {};
  let check = false;
  const args = process.argv.slice(2);
  if (args.includes("--help")) {
    console.log(HELP);
  } else {
    for (let i = 0; i < args.length; i++) {
      const flag = args[i];
      if (flag === "--check") {
        check = true;
        continue;
      }
      const key = flags.get(flag);
      if (!key) throw new Error(`unknown option "${flag}" (use --help)`);
      const value = args[++i];
      if (!value || value.startsWith("--")) throw new Error(`${flag} needs a value`);
      options[key] = value;
    }
    if (check) {
      const result = await createBuild(options).validate();
      console.log(`cracktro: validated ${result.slides.length} slides`);
    } else {
      const result = await buildDeck(options);
      console.log(`cracktro: enhanced ${result.indexFile}; generated ${result.captionsFile} (${result.slides.length} slides)`);
    }
  }
} catch (error) {
  console.error(`cracktro: ${error.message}`);
  process.exitCode = 1;
}
