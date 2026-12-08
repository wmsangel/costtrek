import SectionUpdating, { updatingMetadata } from "@/components/SectionUpdating";
import { contentIndexable as sectionReady } from "@/lib/seo/quality";
import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { flagEmoji } from "@/lib/cities";
import {
  countrySlug,
  getCountryBySlug,
  formatMetric,
  officialSource,
  type Country,
  type MetricFormat,
  type OfficialEconomyField,
} from "@/lib/data";
import { OfficialLegend, OfficialMark, uniqueSources } from "@/components/OfficialMark";
import { avgCostIndex, citiesInCountry, countriesWithCities } from "@/lib/countryStats";
import { LOCALE_BCP47, isLocale, type Locale } from "@/lib/i18n/config";
import { fill, getDictionary } from "@/lib/i18n/dictionaries";
import { localizedCityName, localizedCountryNameByCode } from "@/lib/i18n/places";
import { pageMetadata } from "@/lib/seo/site";
import { countryPairIndexable, HEADLINE_COUNTRY_CODES } from "@/lib/seo/indexable";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import JsonLd from "@/components/JsonLd";
import Mountains from "@/components/Mountains";
import Faq, { type FaqItem } from "@/components/Faq";

// Canonical direction only (see city compare route); reverse 308-redirects.
export const dynamicParams = true;
// No `revalidate`: pure SSG (deploy-fresh, buildId-keyed static-asset cache,
// edge-cached via enableCacheInterception). See the city compare route.

type Params = { locale: string; pair: string };
type Group = "cost" | "taxes" | "economy" | "quality";

type CM = {
  group: Group;
  label: string;
  format: MetricFormat;
  better: boolean | null;
  get: (co: Country, code: string) => number | string | null | undefined;
  official?: OfficialEconomyField;
};

const METRICS: CM[] = [
  { group: "cost", label: "Cost of living index", format: "index", better: false, get: (_co, code) => Math.round(avgCostIndex(code)) },
  { group: "taxes", label: "Income tax (top rate)", format: "percent", better: false, get: (co) => co.taxes.incomeTax.topRate },
  { group: "taxes", label: "VAT / sales tax", format: "percent", better: false, get: (co) => co.taxes.vat?.standard },
  { group: "taxes", label: "Social security (employee)", format: "percent", better: false, get: (co) => co.taxes.socialSecurity?.employee },
  { group: "taxes", label: "Corporate tax", format: "percent", better: false, get: (co) => co.taxes.corporateTax },
  { group: "taxes", label: "Capital gains", format: "percent", better: false, get: (co) => co.taxes.capitalGains?.rate },
  { group: "economy", label: "Avg net salary", format: "usdMonth", better: true, get: (co) => co.economy?.avgNetSalaryUsdMonthly },
  { group: "economy", label: "Avg annual wage (OECD, PPP)", format: "usd", better: true, official: "avgAnnualWagePppUsd", get: (co) => co.economy?.avgAnnualWagePppUsd },
  { group: "economy", label: "Minimum wage", format: "usdMonth", better: true, official: "minWageUsdMonthly", get: (co) => co.economy?.minWageUsdMonthly || null },
  { group: "economy", label: "GDP per capita", format: "usd", better: true, official: "gdpPerCapitaUsd", get: (co) => co.economy?.gdpPerCapitaUsd },
  { group: "economy", label: "Inflation (annual)", format: "percent", better: false, official: "inflationPct", get: (co) => co.economy?.inflationPct },
  { group: "economy", label: "Life expectancy", format: "years", better: true, official: "lifeExpectancyYears", get: (co) => co.economy?.lifeExpectancyYears },
  { group: "quality", label: "LGBTQ+ acceptance", format: "text", better: null, get: (co) => co.social?.lgbtqAcceptance },
  { group: "quality", label: "Digital-nomad visa", format: "text", better: null, get: (co) => (co.immigration.digitalNomad ? (co.immigration.digitalNomad.available ? "Yes" : "No") : null) },
];
const GROUPS: Group[] = ["cost", "taxes", "economy", "quality"];

