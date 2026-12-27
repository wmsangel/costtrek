import { SOURCES } from "@/lib/data/usCities";
import Link from "next/link";
import type { Metadata } from "next";
import UsPairLinks from "@/components/UsPairLinks";
import type { Locale } from "@/lib/i18n/config";
import { LOCALE_BCP47 } from "@/lib/i18n/config";
import { CALCULATORS } from "@/lib/calculators/registry";
import { localizedCalc } from "@/lib/calculators/calc-i18n";
import { contentIndexable } from "@/lib/seo/quality";
import { pageMetadata, SITE_NAME } from "@/lib/seo/site";
import type { SourcedFact } from "@/lib/data/sourced";

/**
 * Shown instead of a section that rested on our own figures (owner decision
 * 08.12.2026: visitors see no unsourced numbers anywhere). The page comes back
 * by being added to the allow-list in lib/seo/quality.ts.
 */

/** Planned return date per rebuild stage (see HANDOFF.md); null = not scheduled. */
const RETURN_DATE = {
  usCity: null,
  usCompare: null,
  countries: "2027-01-03",
  rest: "2027-01-17",
  none: null,
} as const;
export type Stage = keyof typeof RETURN_DATE;

const T: Record<Locale, { text: string; by: string; first: string; none: string; facts: string; source: string; retrieved: string; calcs: string }> = {
  en: { text: "This section is being rebuilt. We took down the previous figures because they had no verifiable source.", by: "Data will appear here by {date}.", first: "The first countries checked against official sources return by {date}.", none: "There is no date for its return yet.", facts: "What we can already source", source: "Source", retrieved: "retrieved {date}", calcs: "Calculators that work now" },
  es: { text: "Estamos rehaciendo esta sección. Retiramos las cifras anteriores porque no tenían una fuente verificable.", by: "Los datos aparecerán aquí antes del {date}.", first: "Los primeros países contrastados con fuentes oficiales vuelven antes del {date}.", none: "Todavía no hay fecha para su regreso.", facts: "Lo que ya tiene fuente", source: "Fuente", retrieved: "consultado el {date}", calcs: "Calculadoras que ya funcionan" },
  de: { text: "Dieser Bereich wird neu aufgebaut. Die bisherigen Zahlen haben wir entfernt, weil sie keine überprüfbare Quelle hatten.", by: "Die Daten erscheinen hier bis zum {date}.", first: "Die ersten anhand amtlicher Quellen geprüften Länder kehren bis zum {date} zurück.", none: "Einen Termin für die Rückkehr gibt es noch nicht.", facts: "Was bereits belegt ist", source: "Quelle", retrieved: "abgerufen am {date}", calcs: "Diese Rechner funktionieren" },
  fr: { text: "Cette rubrique est en cours de refonte. Nous avons retiré les anciens chiffres, faute de source vérifiable.", by: "Les données seront ici avant le {date}.", first: "Les premiers pays vérifiés auprès de sources officielles reviendront avant le {date}.", none: "Aucune date de retour n’est encore fixée.", facts: "Ce qui est déjà sourcé", source: "Source", retrieved: "consulté le {date}", calcs: "Calculatrices disponibles" },
  pt: { text: "Esta secção está a ser refeita. Retirámos os valores anteriores porque não tinham uma fonte verificável.", by: "Os dados aparecerão aqui até {date}.", first: "Os primeiros países verificados em fontes oficiais regressam até {date}.", none: "Ainda não há data para o regresso.", facts: "O que já tem fonte", source: "Fonte", retrieved: "consultado em {date}", calcs: "Calculadoras que já funcionam" },
};

function formatDate(locale: Locale, iso: string): string {
  return new Intl.DateTimeFormat(LOCALE_BCP47[locale], { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
}

function notice(locale: Locale, stage: Stage): string {
  const t = T[locale];
  const date = RETURN_DATE[stage];
  if (!date) return `${t.text} ${t.none}`;
  const line = stage === "countries" ? t.first : t.by;
  return `${t.text} ${line.replace("{date}", formatDate(locale, date))}`;
}

export function updatingMetadata(locale: Locale, path: string, name: string, stage: Stage): Metadata {
  return pageMetadata({
    locale,
    path,
    title: name,
    description: notice(locale, stage),
    ogImage: { title: name, sub: SITE_NAME },
    noindex: true,
  });
}

export default function SectionUpdating({
  locale,
  title,
  stage,
  facts = [],
  note,
  links = [],
}: {
  locale: Locale;
  title: string;
  stage: Stage;
  facts?: SourcedFact[];
  note?: React.ReactNode;
  links?: { href: string; label: string }[];
}) {
  const t = T[locale];
  const calcs = CALCULATORS.filter((c) => c.live && contentIndexable(`calculators/${c.slug}`));
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="display text-3xl md:text-4xl font-black leading-tight tracking-tight">{title}</h1>
      <p className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 leading-relaxed">
        {notice(locale, stage)}
      </p>
      {note && <p className="mt-4 leading-relaxed">{note}</p>}
      {facts.length > 0 && (
        <section className="mt-8" data-sources>
          <h2 className="mag-h2 text-xl mb-3">{t.facts}</h2>
          <ul className="space-y-3">
            {facts.map((f) => (
              <li key={`${f.label}-${f.value}`} className="rounded-xl border border-[var(--border)] p-4">
                <p className="text-sm text-[var(--muted)]">{f.label}</p>
                <p className="display text-2xl font-black tabular-nums">{f.value}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {t.source}:{" "}
                  <a href={f.url} rel="noopener" target="_blank" className="underline">{f.source}</a>
                  , {t.retrieved.replace("{date}", formatDate(locale, f.retrieved))}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {links.map((x) => (
            <li key={x.href}>
              <Link href={x.href} className="text-[var(--accent)] font-semibold hover:underline">{x.label} →</Link>
            </li>
          ))}
        </ul>
      )}
      {(locale === "en" || locale === "es") && (
        <UsPairLinks
          locale={locale}
          placement="stub-pair"
          title={locale === "en" ? "US city comparisons that are ready" : "Comparaciones entre ciudades de EE. UU. ya disponibles"}
          sub={locale === "en" ? `Price levels from BEA ${SOURCES.bea.year} and median rent from the Census ACS, with sources on each page.` : `Niveles de precios de la BEA ${SOURCES.bea.year} y alquiler mediano del Census ACS, con las fuentes en cada página.`}
        />
      )}
      <section className="mt-10">
        <h2 className="mag-h2 text-xl mb-3">{t.calcs}</h2>
        <ul className="flex flex-wrap gap-2">
          {calcs.map((c) => (
            <li key={c.slug}>
              <Link href={`/${locale}/calculators/${c.slug}`} className="inline-block text-sm rounded-full border border-[var(--border)] px-3 py-1.5 hover:border-[var(--accent)]">
                {localizedCalc(c, locale).title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
