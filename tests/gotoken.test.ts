import { describe, expect, it } from "vitest";
import {
  GO_TOKEN_TTL_S,
  goTokenValid,
  goUrl,
} from "@/lib/affiliates/gotoken";

function parseGo(url: string) {
  const u = new URL(url, "https://costtrek.com");
  return {
    id: decodeURIComponent(u.pathname.split("/").pop()!),
    s: u.searchParams.get("s") ?? "",
    q: u.searchParams.get("q") ?? "",
    t: u.searchParams.get("t"),
    k: u.searchParams.get("k"),
  };
}

describe("affiliates/gotoken", () => {
  const now = Date.UTC(2026, 5, 1, 12, 0, 0);

  it("accepts a fresh signature", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { id, s, q, t, k } = parseGo(url);
    expect(goTokenValid(id, s, q, t, k, now)).toBe(true);
  });

  it("accepts a fresh signature that includes q", () => {
    const url = goUrl("amazon", "lisbon-pt", "travel adapter", now);
    const { id, s, q, t, k } = parseGo(url);
    expect(q).toBe("travel adapter");
    expect(goTokenValid(id, s, q, t, k, now)).toBe(true);
  });

  it("rejects a swapped id", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { s, q, t, k } = parseGo(url);
    expect(goTokenValid("klook", s, q, t, k, now)).toBe(false);
  });

  it("rejects a swapped slug", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { id, q, t, k } = parseGo(url);
    expect(goTokenValid(id, "berlin-de", q, t, k, now)).toBe(false);
  });

  it("rejects a swapped query", () => {
    const url = goUrl("amazon", "lisbon-pt", "adapter", now);
    const { id, s, t, k } = parseGo(url);
    expect(goTokenValid(id, s, "other", t, k, now)).toBe(false);
  });

  it("rejects a tampered t", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { id, s, q, k } = parseGo(url);
    const badT = Math.floor(now / 1000 - 10).toString(36);
    expect(goTokenValid(id, s, q, badT, k, now)).toBe(false);
  });

  it("rejects a tampered k", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { id, s, q, t, k } = parseGo(url);
    expect(goTokenValid(id, s, q, t, (k ?? "") + "x", now)).toBe(false);
  });

  it("accepts age of TTL-1 seconds", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { id, s, q, t, k } = parseGo(url);
    expect(
      goTokenValid(id, s, q, t, k, now + (GO_TOKEN_TTL_S - 1) * 1000),
    ).toBe(true);
  });

  it("rejects age of TTL+1 seconds", () => {
    const url = goUrl("airalo", "lisbon-pt", undefined, now);
    const { id, s, q, t, k } = parseGo(url);
    expect(
      goTokenValid(id, s, q, t, k, now + (GO_TOKEN_TTL_S + 1) * 1000),
    ).toBe(false);
  });

  it("rejects a timestamp more than TTL in the future", () => {
    const future = now + (GO_TOKEN_TTL_S + 1) * 1000;
    const url = goUrl("airalo", "lisbon-pt", undefined, future);
    const { id, s, q, t, k } = parseGo(url);
    expect(goTokenValid(id, s, q, t, k, now)).toBe(false);
  });

  it("rejects empty, null, and non-base36 t/k", () => {
    expect(goTokenValid("airalo", "s", "", null, "abc", now)).toBe(false);
    expect(goTokenValid("airalo", "s", "", "abc", null, now)).toBe(false);
    expect(goTokenValid("airalo", "s", "", "", "abc", now)).toBe(false);
    expect(goTokenValid("airalo", "s", "", "abc", "", now)).toBe(false);
    expect(goTokenValid("airalo", "s", "", "ZZ", "abc", now)).toBe(false);
    expect(goTokenValid("airalo", "s", "", "!!!", "abc", now)).toBe(false);
  });
});
