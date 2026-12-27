"""Rebuild src/lib/data/sources/bea-rpp.json from BEA's MARPP.zip.

Usage: python3 -I scripts/data/bea-rpp.py <path/to/MARPP.zip> <retrieved YYYY-MM-DD>
Source: https://apps.bea.gov/regional/zip/MARPP.zip (read as data, never extracted).
"""
import csv, hashlib, io, json, re, sys, zipfile
from datetime import datetime
from pathlib import Path

# City slug -> CBSA code of its metropolitan statistical area.
CBSA = {
    "new-york-ny": "35620", "san-francisco-ca": "41860", "los-angeles-ca": "31080", "san-diego-ca": "41740",
    "seattle-wa": "42660", "boston-ma": "14460", "washington-dc": "47900", "chicago-il": "16980",
    "miami-fl": "33100", "austin-tx": "12420", "dallas-tx": "19100", "houston-tx": "26420",
    "denver-co": "19740", "phoenix-az": "38060", "atlanta-ga": "12060", "portland-or": "38900",
    "philadelphia-pa": "37980", "nashville-tn": "34980", "minneapolis-mn": "33460", "charlotte-nc": "16740",
    "las-vegas-nv": "29820", "detroit-mi": "19820", "san-antonio-tx": "41700", "columbus-oh": "18140",
}
LINES = {"1": "allItems", "2": "goods", "3": "housing", "4": "utilities", "5": "otherServices"}

zip_path, retrieved = Path(sys.argv[1]), sys.argv[2]
archive = zipfile.ZipFile(zip_path)
name = next(n for n in archive.namelist() if re.fullmatch(r"MARPP_MSA_\d{4}_\d{4}\.csv", n))
rows = list(csv.reader(io.StringIO(archive.read(name).decode("utf-8", "replace"))))
header = rows[0]
year = header[-1]
years = [h for h in header if re.fullmatch(r"\d{4}", h)]
# The release date is printed in the file's own footer ("Last updated: December 10, 2026-- ...").
stamp = next(m.group(1) for r in rows for c in r if (m := re.search(r"Last updated: (\w+ \d{1,2}, \d{4})", c)))
released = datetime.strptime(stamp, "%B %d, %Y").date().isoformat()
history = {}
by_code = {}
for row in rows[1:]:
    if len(row) != len(header):
        continue
    r = dict(zip(header, row))
    code = r["GeoFIPS"].strip().strip('"').strip()
    line = LINES.get(r["LineCode"].strip())
    if line:
        m = by_code.setdefault(code, {"area": r["GeoName"].replace(" (Metropolitan Statistical Area)", "").strip()})
        m[line] = round(float(r[year]), 1)
        if line in ("allItems", "housing") and code in CBSA.values():
            history.setdefault(code, {})[line] = [round(float(r[y]), 1) for y in years]

out = {
    "source": "U.S. Bureau of Economic Analysis, Regional Price Parities by metropolitan statistical area",
    "url": "https://apps.bea.gov/regional/zip/MARPP.zip",
    "page": "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area",
    "released": released,
    "retrieved": retrieved,
    "sha256": hashlib.sha256(zip_path.read_bytes()).hexdigest(),
    "year": int(year),
    "base": "US = 100",
    "cities": {slug: {"cbsa": code, **by_code[code]} for slug, code in CBSA.items()},
    "years": [int(y) for y in years],
    "history": {slug: history[code] for slug, code in CBSA.items()},
}
dest = Path(__file__).resolve().parents[2] / "src/lib/data/sources/bea-rpp.json"
dest.write_text(json.dumps(out, indent=2) + "\n")
print(dest, "year", year, "cities", len(out["cities"]))
