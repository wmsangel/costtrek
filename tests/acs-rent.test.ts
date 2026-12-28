import { describe, expect, it } from "vitest";
import acsRent from "@/lib/data/sources/acs-rent.json";
import bea from "@/lib/data/sources/bea-rpp.json";
import { US_CITY_SLUGS, usCityStats, rentUrl, SOURCES } from "@/lib/data/usCities";
import { usCityText } from "@/lib/content/usCityText";
import { getCity } from "@/lib/cities";

const rents = acsRent.rents as Record<string, { cbsa: string; value: number }>;

describe("metro median gross rent (ACS B25064)", () => {
  it("comes from one fetched file, for the same metro areas as the BEA figures", () => {
    for (const slug of US_CITY_SLUGS) {
      expect(rents[slug].cbsa, slug).toBe((bea.cities as Record<string, { cbsa: string }>)[slug].cbsa);
      expect(usCityStats(slug)!.rent!.value, slug).toBe(rents[slug].value);
      expect(getCity(slug)!.medianGrossRentUsd, slug).toBe(rents[slug].value);
    }
  });
  it("states the year and the mirror on the page and links to that metro's table", () => {
    expect(SOURCES.acs.year).toBe(acsRent.year);
    for (const l of ["en", "es"] as const) {
      const t = usCityText(l, "X", usCityStats("austin-tx")!, []);
      expect(t.ui.acs).toContain(String(acsRent.year));
      expect(t.ui.acs).toContain("Census Reporter");
    }
    expect(rentUrl("austin-tx")).toBe("https://censusreporter.org/data/table/?table=B25064&geo_ids=31000US12420");
  });
});
