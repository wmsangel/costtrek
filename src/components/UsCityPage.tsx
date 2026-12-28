import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import Mountains from "@/components/Mountains";
import { getCity, cityPath } from "@/lib/cities";
import { AFFILIATES, goAttrs } from "@/lib/affiliates/links";
import { localizedCityLabel, localizedCityName } from "@/lib/i18n/places";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { MEASURES, rentUrl, SOURCES, usCityStats } from "@/lib/data/usCities";
import { usCityText, type TextLocale } from "@/lib/content/usCityText";
import UsPairLinks from "@/components/UsPairLinks";
import PriceHistory from "@/components/PriceHistory";
import { priceHistoryText } from "@/lib/content/priceHistoryText";

/**
 * City page for the 24 US metros, built only from BEA RPP and Census ACS figures
 * (lib/data/usCities). Rendered once the section is allowed in lib/seo/quality.ts.
 */
export default function UsCityPage({ locale, slug }: { locale: TextLocale; slug: string }) {
  const city = getCity(slug);
  const s = usCityStats(slug);
  if (!city || !s) return null;
  const name = localizedCityName(locale, city);
  const neighbours = s.neighbours.map((n) => getCity(n.slug)).filter((c): c is NonNullable<typeof c> => !!c);
  const txt = usCityText(locale, localizedCityLabel(locale, city), s, neighbours.map((c) => localizedCityLabel(locale, c)));
  const { ui } = txt;
  const history = priceHistoryText(locale, name, slug);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: ui.home, path: "" }, { name: ui.crumb, path: "cost-of-living" }, { name, path: `cost-of-living/${slug}` }])} />
      <div className="mx-auto max-w-5xl px-4 pt-4">
        <Breadcrumbs items={[{ name: ui.home, href: `/${locale}` }, { name: locale === "en" ? "Cost of living" : "Coste de vida", href: `/${locale}/cost-of-living` }, { name }]} />
        <header className="cover px-6 sm:px-10 py-10 sm:py-12">
          <Mountains className="cover-mts text-[var(--mustard-ink)]" />
          <p className="text-sm font-semibold uppercase tracking-wide opacity-80">{ui.crumb}</p>
          <h1 className="font-display text-3xl sm:text-5xl mt-2 max-w-[22ch]">{ui.title}</h1>
          <p className="mt-4 max-w-[62ch] text-base sm:text-lg pb-10">{txt.lead}</p>
        </header>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16">
        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="bignum"><div className="n">{txt.n1(s.values.allItems)}</div><div className="k">{ui.priceLevel}</div></div>
          <div className="bignum"><div className="n">#{s.rank}</div><div className="k">{locale === "en" ? `of ${SOURCES.total} metros by price` : `de ${SOURCES.total} áreas por precio`}</div></div>
          {s.rent && <div className="bignum"><div className="n">{txt.usd(s.rent.value)}</div><div className="k">{ui.rentRow}</div></div>}
        </section>

        <section className="mt-12">
          <h2 className="mag-h2 mb-4">{ui.tableTitle}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr><th className="py-2">&nbsp;</th><th className="py-2">{ui.priceLevel}</th><th className="py-2">{ui.vsUs}</th></tr></thead>
              <tbody>
                {MEASURES.map((m) => (
                  <tr key={m} className="border-t border-[var(--border)]">
                    <th scope="row" className="py-2 font-medium">{txt.measures[m]}</th>
                    <td className="py-2">{txt.n1(s.values[m])}</td>
                    <td className="py-2">{txt.pct(s.diff[m])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {history && <PriceHistory locale={locale} slug={slug} data={history} />}

        <section className="mt-12">
          <h2 className="mag-h2 mb-3">{ui.standsTitle}</h2>
          <p className="max-w-[70ch] leading-relaxed">{txt.stands}</p>
        </section>

        {txt.rent && (
          <section className="mt-10">
            <h2 className="mag-h2 mb-3">{ui.rentTitle}</h2>
            <p className="max-w-[70ch] leading-relaxed">{txt.rent}</p>
          </section>
        )}

        {neighbours.length > 0 && (
          <section className="mt-10">
            <h2 className="mag-h2 mb-3">{ui.nearTitle}</h2>
            <p className="mb-2">{txt.near}</p>
            <ul className="flex flex-wrap gap-2">
              {neighbours.map((c) => (
                <li key={c.slug}><Link className="chip" href={`/${locale}${cityPath(c)}`}>{localizedCityLabel(locale, c)}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <UsPairLinks locale={locale} slug={slug} placement="us-city-pair" title={locale === "en" ? `Compare ${name} with another city` : `Compara ${name} con otra ciudad`} />

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{ui.toolsTitle}</h2>
          <ul className="flex flex-wrap gap-2">
            <li><TrackedLink className="chip" placement="us-city-mortgage" href={`/${locale}/calculators/mortgage-calculator`}>{ui.mortgage}</TrackedLink></li>
            <li><TrackedLink className="chip" placement="us-city-loan" href={`/${locale}/calculators/loan-calculator`}>{ui.loan}</TrackedLink></li>
            <li><TrackedLink className="chip" placement="us-city-car-loan" href={`/${locale}/calculators/car-loan-calculator`}>{ui.car}</TrackedLink></li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{ui.flightsTitle}</h2>
          <a
            {...goAttrs(AFFILIATES.cheapoair.url, slug)}
            rel="sponsored nofollow noopener"
            target="_blank"
            data-aff-item="cheapoair"
            data-aff-placement="us-city-flights"
            data-aff-platform="indoleads"
            className="chip"
          >
            {ui.flightsLink}
          </a>
          <p className="mt-2 text-sm text-[var(--muted)] max-w-[70ch]">{ui.flightsNote}</p>
        </section>

        <Faq title={ui.faq} items={txt.faq} />

        <section data-sources className="mt-12 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)]">
          <h2 className="font-semibold text-[var(--foreground)] mb-2">{ui.sourcesTitle}</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href={SOURCES.bea.url} rel="noopener">{ui.bea}</a></li>
            {s.rent && <li><a href={rentUrl(slug)} rel="noopener">{ui.acs}</a></li>}
          </ul>
          <p className="mt-3">{ui.note}</p>
        </section>
      </div>
    </>
  );
}
