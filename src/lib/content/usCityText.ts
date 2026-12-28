/**
 * Page text for a US city, built from sourced figures only (lib/data/usCities).
 * Which paragraph a city gets depends on what its numbers show, so neighbouring
 * pages differ in substance, not just in the digits. en + es (the indexable
 * locales); other locales keep the "being rebuilt" notice.
 */
import type { Locale } from "@/lib/i18n/config";
import { LOCALE_BCP47 } from "@/lib/i18n/config";
import { SOURCES, type Measure, type UsCityStats } from "@/lib/data/usCities";

export type TextLocale = "en" | "es";
export const hasUsCityText = (l: Locale): l is TextLocale => l === "en" || l === "es";

const T = {
  en: {
    measure: { allItems: "All items", housing: "Housing", goods: "Goods", utilities: "Utilities", otherServices: "Other services" } as Record<Measure, string>,
    measureLower: { housing: "housing", goods: "goods", utilities: "utilities", otherServices: "other services" } as Record<string, string>,
    above: "above", below: "below",
  },
  es: {
    measure: { allItems: "Todos los bienes y servicios", housing: "Vivienda", goods: "Bienes", utilities: "Suministros", otherServices: "Otros servicios" } as Record<Measure, string>,
    measureLower: { housing: "la vivienda", goods: "los bienes", utilities: "los suministros", otherServices: "los otros servicios" } as Record<string, string>,
    above: "por encima", below: "por debajo",
  },
};

