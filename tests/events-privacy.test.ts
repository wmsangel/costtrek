import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// Network rule: event params never carry a city, a top result or a region (audit 13.12.2026).
describe("event privacy", () => {
  it.each(["src/components/CityFinder.tsx", "src/components/calculators/BudgetCalculator.tsx"])("%s sends no city/top/region", (f) => {
    const src = readFileSync(f, "utf8");
    const calls = src.match(/track\("tool_used"[^\n]*/g) ?? [];
    expect(calls.length).toBeGreaterThan(0);
    for (const c of calls) expect(c).not.toMatch(/\b(city|top|region)\b\s*[:,}]|city\.slug|\.slug/);
  });
});
