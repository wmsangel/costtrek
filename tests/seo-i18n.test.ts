import { describe, expect, it } from "vitest";
import { localeIndexable, locales } from "@/lib/i18n/config";
import {
  HEADLINE_COUNTRY_CODES,
  countryPairIndexable,
} from "@/lib/seo/indexable";

describe("localeIndexable", () => {
  it("is true only for en and es", () => {
    expect(locales.filter(localeIndexable).sort()).toEqual(["en", "es"]);
    for (const l of locales) {
      expect(localeIndexable(l)).toBe(l === "en" || l === "es");
    }
  });
});

describe("countryPairIndexable", () => {
  it("is symmetric for every pair of headline countries", () => {
    const codes = [...HEADLINE_COUNTRY_CODES];
    for (const a of codes) {
      for (const b of codes) {
        if (a === b) continue;
        expect(countryPairIndexable(a, b)).toBe(true);
        expect(countryPairIndexable(a, b)).toBe(countryPairIndexable(b, a));
      }
    }
  });

  it("never depends on argument order across major set samples", () => {
    const samples = ["US", "GB", "DE", "FR", "PT", "TH", "AR", "XX"];
    for (const a of samples) {
      for (const b of samples) {
        expect(countryPairIndexable(a, b)).toBe(countryPairIndexable(b, a));
      }
    }
  });
});
