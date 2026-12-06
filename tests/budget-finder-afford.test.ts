import { describe, expect, it } from "vitest";
import { CITIES } from "@/lib/cities";
import { affordability } from "@/lib/affordability";
import { householdBudget } from "@/lib/budget";
import { buildFinderCities, finderContinents } from "@/lib/finder";

const sampleCity = {
  breakdown: {
    food: 80,
    transport: 70,
    utilities: 90,
    healthcare: 85,
    goods: 75,
    housing: 100,
  },
  rentCentre: 1200,
  rent3br: 2100,
};

describe("budget.ts", () => {
  it("returns finite totals", () => {
    const r = householdBudget(sampleCity, {
      adults: 2,
      children: 1,
      lifestyle: "moderate",
    });
    expect(Number.isFinite(r.total)).toBe(true);
    expect(Number.isNaN(r.total)).toBe(false);
    expect(r.total).toBeGreaterThan(0);
  });

  it("budget grows with adults and children", () => {
    const solo = householdBudget(sampleCity, {
      adults: 1,
      children: 0,
      lifestyle: "moderate",
    });
    const couple = householdBudget(sampleCity, {
      adults: 2,
      children: 0,
      lifestyle: "moderate",
    });
    const family = householdBudget(sampleCity, {
      adults: 2,
      children: 2,
      lifestyle: "moderate",
    });
    expect(couple.total).toBeGreaterThan(solo.total);
    expect(family.total).toBeGreaterThan(couple.total);
  });
});

describe("affordability.ts", () => {
  it("returns finite budgets for every city", () => {
    for (const c of CITIES) {
      const a = affordability(c);
      expect(Number.isFinite(a.index), c.slug).toBe(true);
      for (const b of a.budgets) {
        expect(Number.isFinite(b.total), `${c.slug}.${b.persona}`).toBe(true);
        expect(Number.isNaN(b.total)).toBe(false);
      }
    }
  });

  it("family budget is at least couple (higher income need, not worse affordability signal)", () => {
    // "больший доход не ухудшает доступность" — we check persona totals increase
    // with household size (cost rises; larger income would be needed).
    for (const c of CITIES.slice(0, 20)) {
      const a = affordability(c);
      const solo = a.budgets.find((b) => b.persona === "solo")!;
      const couple = a.budgets.find((b) => b.persona === "couple")!;
      const family = a.budgets.find((b) => b.persona === "family")!;
      expect(couple.total).toBeGreaterThanOrEqual(solo.total);
      expect(family.total).toBeGreaterThanOrEqual(couple.total);
    }
  });
});

describe("finder.ts", () => {
  it("buildFinderCities returns finite rents and finderContinents is ordered", () => {
    const cities = buildFinderCities("en");
    expect(cities.length).toBeGreaterThan(0);
    for (const c of cities) {
      expect(Number.isFinite(c.rent)).toBe(true);
      expect(c.rent).toBeGreaterThan(0);
    }
    const continents = finderContinents(cities);
    expect(continents.length).toBeGreaterThan(0);
    // subset of the fixed display order
    const order = [
      "Europe",
      "Asia",
      "North America",
      "South America",
      "Oceania",
      "Africa",
    ];
    expect(continents).toEqual(order.filter((o) => continents.includes(o)));
  });
});
