/**
 * City-vs-city figures for the US metros, computed only from the BEA Regional
 * Price Parities and Census ACS numbers in `usCities.ts`. Pairs open to the
 * index are a short curated list of well-known routes; every other pair keeps
 * the "being rebuilt" notice (noindex) until it gets its own text.
 */
import { usCityStats, MEASURES, type Measure, type UsCityStats } from "./usCities";

/** Canonical keys: slugs sorted, `a-vs-b` with a < b. */
const PAIRS: [string, string][] = [
  ["new-york-ny", "los-angeles-ca"],
  ["new-york-ny", "miami-fl"],
  ["new-york-ny", "chicago-il"],
  ["new-york-ny", "boston-ma"],
  ["los-angeles-ca", "san-francisco-ca"],
  ["san-francisco-ca", "seattle-wa"],
  ["seattle-wa", "portland-or"],
  ["austin-tx", "dallas-tx"],
  ["austin-tx", "houston-tx"],
  ["austin-tx", "denver-co"],
  ["atlanta-ga", "charlotte-nc"],
  ["miami-fl", "atlanta-ga"],
  ["phoenix-az", "las-vegas-nv"],
  ["chicago-il", "minneapolis-mn"],
];

export const pairKey = (x: string, y: string) => (x < y ? `${x}-vs-${y}` : `${y}-vs-${x}`);
export const OPEN_US_PAIRS = new Set(PAIRS.map(([x, y]) => pairKey(x, y)));

export type UsPairStats = {
  /** The more expensive metro by all-items price level, and the cheaper one. */
  hi: UsCityStats;
  lo: UsCityStats;
  /** Percent by which `hi` is above `lo` (all items), one decimal. */
  gapPct: number;
  /** Per measure: hi minus lo, in index points (one decimal). */
  gaps: Record<Measure, number>;
  /** Component with the biggest gap between the two metros. */
  driver: Exclude<Measure, "allItems">;
  /** Same purchasing power: income needed in `hi` to match `incomeLo` in `lo`. */
  needInHi: (incomeLo: number) => number;
  rentGap: { hi: number; lo: number } | null;
};

const r1 = (n: number) => Math.round(n * 10) / 10;

export function usPairStats(x: string, y: string): UsPairStats | null {
  if (!OPEN_US_PAIRS.has(pairKey(x, y))) return null;
  const a = usCityStats(x);
  const b = usCityStats(y);
  if (!a || !b) return null;
  const [hi, lo] = a.values.allItems >= b.values.allItems ? [a, b] : [b, a];
  const gaps = Object.fromEntries(MEASURES.map((m) => [m, r1(hi.values[m] - lo.values[m])])) as Record<Measure, number>;
  const comps = (["housing", "goods", "utilities", "otherServices"] as const).slice();
  comps.sort((p, q) => Math.abs(gaps[q]) - Math.abs(gaps[p]));
  return {
    hi,
    lo,
    gapPct: r1(((hi.values.allItems - lo.values.allItems) / lo.values.allItems) * 100),
    gaps,
    driver: comps[0],
    needInHi: (income) => Math.round((income * hi.values.allItems) / lo.values.allItems / 100) * 100,
    rentGap: hi.rent && lo.rent ? { hi: hi.rent.value, lo: lo.rent.value } : null,
  };
}

/** Open pairs as [slug, slug], optionally only those that include `slug`. */
export function openPairs(slug?: string): [string, string][] {
  return PAIRS.filter(([x, y]) => !slug || x === slug || y === slug).map(([x, y]) => (x < y ? [x, y] : [y, x]));
}
