import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const LOCALES = ["en", "es", "de", "fr", "pt"] as const;
const DIR = path.resolve(__dirname, "../src/lib/i18n/dictionaries");

type Dict = Record<string, unknown>;

function load(locale: string): Dict {
  return JSON.parse(
    fs.readFileSync(path.join(DIR, `${locale}.json`), "utf8"),
  ) as Dict;
}

function flattenKeys(obj: unknown, prefix = ""): string[] {
  if (obj === null || typeof obj !== "object" || Array.isArray(obj)) {
    return prefix ? [prefix] : [];
  }
  const out: string[] = [];
  for (const [k, v] of Object.entries(obj as Dict)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      out.push(...flattenKeys(v, p));
    } else {
      out.push(p);
    }
  }
  return out;
}

function get(obj: Dict, key: string): unknown {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && !Array.isArray(acc)) {
      return (acc as Dict)[part];
    }
    return undefined;
  }, obj);
}

/** Unique placeholder names — `fill()` replaces every occurrence of a key. */
function placeholders(s: string): string[] {
  return [
    ...new Set([...s.matchAll(/\{([a-zA-Z0-9_]+)\}/g)].map((m) => m[1])),
  ].sort();
}


describe("i18n dictionaries", () => {
  const dicts = Object.fromEntries(LOCALES.map((l) => [l, load(l)])) as Record<
    (typeof LOCALES)[number],
    Dict
  >;
  const enKeys = flattenKeys(dicts.en).sort();

  it("all five locales share the same key set", () => {
    const mismatches: string[] = [];
    for (const loc of LOCALES) {
      if (loc === "en") continue;
      const keys = new Set(flattenKeys(dicts[loc]));
      for (const k of enKeys) {
        if (!keys.has(k)) mismatches.push(`${loc} missing ${k}`);
      }
      for (const k of keys) {
        if (!enKeys.includes(k)) mismatches.push(`${loc} extra ${k}`);
      }
    }
    expect(mismatches, mismatches.slice(0, 20).join("\n")).toEqual([]);
  });

  it("no empty string values", () => {
    const empty: string[] = [];
    for (const loc of LOCALES) {
      for (const k of flattenKeys(dicts[loc])) {
        const v = get(dicts[loc], k);
        if (typeof v === "string" && v.trim() === "") empty.push(`${loc} → ${k}`);
        if (Array.isArray(v)) {
          v.forEach((item, i) => {
            if (typeof item === "string" && item.trim() === "")
              empty.push(`${loc} → ${k}[${i}]`);
          });
        }
      }
    }
    expect(empty, empty.slice(0, 20).join("\n")).toEqual([]);
  });

  it("placeholders match English for every key", () => {
    const mismatches: string[] = [];
    for (const k of enKeys) {
      const enVal = get(dicts.en, k);
      if (typeof enVal !== "string") continue;
      const enPh = placeholders(enVal).join(",");
      for (const loc of LOCALES) {
        if (loc === "en") continue;
        const v = get(dicts[loc], k);
        if (typeof v !== "string") continue;
        const ph = placeholders(v).join(",");
        if (ph !== enPh) {
          mismatches.push(`${loc} → ${k}: en={${enPh}} got={${ph}}`);
        }
      }
    }
    expect(mismatches, mismatches.slice(0, 30).join("\n")).toEqual([]);
  });
});
