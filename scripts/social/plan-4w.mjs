/**
 * CostTrek Instagram plan, 4 weeks (12 posts, 19.12.2026-14.01.2027), 3 a week
 * (Sat, Tue, Thu) at 14:00 Bishkek. Every number is computed here from the same two
 * sources the site uses: BEA Regional Price Parities (year and release date from bea-rpp.json) and
 * Census ACS median gross rent (via Census Reporter). Nothing is typed by hand, so nothing can drift
 * from the site. Each post links to a live, indexable page of costtrek.com.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export const BRAND = { name: "CostTrek", domain: "costtrek.com", accent: "#9c5a3a" };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const bea = JSON.parse(readFileSync(join(ROOT, "src/lib/data/sources/bea-rpp.json"), "utf8"));
const acs = JSON.parse(readFileSync(join(ROOT, "src/lib/data/sources/acs-rent.json"), "utf8"));

const NAME = {
  "new-york-ny": "New York", "los-angeles-ca": "Los Angeles", "chicago-il": "Chicago", "miami-fl": "Miami",
  "san-francisco-ca": "San Francisco", "seattle-wa": "Seattle", "portland-or": "Portland", "austin-tx": "Austin",
  "dallas-tx": "Dallas", "houston-tx": "Houston", "denver-co": "Denver", "atlanta-ga": "Atlanta",
  "charlotte-nc": "Charlotte", "phoenix-az": "Phoenix", "las-vegas-nv": "Las Vegas", "minneapolis-mn": "Minneapolis",
  "boston-ma": "Boston", "san-diego-ca": "San Diego", "washington-dc": "Washington DC", "detroit-mi": "Detroit",
  "philadelphia-pa": "Philadelphia", "nashville-tn": "Nashville", "columbus-oh": "Columbus", "san-antonio-tx": "San Antonio",
};
const C = (s) => bea.cities[s];
const rent = (s) => acs.rents[s]?.value ?? null;
const n1 = (n) => n.toFixed(1);
const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
const SRC_BEA = `Source: U.S. Bureau of Economic Analysis, Regional Price Parities ${bea.year} (US average = 100).`;
const SRC_ACS = `Source: U.S. Census Bureau, American Community Survey ${acs.year}, table B25064 (via ${acs.via}).`;
const UTM = (id) => `utm_source=instagram&utm_medium=social&utm_campaign=${id}`;
const url = (path, id) => `costtrek.com${path}?${UTM(id)}`;

const slugsByPrice = Object.keys(bea.cities).sort((a, b) => C(b).allItems - C(a).allItems);

function pair(id, day, date, format, x, y, text, hashtags) {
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
    caption: `${text({ H, L, hi: n1(C(hi).allItems), lo: n1(C(lo).allItems), gap: n1(gap), part: label[big].toLowerCase(), partHi: n1(C(hi)[big]), partLo: n1(C(lo)[big]), eq: usd(eq), base: usd(100000) })}\n\n${SRC_BEA}`,
    hashtags,
    slides: [
      { type: "cover", rubric: "City vs city", title: `${L} vs ${H}:\nwhich costs more?` },
      { type: "text", heading: `${H} is ${n1(gap)}% above ${L}`, body: `Price level ${n1(C(hi).allItems)} in ${H} against ${n1(C(lo).allItems)} in ${L} (US average = 100).` },
      { type: "text", heading: `The gap sits in ${label[big].toLowerCase()}`, body: `${label[big]}: ${n1(C(hi)[big])} in ${H}, ${n1(C(lo)[big])} in ${L}. The other three groups differ by less.` },
      { type: "text", heading: "Same purchasing power", body: `${usd(100000)} in ${L} is about ${usd(eq)} in ${H}, going by the all-items price levels. Taxes are not included.` },
      { type: "cta", title: "Full comparison with rent and sources", subtitle: `BEA ${bea.year}, Census ACS ${acs.year}`, link: `costtrek.com/en/compare/${key}` },
    ],
  };
}

function ranking(id, day, date, format, title, rows, caption, page, src, hashtags) {
  return {
    id, day, date, format, kind: format === "reel" ? "reel" : "carousel", rubric: "Ranking",
    page, link: url(page, id), caption: `${caption}\n\n${src}`, hashtags,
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
    "/en", SRC_BEA, "#costofliving #usacities #relocation #pricelevel #movingguide"),
  pair("d02", "Tue", "2026-12-22", "reel", "san-francisco-ca", "seattle-wa",
    (v) => `Weighing a move between ${v.L} and ${v.H}? Official price levels put them at ${v.lo} and ${v.hi} (US = 100), a ${v.gap}% difference overall. The widest single gap is in ${v.part} (${v.partHi} vs ${v.partLo}). On that basis ${v.base} in ${v.L} matches about ${v.eq} in ${v.H}, before taxes. Which of the two are you leaning to?`,
    "#sanfrancisco #seattle #costofliving #techjobs #relocation"),
  {
    id: "n01", day: "Wed", date: "2026-12-23", format: "reel", kind: "reel", rubric: "New on CostTrek",
    page: "/en/cost-of-living", link: `costtrek.com/en/cost-of-living?utm_source=instagram&utm_medium=social&utm_campaign=news`,
    caption: `New on CostTrek: all 24 US metro areas in one table. Sort by price level or median rent, type your income to see what matches it elsewhere, and take the whole thing home as a CSV. Link in bio.\n\n${SRC_BEA}`,
    hashtags: "#newfeature #datatable #uscities #movingplanner #salarycomparison",
    slides: [
      { type: "cover", rubric: "New on CostTrek", title: "24 US metros\nin one table" },
      { type: "text", heading: "Sort it your way", body: `By price level, housing, goods, utilities or median rent. In the ${bea.year} figures the top is ${NAME[top[0]]} at ${n1(C(top[0]).allItems)} (US = 100).` },
      { type: "text", heading: "Add your income", body: `Pick where you live and see the same purchasing power in every metro. $100,000 in ${NAME[bottom[0]]} matches about ${usd(Math.round((100000 * C(top[0]).allItems) / C(bottom[0]).allItems / 100) * 100)} in ${NAME[top[0]]}, before taxes.` },
      { type: "cta", title: "Free, with CSV download", subtitle: "Sources shown on the page", link: "costtrek.com/en/cost-of-living" },
    ],
  },
  pair("d03", "Thu", "2026-12-24", "reel", "austin-tx", "dallas-tx",
    (v) => `Two Texas metros, two price tags. ${v.H} sits at ${v.hi} against ${v.lo} for ${v.L}, so ${v.H} runs ${v.gap}% higher. The four groups differ most in ${v.part}: ${v.partHi} vs ${v.partLo}. The rent figures for both are on the comparison page, link in bio.`,
    "#austin #dallas #texasliving #movingtotexas #costofliving"),
  ranking("d04", "Sat", "2026-12-26", "carousel", "Where housing\ndrives the price",
    [
      { type: "text", heading: "Housing vs everything else", body: byGap.map((s) => `${NAME[s]}: housing ${n1(C(s).housing)} vs all items ${n1(C(s).allItems)}`).join("\n") },
      { type: "text", heading: "Why it matters", body: `In ${NAME[byGap[0]]} housing sits ${n1(gapOf(byGap[0]))} points above the all-items level. If you rent or buy, that line moves your budget more than groceries or gas.` },
    ],
    `Housing is the part of the bill that varies most between US metros. Biggest gap between the housing price level and the all-items level: ${byGap.map((s) => `${NAME[s]} (+${n1(gapOf(s))})`).join(", ")}. Link in bio.`,
    "/en", SRC_BEA, "#housingcosts #rentvsbuy #homebuying #usmetros #personalfinance"),
  pair("d05", "Tue", "2026-12-29", "reel", "new-york-ny", "miami-fl",
    (v) => `New York or Miami? On overall prices they are close: ${v.hi} for ${v.H} against ${v.lo} for ${v.L} (US = 100), ${v.gap}% apart. The split is much wider in ${v.part}: ${v.partHi} vs ${v.partLo}. Save this before you compare job offers.`,
    "#miami #newyork #movingtoflorida #joboffer #costofliving"),
  {
    id: "n02", day: "Tue", date: "2026-12-29", format: "reel", kind: "reel", rubric: "New on CostTrek",
    page: "/en/cost-of-living/austin-tx", link: `costtrek.com/en/cost-of-living/austin-tx?utm_source=instagram&utm_medium=social&utm_campaign=news`,
    caption: `The ${bea.year} official price levels are in, and every US city page now shows its history since ${bea.years[0]}. Austin example: ${n1(bea.history["austin-tx"].allItems[0])} then, ${n1(C("austin-tx").allItems)} now against a US average of 100, while its housing level rose from ${n1(bea.history["austin-tx"].housing[0])} to ${n1(C("austin-tx").housing)}. Link in bio.\n\n${SRC_BEA}`,
    hashtags: "#austintexas #datarelease #housingmarket #pricehistory #uscities",
    slides: [
      { type: "cover", rubric: "New on CostTrek", title: `${bea.year} price data\nis live` },
      { type: "text", heading: `Since ${bea.years[0]}`, body: "Each of the 24 metro pages now charts its price level year by year, compared with the US average of the same year." },
      { type: "text", heading: "Austin, for example", body: `All items: ${n1(bea.history["austin-tx"].allItems[0])} in ${bea.years[0]}, ${n1(C("austin-tx").allItems)} in ${bea.year}. Housing: ${n1(bea.history["austin-tx"].housing[0])} then, ${n1(C("austin-tx").housing)} now.` },
      { type: "cta", title: "See your metro", subtitle: "Chart, yearly table and CSV", link: "costtrek.com/en/cost-of-living" },
    ],
  },
  ranking("d06", "Thu", "2026-12-31", "reel", "Median rent,\n24 US metros",
    [
      { type: "text", heading: "Highest median gross rent", body: rented.slice(0, 5).map((s) => `${NAME[s]}: ${usd(rent(s))} a month`).join("\n") },
      { type: "text", heading: "Lowest of the 24", body: rented.slice(-5).reverse().map((s) => `${NAME[s]}: ${usd(rent(s))} a month`).join("\n") },
    ],
    `Median gross rent per month across all home sizes: highest in ${NAME[rented[0]]} (${usd(rent(rented[0]))}), lowest in ${NAME[rented.at(-1)]} (${usd(rent(rented.at(-1)))}). Link in bio for every metro.`,
    "/en", SRC_ACS, "#rentprices #apartmenthunting #renting #usa #newyear"),
  {
    id: "n03", day: "Thu", date: "2026-12-31", format: "reel", kind: "reel", rubric: "New on CostTrek",
    page: "/en/compare/austin-tx-vs-dallas-tx", link: `costtrek.com/en/compare/austin-tx-vs-dallas-tx?utm_source=instagram&utm_medium=social&utm_campaign=news`,
    caption: `New on every city comparison page: type your take-home pay and rent, see what is left in both cities and what pay would give the same life after rent. No taxes, no made-up spending figures. Link in bio.\n\n${SRC_BEA}`,
    hashtags: "#budgetcalculator #rentbudget #movingcity #takehomepay #newtool",
    slides: [
      { type: "cover", rubric: "New on CostTrek", title: "What is left\nafter rent?" },
      { type: "text", heading: "Your numbers", body: "Enter your monthly take-home pay and rent. The rent in the other city starts from official medians and you can change it." },
      { type: "text", heading: "No double counting", body: `Rent comes out first. The rest is priced with BEA ${bea.year} levels for goods and other services only, so the answer is a range.` },
      { type: "cta", title: "Try it on a comparison", subtitle: "Formula shown on the page", link: "costtrek.com/en/cost-of-living" },
    ],
  },
  pair("d07", "Sat", "2027-01-02", "carousel", "seattle-wa", "portland-or",
    (v) => `Pacific Northwest check: ${v.H} is ${v.gap}% above ${v.L} on overall prices (${v.hi} vs ${v.lo}). Swipe to see that ${v.part} carries the biggest difference, ${v.partHi} against ${v.partLo}. An income of ${v.base} in ${v.L} lines up with roughly ${v.eq} up in ${v.H}, taxes aside.`,
    "#portland #seattle #pnw #remotework #citycomparison"),
  pair("d08", "Tue", "2027-01-05", "reel", "los-angeles-ca", "san-francisco-ca",
    (v) => `California, north against south. ${v.L}: ${v.lo}. ${v.H}: ${v.hi}. The overall gap is only ${v.gap}%, while ${v.part} differs more (${v.partHi} vs ${v.partLo}). Send this to the friend who keeps arguing about it.`,
    "#losangeles #california #bayarea #rent #costofliving"),
  {
    id: "d09", day: "Thu", date: "2027-01-07", format: "reel", kind: "reel", rubric: "Explainer",
    page: "/en", link: url("/en", "d09"),
    caption: `A price level of 100 means the same basket of goods and services costs the US average. ${NAME[top[0]]} is at ${n1(C(top[0]).allItems)}, so the same basket costs ${n1(C(top[0]).allItems - 100)}% more there. ${NAME[bottom[0]]} is at ${n1(C(bottom[0]).allItems)}: ${n1(100 - C(bottom[0]).allItems)}% less. Four groups sit under the index: housing, goods, utilities and other services. Link in bio.\n\n${SRC_BEA}`,
    hashtags: "#economics #inflation #moneyexplained #financialliteracy #costofliving",
    slides: [
      { type: "cover", rubric: "Explainer", title: "What does a price level\nof 100 mean?" },
      { type: "text", heading: "100 = the US average", body: "Regional price parities compare what the same basket of goods and services costs in each metro area, in the same year." },
      { type: "text", heading: "Above and below", body: `${NAME[top[0]]} at ${n1(C(top[0]).allItems)} is ${n1(C(top[0]).allItems - 100)}% above average. ${NAME[bottom[0]]} at ${n1(C(bottom[0]).allItems)} is ${n1(100 - C(bottom[0]).allItems)}% below.` },
      { type: "text", heading: "Four groups inside", body: "Housing, goods, utilities and other services. Each has its own level, and the gap between them explains why a city feels expensive." },
      { type: "cta", title: "See your metro", subtitle: "24 US metros with sources", link: "costtrek.com" },
    ],
  },
  pair("d10", "Sat", "2027-01-09", "carousel", "atlanta-ga", "charlotte-nc",
    (v) => `Shortlisting a southern city? ${v.L} comes in at ${v.lo} and ${v.H} at ${v.hi}, a ${v.gap}% spread. Look at ${v.part} first (${v.partHi} vs ${v.partLo}), then check rent on the full page, link in bio.`,
    "#atlanta #charlotte #southernliving #movingtips #budget"),
  pair("d11", "Tue", "2027-01-12", "reel", "chicago-il", "minneapolis-mn",
    (v) => `Midwest numbers in 15 seconds: ${v.H} ${v.hi}, ${v.L} ${v.lo}, US average 100. That makes ${v.H} ${v.gap}% pricier, and the widest split is in ${v.part} (${v.partHi} vs ${v.partLo}). Which metro should be next? Tell us in the comments.`,
    "#chicago #minneapolis #midwest #relocating #costofliving"),
  {
    id: "d12", day: "Thu", date: "2027-01-14", format: "reel", kind: "reel", rubric: "Calculator",
    page: "/en/calculators/loan-calculator/15000", link: url("/en/calculators/loan-calculator/15000", "d12"),
    caption: `What does a $15,000 loan cost a month? At an example rate of 8% APR: ${P(3)} over 3 years, ${P(5)} over 5, ${P(7)} over 7. The 8% is an illustration, not an offer: your rate decides the real number. Try your own rate and term, link in bio.`,
    hashtags: "#personalloan #loancalculator #budgeting #debtfree #moneytips",
    slides: [
      { type: "cover", rubric: "Calculator", title: "$15,000 loan:\nwhat does it cost a month?" },
      { type: "text", heading: "At 8% APR (example rate)", body: `3 years: ${P(3)} a month\n5 years: ${P(5)} a month\n7 years: ${P(7)} a month` },
      { type: "text", heading: "The rate is the lever", body: "8% is an illustration, not an offer or a market average. Change the rate and term in the calculator to see your own payment." },
      { type: "cta", title: "Try your own numbers", subtitle: "Loan calculator, free", link: "costtrek.com/en/calculators/loan-calculator/15000" },
    ],
  },
];
