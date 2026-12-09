import { describe, expect, it } from "vitest";
import { GET } from "@/app/go/[id]/route";
import { goUrl } from "@/lib/affiliates/gotoken";

const HUMAN = {
  "user-agent": "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "sec-fetch-site": "same-origin",
  "sec-fetch-user": "?1",
  referer: "https://costtrek.com/en/cost-of-living/miami-fl",
};

const call = (path: string, headers: Record<string, string>) =>
  GET(new Request(`https://costtrek.com${path}`, { headers }), {
    params: Promise.resolve({ id: "cheapoair" }),
  });

describe("/go/cheapoair", () => {
  it("sends a person on a city page straight to that city's flights, with the sub-id", async () => {
    const res = await call(goUrl("cheapoair", "miami-fl"), HUMAN);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "https://z02o.xyz/6af529040c2e5?url=https%3A%2F%2Fwww.cheapoair.com%2Fflights%2Fcheap-flights-to-miami-mia-florida&p1=miami-fl",
    );
  });

  it("keeps the general flights page for cities without a verified page", async () => {
    const res = await call(goUrl("cheapoair", "london-uk"), HUMAN);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "https://z02o.xyz/6af529040c2e5?url=https://www.cheapoair.com/flights&p1=london-uk",
    );
  });

  it("gives a bot, a prefetch and a stored URL no redirect", async () => {
    const url = goUrl("cheapoair", "miami-fl");
    expect((await call(url, { ...HUMAN, "user-agent": "Googlebot/2.1" })).status).toBe(204);
    expect((await call(url, { ...HUMAN, "sec-purpose": "prefetch" })).status).toBe(204);
    expect((await call("/go/cheapoair?s=miami-fl", HUMAN)).status).toBe(204);
  });
});
