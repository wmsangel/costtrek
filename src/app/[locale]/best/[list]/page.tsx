import SectionUpdating, { updatingMetadata } from "@/components/SectionUpdating";
import { contentIndexable as sectionReady } from "@/lib/seo/quality";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { goAttrs } from "@/lib/affiliates/links";
import {
  COLLECTIONS,
  COLLECTION_KEYS,
  isCollection,
  rankCities,
  REGION_KEYS,
  REGION_DICT_KEY,
} from "@/lib/collections";
import { cityPath, flagEmoji } from "@/lib/cities";
import { LOCALE_BCP47, isLocale, type Locale } from "@/lib/i18n/config";
import { fill, getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { localizedCityName, localizedCountry } from "@/lib/i18n/places";
import { absUrl, pageMetadata, SITE_NAME } from "@/lib/seo/site";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import JsonLd from "@/components/JsonLd";
import Mountains from "@/components/Mountains";
import Faq, { type FaqItem } from "@/components/Faq";

export const dynamicParams = false;

type Params = { locale: string; list: string };

/** Renders a collection intro, linking only the city names the audit named. */
function linkedIntro(
  template: string,
  vars: Record<string, string | number>,
  links: Partial<Record<"top1" | "top2" | "top3", string>>,
) {
  return template.split(/(\{(?:n|metric|v1|top1|top2|top3)\})/).map((part, i) => {
    const match = /^\{(n|metric|v1|top1|top2|top3)\}$/.exec(part);
    if (!match) return <span key={i}>{part}</span>;
    const key = match[1] as "n" | "metric" | "v1" | "top1" | "top2" | "top3";
    const text = String(vars[key] ?? "");
    const href =
      key === "top1" || key === "top2" || key === "top3" ? links[key] : undefined;
    if (!href) return <span key={i}>{text}</span>;
    return (
      <Link
        key={i}
        href={href}
        className="font-semibold text-[var(--accent)] hover:underline"
      >
        {text}
      </Link>
    );
  });
}

export function generateStaticParams() {
  return COLLECTION_KEYS.map((list) => ({ list }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, list } = await params;
  if (!isLocale(locale) || !isCollection(list)) return {};
  const dict = await getDictionary(locale);
  const l = locale as Locale;
  const def = COLLECTIONS[list];
  const cd = dict.collections[def.dictKey];
  if (!sectionReady(`best/${list}`)) return updatingMetadata(l, `best/${list}`, cd.title.replace(/ in$/, ""), "none");
  // Rich, data-driven meta description from the live ranking (top cities +
  // score + count) — fixes thin/short descriptions and matches "<metric> index"
  // style queries. Falls back to the static blurb if a hub is too sparse.
  const ranked = rankCities(list, 200);
  const nl = LOCALE_BCP47[l];
  const top = ranked.slice(0, 3).map((r) => localizedCityName(l, r.city));
  const description =
    ranked.length >= 3
      ? fill(dict.collections.metaDesc, {
          title: cd.title,
          n: ranked.length,
          metric: cd.metric,
          top1: top[0],
          top2: top[1],
          top3: top[2],
          v1: `${ranked[0].value.toLocaleString(nl)}${def.suffix ?? ""}`,
        })
      : cd.description;
  return pageMetadata({
    locale,
    path: `best/${list}`,
    title: cd.title,
    description,
    ogType: "article",
    ogImage: { title: cd.title, sub: SITE_NAME, tag: dict.collections.homeTitle },
  });
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, list } = await params;
  if (!isLocale(locale) || !isCollection(list)) notFound();
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const def = COLLECTIONS[list];
  const cd = dict.collections[def.dictKey];
  if (!sectionReady(`best/${list}`))
    return <SectionUpdating locale={l} title={cd.title.replace(/ in$/, "")} stage="none" />;
  const rows = rankCities(list, 200); // full ranked list — richer hub + more links
  const nl = LOCALE_BCP47[l];

  // Data-driven intro + FAQ — unique per hub, thickens the page and can win a
  // rich result. Composed from the ranking itself, so it stays correct as data grows.
  const top = rows.slice(0, 3).map((r) => localizedCityName(l, r.city));
  const vars = {
    n: rows.length,
    metric: cd.metric,
    top1: top[0] ?? "",
    top2: top[1] ?? "",
    top3: top[2] ?? "",
    v1: rows[0] ? `${rows[0].value.toLocaleString(nl)}${def.suffix ?? ""}` : "",
  };
  const co = dict.collections;
  const faqItems: FaqItem[] = [
    { q: co.faqTopQ, a: fill(co.faqTopA, vars) },
    { q: co.faqMethodQ, a: fill(co.faqMethodA, vars) },
    { q: co.faqCompareQ, a: co.faqCompareA },
  ];

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: cd.title,
    itemListElement: rows.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: localizedCityName(l, r.city),
      url: absUrl(l, cityPath(r.city).replace(/^\//, "")),
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <JsonLd
        data={[
          breadcrumbJsonLd(l, [
            { name: dict.breadcrumbHome, path: "" },
            { name: cd.title, path: `best/${list}` },
          ]),
          itemListJsonLd,
        ]}
      />

      <nav className="text-sm text-[var(--muted)] mb-4">
        <Link href={`/${l}`} className="hover:underline">
          {dict.breadcrumbHome}
        </Link>{" "}
        / {dict.collections.homeTitle}
      </nav>

      <section className="cover px-6 sm:px-10 py-9 sm:py-11">
        <Mountains className="cover-mts text-[var(--mustard-ink)]" />
        <div className="relative">
          <p className="kicker">★ {dict.collections.homeTitle}</p>
          <h1 className="display text-3xl sm:text-5xl font-black leading-[0.95] mt-3 max-w-[18ch]">
            {cd.title}
          </h1>
          <p className="mt-3 font-medium max-w-[52ch]">{cd.description}</p>
        </div>
      </section>

      <p className="mt-6 text-lg leading-relaxed max-w-[72ch] text-[var(--foreground)]">
        {linkedIntro(co.intro, vars, (() => {
          const links: Partial<Record<"top1" | "top2" | "top3", string>> = {};
          // Row 5: safest intro names Singapore as the leader.
          if (list === "safest" && rows[0]?.city.slug === "singapore-sg") {
            links.top1 = `/${l}${cityPath(rows[0].city)}`;
          }
          // Row 17: nomad intro names these three, in this order, as of the audit.
          if (
            list === "nomad" &&
            rows[0]?.city.slug === "bishkek-kg" &&
            rows[1]?.city.slug === "ho-chi-minh-city-vn" &&
            rows[2]?.city.slug === "bali-id"
          ) {
            links.top1 = `/${l}${cityPath(rows[0].city)}`;
            links.top2 = `/${l}${cityPath(rows[1].city)}`;
            links.top3 = `/${l}${cityPath(rows[2].city)}`;
          }
          return links;
        })())}
      </p>

      {list === "nomad" && (
        <p className="mt-3 max-w-[72ch] leading-relaxed">
          <Link
            href={`/${l}/guides/digital-nomad-visa-guide`}
            className="text-[var(--accent)] font-semibold hover:underline"
          >
            how a digital nomad visa works
          </Link>
        </p>
      )}

      {/* Long-form explainer — only the walkability hub has one so far; it is
          our recurring search niche, so the hub earns real prose. */}
      {list === "walkable" && (
        <div className="mt-5 space-y-3 max-w-[72ch] leading-relaxed text-[var(--foreground)]">
          {co.walkableExplainer.map((p, i) => (
            <div key={i}>
              <p>{p}</p>
              {i === 1 && (
                <p className="mt-3">
                  <Link
                    href={`/${l}/cost-of-living/tokyo-jp`}
                    className="text-[var(--accent)] font-semibold hover:underline"
                  >
                    Tokyo
                  </Link>
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Regional slices — internal links to the metric×region hubs */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mr-1">
          {co.byRegion}
        </span>
        {REGION_KEYS.map((r) => (
          <Link
            key={r}
            href={`/${l}/best/${list}/${r}`}
            className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
          >
            {dict.continents[REGION_DICT_KEY[r] as keyof Dictionary["continents"]]}
          </Link>
        ))}
      </div>

      <div className="card rounded-2xl overflow-hidden mt-6">
        <div className="grid grid-cols-[2.5rem_1fr_auto] gap-3 px-4 sm:px-5 py-3 border-b border-[var(--border)] text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          <span>{dict.collections.rank}</span>
          <span></span>
          <span className="text-right">{cd.metric}</span>
        </div>
        <ol>
          {rows.map((r, i) => (
            <li key={r.city.slug}>
              <Link
                href={`/${l}${cityPath(r.city)}`}
                className="grid grid-cols-[2.5rem_1fr_auto] gap-3 items-center px-4 sm:px-5 py-3 border-t border-[var(--border)] hover:bg-[var(--accent-soft)]"
              >
                <span className="display font-black text-lg text-[var(--muted)] tabular-nums">
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="font-semibold flex items-center gap-2">
                    <span aria-hidden="true">{flagEmoji(r.city.countryCode)}</span>
                    <span className="truncate">{localizedCityName(l, r.city)}</span>
                  </span>
                  <span className="text-xs text-[var(--muted)]">
                    {localizedCountry(l, r.city)}
                  </span>
                </span>
                <span className="text-right font-bold tabular-nums">
                  {r.value.toLocaleString(nl)}
                  {def.suffix}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>

      {/* Flights affiliate CTA (sponsored, worldwide) */}
      <a
        {...goAttrs("https://aviasales.tpm.li/dAyfvzBW", list)}
        rel="sponsored nofollow noopener"
        data-aff-item="aviasales"
        data-aff-placement="best-hub"
        data-aff-platform="travelpayouts"
        target="_blank"
        className="mt-10 flex items-center justify-between gap-4 rounded-2xl bg-[var(--accent)] px-5 sm:px-6 py-4 sm:py-5 text-white transition hover:brightness-110"
      >
        <span className="flex flex-col gap-0.5">
          <span className="display font-black text-base sm:text-lg leading-tight">
            <span aria-hidden="true">✈ </span>
            {dict.collections.flightsCta}
          </span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-white/70">
            {dict.calculators.sponsoredBadge}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-lg font-bold text-[#171310]"
        >
          ↗
        </span>
      </a>

      <div className="mt-12">
        <Faq title={dict.faq.title} items={faqItems} />
      </div>

      <section className="mt-10">
        <h2 className="mag-h2 mb-4">★ {dict.collections.homeTitle}</h2>
        <div className="flex flex-wrap gap-2">
          {COLLECTION_KEYS.filter((k) => k !== list).map((k) => (
            <Link
              key={k}
              href={`/${l}/best/${k}`}
              className="text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]"
            >
              {dict.collections[COLLECTIONS[k].dictKey].title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
