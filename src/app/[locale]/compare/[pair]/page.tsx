import SectionUpdating, { updatingMetadata } from "@/components/SectionUpdating";
import { contentIndexable as sectionReady } from "@/lib/seo/quality";
import { usCityFacts } from "@/lib/data/sourced";
import UsComparePage from "@/components/UsComparePage";
import { usPairStats, OPEN_US_PAIRS } from "@/lib/data/usCompare";
import { usCompareText, } from "@/lib/content/usCompareText";
import { hasUsCityText } from "@/lib/content/usCityText";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { goAttrs } from "@/lib/affiliates/links";
import CostCompareCalculator, {
  type BreakdownRow,
} from "@/components/CostCompareCalculator";
import MetricComparison from "@/components/MetricComparison";
import CityFacts from "@/components/CityFacts";
import PlanYourMove from "@/components/PlanYourMove";
import ToolTrack from "@/components/ToolTrack";
import RadarChart from "@/components/RadarChart";
import {
  CATEGORY_ORDER,
  CITIES,
  comparePath,
  cityPath,
  flagEmoji,
  overallIndex,
  parsePair,
  getCity,
  type City,
} from "@/lib/cities";
import Mountains from "@/components/Mountains";
import { LOCALE_BCP47, isLocale, type Locale } from "@/lib/i18n/config";
import { fill, getDictionary } from "@/lib/i18n/dictionaries";
import {
  localizedCityLabel,
  localizedCityName,
  localizedCountry,
} from "@/lib/i18n/places";
import { getCountry, getCityProfile } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/site";
import { cityPairIndexable } from "@/lib/seo/indexable";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import JsonLd from "@/components/JsonLd";
import Faq, { type FaqItem } from "@/components/Faq";
import CompareInCurrency, { type CompareRow } from "@/components/CompareInCurrency";

// Prerender only the canonical direction of each pair; the reverse URL resolves
// on-demand and 308-redirects to canonical (see below). Halves the static-page
// count and removes mirror-URL duplicate content.
export const dynamicParams = true;
// No `revalidate`: cost-of-living data is baked at build and only changes on a
// redeploy, so these are pure SSG (served from buildId-keyed static-asset cache,
// edge-cached via enableCacheInterception). The old 7-day ISR window never
// delivered edge HITs (cf-cache was empty, TTFB ~1s) and made content changes
// lag up to a week; SSG + cache interception is deploy-fresh and fast.

type Params = { locale: string; pair: string };

// Prerender only the INDEXABLE compares (both cities are major places); the
// thin long-tail is noindex anyway, so it renders on-demand via ISR
// (dynamicParams=true) instead of being baked at build time. Keeps the static
// page count low (was Vercel's ~15k ceiling; now Cloudflare asset count) and
// makes adding cities cheap.
export function generateStaticParams() {
  const params: { pair: string }[] = [];
  for (const a of CITIES) {
    for (const b of CITIES) {
      if (a.slug >= b.slug) continue;
      if (!cityPairIndexable(a.slug, b.slug)) continue;
      params.push({ pair: `${a.slug}-vs-${b.slug}` });
    }
  }
  // Open US pairs (stage 3) are always prerendered.
  for (const k of OPEN_US_PAIRS) if (!params.some((x) => x.pair === k)) params.push({ pair: k });
  return params;
}

function localizedPair(slug: string) {
  return getCity(slug)!;
}

