"""Rebuild src/lib/data/sources/worldbank.json from the World Bank API.

Usage: python3 -I scripts/data/worldbank.py <retrieved YYYY-MM-DD>
Every World Bank figure on the site comes from this file, never typed by hand.
"""
import json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
# field -> (indicator, year shown on the site, decimals)
FIELDS = {"gdp": ("NY.GDP.PCAP.CD", "2025", 0), "life": ("SP.DYN.LE00.IN", "2024", 1), "inflation": ("FP.CPI.TOTL.ZG", "2025", 1)}
src = (ROOT / "src/lib/data/countries.ts").read_text()
codes = re.findall(r"^\s+([A-Z]{2}): \{ lgbtq:", src, re.M)
values = {c: {} for c in codes}
updated = ""
for field, (indicator, year, digits) in FIELDS.items():
    url = f"https://api.worldbank.org/v2/country/{';'.join(codes)}/indicator/{indicator}?date={year}&format=json&per_page=500"
    meta, rows = json.load(urllib.request.urlopen(url, timeout=60))
    updated = meta["lastupdated"]
    for r in rows:
        if r["value"] is not None:
            values[r["country"]["id"]][field] = round(r["value"], digits) if digits else round(r["value"])
out = {
    "source": "World Bank Open Data", "api": "https://api.worldbank.org/v2",
    "lastUpdated": updated, "retrieved": sys.argv[1],
    "indicators": {f: {"id": i, "year": int(y)} for f, (i, y, _) in FIELDS.items()},
    "countries": values,
}
dest = ROOT / "src/lib/data/sources/worldbank.json"
dest.write_text(json.dumps(out, indent=2) + "\n")
print(dest, "countries", len(codes), "updated", updated)
