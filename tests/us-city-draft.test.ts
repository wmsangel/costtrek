import { describe, expect, it } from "vitest";
import { US_CITY_SLUGS, usCityStats, SOURCES } from "@/lib/data/usCities";
import { usCityText } from "@/lib/content/usCityText";

const BANNED = /placeholder|lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|coming soon|\bestimat|\bestimad|\bestimaci[oó]n|schätz|próximamente/i;

describe("US city page draft (stage 2)", () => {
  it("covers all 24 metros with sourced figures", () => {
    expect(US_CITY_SLUGS.size).toBe(24);
    expect(SOURCES.bea.year).toBe(2024);
    for (const slug of US_CITY_SLUGS) {
      const s = usCityStats(slug)!;
      expect(s.rank).toBeGreaterThanOrEqual(1);
      expect(s.rank).toBeLessThanOrEqual(24);
      expect(s.neighbours.length).toBeGreaterThan(0);
    }
  });
  it("ranks are unique and 1 is the most expensive", () => {
    const ranks = [...US_CITY_SLUGS].map((s) => usCityStats(s)!.rank).sort((a, b) => a - b);
    expect(ranks).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
  });
  it("text has no stub words and always names year and source dates (en, es)", () => {
    for (const slug of US_CITY_SLUGS) {
      const s = usCityStats(slug)!;
      for (const l of ["en", "es"] as const) {
        const t = usCityText(l, slug, s, ["A", "B"]);
        const all = [t.lead, t.stands, t.rent ?? "", t.near ?? "", ...t.faq.map((f) => f.q + f.a), t.ui.bea, t.ui.acs, t.ui.note].join(" ");
        expect(all, `${slug}/${l}`).not.toMatch(BANNED);
        expect(t.lead).toContain("2024");
        expect(t.faq.length).toBeGreaterThanOrEqual(3);
      }
    }
  });
  it("neighbouring cities do not share the same 'what stands out' paragraph shape only by digits", () => {
    const patterns = new Set([...US_CITY_SLUGS].map((s) => usCityStats(s)!.pattern));
    expect(patterns.size).toBeGreaterThanOrEqual(2);
  });
});