function signedPct(n: number): string {
  return `${n > 0 ? "+" : ""}${n.toFixed(0)}%`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, pair } = await params;
  if (!isLocale(locale)) return {};
  const parsed = parsePair(pair);
  if (!parsed) return {};
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const { a, b } = parsed;
  const usPair = usPairStats(a.slug, b.slug);
  if (usPair && sectionReady(`compare/${a.slug}-vs-${b.slug}`) && hasUsCityText(l)) {
    const t = usCompareText(l, localizedCityName(l, localizedPair(usPair.hi.slug)), localizedCityName(l, localizedPair(usPair.lo.slug)), usPair);
    return pageMetadata({ locale: l, path: `compare/${a.slug}-vs-${b.slug}`, ogType: "article", title: t.ui.title, description: t.description, ogImage: { title: `${localizedCityName(l, a)} vs ${localizedCityName(l, b)}`, sub: t.ui.crumb, stat: `${t.n1(usPair.gapPct)}%`, tag: t.ui.crumb } });
  }
  if (!sectionReady(`compare/${a.slug}-vs-${b.slug}`) || usPair)
    return updatingMetadata(l, `compare/${a.slug}-vs-${b.slug}`, `${localizedCityLabel(l, a)} / ${localizedCityLabel(l, b)}`, a.countryCode === "US" && b.countryCode === "US" ? "usCompare" : "none");
  const path = `compare/${a.slug}-vs-${b.slug}`;
  const diff = Math.round(
    ((overallIndex(b) - overallIndex(a)) / overallIndex(a)) * 100,
  );
  return pageMetadata({
    locale: l,
    path,
    ogType: "article",
    noindex: !cityPairIndexable(a.slug, b.slug),
    title: fill(dict.meta.compareTitle, {
      a: localizedCityLabel(l, a),
      b: localizedCityLabel(l, b),
    }),
    description: fill(dict.meta.compareDescription, {
      aName: localizedCityName(l, a),
      bName: localizedCityName(l, b),
      pct: `${Math.abs(diff)}%`,
      word: diff < 0 ? dict.compare.cheaper : dict.compare.moreExpensive,
    }),
    ogImage: {
      title: `${localizedCityName(l, a)} vs ${localizedCityName(l, b)}`,
      sub: fill(dict.meta.compareTitle, {
        a: localizedCityLabel(l, a),
        b: localizedCityLabel(l, b),
      }),
      stat: `${diff > 0 ? "+" : ""}${diff}%`,
      tag: dict.compare.breadcrumb,
    },
  });
}