export function generateStaticParams() {
  const cs = countriesWithCities();
  const out: { pair: string }[] = [];
  for (const a of cs)
    for (const b of cs)
      if (
        countrySlug(a) < countrySlug(b) &&
        countryPairIndexable(a.code, b.code)
      )
        out.push({ pair: `${countrySlug(a)}-vs-${countrySlug(b)}` });
  return out;
}

function parse(pair: string): { a: Country; b: Country } | null {
  const i = pair.indexOf("-vs-");
  if (i === -1) return null;
  const a = getCountryBySlug(pair.slice(0, i));
  const b = getCountryBySlug(pair.slice(i + 4));
  if (!a || !b || a.code === b.code) return null;
  return { a, b };
}

/**
 * Which of the two countries is cheaper, and by how much — the direct answer
 * to "is X cheaper than Y?" (the query people actually type; Bing showed ~15
 * such phrasings at positions 2–10 with no clicks). `pct` = how much cheaper
 * the cheap one is, `up` = how much dearer the pricey one is. Not decisive
 * (<2% apart) → callers fall back to the neutral wording.
 */
function costVerdict(a: Country, b: Country) {
  const avgA = avgCostIndex(a.code);
  const avgB = avgCostIndex(b.code);
  const cheap = avgA <= avgB ? a : b;
  const pricey = cheap === a ? b : a;
  const il = Math.min(avgA, avgB);
  const ih = Math.max(avgA, avgB);
  const decisive = il > 0 && (ih - il) / ih >= 0.02;
  return {
    cheap,
    pricey,
    il: Math.round(il),
    ih: Math.round(ih),
    pct: Math.round((1 - il / (ih || 1)) * 100),
    up: Math.round(((ih - il) / (il || 1)) * 100),
    decisive,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, pair } = await params;
  if (!isLocale(locale)) return {};
  const parsed = parse(pair);
  if (!parsed) return {};
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const aName = localizedCountryNameByCode(l, parsed.a.code, parsed.a.name);
  const bName = localizedCountryNameByCode(l, parsed.b.code, parsed.b.name);
  if (!sectionReady(`compare-countries/${pair}`))
    return updatingMetadata(l, `compare-countries/${pair}`, `${aName} / ${bName}`, "countries");
  const avgA = avgCostIndex(parsed.a.code);
  const avgB = avgCostIndex(parsed.b.code);
  const diff = avgA > 0 ? Math.round(((avgB - avgA) / avgA) * 100) : 0;
  const v = costVerdict(parsed.a, parsed.b);
  const cheapName = v.cheap === parsed.a ? aName : bName;
  const priceyName = v.cheap === parsed.a ? bName : aName;
  return pageMetadata({
    locale: l,
    path: `compare-countries/${pair}`,
    ogType: "article",
    noindex: !countryPairIndexable(parsed.a.code, parsed.b.code),
    title: v.decisive
      ? fill(dict.compareCountries.titleVerdict, { cheap: cheapName, pricey: priceyName, pct: v.pct })
      : fill(dict.compareCountries.title, { a: aName, b: bName }),
    description: v.decisive
      ? fill(dict.compareCountries.descVerdict, {
          cheap: cheapName,
          pricey: priceyName,
          pct: v.pct,
          il: v.il,
          ih: v.ih,
          tc: v.cheap.taxes.incomeTax.topRate,
          tp: v.pricey.taxes.incomeTax.topRate,
        })
      : fill(dict.compareCountries.subtitle, {
          a: aName,
          b: bName,
          pct: `${Math.abs(diff)}%`,
          word: diff < 0 ? dict.compare.cheaper : dict.compare.moreExpensive,
        }),
    ogImage: { title: `${aName} vs ${bName}`, tag: dict.compareCountries.breadcrumb },
  });
}

