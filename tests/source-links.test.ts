import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import record from "./source-links.json";
import worldBank from "@/lib/data/sources/worldbank.json";
import { getCountry } from "@/lib/data/countries";
import { countryFacts } from "@/lib/data/sourced";

const LINKS = record.links as Record<string, { status: string; how: string }>;

// Partner, sharing, script and own-site hosts: not sources of any statement.
const NOT_SOURCES = /(^|\.)(tpm\.li|yyczo\.com|xyowz\.com|uhtkc\.com|naiawork\.com|io10\.info|i07o\.xyz|z02o\.xyz|prf\.hn|safetywing\.com|cheapoair\.com|amazon\.com|googlesyndication\.com|googletagmanager\.com|cloudflareinsights\.com|izntools\.com|emrldco\.com|tpemd\.com|reddit\.com|twitter\.com|schema\.org|costtrek\.com|izagorodnyi\.dev|github\.com|ocrsnip\.com|pawdget\.com|calclumen\.com)$/;

function* files(dir: string): Generator<string> {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(tsx?|json)$/.test(p)) yield p;
  }
}

describe("source links", () => {
  it("every external source link in the code has a record of how it was checked", () => {
    const unknown = new Set<string>();
    for (const f of files("src")) {
      for (const m of readFileSync(f, "utf8").matchAll(/https:\/\/[^\s"'`<>)\\]+/g)) {
        const url = m[0].replace(/[.,;:]+$/, "");
        let host: string;
        try { host = new URL(url).hostname; } catch { continue; }
        if (NOT_SOURCES.test(host) || host.includes("$")) continue;
        if (!LINKS[url]) unknown.add(`${f}: ${url}`);
      }
    }
    expect([...unknown]).toEqual([]);
  });

  it("does not let the list of unverified sources grow unnoticed", () => {
    const unverified = Object.keys(LINKS).filter((u) => LINKS[u].status === "unverified");
    expect(unverified).toEqual(["https://data.census.gov/table?q=B25064"]);
    for (const v of Object.values(LINKS)) expect(["content", "response", "unverified"]).toContain(v.status);
  });

  it("shows World Bank figures exactly as the fetched file has them, with an indicator link", () => {
    for (const [code, v] of Object.entries(worldBank.countries as Record<string, { life?: number; inflation?: number }>)) {
      const e = getCountry(code)!.economy!;
      if (v.life != null) expect(e.lifeExpectancyYears, code).toBe(v.life);
      if (v.inflation != null) expect(e.inflationPct, code).toBe(v.inflation);
      for (const f of countryFacts("en", code).filter((x) => x.source.startsWith("World Bank"))) {
        expect(f.url, code).toMatch(new RegExp(`/indicator/[A-Z0-9.]+\\?locations=${code}$`));
      }
    }
  });
});
