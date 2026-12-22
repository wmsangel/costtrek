import { describe, expect, it } from "vitest";
import { metroRows, usHubText } from "@/lib/content/usHubText";
import { contentIndexable } from "@/lib/seo/quality";
import { inNewYearWindow, NY_SCRIPT } from "@/lib/newYear";

describe("cost-of-living hub", () => {
  it("is indexable and lists all 24 metros, most expensive first", () => {
    expect(contentIndexable("cost-of-living")).toBe(true);
    const rows = metroRows("en");
    expect(rows).toHaveLength(24);
    expect(rows[0].allItems).toBeGreaterThanOrEqual(rows[23].allItems);
  });

  it("has full text without estimate wording in both languages", () => {
    for (const l of ["en", "es"] as const) {
      const t = usHubText(l, metroRows(l));
      const all = JSON.stringify(t);
      expect(all).not.toMatch(/estimat|estimad|estimaci|undefined|NaN/i);
      expect(t.faq.length).toBeGreaterThanOrEqual(4);
      expect([t.lead, ...t.stands, ...t.steps, ...t.faq.map((f) => f.a)].join(" ").split(/\s+/).length).toBeGreaterThan(300);
    }
  });
});

describe("New Year window", () => {
  it("runs from 24.12.2026 to 10.01.2027 and switches itself off", () => {
    expect(inNewYearWindow(new Date(2026, 11, 23))).toBe(false);
    expect(inNewYearWindow(new Date(2026, 11, 24))).toBe(true);
    expect(inNewYearWindow(new Date(2027, 0, 10))).toBe(true);
    expect(inNewYearWindow(new Date(2027, 0, 11))).toBe(false);
    expect(inNewYearWindow(new Date(2027, 11, 25))).toBe(false);
    expect(() => new Function(NY_SCRIPT)).not.toThrow();
  });
});
