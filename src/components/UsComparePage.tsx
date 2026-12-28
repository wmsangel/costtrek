import Faq from "@/components/Faq";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import ToolTrack from "@/components/ToolTrack";
import Mountains from "@/components/Mountains";
import { getCity, cityPath } from "@/lib/cities";
import { localizedCityLabel, localizedCityName } from "@/lib/i18n/places";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { MEASURES } from "@/lib/data/usCities";
import { usPairStats } from "@/lib/data/usCompare";
import { rentUrl } from "@/lib/data/usCities";
import { usCompareText } from "@/lib/content/usCompareText";
import LeftoverCalculator, { type LeftoverCity } from "@/components/LeftoverCalculator";
import { leftoverText } from "@/lib/content/leftoverText";
import type { TextLocale } from "@/lib/content/usCityText";

/** Open US city-vs-city page: BEA RPP + Census ACS only (lib/data/usCompare). */
export default function UsComparePage({ locale, a, b }: { locale: TextLocale; a: string; b: string }) {
  const p = usPairStats(a, b);
  const hiCity = p && getCity(p.hi.slug);
  const loCity = p && getCity(p.lo.slug);
  if (!p || !hiCity || !loCity) return null;
  const hiName = localizedCityName(locale, hiCity);
  const loName = localizedCityName(locale, loCity);
  const t = usCompareText(locale, hiName, loName, p);
  const { ui } = t;
  const lt = leftoverText(locale);
  const side = (s: typeof p.lo, name: string): LeftoverCity | null =>
    s.rent ? { slug: s.slug, name, goods: s.values.goods, otherServices: s.values.otherServices, medianRent: s.rent.value } : null;
  const loSide = side(p.lo, loName);
  const hiSide = side(p.hi, hiName);
  const calc = loSide && hiSide ? ([loSide, hiSide] as [LeftoverCity, LeftoverCity]) : null;
  const path = `compare/${[a, b].sort().join("-vs-")}`;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: ui.home, path: "" }, { name: locale === "en" ? "Cost of living" : "Coste de vida", path: "cost-of-living" }, { name: ui.title, path }])} />
      <div className="mx-auto max-w-5xl px-4 pt-4">
        <Breadcrumbs items={[{ name: ui.home, href: `/${locale}` }, { name: locale === "en" ? "Cost of living" : "Coste de vida", href: `/${locale}/cost-of-living` }, { name: ui.title }]} />
        <header className="cover px-6 sm:px-10 py-10 sm:py-12">
          <Mountains className="cover-mts text-[var(--mustard-ink)]" />
          <p className="text-sm font-semibold uppercase tracking-wide opacity-80">{ui.crumb}</p>
          <h1 className="font-display text-3xl sm:text-5xl mt-2 max-w-[22ch]">{ui.title}</h1>
          <p className="mt-4 max-w-[62ch] text-base sm:text-lg pb-10">{t.lead}</p>
        </header>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16">
        <ToolTrack tool="us-city-compare" used={false}>
          <section className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="bignum"><div className="n">{t.n1(p.lo.values.allItems)}</div><div className="k">{loName}</div></div>
            <div className="bignum"><div className="n">{t.n1(p.hi.values.allItems)}</div><div className="k">{hiName}</div></div>
            <div className="bignum"><div className="n">{t.n1(p.gapPct)}%</div><div className="k">{locale === "en" ? `${hiName} above ${loName}` : `${hiName} sobre ${loName}`}</div></div>
          </section>

          <section className="mt-12">
            <h2 className="mag-h2 mb-4">{ui.tableTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead><tr><th className="py-2">{ui.cat}</th><th className="py-2">{ui.loCol}</th><th className="py-2">{ui.hiCol}</th><th className="py-2">{ui.gap}</th></tr></thead>
                <tbody>
                  {MEASURES.map((m) => (
                    <tr key={m} className="border-t border-[var(--border)]">
                      <th scope="row" className="py-2 font-medium">{t.measures[m]}</th>
                      <td className="py-2">{t.n1(p.lo.values[m])}</td>
                      <td className="py-2">{t.n1(p.hi.values[m])}</td>
                      <td className="py-2">{p.gaps[m] > 0 ? "+" : ""}{t.n1(p.gaps[m])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </ToolTrack>

        <section className="mt-12">
          <h2 className="mag-h2 mb-3">{ui.whyTitle}</h2>
          <p className="max-w-[70ch] leading-relaxed">{t.driverText}</p>
        </section>

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{ui.salaryTitle}</h2>
          <p className="max-w-[70ch] leading-relaxed mb-4">{t.salary}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr><th className="py-2">{ui.incomeLoCol}</th><th className="py-2">{ui.incomeHiCol}</th></tr></thead>
              <tbody>
                {t.rows.map((r) => (
                  <tr key={r.lo} className="border-t border-[var(--border)]"><td className="py-2">{t.usd(r.lo)}</td><td className="py-2">{t.usd(r.hi)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {calc && (
          <section className="mt-12" id="left-after-rent">
            <h2 className="mag-h2 mb-3">{lt.title}</h2>
            <p className="max-w-[70ch] leading-relaxed mb-4">{lt.intro}</p>
            <LeftoverCalculator locale={locale} cities={calc} t={lt} />
          </section>
        )}

        {t.rent && (
          <section className="mt-10">
            <h2 className="mag-h2 mb-3">{ui.rentTitle}</h2>
            <p className="max-w-[70ch] leading-relaxed">{t.rent}</p>
          </section>
        )}

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{ui.cityLinks}</h2>
          <ul className="flex flex-wrap gap-2">
            {[loCity, hiCity].map((c) => (
              <li key={c.slug}><TrackedLink className="chip" placement="us-compare-city" href={`/${locale}${cityPath(c)}`}>{localizedCityLabel(locale, c)}</TrackedLink></li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{ui.toolsTitle}</h2>
          <ul className="flex flex-wrap gap-2">
            <li><TrackedLink className="chip" placement="us-compare-mortgage" href={`/${locale}/calculators/mortgage-calculator`}>{ui.mortgage}</TrackedLink></li>
            <li><TrackedLink className="chip" placement="us-compare-loan" href={`/${locale}/calculators/loan-calculator`}>{ui.loan}</TrackedLink></li>
            <li><TrackedLink className="chip" placement="us-compare-car-loan" href={`/${locale}/calculators/car-loan-calculator`}>{ui.car}</TrackedLink></li>
          </ul>
        </section>

        <Faq title={ui.faq} items={calc ? [...t.faq, { q: lt.q, a: lt.a }] : t.faq} />

        <section data-sources className="mt-12 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)]">
          <h2 className="font-semibold text-[var(--foreground)] mb-2">{ui.sourcesTitle}</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>{ui.bea}</li>
            {t.rent && <li><a href={rentUrl(p.hi.slug, p.lo.slug)} rel="noopener">{ui.acs}</a></li>}
          </ul>
          <p className="mt-3">{ui.note}</p>
        </section>
      </div>
    </>
  );
}
