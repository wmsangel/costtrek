import { describe, expect, it } from "vitest";
import { PLAN } from "../scripts/social/plan-4w.mjs";
import { contentIndexable } from "@/lib/seo/quality";

const BANNED = /placeholder|lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|coming soon|estimat/i;

describe("Instagram 4-week plan", () => {
  it("links only to indexable pages, with a source and no stub words", () => {
    const dates = new Set<string>();
    for (const p of PLAN as any[]) {
      expect(contentIndexable(p.page.replace(/^\/(en|es)\/?/, "")), p.id).toBe(true);
      expect(p.link).toContain("utm_source=instagram");
      expect(`${p.caption} ${JSON.stringify(p.slides)}`).not.toMatch(BANNED);
      if (!/loan/.test(p.id) && p.id !== "d12") expect(p.caption, p.id).toMatch(/Source:/);
      expect(dates.has(p.date)).toBe(false);
      dates.add(p.date);
    }
    expect(PLAN.length).toBe(12);
  });
});
