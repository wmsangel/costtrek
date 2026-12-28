import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { leftover, suggestedRent } from "@/lib/leftover";
import { leftoverText } from "@/lib/content/leftoverText";

const from = { goods: 100, otherServices: 100, medianRent: 1000 };
const to = { goods: 110, otherServices: 90, medianRent: 1500 };

describe("money left after rent", () => {
  it("takes rent out first and returns the range of the two price ratios", () => {
    const r = leftover(5000, 1000, 1500, from, to);
    expect([r.leftFrom, r.leftTo]).toEqual([4000, 3500]);
    expect(r.needed).toEqual({ min: 1500 + 4000 * 0.9, max: 1500 + 4000 * 1.1 });
  });
  it("gives the same income for the same city", () => {
    expect(leftover(5000, 1000, 1000, from, from).needed).toEqual({ min: 5000, max: 5000 });
    expect(suggestedRent(1200, from, from)).toBe(1200);
  });
  it("scales the rent by the two medians and has no answer when rent eats the pay", () => {
    expect(suggestedRent(1200, from, to)).toBe(1800);
    expect(leftover(900, 1000, 1500, from, to).needed).toBeNull();
  });
  it("shows the method, says taxes are not calculated and never uses the all-items level", () => {
    for (const l of ["en", "es"] as const) {
      const t = leftoverText(l);
      expect(t.method.length).toBe(4);
      expect(t.limits).toMatch(l === "en" ? /Taxes are not calculated/ : /No se calculan impuestos/);
    }
    expect(readFileSync("src/lib/leftover.ts", "utf8")).not.toContain(".allItems");
  });
});
