// Zero-dependency static site builder for the CSC 236 exam companion.
// Reads page fragments from site/content/, wraps them in the shared layout,
// and writes a fully static site into dist/.

import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

const ROOT = dirname(new URL(import.meta.url).pathname);
const CONTENT = join(ROOT, "site", "content");
const DIST = join(ROOT, "dist");

const PAGES = [
  { id: "index", title: "Start here", group: "Start", label: "Study plan &amp; map" },
  { id: "cheatsheet", title: "One-page cheat sheet", group: "Start", label: "Cheat sheet" },
  { id: "past-papers", title: "Past-paper index", group: "Start", label: "Past-paper index" },

  { id: "chapter-01", title: "1. Meaning, Importance and Types of Algorithms", group: "Chapters", label: "1 · Meaning &amp; types of algorithms" },
  { id: "chapter-02", title: "2. Problem-Solving Techniques", group: "Chapters", label: "2 · Recursion, D&amp;C, backtracking" },
  { id: "chapter-03", title: "3. Sorting I — Bubble, Selection, Insertion", group: "Chapters", label: "3 · Bubble, selection, insertion" },
  { id: "chapter-04", title: "4. Sorting II — Quicksort and Merge Sort", group: "Chapters", label: "4 · Quicksort &amp; merge sort" },
  { id: "chapter-05", title: "5. Searching — Linear and Binary", group: "Chapters", label: "5 · Linear &amp; binary search" },
  { id: "chapter-06", title: "6. Analysis of Algorithms", group: "Chapters", label: "6 · Running time &amp; worst case" },
  { id: "chapter-07", title: "7. Big-O and Basic Algorithm Analysis", group: "Chapters", label: "7 · Big-O &amp; counting steps" },
  { id: "chapter-08", title: "8. Running Time of Insertion Sort", group: "Chapters", label: "8 · Insertion sort run time" },
  { id: "chapter-09", title: "9. Analysing Divide-and-Conquer Algorithms", group: "Chapters", label: "9 · Merge &amp; quicksort analysis" },
  { id: "chapter-10", title: "10. Growth of Functions — the Five Notations", group: "Chapters", label: "10 · Θ, O, Ω, o, ω" },
  { id: "chapter-11", title: "11. Recurrences I — the Substitution Method", group: "Chapters", label: "11 · Substitution method" },
  { id: "chapter-12", title: "12. Recurrences II — the Recursion-Tree Method", group: "Chapters", label: "12 · Recursion-tree method" },
  { id: "chapter-13", title: "13. Recurrences III — the Master Theorem", group: "Chapters", label: "13 · Master theorem" },
];

function nav(current) {
  const groups = ["Start", "Chapters"];
  let html = "";
  for (const g of groups) {
    html += `<p class="nav-title">${g}</p>\n<ul class="nav-list">\n`;
    for (const p of PAGES.filter((p) => p.group === g)) {
      const active = p.id === current ? ' class="active" aria-current="page"' : "";
      html += `  <li><a href="${p.id}.html"${active}>${p.label}</a></li>\n`;
    }
    html += "</ul>\n";
  }
  return html;
}

function prevNext(current) {
  const i = PAGES.findIndex((p) => p.id === current);
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  let html = `<nav class="pager" aria-label="Page navigation">`;
  html += prev
    ? `<a class="pager-link prev" href="${prev.id}.html"><span class="pager-dir">← Previous</span><span class="pager-title">${prev.label}</span></a>`
    : `<span></span>`;
  html += next
    ? `<a class="pager-link next" href="${next.id}.html"><span class="pager-dir">Next →</span><span class="pager-title">${next.label}</span></a>`
    : `<span></span>`;
  html += `</nav>`;
  return html;
}

async function main() {
  const layoutRaw = await readFile(join(ROOT, "site", "templates", "layout.html"), "utf8");

  // Stamp the asset URLs with a hash of their contents, so a changed file is
  // fetched fresh instead of coming from a browser or CDN cache.
  const stamp = async (file) =>
    createHash("sha1").update(await readFile(join(ROOT, "site", "assets", file))).digest("hex").slice(0, 10);
  const layout = layoutRaw
    .replace("assets/styles.css", `assets/styles.css?v=${await stamp("styles.css")}`)
    .replace("assets/app.js", `assets/app.js?v=${await stamp("app.js")}`);
  await rm(DIST, { recursive: true, force: true });
  await mkdir(join(DIST, "assets"), { recursive: true });
  await cp(join(ROOT, "site", "assets"), join(DIST, "assets"), { recursive: true });

  let count = 0;
  for (const page of PAGES) {
    const file = join(CONTENT, `${page.id}.html`);
    if (!existsSync(file)) {
      throw new Error(`Missing content file: site/content/${page.id}.html`);
    }
    const body = await readFile(file, "utf8");
    const html = layout
      .replaceAll("{{title}}", page.title)
      .replaceAll("{{nav}}", nav(page.id))
      .replaceAll("{{prevnext}}", prevNext(page.id))
      .replaceAll("{{body}}", body);
    await writeFile(join(DIST, `${page.id}.html`), html, "utf8");
    count++;
  }

  // Simple sanity checks so a broken build fails loudly.
  const required = ["site/assets/styles.css", "site/assets/app.js"];
  for (const r of required) {
    if (!existsSync(join(ROOT, r))) throw new Error(`Missing asset: ${r}`);
  }

  console.log(`Built ${count} pages into dist/`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
