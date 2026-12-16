import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { OPEN_US_PAIRS, usPairStats, pairKey } from "@/lib/data/usCompare";
import { usCompareText } from "@/lib/content/usCompareText";
import { contentIndexable } from "@/lib/seo/quality";

const BANNED = /placeholder|lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|coming soon|estimat|estimad|schätz/i;

describe("open US compare pages", () => {
  it("pairs are canonical and indexable; others are not", () => {
    for (const k of OPEN_US_PAIRS) {
      const [a, b] = k.split("-vs-");
      expect(a < b, k).toBe(true);
      expect(contentIndexable(`compare/${k}`)).toBe(true);
      expect(contentIndexable(`compare/${k}/x`)).toBe(false);
      expect(usPairStats(a, b)).not.toBeNull();
    }
    expect(contentIndexable("compare/austin-tx-vs-london-uk")).toBe(false);
    expect(contentIndexable(`compare/${pairKey("detroit-mi", "columbus-oh")}`)).toBe(false);
  });
  it("text is sourced arithmetic, distinct per pair, no stub words, en and es", () => {
    const leads = new Set<string>();
    for (const k of OPEN_US_PAIRS) {
      const [a, b] = k.split("-vs-");
      const p = usPairStats(a, b)!;
      expect(p.hi.values.allItems).toBeGreaterThanOrEqual(p.lo.values.allItems);
      for (const l of ["en", "es"] as const) {
        const t = usCompareText(l, p.hi.area, p.lo.area, p);
        const all = [t.lead, t.driverText, t.salary, t.rent ?? "", ...t.faq.map((f) => f.q + f.a)].join(" ");
        expect(all, `${k} ${l}`).not.toMatch(BANNED);
        expect(t.faq.length).toBeGreaterThanOrEqual(4);
        expect(t.salary).toMatch(/\$|US\$|\d/);
        if (l === "en") leads.add(t.driverText.replace(/[\d.,$%]+/g, "#").replace(new RegExp(p.hi.area + "|" + p.lo.area, "g"), "X"));
      }
    }
    expect(leads.size).toBeGreaterThanOrEqual(3); // more than one text shape across pairs
  });
  it("sitemap lists open pairs in en and es", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const k of OPEN_US_PAIRS) {
      expect(urls).toContain(`/en/compare/${k}`);
      expect(urls).toContain(`/es/compare/${k}`);
    }
  });
});
