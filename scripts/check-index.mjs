/**
 * Build gate: fails when a page shows stubs, demo or unsourced content.
 * No exceptions list.
 * - every page, indexed or not: stub words (placeholder, TODO, FIXME, TBD, lorem
 *   ipsum, coming soon) and "estimate" wording in all five languages;
 * - indexable data pages: a sources block (an element with data-sources).
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const DATA_SECTIONS = new Set(["cost-of-living", "compare", "country", "compare-countries"]);
const HARD = [/placeholder/i, /\bTODO\b/, /\bFIXME\b/, /\bTBD\b/, /lorem ipsum/i, /coming soon/i, /próximamente/i];
const SOFT = [/\bestimat/i, /\bestimad|\bestimaci[oó]n/i, /schätz/i];

export function visibleText(html) {
  return html
    .replace(/<(script|style|template|svg|noscript)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ");
}

export function isNoindex(html) {
  return /<meta name="robots" content="noindex/i.test(html);
}

/** @returns {string[]} problems for one page */
export function checkPage(section, html, indexable = true) {
  const text = visibleText(html);
  const out = [...HARD, ...SOFT].filter((r) => r.test(text)).map((r) => `banned ${r}`);
  if (indexable && DATA_SECTIONS.has(section) && !/\sdata-sources[\s=>]/.test(html)) out.push("no sources block");
  return out;
}

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

function main() {
  const root = ".next/server/app";
  const failures = [];
  let checked = 0;
  let indexed = 0;
  for (const locale of ["en", "es", "de", "fr", "pt"]) {
    const files = [];
    if (existsSync(join(root, `${locale}.html`))) files.push(join(root, `${locale}.html`));
    if (existsSync(join(root, locale))) files.push(...htmlFiles(join(root, locale)));
    for (const file of files) {
      const html = readFileSync(file, "utf8");
      const indexable = !isNoindex(html);
      if (indexable) indexed++;
      const rel = relative(root, file).replace(/\.html$/, "");
      const section = rel.split("/")[1] ?? "home";
      checked++;
      for (const p of checkPage(section, html, indexable)) failures.push(`${rel}: ${p}`);
    }
  }
  if (indexed === 0) failures.push("no indexable pages found — is the build output present?");
  if (failures.length) {
    console.error(`check-index: ${failures.length} problem(s)\n` + failures.slice(0, 40).join("\n"));
    process.exit(1);
  }
  console.log(`check-index: ${checked} pages OK, ${indexed} indexable`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
