/**
 * Build gate: fails when an indexable page shows unfinished or unsourced content.
 *
 * - "placeholder" / "TODO" are banned on every indexable page, no exceptions.
 * - "estimate" wording is banned, and data pages must carry a sources block
 *   (an element with data-sources), on every section NOT listed in PENDING.
 *   PENDING is the not-yet-rewritten backlog; each stage removes entries, and the
 *   last stage leaves it empty. Never add a section back.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

export const PENDING = ["home", "cost-of-living", "compare", "country", "countries", "guides", "calculators", "about", "methodology", "support", "contact", "privacy", "cookies", "terms"];
const DATA_SECTIONS = new Set(["cost-of-living", "compare", "country", "compare-countries"]);
const HARD = [/placeholder/i, /\bTODO\b/];
const SOFT = [/\bestimat/i, /\bestimad|\bestimaci[oó]n/i];

export function visibleText(html) {
  return html
    .replace(/<(script|style|template|svg|noscript)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ");
}

export function isNoindex(html) {
  return /<meta name="robots" content="noindex/i.test(html);
}

/** @returns {string[]} problems for one indexable page */
export function checkPage(section, html, pending = PENDING) {
  const text = visibleText(html);
  const out = HARD.filter((r) => r.test(text)).map((r) => `banned ${r}`);
  if (!pending.includes(section)) {
    out.push(...SOFT.filter((r) => r.test(text)).map((r) => `banned ${r}`));
    if (DATA_SECTIONS.has(section) && !/\sdata-sources[\s=>]/.test(html)) out.push("no sources block");
  }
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
  for (const locale of ["en", "es", "de", "fr", "pt"]) {
    const files = [];
    if (existsSync(join(root, `${locale}.html`))) files.push(join(root, `${locale}.html`));
    if (existsSync(join(root, locale))) files.push(...htmlFiles(join(root, locale)));
    for (const file of files) {
      const html = readFileSync(file, "utf8");
      if (isNoindex(html)) continue;
      const rel = relative(root, file).replace(/\.html$/, "");
      const section = rel.split("/")[1] ?? "home";
      checked++;
      for (const p of checkPage(section, html)) failures.push(`${rel}: ${p}`);
    }
  }
  if (checked === 0) failures.push("no indexable pages found — is the build output present?");
  if (failures.length) {
    console.error(`check-index: ${failures.length} problem(s)\n` + failures.slice(0, 40).join("\n"));
    process.exit(1);
  }
  console.log(`check-index: ${checked} indexable pages OK; sections still pending rewrite: ${PENDING.length}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
