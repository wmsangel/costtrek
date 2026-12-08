import { contentIndexable } from "@/lib/seo/quality";
import type { Metadata } from "next";
import {
  defaultLocale,
  localeIndexable,
  locales,
  type Locale,
} from "@/lib/i18n/config";

// Canonical site URL. Override in production via NEXT_PUBLIC_SITE_URL.
// TODO: set the real .com once the domain is bought.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://costtrek.com"
).replace(/\/$/, "");

export const SITE_NAME = "CostTrek";

/**
 * Search-engine site verification codes. Google is set; paste Bing/Yandex
 * codes here when you add the site in their webmaster tools and redeploy.
 * (Bing can also be verified in one click via "Import from Google Search
 * Console", in which case no code is needed here.)
 */
export const VERIFICATION = {
  google: "g713sfTU6uNWhiBx2o4cZ_bibo6o-5L0hApvlmU0tEk",
  bing: "", // msvalidate.01
  yandex: "", // yandex-verification
  mitgo: "2e595c4b-5adb-49e6-872e-9e38aa6a0c0e", // Mitgo/Admitad affiliate network
};

/** IndexNow key (instant Bing/Yandex/Seznam indexing). Hosted at /<key>.txt. */
export const INDEXNOW_KEY = "8880ab76707dbf3a0c09b8f2b1274883";

/** OpenGraph locale codes for our UI locales. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  pt: "pt_PT",
};

/** Absolute URL for a locale + path (path without leading locale). */
export function absUrl(locale: Locale, path = ""): string {
  const clean = path.replace(/^\//, "");
  return `${SITE_URL}/${locale}${clean ? `/${clean}` : ""}`;
}

/**
 * hreflang alternates for a path across the indexable locales, plus x-default →
 * default. noindex locales are left out: hreflang must not point at them.
 * `path` is the locale-less path, e.g. "compare/london-uk-vs-berlin-de".
 */
export function languageAlternates(path = ""): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of locales) if (localeIndexable(l)) map[l] = absUrl(l, path);
  map["x-default"] = absUrl(defaultLocale, path);
  return map;
}

/** URL of the dynamic OG image for a page. */
export function ogImageUrl(params: {
  title: string;
  sub?: string;
  stat?: string;
  tag?: string;
}): string {
  const q = new URLSearchParams();
  q.set("title", params.title);
  if (params.sub) q.set("sub", params.sub);
  if (params.stat) q.set("stat", params.stat);
  if (params.tag) q.set("tag", params.tag);
  return `${SITE_URL}/og?${q.toString()}`;
}

/**
 * Complete per-page metadata: canonical + hreflang, full OpenGraph (type,
 * siteName, locale + alternates, image) and a Twitter summary_large_image card.
 */
export function pageMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  ogType?: "website" | "article";
  ogImage?: { title: string; sub?: string; stat?: string; tag?: string };
  /** Keep the page out of the index (still followed) — for thin long-tail. */
  noindex?: boolean;
  /**
   * Point canonical at another locale's copy of the same path (e.g. non-en
   * calculator presets → en). Defaults to `locale`. Do not combine with
   * `noindex` — a canonical target should stay eligible for indexing.
   */
  canonicalLocale?: Locale;
  /** Omit hreflang `languages` (near-duplicate presets that shouldn't cluster). */
  noAlternates?: boolean;
  /** Article dates (ISO) — enrich the OpenGraph article card. */
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const { locale, title, description, path = "", ogType = "website" } = opts;
  // Pages resting on our own estimates stay out of the index (see quality.ts).
  const verified = contentIndexable(path);
  const canonicalLocale = verified ? (opts.canonicalLocale ?? locale) : locale;
  const url = absUrl(canonicalLocale, path);
  const image = ogImageUrl(opts.ogImage ?? { title, sub: SITE_NAME });
  // fr/de/pt are noindex,follow site-wide (index-reduction — see config.ts);
  // en/es keep the layout's index,follow unless the page itself opts out.
  // When canonical points at another locale, explicitly allow indexing so we
  // don't emit canonical + noindex together (and so we override the layout's
  // locale-wide noindex for de/fr/pt).
  const crossLocaleCanonical = canonicalLocale !== locale;
  const noindex = crossLocaleCanonical
    ? false
    : opts.noindex || !verified || !localeIndexable(locale);
  return {
    title,
    description,
    ...(crossLocaleCanonical
      ? { robots: { index: true, follow: true } }
      : noindex
        ? { robots: { index: false, follow: true } }
        : {}),
    alternates: {
      canonical: url,
      ...(opts.noAlternates || !verified ? {} : { languages: languageAlternates(path) }),
    },
    openGraph: {
      type: ogType,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      ...(ogType === "article" && opts.publishedTime
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime ?? opts.publishedTime,
            authors: [SITE_NAME],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
