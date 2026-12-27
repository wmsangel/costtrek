import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { US_CITY_SLUGS, priceHistory, usCityStats, SOURCES } from "@/lib/data/usCities";
import { priceHistoryText } from "@/lib/content/priceHistoryText";

describe("price level history on US city pages", () => {
  it("has a full series for every metro that ends at the value shown on the page", () => {
    for (const slug of US_CITY_SLUGS) {
      const h = priceHistory(slug)!;
      expect(h.years[0]).toBe(2008);
      expect(h.years.at(-1)).toBe(SOURCES.bea.year);
      expect(h.allItems).toHaveLength(h.years.length);
      expect(h.housing).toHaveLength(h.years.length);
      expect(h.allItems.at(-1)).toBe(usCityStats(slug)!.values.allItems);
      expect([...h.allItems, ...h.housing].every(Number.isFinite)).toBe(true);
    }
  });
  it("describes the direction of change correctly and says it is not inflation", () => {
    for (const slug of US_CITY_SLUGS) {
      const h = priceHistory(slug)!;
      const change = h.allItems.at(-1)! - h.allItems[0];
      const t = priceHistoryText("en", "X", slug)!;
      const expected = Math.abs(change) < 0.95 ? "stayed about" : change > 0 ? "more expensive" : "cheaper";
      expect(t.summary, slug).toContain(expected);
      expect(t.ui.note).toContain("does not show inflation");
      expect(priceHistoryText("es", "X", slug)!.ui.note).toContain("no mide la inflación");
    }
  });
  it("is on the city page and reports events", () => {
    expect(readFileSync("src/components/UsCityPage.tsx", "utf8")).toContain("<PriceHistory");
    const c = readFileSync("src/components/PriceHistory.tsx", "utf8");
    expect(c).toContain('track("download"');
    expect(c).toContain('track("tool_used"');
  });
});
