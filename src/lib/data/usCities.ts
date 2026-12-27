/**
 * Sourced figures for the 24 US metros, derived only from the BEA Regional Price
 * Parities file (`sources/bea-rpp.json`) and the Census ACS median gross rent
 * (`sources/price-parities-2026-08.json`). Nothing here is estimated: ranks,
 * gaps and neighbours are computed from those two sources.
 */
import bea from "./sources/bea-rpp.json";
import census from "./sources/price-parities-2026-08.json";

export type Measure = "allItems" | "goods" | "housing" | "utilities" | "otherServices";
export const MEASURES: Measure[] = ["allItems", "housing", "goods", "utilities", "otherServices"];
const COMPONENTS: Exclude<Measure, "allItems">[] = ["housing", "goods", "utilities", "otherServices"];

type Row = { slug: string; area: string } & Record<Measure, number> & { rent: number | null };

const ROWS: Row[] = Object.entries(bea.cities).map(([slug, c]) => {
  const city = c as { area: string } & Record<Measure, number>;
  const acs = census.usMetros.find((m) => m.citySlug === slug);
  return { slug, area: city.area, allItems: city.allItems, goods: city.goods, housing: city.housing, utilities: city.utilities, otherServices: city.otherServices, rent: acs?.medianGrossRentUsd ?? null };
});

export const US_CITY_SLUGS = new Set(ROWS.map((r) => r.slug));

export const SOURCES = {
  bea: { year: bea.year, released: bea.released, retrieved: bea.retrieved, url: bea.page, file: bea.url },
  acs: { year: 2023, retrieved: "2026-08-18", url: "https://data.census.gov/table?q=B25064" },
  total: ROWS.length,
};

export type UsCityStats = {
  slug: string;
  area: string;
  values: Record<Measure, number>;
  /** Percent above (+) or below (−) the US average, one decimal. */
  diff: Record<Measure, number>;
  /** 1 = most expensive of the 24 metros. */
  rank: number;
  /** housing minus all items, in index points. */
  housingGap: number;
  pattern: "housing" | "broad" | "below" | "near";
  lowest: { measure: Exclude<Measure, "allItems">; value: number };
  highest: { measure: Exclude<Measure, "allItems">; value: number };
  rent: { value: number; rank: number } | null;
  /** Closest price level among the other metros: next more expensive, next cheaper. */
  neighbours: { slug: string; allItems: number }[];
};

/** All-items and housing price level for every published year. */
export function priceHistory(slug: string): { years: number[]; allItems: number[]; housing: number[] } | null {
  const h = (bea.history as Record<string, { allItems: number[]; housing: number[] }>)[slug];
  return h ? { years: bea.years, ...h } : null;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export function usCityStats(slug: string): UsCityStats | null {
  const row = ROWS.find((r) => r.slug === slug);
  if (!row) return null;
  const byPrice = [...ROWS].sort((a, b) => b.allItems - a.allItems);
  const values = { allItems: row.allItems, goods: row.goods, housing: row.housing, utilities: row.utilities, otherServices: row.otherServices };
  const diff = Object.fromEntries(MEASURES.map((m) => [m, r1(values[m] - 100)])) as Record<Measure, number>;
  const housingGap = r1(row.housing - row.allItems);
  const sorted = [...COMPONENTS].sort((a, b) => values[a] - values[b]);
  const rentRows = ROWS.filter((r) => r.rent != null).sort((a, b) => (b.rent as number) - (a.rent as number));
  const idx = byPrice.findIndex((r) => r.slug === slug);
  const pattern: UsCityStats["pattern"] =
    housingGap >= 20 ? "housing" : row.allItems < 97 ? "below" : row.allItems >= 103 ? "broad" : "near";
  return {
    slug,
    area: row.area,
    values,
    diff,
    rank: idx + 1,
    housingGap,
    pattern,
    lowest: { measure: sorted[0], value: values[sorted[0]] },
    highest: { measure: sorted[sorted.length - 1], value: values[sorted[sorted.length - 1]] },
    rent: row.rent == null ? null : { value: row.rent, rank: rentRows.findIndex((r) => r.slug === slug) + 1 },
    neighbours: [byPrice[idx - 1], byPrice[idx + 1]].filter(Boolean).map((r) => ({ slug: r.slug, allItems: r.allItems })),
  };
}
