// Copies the built site from dist/ into docs/, which GitHub Pages serves.
// Run with: npm run publish
import { cpSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("./", import.meta.url).pathname;
const DIST = join(ROOT, "dist");
const DOCS = join(ROOT, "docs");

if (!existsSync(DIST)) {
  console.error("dist/ is missing. Run: npm run build");
  process.exit(1);
}

rmSync(DOCS, { recursive: true, force: true });
cpSync(DIST, DOCS, { recursive: true });
// Stops GitHub Pages from running Jekyll over the files.
writeFileSync(join(DOCS, ".nojekyll"), "");

console.log("Published dist/ to docs/ for GitHub Pages.");
