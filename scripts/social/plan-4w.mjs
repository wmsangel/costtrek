/**
 * CostTrek Instagram plan, 4 weeks (12 posts, 19.12.2026-14.01.2027), 3 a week
 * (Sat, Tue, Thu) at 14:00 Bishkek. Every number is computed here from the same two
 * sources the site uses: BEA Regional Price Parities 2024 (released 19.02.2026) and
 * Census ACS 2023 median gross rent. Nothing is typed by hand, so nothing can drift
 * from the site. Each post links to a live, indexable page of costtrek.com.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export const BRAND = { name: "CostTrek", domain: "costtrek.com", accent: "#9c5a3a" };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const bea = JSON.parse(readFileSync(join(ROOT, "src/lib/data/sources/bea-rpp.json"), "utf8"));
const acs = JSON.parse(readFileSync(join(ROOT, "src/lib/data/sources/price-parities-2026-08.json"), "utf8"));

const NAME = {
  "new-york-ny": "New York", "los-angeles-ca": "Los Angeles", "chicago-il": "Chicago", "miami-fl": "Miami",
  "san-francisco-ca": "San Francisco", "seattle-wa": "Seattle", "portland-or": "Portland", "austin-tx": "Austin",
  "dallas-tx": "Dallas", "houston-tx": "Houston", "denver-co": "Denver", "atlanta-ga": "Atlanta",
  "charlotte-nc": "Charlotte", "phoenix-az": "Phoenix", "las-vegas-nv": "Las Vegas", "minneapolis-mn": "Minneapolis",
  "boston-ma": "Boston", "san-diego-ca": "San Diego", "washington-dc": "Washington DC", "detroit-mi": "Detroit",
  "philadelphia-pa": "Philadelphia", "nashville-tn": "Nashville", "columbus-oh": "Columbus", "san-antonio-tx": "San Antonio",
};
const C = (s) => bea.cities[s];
const rent = (s) => acs.usMetros.find((m) => m.citySlug === s)?.medianGrossRentUsd ?? null;
const n1 = (n) => n.toFixed(1);
const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
const SRC_BEA = `Source: U.S. Bureau of Economic Analysis, Regional Price Parities ${bea.year} (US average = 100).`;
const SRC_ACS = "Source: U.S. Census Bureau, American Community Survey 2023, table B25064.";
const UTM = (id) => `utm_source=instagram&utm_medium=social&utm_campaign=${id}`;
const url = (path, id) => `costtrek.com${path}?${UTM(id)}`;
const TAGS = "#costofliving #usa #moving #relocation #housing #rent #personalfinance #citycomparison";

const slugsByPrice = Object.keys(bea.cities).sort((a, b) => C(b).allItems - C(a).allItems);

function pair(id, day, date, format, x, y) {
  const [hi, lo] = C(x).allItems >= C(y).allItems ? [x, y] : [y, x];
  const gap = ((C(hi).allItems - C(lo).allItems) / C(lo).allItems) * 100;
  const comps = ["housing", "goods", "utilities", "otherServices"];
  const label = { housing: "Housing", goods: "Goods", utilities: "Utilities", otherServices: "Other services" };
  const big = [...comps].sort((a, b) => Math.abs(C(hi)[b] - C(lo)[b]) - Math.abs(C(hi)[a] - C(lo)[a]))[0];
  const eq = Math.round((100000 * C(hi).allItems) / C(lo).allItems / 100) * 100;
  const key = x < y ? `${x}-vs-${y}` : `${y}-vs-${x}`;
  const H = NAME[hi], L = NAME[lo];
  return {
    id, day, date, format, kind: format === "reel" ? "reel" : "carousel", rubric: "City vs city",
    page: `/en/compare/${key}`, link: url(`/en/compare/${key}`, id),
    caption: `${L} vs ${H}: price level ${n1(C(lo).allItems)} against ${n1(C(hi).allItems)} (US = 100), so ${H} runs about ${n1(gap)}% above ${L}. The biggest gap is in ${label[big].toLowerCase()}: ${n1(C(hi)[big])} vs ${n1(C(lo)[big])}. To match ${usd(100000)} in ${L} on the same price parity you would need about ${usd(eq)} in ${H} (before income tax). Full table, rent and sources on costtrek.com, link in bio.\n\n${SRC_BEA}`,
    hashtags: TAGS,
    slides: [
      { type: "cover", rubric: "City vs city", title: `${L} vs ${H}:\nwhich costs more?` },
      { type: "text", heading: `${H} is ${n1(gap)}% above ${L}`, body: `Price level ${n1(C(hi).allItems)} in ${H} against ${n1(C(lo).allItems)} in ${L} (US average = 100).` },
      { type: "text", heading: `The gap sits in ${label[big].toLowerCase()}`, body: `${label[big]}: ${n1(C(hi)[big])} in ${H}, ${n1(C(lo)[big])} in ${L}. The other three groups differ by less.` },
      { type: "text", heading: "Same purchasing power", body: `${usd(100000)} in ${L} is about ${usd(eq)} in ${H}, going by the all-items price levels. Taxes are not included.` },
      { type: "cta", title: "Full comparison with rent and sources", subtitle: "BEA 2024, Census ACS 2023", link: `costtrek.com/en/compare/${key}` },
    ],
  };
}

function ranking(id, day, date, format, title, rows, caption, page, src) {
  return {
    id, day, date, format, kind: format === "reel" ? "reel" : "carousel", rubric: "Ranking",
    page, link: url(page, id), caption: `${caption}\n\n${src}`, hashtags: TAGS,
    slides: [
      { type: "cover", rubric: "Ranking", title },
      ...rows,
      { type: "cta", title: "All 24 metros with sources", subtitle: "Updated when new official data is released", link: `costtrek.com${page.replace("/en", "")}` },
    ],
  };
}

const top = slugsByPrice.slice(0, 5), bottom = slugsByPrice.slice(-5).reverse();
const line = (s) => `${NAME[s]} ${n1(C(s).allItems)}`;
const gapOf = (s) => C(s).housing - C(s).allItems;
const byGap = [...slugsByPrice].sort((a, b) => gapOf(b) - gapOf(a)).slice(0, 5);
const rented = Object.keys(bea.cities).filter(rent).sort((a, b) => rent(b) - rent(a));

import { monthlyPayment } from "./pmt.mjs";
const P = (y) => usd(monthlyPayment(15000, 8, y));

export const PLAN = [
  ranking("d01", "Sat", "2026-12-19", "carousel", "24 US metros,\nranked by price level",
    [
      { type: "text", heading: "Most expensive five", body: top.map(line).join("\n") },
      { type: "text", heading: "Least expensive five", body: bottom.map(line).join("\n") },
      { type: "text", heading: "How to read it", body: `100 is the US average. ${NAME[top[0]]} at ${n1(C(top[0]).allItems)} is ${n1(((C(top[0]).allItems - C(bottom[0]).allItems) / C(bottom[0]).allItems) * 100)}% above ${NAME[bottom[0]]} at ${n1(C(bottom[0]).allItems)}.` },
    ],
    `Where is the US most expensive? Price levels for 24 metro areas, US average = 100: ${top.map(line).join(", ")} at the top; ${bottom.map(line).join(", ")} at the bottom. Link in bio for every metro with its sources.`,
    "/en", SRC_BEA),
  pair("d02", "Tue", "2026-12-22", "reel", "san-francisco-ca", "seattle-wa"),
  pair("d03", "Thu", "2026-12-24", "carousel", "austin-tx", "dallas-tx"),
  ranking("d04", "Sat", "2026-12-26", "carousel", "Where housing\ndrives the price",
    [
      { type: "text", heading: "Housing vs everything else", body: byGap.map((s) => `${NAME[s]}: housing ${n1(C(s).housing)} vs all items ${n1(C(s).allItems)}`).join("\n") },
      { type: "text", heading: "Why it matters", body: `In ${NAME[byGap[0]]} housing sits ${n1(gapOf(byGap[0]))} points above the all-items level. If you rent or buy, that line moves your budget more than groceries or gas.` },
    ],
    `Housing is the part of the bill that varies most between US metros. Biggest gap between the housing price level and the all-items level: ${byGap.map((s) => `${NAME[s]} (+${n1(gapOf(s))})`).join(", ")}. Link in bio.`,
    "/en", SRC_BEA),
  pair("d05", "Tue", "2026-12-29", "reel", "new-york-ny", "miami-fl"),
  ranking("d06", "Thu", "2026-12-31", "carousel", "Median rent,\n24 US metros",
    [
      { type: "text", heading: "Highest median gross rent", body: rented.slice(0, 5).map((s) => `${NAME[s]}: ${usd(rent(s))} a month`).join("\n") },
      { type: "text", heading: "Lowest of the 24", body: rented.slice(-5).reverse().map((s) => `${NAME[s]}: ${usd(rent(s))} a month`).join("\n") },
    ],
    `Median gross rent per month across all home sizes: highest in ${NAME[rented[0]]} (${usd(rent(rented[0]))}), lowest in ${NAME[rented.at(-1)]} (${usd(rent(rented.at(-1)))}). Link in bio for every metro.`,
    "/en", SRC_ACS),
  pair("d07", "Sat", "2027-01-02", "carousel", "seattle-wa", "portland-or"),
  pair("d08", "Tue", "2027-01-05", "reel", "los-angeles-ca", "san-francisco-ca"),
  {
    id: "d09", day: "Thu", date: "2027-01-07", format: "carousel", kind: "carousel", rubric: "Explainer",
    page: "/en", link: url("/en", "d09"),
    caption: `A price level of 100 means the same basket of goods and services costs the US average. ${NAME[top[0]]} is at ${n1(C(top[0]).allItems)}, so the same basket costs ${n1(C(top[0]).allItems - 100)}% more there. ${NAME[bottom[0]]} is at ${n1(C(bottom[0]).allItems)}: ${n1(100 - C(bottom[0]).allItems)}% less. Four groups sit under the index: housing, goods, utilities and other services. Link in bio.\n\n${SRC_BEA}`,
    hashtags: TAGS,
    slides: [
      { type: "cover", rubric: "Explainer", title: "What does a price level\nof 100 mean?" },
      { type: "text", heading: "100 = the US average", body: "Regional price parities compare what the same basket of goods and services costs in each metro area, in the same year." },
      { type: "text", heading: "Above and below", body: `${NAME[top[0]]} at ${n1(C(top[0]).allItems)} is ${n1(C(top[0]).allItems - 100)}% above average. ${NAME[bottom[0]]} at ${n1(C(bottom[0]).allItems)} is ${n1(100 - C(bottom[0]).allItems)}% below.` },
      { type: "text", heading: "Four groups inside", body: "Housing, goods, utilities and other services. Each has its own level, and the gap between them explains why a city feels expensive." },
      { type: "cta", title: "See your metro", subtitle: "24 US metros with sources", link: "costtrek.com" },
    ],
  },
  pair("d10", "Sat", "2027-01-09", "carousel", "atlanta-ga", "charlotte-nc"),
  pair("d11", "Tue", "2027-01-12", "reel", "chicago-il", "minneapolis-mn"),
  {
    id: "d12", day: "Thu", date: "2027-01-14", format: "carousel", kind: "carousel", rubric: "Calculator",
    page: "/en/calculators/loan-calculator/15000", link: url("/en/calculators/loan-calculator/15000", "d12"),
    caption: `What does a $15,000 loan cost a month? At an example rate of 8% APR: ${P(3)} over 3 years, ${P(5)} over 5, ${P(7)} over 7. The 8% is an illustration, not an offer: your rate decides the real number. Try your own rate and term, link in bio.`,
    hashtags: "#loan #personalloan #loancalculator #personalfinance #budgeting #money #debtfree #finance",
    slides: [
      { type: "cover", rubric: "Calculator", title: "$15,000 loan:\nwhat does it cost a month?" },
      { type: "text", heading: "At 8% APR (example rate)", body: `3 years: ${P(3)} a month\n5 years: ${P(5)} a month\n7 years: ${P(7)} a month` },
      { type: "text", heading: "The rate is the lever", body: "8% is an illustration, not an offer or a market average. Change the rate and term in the calculator to see your own payment." },
      { type: "cta", title: "Try your own numbers", subtitle: "Loan calculator, free", link: "costtrek.com/en/calculators/loan-calculator/15000" },
    ],
  },
];