export default async function CompareCountriesPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, pair } = await params;
  if (!isLocale(locale)) notFound();
  const parsed = parse(pair);
  if (!parsed) notFound();
  const l = locale as Locale;
  const { a, b } = parsed;
  // Reverse URL → 308 to the canonical (sorted) direction.
  if (countrySlug(a) > countrySlug(b))
    permanentRedirect(`/${l}/compare-countries/${countrySlug(b)}-vs-${countrySlug(a)}`);
  const dict = await getDictionary(l);
  const nl = LOCALE_BCP47[l];
  const aName = localizedCountryNameByCode(l, a.code, a.name);
  const bName = localizedCountryNameByCode(l, b.code, b.name);

  if (!sectionReady(`compare-countries/${pair}`))
    return <SectionUpdating locale={l} title={`${aName} / ${bName}`} stage="countries" />;

  const groups = GROUPS.map((group) => {
    const rows = METRICS.filter((m) => m.group === group)
      .map((m) => {
        const va = m.get(a, a.code);
        const vb = m.get(b, b.code);
        if (va == null && vb == null) return null;
        let winner: "a" | "b" | null = null;
        if (m.better != null && typeof va === "number" && typeof vb === "number" && va !== vb) {
          winner = (m.better ? va > vb : va < vb) ? "a" : "b";
        }
        return {
          key: m.label,
          label: m.label,
          a: formatMetric(va, m.format, nl),
          b: formatMetric(vb, m.format, nl),
          srcA: m.official && va != null ? officialSource(a, m.official) : undefined,
          srcB: m.official && vb != null ? officialSource(b, m.official) : undefined,
          winner,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);
    return { group, rows };
  }).filter((g) => g.rows.length > 0);

  // Related comparisons — indexable pairs sharing a or b with a headline
  // country. Gives crawl a lateral path between the top country compares (which
  // were otherwise reached only from deep per-country pages and left uncrawled).
  const relatedSeen = new Set<string>([`${countrySlug(a)}-vs-${countrySlug(b)}`]);
  const relatedPairs: [Country, Country][] = [];
  for (const base of [a, b]) {
    for (const x of countriesWithCities()) {
      if (x.code === a.code || x.code === b.code) continue;
      if (!HEADLINE_COUNTRY_CODES.has(x.code)) continue;
      if (!countryPairIndexable(base.code, x.code)) continue;
      const [p, q] =
        countrySlug(base) < countrySlug(x) ? [base, x] : [x, base];
      const key = `${countrySlug(p)}-vs-${countrySlug(q)}`;
      if (relatedSeen.has(key)) continue;
      relatedSeen.add(key);
      relatedPairs.push([p, q]);
    }
  }

  // FAQ (reuses the city-compare templates with country data)
  const avgA = avgCostIndex(a.code);
  const avgB = avgCostIndex(b.code);
  const diff = Math.round(((avgB - avgA) / avgA) * 100);
  const equivalent = Math.round((75000 * avgB) / avgA);
  const rA = a.taxes.incomeTax.topRate;
  const rB = b.taxes.incomeTax.topRate;

  // Data-driven verdict — a concise, unique answer to "is A cheaper than B?".
  const salA = a.economy?.avgNetSalaryUsdMonthly;
  const salB = b.economy?.avgNetSalaryUsdMonthly;
  const v = costVerdict(a, b);
  const cheapName = v.cheap === a ? aName : bName;
  const priceyName = v.cheap === a ? bName : aName;
  const verdict =
    (v.decisive
      ? fill(dict.compareCountries.answerLead, {
          cheap: cheapName,
          pricey: priceyName,
          pct: v.pct,
          il: v.il,
          ih: v.ih,
        })
      : fill(dict.compare.verdictLead, {
          a: aName,
          b: bName,
          pct: Math.abs(diff).toFixed(0),
          word: diff < 0 ? dict.compare.cheaper : dict.compare.moreExpensive,
        })) +
    (salA != null && salB != null
      ? fill(dict.compare.verdictSalary, {
          sb: `$${salB.toLocaleString(nl)}`,
          sa: `$${salA.toLocaleString(nl)}`,
        })
      : "") +
    fill(dict.compare.verdictTaxDiff, { tb: rB, ta: rA });
  const aLower = rA <= rB;
  // Direct yes/no answers for both directions of "is X cheaper than Y?" when the
  // gap is real; the neutral wording otherwise.
  const faqItems: FaqItem[] = v.decisive
    ? [
        {
          q: fill(dict.faq.cmpCountryCheaperQ, { cheap: cheapName, pricey: priceyName }),
          a: fill(dict.faq.cmpCountryCheaperA, {
            cheap: cheapName,
            pricey: priceyName,
            pct: v.pct,
            il: v.il,
            ih: v.ih,
          }),
        },
        {
          q: fill(dict.faq.cmpCountryReverseQ, { cheap: cheapName, pricey: priceyName }),
          a: fill(dict.faq.cmpCountryReverseA, {
            cheap: cheapName,
            pricey: priceyName,
            up: v.up,
            il: v.il,
            ih: v.ih,
          }),
        },
      ]
    : [
        {
          q: fill(dict.faq.cmpCheaperQ, { a: aName, b: bName }),
          a: fill(dict.faq.cmpCheaperA, {
            a: aName,
            b: bName,
            pct: Math.abs(diff),
            word: diff < 0 ? dict.compare.cheaper : dict.compare.moreExpensive,
            ia: Math.round(avgA),
            ib: Math.round(avgB),
          }),
        },
      ];
  faqItems.push({
    q: fill(dict.faq.cmpSalaryQ, { a: aName, b: bName }),
    a: fill(dict.faq.cmpSalaryA, {
      a: aName,
      b: bName,
      salary: (75000).toLocaleString(nl),
      equivalent: equivalent.toLocaleString(nl),
    }),
  });

  // Taxes: every rate we hold for both countries, in one answer (searchers ask
  // "do you pay more taxes in A or B?"), then who has the lower top rate.
  const taxLines: string[] = [];
  const addTax = (label: string, va?: number | null, vb?: number | null) => {
    if (va == null || vb == null) return;
    taxLines.push(fill(dict.faq.cmpTaxLine, { label, va, a: aName, vb, b: bName }));
  };
  addTax(dict.faq.taxLabelIncome, rA, rB);
  addTax(dict.faq.taxLabelVat, a.taxes.vat?.standard, b.taxes.vat?.standard);
  addTax(
    dict.faq.taxLabelSocial,
    a.taxes.socialSecurity?.employee,
    b.taxes.socialSecurity?.employee,
  );
  faqItems.push({
    q: fill(dict.faq.cmpTaxMoreQ, { a: aName, b: bName }),
    a:
      taxLines.join("; ") +
      ". " +
      (rA !== rB
        ? fill(dict.faq.cmpTaxADiff, {
            lowCountry: aLower ? aName : bName,
            lowRate: aLower ? rA : rB,
            highRate: aLower ? rB : rA,
            highCountry: aLower ? bName : aName,
          })
        : ""),
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <JsonLd
        data={breadcrumbJsonLd(l, [
          { name: dict.breadcrumbHome, path: "" },
          { name: `${aName} ${dict.compare.vs} ${bName}`, path: `compare-countries/${pair}` },
        ])}
      />

      <nav className="text-sm text-[var(--muted)] mb-4">
        <Link href={`/${l}`} className="hover:underline">
          {dict.breadcrumbHome}
        </Link>{" "}
        / {dict.compareCountries.breadcrumb}
      </nav>

      <section className="cover px-6 sm:px-10 py-10 sm:py-11">
        <Mountains className="cover-mts text-[var(--mustard-ink)]" />
        <div className="relative">
          <p className="kicker">✦ {dict.compareCountries.breadcrumb}</p>
          <h1 className="display text-3xl sm:text-5xl font-black leading-[0.95] mt-3">
            {aName} <span aria-hidden="true">{flagEmoji(a.code)}</span>
            <span className="text-[var(--accent)]"> {dict.compare.vs} </span>
            {bName} <span aria-hidden="true">{flagEmoji(b.code)}</span>
          </h1>
          <p className="mt-3 font-semibold max-w-[52ch]">
            {fill(dict.compareCountries.subtitle, {
              a: aName,
              b: bName,
              pct: `${Math.abs(diff)}%`,
              word: diff < 0 ? dict.compare.cheaper : dict.compare.moreExpensive,
            })}
          </p>
        </div>
      </section>

      <p className="mt-6 text-lg leading-relaxed text-[var(--foreground)] max-w-[72ch]">
        {verdict}
      </p>

      <div className="card rounded-2xl overflow-x-auto mt-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="border-b border-[var(--border-strong)] px-4 sm:px-5 py-3" />
              <th className="border-b border-[var(--border-strong)] px-4 sm:px-5 py-3 text-right text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                {aName}
              </th>
              <th className="border-b border-[var(--border-strong)] px-4 sm:px-5 py-3 text-right text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                {bName}
              </th>
            </tr>
          </thead>
          <tbody>
            {groups.map(({ group, rows }) => (
              <Fragment key={group}>
                <tr>
                  <td colSpan={3} className="px-4 sm:px-5 pt-5 pb-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {dict.data.groups[group]}
                  </td>
                </tr>
                {rows.map((r) => (
                  <tr key={r.key} className="border-t border-[var(--border)]">
                    <td className="px-4 sm:px-5 py-2 text-[var(--muted)]">{r.label}</td>
                    <td className="px-4 sm:px-5 py-2 text-right font-medium tabular-nums whitespace-nowrap" style={r.winner === "a" ? { color: "var(--good)" } : undefined}>
                      {r.a}
                      <OfficialMark source={r.srcA} dict={dict} />
                    </td>
                    <td className="px-4 sm:px-5 py-2 text-right font-medium tabular-nums whitespace-nowrap" style={r.winner === "b" ? { color: "var(--good)" } : undefined}>
                      {r.b}
                      <OfficialMark source={r.srcB} dict={dict} />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <OfficialLegend
        sources={uniqueSources(groups.flatMap((g) => g.rows.flatMap((r) => [r.srcA, r.srcB])))}
        dict={dict}
        locale={l}
      />

      <section className="mt-10">
        <h2 className="mag-h2 mb-3">⚖ {dict.compareCountries.related}</h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/${l}/country/${countrySlug(a)}`}
            className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
          >
            <span aria-hidden="true">{flagEmoji(a.code)}</span> {aName}
          </Link>
          <Link
            href={`/${l}/country/${countrySlug(b)}`}
            className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
          >
            <span aria-hidden="true">{flagEmoji(b.code)}</span> {bName}
          </Link>
          {relatedPairs.map(([p, q]) => (
            <Link
              key={`${p.code}-${q.code}`}
              href={`/${l}/compare-countries/${countrySlug(p)}-vs-${countrySlug(q)}`}
              className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
            >
              {localizedCountryNameByCode(l, p.code, p.name)} {dict.compare.vs}{" "}
              {localizedCountryNameByCode(l, q.code, q.name)}
            </Link>
          ))}
        </div>
      </section>

      {[a, b].map((co) => {
        const cities = citiesInCountry(co.code).slice(0, 6);
        if (cities.length === 0) return null;
        const coName = localizedCountryNameByCode(l, co.code, co.name);
        return (
          <section key={co.code} className="mt-6">
            <h2 className="mag-h2 mb-3">
              {flagEmoji(co.code)} {fill(dict.compareCountries.citiesIn, { country: coName })}
            </h2>
            <div className="flex flex-wrap gap-2">
              {cities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/${l}/cost-of-living/${c.slug}`}
                  className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
                >
                  {localizedCityName(l, c)}
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <Faq title={dict.faq.title} items={faqItems} />
    </div>
  );
}
