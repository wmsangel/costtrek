import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompareForm from "@/components/CompareForm";
import Mountains from "@/components/Mountains";
import NetworkStrip from "@/components/NetworkStrip";
import {
  CITIES,
  cityPath,
  flagEmoji,
} from "@/lib/cities";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedCityLabel } from "@/lib/i18n/places";
import { CALCULATORS } from "@/lib/calculators/registry";
import { localizedCalc } from "@/lib/calculators/calc-i18n";
import { getCountry } from "@/lib/data";
import { pageMetadata, SITE_NAME } from "@/lib/seo/site";
import { contentIndexable } from "@/lib/seo/quality";
import { websiteJsonLd } from "@/lib/seo/jsonld";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "",
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    ogImage: { title: dict.home.eyebrow, sub: dict.home.subtitle, tag: SITE_NAME },
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = await getDictionary(l);

  const CONTINENTS = [
    { name: "North America", key: "northAmerica" },
    { name: "Europe", key: "europe" },
    { name: "Asia", key: "asia" },
    { name: "Oceania", key: "oceania" },
    { name: "South America", key: "southAmerica" },
  ] as const;
  const cityGroups = CONTINENTS.map(({ name, key }) => ({
    key,
    cities: CITIES.filter((c) => getCountry(c.countryCode)?.continent === name),
  })).filter((g) => g.cities.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <JsonLd data={websiteJsonLd(l)} />

      {/* Hero */}
      <section className="cover px-6 sm:px-12 py-12 sm:py-16">
        <Mountains className="cover-mts text-[var(--mustard-ink)]" />
        <div className="relative">
          <p className="kicker">✦ {dict.home.eyebrow}</p>
          <h1 className="display font-black leading-[0.92] mt-3 max-w-[16ch] text-[clamp(2.9rem,6vw,5rem)]">
            {dict.home.titlePre}
            <span className="gradient-text">{dict.home.titleEmph}</span>
            {dict.home.titlePost}
          </h1>
          <p className="mt-4 text-lg font-medium max-w-[46ch]">
            {dict.home.subtitle}
          </p>
        </div>
      </section>

      {/* Search */}
      <div className="mt-6">
        <CompareForm
          locale={l}
          labels={{
            from: dict.home.from,
            to: dict.home.to,
            searchPlaceholder: dict.home.searchPlaceholder,
            compareBtn: dict.home.compareBtn,
          }}
        />
      </div>

      {/* Browse cities by region */}
      <section className="mt-16">
        <h2 className="mag-h2 mb-1.5">❖ {dict.home.browseTitle}</h2>
        <p className="text-[var(--muted)] mb-6 max-w-[60ch]">
          {dict.home.browseSub}
        </p>
        <div className="space-y-6">
          {cityGroups.map((g) => (
            <div key={g.key}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2.5">
                {dict.continents[g.key]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.cities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${l}${cityPath(c)}`}
                    className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)] flex items-center gap-1.5"
                  >
                    <span aria-hidden="true">{flagEmoji(c.countryCode)}</span>
                    {localizedCityLabel(l, c)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link
            href={`/${l}/countries`}
            className="text-[var(--accent)] font-semibold hover:underline"
          >
            {dict.countriesIndex.linkTitle} →
          </Link>
        </p>
      </section>

      <section className="mt-16">
        <h2 className="mag-h2 mb-1.5">🧮 {dict.calculators.title}</h2>
        <p className="text-[var(--muted)] mb-6 max-w-[60ch]">
          {dict.calculators.subtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CALCULATORS.filter((c) => c.live && contentIndexable(`calculators/${c.slug}`)).map((c) => {
            const lc = localizedCalc(c, l);
            return (
              <Link
                key={c.slug}
                href={`/${l}/calculators/${c.slug}`}
                className="card card-hover rounded-xl p-4 flex items-center gap-3"
              >
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-xl shrink-0">
                  {c.glyph}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold leading-tight">{lc.title}</span>
                  <span className="block text-xs text-[var(--muted)] mt-0.5 truncate">
                    {lc.intent}
                  </span>
                </span>
                <span className="ml-auto text-[var(--muted)]">→</span>
              </Link>
            );
          })}
        </div>
        <p className="mt-6">
          <Link
            href={`/${l}/calculators`}
            className="text-[var(--accent)] font-semibold hover:underline"
          >
            {dict.calculators.nav} →
          </Link>
        </p>
      </section>

      <NetworkStrip heading={dict.footer.network} />
    </div>
  );
}