const n1 = (l: TextLocale, n: number) => new Intl.NumberFormat(LOCALE_BCP47[l], { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
const usd = (l: TextLocale, n: number) => new Intl.NumberFormat(LOCALE_BCP47[l], { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
export const longDate = (l: TextLocale, iso: string) => new Intl.DateTimeFormat(LOCALE_BCP47[l], { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
const side = (l: TextLocale, d: number) => (d >= 0 ? T[l].above : T[l].below);
const abs1 = (l: TextLocale, d: number) => n1(l, Math.abs(d));

export function usCityText(l: TextLocale, name: string, s: UsCityStats, neighbourNames: string[]) {
  const t = T[l];
  const v = s.values;
  const total = SOURCES.total;
  const year = SOURCES.bea.year;

  const lead =
    l === "en"
      ? `Prices in the ${s.area} metro area run ${abs1(l, s.diff.allItems)}% ${side(l, s.diff.allItems)} the US average: a price level of ${n1(l, v.allItems)} where the US is 100 (Bureau of Economic Analysis, ${year}). Among the ${total} US metros on CostTrek it ranks ${s.rank} by price, where 1 is the most expensive.`
      : `Los precios en el área metropolitana de ${s.area} están un ${abs1(l, s.diff.allItems)} % ${side(l, s.diff.allItems)} de la media de EE. UU.: un nivel de precios de ${n1(l, v.allItems)} frente a 100 de EE. UU. (Oficina de Análisis Económico, ${year}). Entre las ${total} áreas metropolitanas de EE. UU. de CostTrek ocupa el puesto ${s.rank} por precio, donde 1 es la más cara.`;

  const lo = t.measureLower[s.lowest.measure];
  const hi = t.measureLower[s.highest.measure];
  const stands =
    s.pattern === "housing"
      ? l === "en"
        ? `Housing is what sets ${name} apart. Its housing price level is ${n1(l, v.housing)}, ${n1(l, s.housingGap)} points above its all-items level of ${n1(l, v.allItems)}. For comparison, goods stand at ${n1(l, v.goods)}, utilities at ${n1(l, v.utilities)} and other services at ${n1(l, v.otherServices)}.`
        : `La vivienda es lo que distingue a ${name}. Su nivel de precios de vivienda es ${n1(l, v.housing)}, ${n1(l, s.housingGap)} puntos por encima de su nivel general de ${n1(l, v.allItems)}. Como referencia, los bienes están en ${n1(l, v.goods)}, los suministros en ${n1(l, v.utilities)} y los otros servicios en ${n1(l, v.otherServices)}.`
      : s.pattern === "broad"
        ? l === "en"
          ? `The premium in ${name} is not only about housing. Housing is at ${n1(l, v.housing)}, goods at ${n1(l, v.goods)}, utilities at ${n1(l, v.utilities)} and other services at ${n1(l, v.otherServices)}; the highest of the four is ${hi} and the lowest is ${lo}.`
          : `El sobrecoste de ${name} no se debe solo a la vivienda: la vivienda está en ${n1(l, v.housing)}, los bienes en ${n1(l, v.goods)}, los suministros en ${n1(l, v.utilities)} y los otros servicios en ${n1(l, v.otherServices)}; el más alto de los cuatro es ${hi} y el más bajo, ${lo}.`
        : s.pattern === "below"
          ? l === "en"
            ? `${name} is cheaper than the typical US metro. Of the four components, ${lo} is lowest at ${n1(l, s.lowest.value)} and ${hi} is highest at ${n1(l, s.highest.value)}.`
            : `${name} es más barata que el área metropolitana típica de EE. UU. De los cuatro componentes, ${lo} es el más bajo, con ${n1(l, s.lowest.value)}, y ${hi} el más alto, con ${n1(l, s.highest.value)}.`
          : l === "en"
            ? `${name} sits close to the US average overall (${n1(l, v.allItems)}). The four components range from ${lo} at ${n1(l, s.lowest.value)} to ${hi} at ${n1(l, s.highest.value)}.`
            : `${name} se sitúa cerca de la media de EE. UU. en conjunto (${n1(l, v.allItems)}). Los cuatro componentes van de ${lo}, con ${n1(l, s.lowest.value)}, a ${hi}, con ${n1(l, s.highest.value)}.`;

  const rent = s.rent
    ? l === "en"
      ? `The Census Bureau's American Community Survey (${SOURCES.acs.year}) puts median gross rent in the ${s.area} metro at ${usd(l, s.rent.value)} a month across all home sizes. That ranks ${s.rent.rank} of ${total}, where 1 is the highest. It is a metro-wide median of all rented homes, not the asking rent for a particular apartment.`
      : `La Encuesta sobre la Comunidad Estadounidense de la Oficina del Censo (${SOURCES.acs.year}) sitúa el alquiler bruto mediano del área de ${s.area} en ${usd(l, s.rent.value)} al mes, para todos los tamaños de vivienda. Ocupa el puesto ${s.rent.rank} de ${total}, donde 1 es el más alto. Es una mediana de toda el área metropolitana y de todas las viviendas alquiladas, no el alquiler pedido por un piso concreto.`
    : null;

  const near = neighbourNames.length
    ? l === "en"
      ? `Metros with the closest price level: ${neighbourNames.join(" and ")}.`
      : `Áreas con un nivel de precios más cercano: ${neighbourNames.join(" y ")}.`
    : null;

  const faq =
    l === "en"
      ? [
          { q: `Is ${name} expensive compared with the rest of the US?`, a: `${lead} A price level above 100 means the same basket of goods and services costs more than the US average; below 100 means it costs less.` },
          { q: `How do housing costs in ${name} compare with the US average?`, a: `The housing price level in the ${s.area} metro is ${n1(l, v.housing)}, which is ${abs1(l, s.diff.housing)}% ${side(l, s.diff.housing)} the US average of 100. Its all-items level is ${n1(l, v.allItems)}, so housing is ${abs1(l, s.housingGap)} points ${s.housingGap >= 0 ? "above" : "below"} the overall price level.` },
          ...(rent ? [{ q: `What is the median rent in ${name}?`, a: rent }] : []),
          { q: "What does a price level of 100 mean?", a: `Regional price parities compare price levels across regions for the same year, with the US average set to 100. A value of ${n1(l, v.allItems)} means prices are ${abs1(l, s.diff.allItems)}% ${side(l, s.diff.allItems)} that average. The figures describe price levels in ${year}, not what a household spends and not the price of any single item.` },
        ]
      : [
          { q: `¿Es cara ${name} en comparación con el resto de EE. UU.?`, a: `${lead} Un nivel de precios superior a 100 significa que la misma cesta de bienes y servicios cuesta más que la media de EE. UU.; inferior a 100, que cuesta menos.` },
          { q: `¿Cómo se compara el coste de la vivienda en ${name} con la media de EE. UU.?`, a: `El nivel de precios de vivienda del área de ${s.area} es ${n1(l, v.housing)}, un ${abs1(l, s.diff.housing)} % ${side(l, s.diff.housing)} de la media de EE. UU., que es 100. Su nivel general es ${n1(l, v.allItems)}, de modo que la vivienda queda ${abs1(l, s.housingGap)} puntos ${s.housingGap >= 0 ? "por encima" : "por debajo"} del nivel de precios general.` },
          ...(rent ? [{ q: `¿Cuál es el alquiler mediano en ${name}?`, a: rent }] : []),
          { q: "¿Qué significa un nivel de precios de 100?", a: `Las paridades regionales de precios comparan los niveles de precios entre regiones en un mismo año, con la media de EE. UU. fijada en 100. Un valor de ${n1(l, v.allItems)} significa que los precios están un ${abs1(l, s.diff.allItems)} % ${side(l, s.diff.allItems)} de esa media. Las cifras describen los niveles de precios de ${year}, no lo que gasta un hogar ni el precio de un artículo concreto.` },
        ];

  const ui =
    l === "en"
      ? {
          title: `Cost of living in ${name}: prices vs the US average`,
          home: "Home", crumb: "Cost of living",
          priceLevel: "Price level (US = 100)", vsUs: "vs US average", tableTitle: "Price levels by category",
          standsTitle: "What stands out", rentTitle: "Rent", nearTitle: "Similar price levels", toolsTitle: "Run your own numbers",
          faq: "Frequently asked questions",
          mortgage: "Mortgage calculator", loan: "Loan calculator", car: "Car loan calculator",
          flightsTitle: "Flights",
          flightsLink: `Compare flights to ${name} on CheapOair`,
          flightsNote: "Partner link: CostTrek may earn a commission if you book, at no extra cost to you. Prices are shown by the partner, not by CostTrek.",
          sourcesTitle: "Sources",
          bea: `U.S. Bureau of Economic Analysis, Regional Price Parities by metropolitan area, ${year} (released ${longDate(l, SOURCES.bea.released)}, retrieved ${longDate(l, SOURCES.bea.retrieved)}).`,
          acs: `U.S. Census Bureau, American Community Survey ${SOURCES.acs.year}, table B25064, median gross rent, 1-year data, taken from Census Reporter, an open mirror of ACS data (retrieved ${longDate(l, SOURCES.acs.retrieved)}).`,
          note: `Metro area used: ${s.area}. Housing covers rents paid by tenants and an imputed rental value for owner-occupied homes. Ranks compare the ${total} US metros covered on CostTrek.`,
          rentRow: "Median gross rent per month", perMonth: "per month",
        }
      : {
          title: `Coste de vida en ${name}: precios frente a la media de EE. UU.`,
          home: "Inicio", crumb: "Coste de vida",
          priceLevel: "Nivel de precios (EE. UU. = 100)", vsUs: "frente a la media de EE. UU.", tableTitle: "Niveles de precios por categoría",
          standsTitle: "Lo que destaca", rentTitle: "Alquiler", nearTitle: "Niveles de precios parecidos", toolsTitle: "Haz tus propios cálculos",
          faq: "Preguntas frecuentes",
          mortgage: "Calculadora de hipoteca", loan: "Calculadora de préstamos", car: "Calculadora de préstamos para coche",
          flightsTitle: "Vuelos",
          flightsLink: `Comparar vuelos a ${name} en CheapOair`,
          flightsNote: "Enlace de afiliado: CostTrek puede recibir una comisión si reservas, sin coste adicional para ti. Los precios los muestra el socio, no CostTrek.",
          sourcesTitle: "Fuentes",
          bea: `Oficina de Análisis Económico de EE. UU. (BEA), paridades regionales de precios por área metropolitana, ${year} (publicado el ${longDate(l, SOURCES.bea.released)}, consultado el ${longDate(l, SOURCES.bea.retrieved)}).`,
          acs: `Oficina del Censo de EE. UU., Encuesta sobre la Comunidad Estadounidense ${SOURCES.acs.year}, tabla B25064, alquiler bruto mediano, datos de un año, tomados de Census Reporter, un espejo abierto de los datos de la ACS (consultado el ${longDate(l, SOURCES.acs.retrieved)}).`,
          note: `Área metropolitana utilizada: ${s.area}. La vivienda incluye los alquileres pagados por inquilinos y un valor de alquiler imputado para las viviendas ocupadas por sus propietarios. Las posiciones comparan las ${total} áreas de EE. UU. de CostTrek.`,
          rentRow: "Alquiler bruto mediano al mes", perMonth: "al mes",
        };

  const description = lead.length > 155 ? `${lead.slice(0, lead.lastIndexOf(" ", 152))}…` : lead;
  return { lead, stands, rent, near, faq, ui, description, measures: t.measure, n1: (n: number) => n1(l, n), pct: (d: number) => `${d >= 0 ? "+" : "−"}${abs1(l, d)} %`, usd: (n: number) => usd(l, n) };
}
