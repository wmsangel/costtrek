import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { loanAmountContent, OPEN_AMOUNTS } from "@/lib/content/loanAmountText";
import { contentIndexable } from "@/lib/seo/quality";

const BANNED = /placeholder|lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|coming soon|\bestimat/i;

describe("open loan-amount pages", () => {
  it("opens only amounts that have their own text", () => {
    expect(OPEN_AMOUNTS.sort((a, b) => a - b)).toEqual([5000, 10000, 15000, 20000, 25000, 50000]);
    for (const a of [30000, 40000]) expect(contentIndexable(`calculators/loan-calculator/${a}`)).toBe(false);
  });
  it("each amount has distinct text, no stub words and a stated illustrative rate", () => {
    const insights = new Set<string>();
    const uses = new Set<string>();
    for (const a of OPEN_AMOUNTS) {
      const c = loanAmountContent(a)!;
      const all = [c.use, c.insight, ...c.faq.map((f) => f.q + f.a)].join(" ");
      expect(all, String(a)).not.toMatch(BANNED);
      expect(c.insight).toContain("illustrative");
      expect(c.faq.length).toBe(3);
      insights.add(c.insight.replace(/[\d$,.%]+/g, "#"));
      uses.add(c.use);
    }
    expect(insights.size).toBe(OPEN_AMOUNTS.length); // different shape, not only different digits
    expect(uses.size).toBe(OPEN_AMOUNTS.length);
  });
  it("sitemap lists the open amounts in en only", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const a of OPEN_AMOUNTS) {
      expect(urls).toContain(`/en/calculators/loan-calculator/${a}`);
      expect(urls).not.toContain(`/es/calculators/loan-calculator/${a}`);
    }
    expect(urls).not.toContain("/en/calculators/loan-calculator/30000");
  });
});
