import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { localeIndexable, locales } from "@/lib/i18n/config";

describe("src/app/sitemap.ts", () => {
  it("two calls produce identical results", () => {
    const a = sitemap();
    const b = sitemap();
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  it("has no duplicate URLs, all https, only indexable locales", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) {
      expect(url.startsWith("https://")).toBe(true);
      const path = url.replace(/^https:\/\/[^/]+/, "");
      const loc = path.split("/").filter(Boolean)[0];
      expect(locales.includes(loc as (typeof locales)[number])).toBe(true);
      expect(localeIndexable(loc as (typeof locales)[number])).toBe(true);
    }
  });

  it("includes home and hubs for each indexable locale", () => {
    const urls = new Set(sitemap().map((e) => e.url));
    for (const loc of locales.filter(localeIndexable)) {
      expect(urls.has(`https://costtrek.com/${loc}`)).toBe(true);
      expect(urls.has(`https://costtrek.com/${loc}/countries`)).toBe(true);
      expect(urls.has(`https://costtrek.com/${loc}/guides`)).toBe(true);
      expect(urls.has(`https://costtrek.com/${loc}/calculators`)).toBe(true);
      expect(urls.has(`https://costtrek.com/${loc}/find-your-city`)).toBe(true);
    }
  });
});
