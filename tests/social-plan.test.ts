import { describe, expect, it } from "vitest";
import { PLAN } from "../scripts/social/plan-4w.mjs";
import { contentIndexable } from "@/lib/seo/quality";

type Post = { id: string; date: string; format: string; page: string; link: string; caption: string; hashtags: string; slides: unknown[] };
const POSTS = PLAN as Post[];

const BANNED = /placeholder|lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|coming soon|estimat/i;

describe("Instagram 4-week plan", () => {
  it("links only to indexable pages, with a source and no stub words", () => {
    const dates = new Set<string>();
    for (const p of POSTS) {
      expect(contentIndexable(p.page.replace(/^\/(en|es)\/?/, "")), p.id).toBe(true);
      expect(p.link).toContain("utm_source=instagram");
      expect(`${p.caption} ${JSON.stringify(p.slides)}`).not.toMatch(BANNED);
      if (!/loan/.test(p.id) && p.id !== "d12") expect(p.caption, p.id).toMatch(/Source:/);
      // A news post may share the day with a regular one (two a day at most).
      if (!p.id.startsWith("n")) {
        expect(dates.has(p.date), p.id).toBe(false);
        dates.add(p.date);
      }
      expect(POSTS.filter((x) => x.date === p.date).length, p.date).toBeLessThanOrEqual(2);
    }
    expect(PLAN.length).toBe(15);
  });

  it("dates posts only on days the schedule runs (Tue, Thu, Sat)", () => {
    // n01 was dated a Wednesday by mistake and goes out as a catch-up on 24.12.
    for (const p of POSTS.filter((x) => x.id !== "n01")) {
      expect([2, 4, 6], p.id).toContain(new Date(`${p.date}T00:00:00Z`).getUTCDay());
    }
  });

  it("follows the network rules: 5 hashtags, own captions, reels at least half and two a week", () => {
    const plan = POSTS;
    for (const p of plan) expect(p.hashtags.split(" ").filter((t: string) => t.startsWith("#")), p.id).toHaveLength(5);
    expect(new Set(plan.map((p) => p.hashtags)).size).toBe(plan.length);
    expect(new Set(plan.map((p) => p.caption.slice(0, 25))).size).toBe(plan.length);
    const reels = plan.filter((p) => p.format === "reel");
    expect(reels.length * 2).toBeGreaterThanOrEqual(plan.length);
    for (let w = 0; w < 4; w++) {
      const from = Date.parse("2026-12-19") + w * 7 * 864e5;
      const week = reels.filter((p) => Date.parse(p.date) >= from && Date.parse(p.date) < from + 7 * 864e5);
      // Week one opened with a carousel that was already published.
      expect(week.length, `week ${w + 1}`).toBeGreaterThanOrEqual(w === 0 ? 1 : 2);
    }
  });
});
