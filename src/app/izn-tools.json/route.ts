import { CALCULATORS } from "@/lib/calculators/registry";

/**
 * Tool dictionary for the network's event collector (slug → human name), so the
 * CRM shows names instead of slugs. Built from the same registry the pages use,
 * so the slugs always match what `ToolTrack` sends as `tool`.
 */
export const dynamic = "force-static";

export function GET() {
  const tools: Record<string, { en: string }> = {
    "find-your-city": { en: "Find your city" },
    "city-compare": { en: "City comparison and salary equivalent" },
  };
  for (const c of CALCULATORS) if (c.live) tools[c.slug] = { en: c.title };
  return Response.json({ site: "costtrek.com", tools });
}
