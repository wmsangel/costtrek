/**
 * Content-quality indexing gate (owner rule 08.12.2026: no demo data, no stubs,
 * every figure carries a source and a date). A page is indexable only once it
 * passes that bar; everything else is noindex,follow and left out of the sitemap.
 * It is an allow-list: a new section stays out until it is added here.
 *
 * Paths are locale-less, e.g. "calculators/loan-calculator".
 */

import { US_CITY_SLUGS } from "@/lib/data/usCities";
import { OPEN_AMOUNTS } from "@/lib/content/loanAmountText";
import { OPEN_US_PAIRS } from "@/lib/data/usCompare";

/** Calculators that are pure arithmetic on the visitor's own inputs. */
const MATH_CALCULATORS = new Set(["loan-calculator", "mortgage-calculator", "car-loan-calculator"]);

/** Loan amounts (URL segment) with their own text and indexable. */
export const OPEN_LOAN_AMOUNTS = new Set(OPEN_AMOUNTS.map(String));

/** Pages with no data of ours on them. */
const PLAIN_PAGES = new Set(["", "contact", "support", "privacy", "cookies"]);

export function contentIndexable(path: string): boolean {
  const [section, slug, sub, extra] = path.replace(/^\/+|\/+$/g, "").split("/");
  // Loan-amount pages open to the index: pure arithmetic, own text per amount (14.12.2026 decision).
  // 30-day check: if impressions on these do not grow, return them to noindex.
  if (section === "calculators" && slug === "loan-calculator" && sub) return !extra && OPEN_LOAN_AMOUNTS.has(sub);
  // US city-vs-city pages: curated pairs on BEA RPP + Census ACS (stage 3, 16.12.2026).
  if (section === "compare") return !!slug && !sub && OPEN_US_PAIRS.has(slug);
  // US city pages: built only from BEA RPP 2024 + Census ACS 2023 (stage 2, 13.12.2026).
  if (section === "cost-of-living") return !sub && (!slug || US_CITY_SLUGS.has(slug));
  if (section === "calculators") return !slug || (!sub && MATH_CALCULATORS.has(slug));
  return !slug && PLAIN_PAGES.has(section);
}
