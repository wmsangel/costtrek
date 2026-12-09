import { describe, expect, it } from "vitest";
import {
  AFFILIATES,
  ID_BY_URL,
  goAttrs,
  withSub,
  CHEAPOAIR_PAGES,
  destinationFor,
  type AffiliateNet,
} from "@/lib/affiliates/links";

const ALLOWED_NETS = new Set<AffiliateNet>([
  "admitad",
  "tp",
  "indoleads",
  "partnerize",
  "amazon",
  "direct",
]);

describe("affiliates/links withSub", () => {
  it("admitad → subid", () => {
    const url = AFFILIATES["way-com"].url;
    const out = withSub(url, "admitad", "lisbon-pt");
    expect(out).toContain("subid=lisbon-pt");
    expect(out.startsWith(url)).toBe(true);
  });

  it("tp → sub_id", () => {
    const url = AFFILIATES.airalo.url;
    expect(withSub(url, "tp", "berlin-de")).toContain("sub_id=berlin-de");
  });

  it("indoleads → p1", () => {
    const url = AFFILIATES.mytrip.url;
    expect(withSub(url, "indoleads", "paris-fr")).toContain("p1=paris-fr");
  });

  it("partnerize inserts /pubref:costtrek-<slug> before /destination:", () => {
    const url = AFFILIATES["wise-usd"].url;
    const out = withSub(url, "partnerize", "lisbon-pt");
    expect(out).toContain("/pubref:costtrek-lisbon-pt/destination:");
    expect(out.indexOf("/pubref:")).toBeLessThan(out.indexOf("/destination:"));
  });

  it("amazon sets k (≤120) and ascsubtag=costtrek-<slug>", () => {
    const longQ = "q".repeat(200);
    const out = withSub(AFFILIATES.amazon.url, "amazon", "lisbon-pt", longQ);
    const u = new URL(out);
    expect(u.searchParams.get("k")?.length).toBe(120);
    expect(u.searchParams.get("ascsubtag")).toBe("costtrek-lisbon-pt");
  });

  it("direct leaves the URL unchanged", () => {
    const url = AFFILIATES.safetywing.url;
    expect(withSub(url, "direct", "lisbon-pt")).toBe(url);
  });

  it("without a slug leaves non-amazon URLs unchanged", () => {
    const url = AFFILIATES.airalo.url;
    expect(withSub(url, "tp")).toBe(url);
  });
});

describe("affiliates/links goAttrs + registry", () => {
  it("known URL → href # with data-go", () => {
    const attrs = goAttrs(AFFILIATES.airalo.url, "lisbon-pt");
    expect(attrs).toEqual({
      href: "#",
      "data-go": "airalo",
      "data-go-s": "lisbon-pt",
    });
  });

  it("unknown URL → plain href", () => {
    expect(goAttrs("https://example.com/x")).toEqual({
      href: "https://example.com/x",
    });
  });

  it("every affiliate URL is https", () => {
    for (const [id, a] of Object.entries(AFFILIATES)) {
      expect(a.url.startsWith("https://"), id).toBe(true);
    }
  });

  it("ID_BY_URL is a 1:1 reverse map", () => {
    const ids = Object.keys(AFFILIATES);
    const urls = Object.values(AFFILIATES).map((a) => a.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(Object.keys(ID_BY_URL).sort()).toEqual([...urls].sort());
    for (const [url, id] of Object.entries(ID_BY_URL)) {
      expect(AFFILIATES[id].url).toBe(url);
    }
    expect(Object.values(ID_BY_URL).sort()).toEqual([...ids].sort());
  });

  it("every net is from the allowed list", () => {
    for (const [id, a] of Object.entries(AFFILIATES)) {
      expect(ALLOWED_NETS.has(a.net), `${id}:${a.net}`).toBe(true);
    }
  });
});

describe("cheapoair destination", () => {
  const aff = AFFILIATES.cheapoair;

  it("deep-links a known city, URL-encoded, keeping the Indoleads base and p1", () => {
    const out = withSub(destinationFor("cheapoair", aff, "miami-fl"), "indoleads", "miami-fl");
    expect(out).toBe(
      "https://z02o.xyz/6af529040c2e5?url=https%3A%2F%2Fwww.cheapoair.com%2Fflights%2Fcheap-flights-to-miami-mia-florida&p1=miami-fl",
    );
  });

  it("falls back to /flights for other pages and other programs", () => {
    expect(destinationFor("cheapoair", aff, "london-uk")).toBe(aff.url);
    expect(destinationFor("cheapoair", aff, undefined)).toBe(aff.url);
    expect(destinationFor("mytrip", AFFILIATES.mytrip, "miami-fl")).toBe(AFFILIATES.mytrip.url);
  });

  it("only maps to CheapOAir city or airport pages", () => {
    expect(Object.keys(CHEAPOAIR_PAGES)).toHaveLength(27);
    for (const path of Object.values(CHEAPOAIR_PAGES))
      expect(path).toMatch(/^\/(flights\/cheap-flights-to|airports\/[a-z-]+-flights)-[a-z0-9-]+$/);
  });
});
