/**
 * Content-quality indexing gate (owner decision 08.12.2026): only pages built on
 * real, sourced data may be indexed. Anything that rests on our own estimates is
 * noindex,follow and left out of the sitemap until its data is verified.
 *
 * Paths are locale-less, e.g. "cost-of-living/austin-tx".
 */
import { getCity } from "@/lib/cities";

/** Calculators that are pure arithmetic on the visitor's own inputs. */
const MATH_CALCULATORS = new Set(["loan-calculator", "mortgage-calculator", "car-loan-calculator"]);

/** A city counts as verified when it carries real official data (Census ACS rent). */
export function cityVerified(slug: string): boolean {
  return getCity(slug)?.medianGrossRentUsd !== undefined;
}

export function contentIndexable(path: string): boolean {
  const [section, slug, sub] = path.replace(/^\/+|\/+$/g, "").split("/");
  switch (section) {
    case "cost-of-living":
      return cityVerified(slug);
    case "compare": {
      const [a, b] = (slug ?? "").split("-vs-");
      return cityVerified(a) && cityVerified(b);
    }
    case "compare-countries": // templated pairs of not-yet-verified country data
    case "best": // rankings built on estimated scores
    case "find-your-city": // match scores built on estimates
      return false;
    case "calculators":
      if (!slug) return true;
      return !sub && MATH_CALCULATORS.has(slug);
    default:
      return true;
  }
}
