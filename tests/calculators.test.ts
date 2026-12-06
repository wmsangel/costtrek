import { describe, expect, it } from "vitest";
import { CALCULATORS } from "@/lib/calculators/registry";
import { CALC_PRESETS } from "@/lib/calculators/presets";
import { computeLoan } from "@/lib/calculators/loan";
import { monthlyPayment } from "@/lib/calculators/mortgage";

describe("calculators/registry", () => {
  it("slugs are unique", () => {
    const slugs = CALCULATORS.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every live calculator has a title and FAQ", () => {
    for (const c of CALCULATORS.filter((x) => x.live)) {
      expect(c.title.trim().length, c.slug).toBeGreaterThan(0);
      expect(c.faq.length, c.slug).toBeGreaterThan(0);
      for (const item of c.faq) {
        expect(item.q.trim(), c.slug).not.toBe("");
        expect(item.a.trim(), c.slug).not.toBe("");
      }
    }
  });
});

describe("calculators/presets", () => {
  it("calcSlug/preset pairs are unique and point at live registry entries", () => {
    const keys = CALC_PRESETS.map((p) => `${p.calcSlug}/${p.preset}`);
    expect(new Set(keys).size).toBe(keys.length);
    const live = new Set(
      CALCULATORS.filter((c) => c.live).map((c) => c.slug),
    );
    for (const p of CALC_PRESETS) {
      expect(live.has(p.calcSlug), p.calcSlug).toBe(true);
    }
  });
});

describe("loan / mortgage payment math", () => {
  it("monthly payment rises with principal and rate, falls with term", () => {
    const base = monthlyPayment(10_000, 8, 5);
    expect(monthlyPayment(20_000, 8, 5)).toBeGreaterThan(base);
    expect(monthlyPayment(10_000, 12, 5)).toBeGreaterThan(base);
    expect(monthlyPayment(10_000, 8, 7)).toBeLessThan(base);
  });

  it("zero rate equals principal / months", () => {
    expect(monthlyPayment(12_000, 0, 2)).toBeCloseTo(500, 6);
    const loan = computeLoan({ amount: 12_000, annualRatePct: 0, termMonths: 24 });
    expect(loan.monthly).toBeCloseTo(500, 6);
    expect(loan.totalInterest).toBeCloseTo(0, 6);
  });

  it("computeLoan totals are finite and interest non-negative", () => {
    const r = computeLoan({
      amount: 10_000,
      annualRatePct: 8,
      termMonths: 36,
    });
    expect(Number.isFinite(r.monthly)).toBe(true);
    expect(r.totalPaid).toBeGreaterThan(10_000);
    expect(r.totalInterest).toBeGreaterThan(0);
  });
});
