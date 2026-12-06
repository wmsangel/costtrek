import { describe, expect, it } from "vitest";
import { CITIES, overallIndex } from "@/lib/cities";
import { getCountry } from "@/lib/data";
import {
  avgCostIndex,
  citiesInCountry,
  countriesWithCities,
} from "@/lib/countryStats";

describe("cities.ts data invariants", () => {
  it("slugs are unique and match name-code lowercase form", () => {
    const slugs = CITIES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const c of CITIES) {
      // US cities use state code (`new-york-ny`); others use ISO country (`lisbon-pt`).
      expect(c.slug).toBe(c.slug.toLowerCase());
      expect(c.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*-[a-z]{2}$/);
    }
  });

  it("overallIndex is a finite positive number for every city", () => {
    for (const c of CITIES) {
      const idx = overallIndex(c);
      expect(Number.isFinite(idx), c.slug).toBe(true);
      expect(idx, c.slug).toBeGreaterThan(0);
    }
  });

  it("every city has a country in countries.ts", () => {
    for (const c of CITIES) {
      expect(getCountry(c.countryCode), c.slug).toBeTruthy();
    }
  });

  it("medianRent1br > 0 and breakdown values are finite", () => {
    for (const c of CITIES) {
      expect(c.medianRent1br, c.slug).toBeGreaterThan(0);
      for (const [k, v] of Object.entries(c.breakdown)) {
        expect(Number.isFinite(v), `${c.slug}.${k}`).toBe(true);
      }
    }
  });
});

describe("countryStats", () => {
  it("avgCostIndex is non-zero for every country with cities", () => {
    for (const co of countriesWithCities()) {
      expect(avgCostIndex(co.code), co.code).not.toBe(0);
      expect(avgCostIndex(co.code), co.code).toBeGreaterThan(0);
    }
  });

  it("citiesInCountry is sorted by ascending overall index", () => {
    for (const co of countriesWithCities()) {
      const list = citiesInCountry(co.code);
      for (let i = 1; i < list.length; i++) {
        expect(overallIndex(list[i])).toBeGreaterThanOrEqual(
          overallIndex(list[i - 1]),
        );
      }
    }
  });
});
