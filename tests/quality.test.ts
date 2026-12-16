import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { contentIndexable } from "@/lib/seo/quality";
import { pageMetadata } from "@/lib/seo/site";
import { checkPage } from "../scripts/check-index.mjs";

describe("contentIndexable", () => {
  it("allows only pages with no unsourced data", () => {
    for (const p of ["", "contact", "privacy", "calculators", "calculators/loan-calculator", "cost-of-living/austin-tx", "calculators/loan-calculator/15000", "calculators/loan-calculator/50000"]) {
      expect(contentIndexable(p), p).toBe(true);
    }
    for (const p of ["cost-of-living/london-uk", "cost-of-living/austin-tx/x", "compare/austin-tx-vs-boston-ma", "country/spain", "countries",
      "guides", "guides/x", "about", "methodology", "terms", "best/cheapest", "calculators/loan-calculator/30000",
      "calculators/take-home-pay-calculator", "calculators/loan-calculator/30000", "calculators/loan-calculator/15000/x", "calculators/mortgage-calculator/400000", "some-new-section"]) {
      expect(contentIndexable(p), p).toBe(false);
    }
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
  it("rejects stubs and estimate wording on any indexable page", () => {
    expect(checkPage("home", "<p>survey (placeholder)</p>")).toHaveLength(1);
    expect(checkPage("support", "<p>TODO: write</p>")).toHaveLength(1);
    expect(checkPage("support", "<p>Coming soon</p>")).toHaveLength(1);
    expect(checkPage("calculators", "<p>Our estimate</p>")).toHaveLength(1);
    expect(checkPage("support", "<p>todo el mundo</p>")).toHaveLength(0);
  });

  it("bans the same words on noindex pages but asks them for no sources block", () => {
    expect(checkPage("best", "<p>estimaciones</p>", false)).toHaveLength(1);
    expect(checkPage("compare", "<p>nothing here yet</p>", false)).toHaveLength(0);
  });

  it("requires a sources block on data pages", () => {
    expect(checkPage("cost-of-living", "<p>BEA</p>")).toEqual(["no sources block"]);
    expect(checkPage("cost-of-living", '<p data-sources="">BEA 2023</p>')).toHaveLength(0);
    expect(checkPage("cost-of-living", "<script>estimate placeholder</script><p data-sources>x</p>")).toHaveLength(0);
  });
});