export default async function ComparePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, pair } = await params;
  if (!isLocale(locale)) notFound();
  const parsed = parsePair(pair);
  if (!parsed) notFound();
  const l = locale as Locale;
  const { a, b } = parsed;
  // Reverse URL → 308 to the canonical (sorted) direction.
  if (a.slug > b.slug) permanentRedirect(`/${l}/compare/${b.slug}-vs-${a.slug}`);
  const dict = await getDictionary(l);

  const usPairR = usPairStats(a.slug, b.slug);
  if (usPairR && sectionReady(`compare/${a.slug}-vs-${b.slug}`) && hasUsCityText(l))
    return <UsComparePage locale={l} a={a.slug} b={b.slug} />;
  if (!sectionReady(`compare/${a.slug}-vs-${b.slug}`) || usPairR)
    return (
      <SectionUpdating
        locale={l}
        title={`${localizedCityLabel(l, a)} / ${localizedCityLabel(l, b)}`}
        stage={a.countryCode === "US" && b.countryCode === "US" ? "usCompare" : "none"}
        facts={[a, b].flatMap((c) => usCityFacts(l, c.slug, localizedCityLabel(l, c)))}
        links={[a, b].map((c) => ({ href: `/${l}${cityPath(c)}`, label: localizedCityLabel(l, c) }))}
      />
    );

  const overallA = overallIndex(a);
  const overallB = overallIndex(b);
  const overallDiff = ((overallB - overallA) / overallA) * 100;
  const cheaper = overallDiff < 0;

  // "In your currency" rows: rent (always, with fallback) + staples the two
  // cities both have. Feeds the client CompareInCurrency widget.
  const profA = getCityProfile(a.slug);
  const profB = getCityProfile(b.slug);
  const rentCentre = (c: typeof a, p: typeof profA) =>
    p?.housing?.medianRent1brCentreUsd ?? c.medianRent1br;
  const rentOutside = (c: typeof a, p: typeof profA) =>
    p?.housing?.medianRent1brOutsideUsd ?? Math.round(c.medianRent1br * 0.75);
  const priceOf = (p: typeof profA, key: string) =>
    p?.prices?.find((x) => x.key === key)?.amountUsd ?? null;
  const currencyRows: CompareRow[] = [
    { label: dict.currency.rentCentre, a: rentCentre(a, profA), b: rentCentre(b, profB) },
    { label: dict.currency.rentOutside, a: rentOutside(a, profA), b: rentOutside(b, profB) },
  ];
  for (const [key, label] of [
    ["mealInexpensive", dict.currency.meal],
    ["transitPass", dict.currency.transit],
    ["utilities", dict.currency.utilities],
  ] as const) {
    const av = priceOf(profA, key);
    const bv = priceOf(profB, key);
    if (av != null && bv != null) currencyRows.push({ label, a: av, b: bv });
  }

  const labelA = localizedCityLabel(l, a);
  const labelB = localizedCityLabel(l, b);

  const rows: BreakdownRow[] = CATEGORY_ORDER.map((cat) => {
    const ratio = (b.breakdown[cat] / a.breakdown[cat] - 1) * 100;
    return {
      label: dict.categories[cat],
      pct: signedPct(ratio),
      cheaper: ratio < 0,
      width: Math.min(100, Math.abs(ratio) * 2),
    };
  });

  const resultLine = fill(dict.compare.overallResult, {
    city: labelB,
    pct: `${Math.abs(overallDiff).toFixed(0)}%`,
    word: cheaper ? dict.compare.cheaper : dict.compare.moreExpensive,
  });

  // Data-driven verdict — a concise, unique answer to "is A cheaper than B?" /
  // "A vs B cost of living" that thickens the page and can win a rich snippet.
  const nl = LOCALE_BCP47[l];
  const taxA = getCountry(a.countryCode)?.taxes.incomeTax.topRate;
  const taxB = getCountry(b.countryCode)?.taxes.incomeTax.topRate;
  const verdict =
    fill(dict.compare.verdictLead, {
      a: labelA,
      b: labelB,
      pct: Math.abs(overallDiff).toFixed(0),
      word: cheaper ? dict.compare.cheaper : dict.compare.moreExpensive,
    }) +
    fill(dict.compare.verdictRent, {
      rb: `$${b.medianRent1br.toLocaleString(nl)}`,
      ra: `$${a.medianRent1br.toLocaleString(nl)}`,
    }) +
    (taxA != null && taxB != null
      ? a.countryCode === b.countryCode
        ? fill(dict.compare.verdictTaxSame, { ta: taxA })
        : fill(dict.compare.verdictTaxDiff, { tb: taxB, ta: taxA })
      : "");

  // Related comparisons: link only to INDEXABLE pairs (both cities major) so we
  // feed crawl budget and link equity into pages we actually want indexed, not
  // the noindex thin long-tail. Rank by relevance — same country first, then the
  // closest overall index (most comparable) — and offer BOTH cities' neighbours
  // so every compare page strengthens its two clusters, not just A's.
  const relatedFor = (base: City, other: City): City[] =>
    CITIES.filter(
      (c) =>
        c.slug !== base.slug &&
        c.slug !== other.slug &&
        cityPairIndexable(base.slug, c.slug),
    )
      .sort((x, y) => {
        const sameCountry = (c: City) =>
          c.countryCode === base.countryCode ? 0 : 1;
        if (sameCountry(x) !== sameCountry(y))
          return sameCountry(x) - sameCountry(y);
        return (
          Math.abs(overallIndex(x) - overallIndex(base)) -
          Math.abs(overallIndex(y) - overallIndex(base))
        );
      })
      .slice(0, 5);
  const relatedA = relatedFor(a, b);
  const relatedB = relatedFor(b, a);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd
        data={breadcrumbJsonLd(l, [
          { name: dict.breadcrumbHome, path: "" },
          {
            name: `${localizedCityLabel(l, a)} ${dict.compare.vs} ${localizedCityLabel(l, b)}`,
            path: `compare/${a.slug}-vs-${b.slug}`,
          },
        ])}
      />
      <nav className="text-sm text-[var(--muted)] mb-4">
        <Link href={`/${l}`} className="hover:underline">
          {dict.breadcrumbHome}
        </Link>{" "}
        / {dict.compare.breadcrumb}
      </nav>

      <section className="cover px-6 sm:px-10 py-10 sm:py-11">
        <Mountains className="cover-mts text-[var(--mustard-ink)]" />
        <div className="relative">
          <p className="kicker">✦ {dict.compare.breadcrumb}</p>
          <h1 className="display text-4xl sm:text-6xl font-black leading-[0.95] mt-3">
            {localizedCityName(l, a)}{" "}
            <span aria-hidden="true">{flagEmoji(a.countryCode)}</span>
            <span className="text-[var(--accent)]"> {dict.compare.vs} </span>
            <br className="hidden sm:block" />
            {localizedCityName(l, b)}{" "}
            <span aria-hidden="true">{flagEmoji(b.countryCode)}</span>
          </h1>
          <p className="mt-3 font-semibold max-w-[46ch]">{dict.compare.subtitle}</p>
        </div>
      </section>

      <p className="mt-6 text-lg leading-relaxed text-[var(--foreground)] max-w-[72ch]">
        {verdict}
      </p>

      <div className="mt-6">
        <ToolTrack tool="city-compare" used={false} />
        <CostCompareCalculator
          numberLocale={LOCALE_BCP47[l]}
          overallA={overallA}
          overallB={overallB}
          strings={{
            salaryLabel: fill(dict.compare.salaryLabel, { city: labelA }),
            perYear: dict.compare.perYear,
            needLine: fill(dict.compare.needLine, { city: labelB }),
            resultLine,
            breakdownTitle: fill(dict.compare.breakdownTitle, {
              a: labelA,
              b: labelB,
            }),
          }}
          rows={rows}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {[a, b].map((c) => (
          <Link
            key={c.slug}
            href={`/${l}${cityPath(c)}`}
            className="card card-hover rounded-xl p-4 block"
          >
            <p className="text-sm text-[var(--muted)]">
              {dict.compare.medianRent}
            </p>
            <p className="text-xl font-semibold mt-0.5">
              ${c.medianRent1br.toLocaleString(LOCALE_BCP47[l])}
              <span className="text-sm font-normal text-[var(--muted)]">
                {" "}
                {dict.compare.perMonth}
              </span>
            </p>
            <p className="text-sm text-[var(--muted)] mt-2">
              {fill(dict.compare.overviewLink, {
                city: localizedCityLabel(l, c),
              })}
            </p>
          </Link>
        ))}
      </div>

      <section className="mt-10 grid lg:grid-cols-[minmax(0,1fr)_290px] gap-5 items-start">
        <div className="min-w-0">
          <h2 className="mag-h2 mb-4">
            ◎ {fill(dict.compare.radarTitle, { a: labelA, b: labelB })}
          </h2>
          <div className="card rounded-2xl p-4 sm:p-6 flex flex-col items-center">
            <RadarChart
              max={200}
              axes={CATEGORY_ORDER.map((c) => dict.categories[c])}
              series={[
                {
                  label: labelA,
                  color: "var(--accent)",
                  values: CATEGORY_ORDER.map((c) => a.breakdown[c]),
                },
                {
                  label: labelB,
                  color: "var(--teal)",
                  values: CATEGORY_ORDER.map((c) => b.breakdown[c]),
                },
              ]}
            />
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <span className="inline-block w-3.5 h-3.5 rounded" style={{ background: "var(--accent)" }} aria-hidden="true" />
                {labelA}
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block w-3.5 h-3.5 rounded" style={{ background: "var(--teal)" }} aria-hidden="true" />
                {labelB}
              </span>
            </div>
            <p className="text-xs text-[var(--muted)] mt-3 text-center max-w-[52ch]">
              {dict.city.indexLegend}
            </p>
          </div>
        </div>

        <aside className="lg:sticky lg:top-6 flex flex-col gap-4">
          <div className="card rounded-2xl p-5">
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-3 gap-y-2.5 items-center text-sm">
              <span></span>
              <span className="text-right font-bold" aria-hidden="true">{flagEmoji(a.countryCode)}</span>
              <span className="text-right font-bold" aria-hidden="true">{flagEmoji(b.countryCode)}</span>
              <span className="text-[var(--muted)]">{dict.city.overallIndex}</span>
              <span className="text-right font-bold tabular-nums">{Math.round(overallA)}</span>
              <span className="text-right font-bold tabular-nums">{Math.round(overallB)}</span>
              <span className="text-[var(--muted)]">{dict.compare.medianRent}</span>
              <span className="text-right font-bold tabular-nums">${a.medianRent1br.toLocaleString(LOCALE_BCP47[l])}</span>
              <span className="text-right font-bold tabular-nums">${b.medianRent1br.toLocaleString(LOCALE_BCP47[l])}</span>
              <span className="text-[var(--muted)]">{dict.data.sections.taxes}</span>
              <span className="text-right font-bold tabular-nums">{getCountry(a.countryCode)?.taxes.incomeTax.topRate ?? "—"}%</span>
              <span className="text-right font-bold tabular-nums">{getCountry(b.countryCode)?.taxes.incomeTax.topRate ?? "—"}%</span>
            </div>
          </div>

          <a
            {...goAttrs("https://xyowz.com/g/n2q2nolvw6a27dee2ccd6d2e807f50/", pair)}
            rel="sponsored nofollow noopener"
            data-aff-item="aviasales"
            data-aff-placement="compare-cta"
            data-aff-platform="travelpayouts"
            target="_blank"
            className="group block rounded-2xl bg-[var(--accent)] px-5 py-4 text-white shadow-sm transition hover:brightness-110 hover:shadow-lg hover:-translate-y-0.5"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="display font-black text-base leading-tight">
                <span aria-hidden="true">✈ </span>
                {fill(dict.compare.flightsCta, { a: labelA, b: labelB })}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-lg font-bold transition group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-white/70 mt-1.5 inline-block">
              {dict.calculators.sponsoredBadge}
            </span>
          </a>
        </aside>
      </section>

      <MetricComparison
        locale={l}
        dict={dict}
        a={a}
        b={b}
        labelA={labelA}
        labelB={labelB}
      />

      <div className="mt-10">
        <CompareInCurrency
          title={fill(dict.currency.compareTitle, {
            a: localizedCityName(l, a),
            b: localizedCityName(l, b),
          })}
          rows={currencyRows}
          aName={localizedCityName(l, a)}
          bName={localizedCityName(l, b)}
          locale={l}
          note={dict.currency.note}
          selLabel={dict.currency.label}
        />
      </div>

      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <CityFacts city={a} dict={dict} locale={l} />
        <CityFacts city={b} dict={dict} locale={l} />
      </section>

      <section className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <PlanYourMove city={a} dict={dict} locale={l} />
        <PlanYourMove city={b} dict={dict} locale={l} />
      </section>

      <Faq
        title={dict.faq.title}
        items={(() => {
          const nl = LOCALE_BCP47[l];
          const aName = localizedCityName(l, a);
          const bName = localizedCityName(l, b);
          const word = cheaper ? dict.compare.cheaper : dict.compare.moreExpensive;
          const exampleSalary = 75000;
          const equivalent = Math.round((exampleSalary * overallB) / overallA);
          const countryA = getCountry(a.countryCode);
          const countryB = getCountry(b.countryCode);
          const items: FaqItem[] = [
            {
              q: fill(dict.faq.cmpMoveQ, { a: aName, b: bName }),
              a: fill(dict.faq.cmpMoveA, {
                a: aName,
                b: bName,
                pct: Math.abs(Math.round(overallDiff)),
                word,
                ia: Math.round(overallA),
                ib: Math.round(overallB),
              }),
            },
            {
              q: fill(dict.faq.cmpCheaperQ, { a: aName, b: bName }),
              a: fill(dict.faq.cmpCheaperA, {
                a: aName,
                b: bName,
                pct: Math.abs(Math.round(overallDiff)),
                word,
                ia: Math.round(overallA),
                ib: Math.round(overallB),
              }),
            },
            {
              // "Which is more expensive, A or B?" — matches that exact query
              // phrasing (GSC), data-driven from the two overall indices.
              q: fill(dict.faq.cmpExpensiveQ, { a: aName, b: bName }),
              a: (() => {
                const aExp = overallA >= overallB;
                const iHigh = Math.round(aExp ? overallA : overallB);
                const iLow = Math.round(aExp ? overallB : overallA);
                const pct = iLow > 0 ? Math.round((iHigh / iLow - 1) * 100) : 0;
                return fill(dict.faq.cmpExpensiveA, {
                  high: aExp ? aName : bName,
                  low: aExp ? bName : aName,
                  iHigh,
                  iLow,
                  pct,
                });
              })(),
            },
            {
              // "Is rent cheaper in A or B?" — rent is the biggest cost + high
              // search intent; data-driven from the two 1-bed centre rents.
              q: fill(dict.faq.cmpRentQ, { a: aName, b: bName }),
              a: (() => {
                const aCheaper = a.medianRent1br <= b.medianRent1br;
                return fill(dict.faq.cmpRentA, {
                  low: aCheaper ? aName : bName,
                  high: aCheaper ? bName : aName,
                  lowRent: Math.min(a.medianRent1br, b.medianRent1br).toLocaleString(nl),
                  highRent: Math.max(a.medianRent1br, b.medianRent1br).toLocaleString(nl),
                });
              })(),
            },
            {
              q: fill(dict.faq.cmpSalaryQ, { a: aName, b: bName }),
              a: fill(dict.faq.cmpSalaryA, {
                a: aName,
                b: bName,
                salary: exampleSalary.toLocaleString(nl),
                equivalent: equivalent.toLocaleString(nl),
              }),
            },
          ];
          if (countryA && countryB) {
            if (a.countryCode === b.countryCode) {
              items.push({
                q: fill(dict.faq.cmpTaxQ, { a: aName, b: bName }),
                a: fill(dict.faq.cmpTaxASame, {
                  country: localizedCountry(l, a),
                  rate: countryA.taxes.incomeTax.topRate,
                }),
              });
            } else {
              const rA = countryA.taxes.incomeTax.topRate;
              const rB = countryB.taxes.incomeTax.topRate;
              const aLower = rA <= rB;
              items.push({
                q: fill(dict.faq.cmpTaxQ, { a: aName, b: bName }),
                a: fill(dict.faq.cmpTaxADiff, {
                  lowCountry: localizedCountry(l, aLower ? a : b),
                  lowRate: aLower ? rA : rB,
                  highRate: aLower ? rB : rA,
                  highCountry: localizedCountry(l, aLower ? b : a),
                }),
              });
            }
          }
          return items;
        })()}
      />

      {[
        { base: a, list: relatedA },
        { base: b, list: relatedB },
      ].map(({ base, list }) =>
        list.length === 0 ? null : (
          <section key={base.slug} className="mt-12">
            <h2 className="mag-h2 mb-4">
              ◷ {fill(dict.compare.moreFrom, { city: localizedCityName(l, base) })}
            </h2>
            <div className="flex flex-wrap gap-2">
              {list.map((c) => (
                <Link
                  key={c.slug}
                  href={`/${l}${comparePath(base, c)}`}
                  className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
                >
                  {localizedCityName(l, base)} {dict.compare.vs}{" "}
                  {localizedCityName(l, c)}
                </Link>
              ))}
            </div>
          </section>
        ),
      )}

      <p className="mt-8 text-sm">
        <Link
          href={`/${l}/methodology`}
          className="text-[var(--muted)] hover:text-[var(--accent)] hover:underline"
        >
          {dict.methodologyLink} →
        </Link>
      </p>

      <p className="mt-6 text-xs text-[var(--muted)]">
        {dict.compare.disclaimer}
      </p>
    </div>
  );
}
