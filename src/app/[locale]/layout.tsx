import Script from "next/script";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Archivo } from "next/font/google";
import {
  LOCALE_BCP47,
  isLocale,
  localeIndexable,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import LanguageDropdown from "@/components/LanguageDropdown";
import ThemeToggle from "@/components/ThemeToggle";
import CookieBanner from "@/components/CookieBanner";
import FeedbackFab from "@/components/FeedbackFab";
import TravelpayoutsScript from "@/components/TravelpayoutsScript";
import FeaturedPromo from "@/components/FeaturedPromo";
import { buildFeatured } from "@/lib/featured";
import Analytics from "@/components/Analytics";
import ClickTracker from "@/components/ClickTracker";
import NewYear from "@/components/NewYear";
import JsonLd from "@/components/JsonLd";
import {
  OG_LOCALE,
  SITE_NAME,
  SITE_URL,
  VERIFICATION,
  absUrl,
} from "@/lib/seo/site";
import { organizationJsonLd } from "@/lib/seo/jsonld";
import "../globals.css";

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4c020" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1611" },
  ],
};

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Mono is only used for small UI labels (kicker, tabular stat numbers), never
// the LCP element — so don't preload it (keep preloads to the critical body +
// display fonts). Loads on swap; any FOUT is on minor labels only.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.homeTitle,
      template: dict.meta.titleTemplate,
    },
    description: dict.meta.homeDescription,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "travel",
    referrer: "origin-when-cross-origin",
    verification: {
      google: VERIFICATION.google,
      ...(VERIFICATION.yandex ? { yandex: VERIFICATION.yandex } : {}),
      other: {
        ...(VERIFICATION.bing ? { "msvalidate.01": VERIFICATION.bing } : {}),
        ...(VERIFICATION.mitgo
          ? { "mitgo-verification": VERIFICATION.mitgo }
          : {}),
      },
    },
    formatDetection: { telephone: false, email: false, address: false },
    // en/es are indexable; fr/de/pt are noindex,follow site-wide (index-reduction,
    // see config.ts) — still crawled and linked, just kept out of the index so the
    // five language copies stop competing with each other.
    robots: localeIndexable(locale)
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: absUrl(locale),
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  return (
    <html
      lang={LOCALE_BCP47[locale]}
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <head>
        {/* Google AdSense loader — a plain <script> in the server-rendered <head>
            (NOT next/script, which injects it only after hydration, so the review
            crawler would find no code in the page source). Site-wide, NOT
            consent-gated so the reviewer bot sees it (required for review).
            EEA/UK ad-serving consent is handled by Google Funding Choices
            (configured in AdSense after approval). No ad slots yet. */}
        {/* The publisher id MUST be the official "ca-pub-…" form: with a bare
            "pub-…" Google's "code snippet" site check answered "could not verify
            the site" (2026-12-03). ads.txt is the one place that keeps "pub-". */}
        {/* Network beacon stub: queue iznTrack() calls made before b.js loads
            (tool_opened fires at hydration, earlier than the script). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.iznTrack=window.iznTrack||function(){(window.iznTrackQ=window.iznTrackQ||[]).push(arguments)}",
          }}
        />
        <meta name="google-adsense-account" content="ca-pub-5535516142831006" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5535516142831006"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
        <JsonLd data={organizationJsonLd()} />
        <div className="h-1.5 bg-[var(--accent-2)]" />
        <header className="relative border-b border-[var(--border)]">
          <NewYear />
          <div className="mx-auto max-w-5xl px-4 h-16 flex items-center justify-between">
            <Link
              href={`/${locale}`}
              className="display text-xl font-extrabold tracking-tight inline-flex items-center min-h-[44px]"
            >
              Cost<span className="gradient-text">Trek</span>
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href={`/${locale}/find-your-city`}
                className="hidden sm:inline text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] px-2"
              >
                {dict.finder.nav}
              </Link>
              <Link
                href={`/${locale}/calculators`}
                className="hidden sm:inline text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] px-2"
              >
                {dict.calculators.nav}
              </Link>
              <Link
                href={`/${locale}/guides`}
                className="hidden sm:inline text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] px-2"
              >
                {dict.guides.nav}
              </Link>
              <ThemeToggle />
              <LanguageDropdown current={locale} />
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--border)] mt-20">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-[var(--muted)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="display font-bold text-[var(--foreground)] text-base">
                Cost<span className="gradient-text">Trek</span>
              </p>
              <nav className="flex flex-wrap gap-x-5 gap-y-2">
                <Link href={`/${locale}/find-your-city`} className="hover:text-[var(--foreground)]">
                  {dict.finder.nav}
                </Link>
                <Link href={`/${locale}/calculators`} className="hover:text-[var(--foreground)]">
                  {dict.calculators.nav}
                </Link>
                <Link href={`/${locale}/guides`} className="hover:text-[var(--foreground)]">
                  {dict.guides.nav}
                </Link>
                <Link href={`/${locale}/about`} className="hover:text-[var(--foreground)]">
                  {dict.legal.about}
                </Link>
                <Link href={`/${locale}/methodology`} className="hover:text-[var(--foreground)]">
                  {dict.legal.methodology}
                </Link>
                <Link href={`/${locale}/support`} className="hover:text-[var(--foreground)]">
                  {dict.support.nav}
                </Link>
                <Link href={`/${locale}/contact`} className="hover:text-[var(--foreground)]">
                  {dict.legal.contact}
                </Link>
                <Link href={`/${locale}/privacy`} className="hover:text-[var(--foreground)]">
                  {dict.legal.privacy}
                </Link>
                <Link href={`/${locale}/cookies`} className="hover:text-[var(--foreground)]">
                  {dict.legal.cookies}
                </Link>
                <Link href={`/${locale}/terms`} className="hover:text-[var(--foreground)]">
                  {dict.legal.terms}
                </Link>
              </nav>
            </div>
            <FeaturedPromo
              items={buildFeatured(locale as Locale, dict)}
              heading={dict.footer.featured}
            />
            <div className="mt-6 space-y-1">
              <p>{dict.footer.line1}</p>
              <p>{dict.footer.line2}</p>
              {/* Developer signature (network standard 2026-11-20, name since 2026-11-30): the
                  developer's name as the anchor,
                  rel="nofollow noopener" so the sitewide link isn't read as a
                  link scheme; ClickTracker fires outbound_click{item} on click. */}
              <p className="pt-1 text-xs">
                Made by{" "}
                <a
                  href="https://izagorodnyi.dev"
                  rel="nofollow noopener"
                  target="_blank"
                  data-aff-item="izagorodnyi.dev"
                  className="underline hover:text-[var(--foreground)]"
                >
                  Igor Zagorodnyi
                </a>
              </p>
            </div>
          </div>
        </footer>
        <CookieBanner
          moreHref={`/${locale}/cookies`}
          strings={dict.cookie}
        />
        <FeedbackFab locale={locale} s={dict.feedback} />
        <Analytics />
        <ClickTracker />
        {/* Cloudflare Web Analytics — маячок без кук и без согласия; сайт идёт мимо прокси, поэтому вставляется руками */}
        {/* Network cookieless event beacon (b.izntools.com, NOT workers.dev: ad
            blockers cut that). No consent gate: no cookies, no identifiers. */}
        <Script
          id="izn-beacon"
          strategy="afterInteractive"
          src="https://b.izntools.com/b.js"
        />
        <Script
          id="cf-beacon"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={'{"token": "541e9eeec34e45fc89bd13749c2c3d5c"}'}
        />
        {/* Travelpayouts Drive — prod-host-gated client component (sets the
            am_user_session cookie; named in privacy/cookies). Flag inside it. */}
        <TravelpayoutsScript />
      </body>
    </html>
  );
}
