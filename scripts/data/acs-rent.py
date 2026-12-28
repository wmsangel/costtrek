"""Rebuild src/lib/data/sources/acs-rent.json: metro median gross rent (ACS table B25064).

Usage: python3 -I scripts/data/acs-rent.py <retrieved YYYY-MM-DD>
Read through Census Reporter, an open mirror of ACS data. The script stops if the
release, the table or a metro name differs from what the site states.
"""
import json, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RELEASE, YEAR = "acs2024_1yr", 2024
metros = json.loads((ROOT / "src/lib/data/sources/bea-rpp.json").read_text())["cities"]
geo = ",".join("31000US" + m["cbsa"] for m in metros.values())
api = f"https://api.censusreporter.org/1.0/data/show/latest?table_ids=B25064&geo_ids={geo}"
# The API refuses the default urllib agent; say plainly what this is.
data = json.load(urllib.request.urlopen(urllib.request.Request(api, headers={"User-Agent": "data-refresh-script/1.0"}), timeout=60))
assert data["release"]["id"] == RELEASE, f"latest release is now {data['release']['id']}: update RELEASE and check the texts"
assert data["tables"]["B25064"]["title"] == "Median Gross Rent (Dollars)"
rents = {}
for slug, m in metros.items():
    gid = "31000US" + m["cbsa"]
    name = data["geography"][gid]["name"]
    assert name == m["area"] + " Metro Area", f"{slug}: {name!r} is not the BEA area {m['area']!r}"
    row = data["data"][gid]["B25064"]
    rents[slug] = {"cbsa": m["cbsa"], "value": round(row["estimate"]["B25064001"]), "marginOfError": round(row["error"]["B25064001"])}
out = {
    "source": "U.S. Census Bureau, American Community Survey 1-year, table B25064 (median gross rent)",
    "via": "Census Reporter", "api": "https://api.censusreporter.org/1.0/data/show/latest",
    "page": "https://censusreporter.org/data/table/?table=B25064",
    "release": RELEASE, "year": YEAR, "retrieved": sys.argv[1], "rents": rents,
}
dest = ROOT / "src/lib/data/sources/acs-rent.json"
dest.write_text(json.dumps(out, indent=2) + "\n")
print(dest, "metros", len(rents), "year", YEAR)
