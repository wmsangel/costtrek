/** Figures that carry a named source and a retrieval date — the only ones shown while sections are rebuilt. */
import bea from "./sources/bea-rpp.json";
import wb from "./sources/worldbank.json";
import acsRent from "./sources/acs-rent.json";
import { rentUrl } from "./usCities";
import { EUROSTAT_MIN_WAGE_EUR, getCountry, officialSource } from "./countries";
import { LOCALE_BCP47, type Locale } from "@/lib/i18n/config";

export type SourcedFact = { label: string; value: string; source: string; url: string; retrieved: string };

const L: Record<Locale, { rpp: string; rent: string; life: string; inflation: string; wage: string; minWage: string }> = {
  en: { rpp: "{city}: metro price level (US = 100)", rent: "{city}: metro-area median gross rent per month, all home sizes", life: "Life expectancy at birth", inflation: "Consumer price inflation, annual", wage: "Average annual wage (PPP, US dollars)", minWage: "Statutory minimum wage per month" },
  es: { rpp: "{city}: nivel de precios del área metropolitana (EE. UU. = 100)", rent: "{city}: alquiler bruto mediano al mes en el área metropolitana, todos los tamaños", life: "Esperanza de vida al nacer", inflation: "Inflación anual de precios al consumo", wage: "Salario medio anual (PPA, dólares)", minWage: "Salario mínimo legal mensual" },
  de: { rpp: "{city}: Preisniveau der Metropolregion (USA = 100)", rent: "{city}: Median der Bruttomiete pro Monat in der Metropolregion, alle Wohnungsgrößen", life: "Lebenserwartung bei Geburt", inflation: "Verbraucherpreisinflation, jährlich", wage: "Durchschnittlicher Jahreslohn (KKP, US-Dollar)", minWage: "Gesetzlicher Mindestlohn pro Monat" },
  fr: { rpp: "{city} : niveau des prix de l’agglomération (États-Unis = 100)", rent: "{city} : loyer brut médian par mois dans l’agglomération, toutes surfaces", life: "Espérance de vie à la naissance", inflation: "Inflation annuelle des prix à la consommation", wage: "Salaire annuel moyen (PPA, dollars)", minWage: "Salaire minimum légal mensuel" },
  pt: { rpp: "{city}: nível de preços da área metropolitana (EUA = 100)", rent: "{city}: renda bruta mediana por mês na área metropolitana, todas as tipologias", life: "Esperança de vida à nascença", inflation: "Inflação anual dos preços no consumidor", wage: "Salário médio anual (PPC, dólares)", minWage: "Salário mínimo legal mensal" },
};

const money = (locale: Locale, n: number, currency: "USD" | "EUR") =>
  new Intl.NumberFormat(LOCALE_BCP47[locale], { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
const decimal = (locale: Locale, n: number) =>
  new Intl.NumberFormat(LOCALE_BCP47[locale], { maximumFractionDigits: 1 }).format(n);

export function usCityFacts(locale: Locale, slug: string, city: string): SourcedFact[] {
  const metro = (bea.cities as Record<string, { allItems: number }>)[slug];
  if (!metro) return [];
  const t = L[locale];
  const out: SourcedFact[] = [
    { label: t.rpp.replace("{city}", city), value: decimal(locale, metro.allItems), source: `U.S. Bureau of Economic Analysis, Regional Price Parities ${bea.year}`, url: bea.page, retrieved: bea.retrieved },
  ];
  const rent = (acsRent.rents as Record<string, { value: number }>)[slug];
  if (rent) {
    out.push({ label: t.rent.replace("{city}", city), value: money(locale, rent.value, "USD"), source: `U.S. Census Bureau, American Community Survey ${acsRent.year}, table B25064 (via ${acsRent.via})`, url: rentUrl(slug), retrieved: acsRent.retrieved });
  }
  return out;
}

export function countryFacts(locale: Locale, code: string): SourcedFact[] {
  const c = getCountry(code);
  const e = c?.economy;
  if (!e) return [];
  const t = L[locale];
  const out: SourcedFact[] = [];
  const worldBank = (indicator: string) => ({ url: `https://data.worldbank.org/indicator/${indicator}?locations=${code}`, retrieved: wb.retrieved });
  if (officialSource(c, "lifeExpectancyYears") && e.lifeExpectancyYears != null)
    out.push({ label: t.life, value: decimal(locale, e.lifeExpectancyYears), source: `World Bank Open Data, ${wb.indicators.life.year}`, ...worldBank(wb.indicators.life.id) });
  if (officialSource(c, "inflationPct") && e.inflationPct != null)
    out.push({ label: t.inflation, value: `${decimal(locale, e.inflationPct)} %`, source: `World Bank Open Data, ${wb.indicators.inflation.year}`, ...worldBank(wb.indicators.inflation.id) });
  if (officialSource(c, "avgAnnualWagePppUsd") && e.avgAnnualWagePppUsd != null)
    out.push({ label: t.wage, value: money(locale, e.avgAnnualWagePppUsd, "USD"), source: "OECD, Average annual wages", url: "https://www.oecd.org/en/data/indicators/average-annual-wages.html", retrieved: "2026-10-06" });
  const eur = EUROSTAT_MIN_WAGE_EUR[code];
  if (eur) out.push({ label: t.minWage, value: money(locale, eur, "EUR"), source: "Eurostat earn_mw_cur, 2026-S2", url: "https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table", retrieved: "2026-09-24" });
  return out;
}
