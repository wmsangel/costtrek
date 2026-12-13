/**
 * Content-quality indexing gate (owner rule 08.12.2026: no demo data, no stubs,
 * every figure carries a source and a date). A page is indexable only once it
 * passes that bar; everything else is noindex,follow and left out of the sitemap.
 * It is an allow-list: a new section stays out until it is added here.
 *
 * Paths are locale-less, e.g. "calculators/loan-calculator".
 */

import { US_CITY_SLUGS } from "@/lib/data/usCities";

/** Calculators that are pure arithmetic on the visitor's own inputs. */
const MATH_CALCULATORS = new Set(["loan-calculator", "mortgage-calculator", "car-loan-calculator"]);

/** Pages with no data of ours on them. */
const PLAIN_PAGES = new Set(["", "contact", "support", "privacy", "cookies"]);

export function contentIndexable(path: string): boolean {
  const [section, slug, sub] = path.replace(/^\/+|\/+$/g, "").split("/");
  // US city pages: built only from BEA RPP 2024 + Census ACS 2023 (stage 2, 13.12.2026).
  if (section === "cost-of-living") return !!slug && !sub && US_CITY_SLUGS.has(slug);
  if (section === "calculators") return !slug || (!sub && MATH_CALCULATORS.has(slug));
  return !slug && PLAIN_PAGES.has(section);
}
