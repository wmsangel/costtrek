import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { contentIndexable } from "@/lib/seo/quality";
import { pageMetadata } from "@/lib/seo/site";
import { checkPage } from "../scripts/check-index.mjs";

describe("contentIndexable", () => {
  it("keeps verified US pages and drops estimate-based ones", () => {
    expect(contentIndexable("cost-of-living/austin-tx")).toBe(true);
    expect(contentIndexable("cost-of-living/munich-de")).toBe(false);
    expect(contentIndexable("compare/austin-tx-vs-boston-ma")).toBe(true);
    expect(contentIndexable("compare/austin-tx-vs-munich-de")).toBe(false);
    expect(contentIndexable("compare-countries/italy-vs-spain")).toBe(false);
    expect(contentIndexable("best/cheapest")).toBe(false);
    expect(contentIndexable("calculators/loan-calculator")).toBe(true);
    expect(contentIndexable("calculators/loan-calculator/10000")).toBe(false);
    expect(contentIndexable("calculators/take-home-pay-calculator")).toBe(false);
  });

  it("sets noindex without hreflang on dropped pages", () => {
    const m = pageMetadata({ locale: "es", title: "t", description: "d", path: "best/cheapest", canonicalLocale: "en" });
    expect(m.robots).toEqual({ index: false, follow: true });
    expect(m.alternates?.languages).toBeUndefined();
    expect(String(m.alternates?.canonical)).toContain("/es/best/cheapest");
  });

  it("never lists a dropped page in the sitemap", () => {
    for (const e of sitemap()) {
      const path = new URL(e.url).pathname.split("/").slice(2).join("/");
      expect(contentIndexable(path), e.url).toBe(true);
    }
  });
});

describe("build gate checkPage", () => {
  it("rejects placeholder and TODO even in pending sections", () => {
    expect(checkPage("compare", "<p>survey (placeholder)</p>")).toHaveLength(1);
    expect(checkPage("guides", "<p>TODO: write</p>")).toHaveLength(1);
    expect(checkPage("guides", "<p>todo el mundo</p>")).toHaveLength(0);
  });

  it("requires sources and bans estimate wording once a section is done", () => {
    expect(checkPage("cost-of-living", "<p>Our estimate</p>", [])).toHaveLength(2);
    expect(checkPage("cost-of-living", '<p data-sources="">BEA 2023</p>', [])).toHaveLength(0);
    expect(checkPage("cost-of-living", "<script>estimate placeholder</script><p data-sources>x</p>", [])).toHaveLength(0);
  });
});
