import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Mountains from "@/components/Mountains";
import SectionUpdating, { updatingMetadata } from "@/components/SectionUpdating";
import ToolTrack from "@/components/ToolTrack";
import TrackedLink from "@/components/TrackedLink";
import UsMetroTable from "@/components/UsMetroTable";
import UsPairLinks from "@/components/UsPairLinks";
import { metroRows, usHubText } from "@/lib/content/usHubText";
import { hasUsCityText } from "@/lib/content/usCityText";
import { SOURCES } from "@/lib/data/usCities";
import { isLocale } from "@/lib/i18n/config";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/site";

type Params = { locale: string };
const PATH = "cost-of-living";
const OTHER_TITLE: Record<string, string> = { de: "Lebenshaltungskosten in US-Metropolen", fr: "Coût de la vie dans les métropoles américaines", pt: "Custo de vida nas áreas metropolitanas dos EUA" };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  if (!hasUsCityText(locale)) return updatingMetadata(locale, PATH, OTHER_TITLE[locale], "usCity");
  const rows = metroRows(locale);
  const t = usHubText(locale, rows);
  return pageMetadata({ locale, path: PATH, title: t.metaTitle, description: t.description, ogImage: { title: t.crumb, sub: t.title, stat: `${rows.length}`, tag: "BEA " + SOURCES.bea.year } });
}

export default async function CostOfLivingHub({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!hasUsCityText(locale)) return <SectionUpdating locale={locale} title={OTHER_TITLE[locale]} stage="usCity" />;
  const rows = metroRows(locale);
  const t = usHubText(locale, rows);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: t.home, path: "" }, { name: t.crumb, path: PATH }])} />
      <div className="mx-auto max-w-5xl px-4 pt-4">
        <Breadcrumbs items={[{ name: t.home, href: `/${locale}` }, { name: t.crumb }]} />
        <header className="cover px-6 sm:px-10 py-10 sm:py-12">
          <Mountains className="cover-mts text-[var(--mustard-ink)]" />
          <p className="text-sm font-semibold uppercase tracking-wide opacity-80">{t.crumb}</p>
          <h1 className="font-display text-3xl sm:text-5xl mt-2 max-w-[22ch]">{t.title}</h1>
          <p className="mt-4 max-w-[62ch] text-base sm:text-lg pb-10">{t.lead}</p>
        </header>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16">
        <section className="mt-10">
          <h2 className="mag-h2 mb-4">{t.tableTitle}</h2>
          <ToolTrack tool="us-metro-table">
            <UsMetroTable locale={locale} rows={rows} t={t.table} sources={[t.bea, t.acs]} />
          </ToolTrack>
        </section>

        <section className="mt-12">
          <h2 className="mag-h2 mb-3">{t.standsTitle}</h2>
          {t.stands.map((p) => <p key={p} className="mb-3 max-w-[70ch] leading-relaxed">{p}</p>)}
        </section>

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{t.howTitle}</h2>
          <ol className="list-decimal pl-5 space-y-1 max-w-[70ch]">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </section>

        <UsPairLinks locale={locale} placement="hub-pair" title={t.pairsTitle} />

        <section className="mt-10">
          <h2 className="mag-h2 mb-3">{t.toolsTitle}</h2>
          <ul className="flex flex-wrap gap-2">
            {(["mortgage", "loan", "car-loan"] as const).map((c) => (
              <li key={c}>
                <TrackedLink className="chip" placement={`hub-${c}`} href={`/${locale}/calculators/${c}-calculator`}>
                  {{ mortgage: locale === "en" ? "Mortgage calculator" : "Calculadora de hipoteca", loan: locale === "en" ? "Loan calculator" : "Calculadora de préstamos", "car-loan": locale === "en" ? "Car loan calculator" : "Calculadora de préstamo de coche" }[c]}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </section>

        <Faq title={t.faqTitle} items={t.faq} />

        <section data-sources className="mt-12 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)]">
          <h2 className="font-semibold text-[var(--foreground)] mb-2">{t.sourcesTitle}</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href={SOURCES.bea.url} rel="noopener">{t.bea}</a></li>
            <li><a href={SOURCES.acs.url} rel="noopener">{t.acs}</a></li>
          </ul>
        </section>
      </div>
    </>
  );
}
