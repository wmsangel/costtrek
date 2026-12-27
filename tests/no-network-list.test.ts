import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Owner decision 27.12.2026: no list of the other network sites anywhere on the
// site (footer or "our projects" block). Only the developer signature stays.
// Links that belong to a sentence inside a guide (src/content) are fine.
const SITES = /(izntools|iznkit|calclumen|thecryptotools|pawdget|izngames|bilimjol|24zdorovie|prodom-expert|testsweep|foldoutkit|ocrsnip|foundaday|dasha-motion)\.(com|ru)/g;

function* files(dir: string): Generator<string> {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(tsx?|json)$/.test(p)) yield p;
  }
}

describe("no sitewide list of network sites", () => {
  it("has no links to the other sites in pages, components or dictionaries", () => {
    const found: string[] = [];
    for (const f of ["src/app", "src/components", "src/lib"].flatMap((d) => [...files(d)])) {
      // b.izntools.com is the network's script host (beacon), not a link.
      const text = readFileSync(f, "utf8").replaceAll("b.izntools.com", "");
      for (const m of text.matchAll(SITES)) found.push(`${f}: ${m[0]}`);
    }
    expect(found).toEqual([]);
  });

  it("keeps the developer signature", () => {
    expect(readFileSync("src/app/[locale]/layout.tsx", "utf8")).toContain("https://izagorodnyi.dev");
  });
});
