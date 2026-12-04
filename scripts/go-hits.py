#!/usr/bin/env python3
"""
Daily counter for the /go affiliate redirect, from Cloudflare's edge log.

Replaces the D1 table planned in CRM 0mwkdn37e2: the owner/dispatcher decided
(2026-11-27) not to create new Cloudflare resources, so the count comes from the
GraphQL Analytics API (httpRequestsAdaptiveGroups) — nothing to deploy, nothing
to store.

  302  = a person with a fresh click token was sent to the partner
  204  = refused (bot, replayed/bare URL, stale token, no user gesture)
  uniq = distinct client IPs among the 302s (a crawler fleet shows up here)

Usage (from the izn.project.stats checkout, which owns the token and the helpers):
  cd ~/Sites/izn.project.stats && .venv/bin/python ~/Sites/worldtime/scripts/go-hits.py [days]

2026-11-27 token launch for reference: 302/day 745 (26.11) → 104 (27.11) → 0.
Own test clicks show up as 302s too (one IP) — subtract them when verifying.
Never print request headers or cookies.
"""
import collections
import datetime as dt
import os
import sys

sys.path.insert(0, os.path.expanduser("~/Sites/izn.project.stats"))
import cf_stats as c  # noqa: E402  (gql + token)
import cloudflare as cfz  # noqa: E402

DAYS = int(sys.argv[1]) if len(sys.argv) > 1 else 10
ZONE = cfz.list_zones()["costtrek.com"]
TODAY = dt.datetime.now(dt.timezone.utc).date()


def groups(a: str, b: str, dims: str, extra: str = ""):
    q = (
        'query{viewer{zones(filter:{zoneTag:"%s"}){httpRequestsAdaptiveGroups(limit:10000,'
        'filter:{datetime_geq:"%s",datetime_lt:"%s",clientRequestPath_like:"/go/%%"%s})'
        "{count dimensions{%s}}}}}" % (ZONE, a, b, extra, dims)
    )
    return c.gql(q)["viewer"]["zones"][0]["httpRequestsAdaptiveGroups"]


print("day         302    204  other | 302 uniq IPs")
for k in range(DAYS - 1, -1, -1):
    d = TODAY - dt.timedelta(days=k)
    a = d.isoformat() + "T00:00:00Z"
    b = (d + dt.timedelta(days=1)).isoformat() + "T00:00:00Z"
    st = collections.Counter()
    for r in groups(a, b, "edgeResponseStatus"):
        st[r["dimensions"]["edgeResponseStatus"]] += r["count"]
    ips = len(groups(a, b, "clientIP", ",edgeResponseStatus:302"))
    other = sum(v for s, v in st.items() if s not in (302, 204))
    print(f"{d}  {st[302]:4d}  {st[204]:5d}  {other:4d}  | {ips}")
