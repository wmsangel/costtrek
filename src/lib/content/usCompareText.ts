/**
 * Text for open US city-vs-city pages (en + es). Built only from BEA RPP and
 * Census ACS figures via lib/data/usCompare. The paragraph a pair gets depends
 * on what its numbers show (narrow gap, housing-driven, broad), so pages differ
 * in substance and not only in digits.
 */
import { LOCALE_BCP47 } from "@/lib/i18n/config";
import { SOURCES, type Measure } from "@/lib/data/usCities";
import type { UsPairStats } from "@/lib/data/usCompare";
import { longDate, type TextLocale } from "./usCityText";

const n1 = (l: TextLocale, n: number) => new Intl.NumberFormat(LOCALE_BCP47[l], { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
const usd = (l: TextLocale, n: number) => new Intl.NumberFormat(LOCALE_BCP47[l], { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const M = {
  en: { allItems: "All items", housing: "Housing", goods: "Goods", utilities: "Utilities", otherServices: "Other services" } as Record<Measure, string>,
  es: { allItems: "Todos los bienes y servicios", housing: "Vivienda", goods: "Bienes", utilities: "Suministros", otherServices: "Otros servicios" } as Record<Measure, string>,
};
const Mlow = {
  en: { housing: "housing", goods: "goods", utilities: "utilities", otherServices: "other services" } as Record<string, string>,
  es: { housing: "la vivienda", goods: "los bienes", utilities: "los suministros", otherServices: "los otros servicios" } as Record<string, string>,
};

export const INCOMES = [60_000, 100_000, 150_000];

export function usCompareText(l: TextLocale, hiName: string, loName: string, p: UsPairStats) {
  const hi = p.hi.values, lo = p.lo.values;
  const narrow = p.gapPct < 3;
  const drv = Mlow[l][p.driver];
  const drvGap = Math.abs(p.gaps[p.driver]);
  const housingLed = p.driver === "housing";
  const year = SOURCES.bea.year;
  const cheaperWord = l === "en" ? "cheaper" : "más barata";

  const lead =
    l === "en"
      ? narrow
        ? `${hiName} and ${loName} are close on price: the ${p.hi.area} metro has an all-items price level of ${n1(l, hi.allItems)} against ${n1(l, lo.allItems)} for ${p.lo.area} (US = 100), a gap of ${n1(l, p.gapPct)}% (Bureau of Economic Analysis, ${year}).`
        : `${loName} is about ${n1(l, p.gapPct)}% cheaper than ${hiName} overall. The ${p.lo.area} metro has an all-items price level of ${n1(l, lo.allItems)} against ${n1(l, hi.allItems)} for ${p.hi.area} (US = 100) (Bureau of Economic Analysis, ${year}).`
      : narrow
        ? `${hiName} y ${loName} están cerca en precios: el área de ${p.hi.area} tiene un nivel general de ${n1(l, hi.allItems)} frente a ${n1(l, lo.allItems)} de ${p.lo.area} (EE. UU. = 100), una diferencia del ${n1(l, p.gapPct)} % (Oficina de Análisis Económico, ${year}).`
        : `${loName} es un ${n1(l, p.gapPct)} % más barata que ${hiName} en conjunto. El área de ${p.lo.area} tiene un nivel general de ${n1(l, lo.allItems)} frente a ${n1(l, hi.allItems)} de ${p.hi.area} (EE. UU. = 100) (Oficina de Análisis Económico, ${year}).`;

  const driverText =
    l === "en"
      ? narrow
        ? `With so small a gap overall, the interesting part is the mix: the largest difference is in ${drv}, ${n1(l, drvGap)} points, and it can point either way for your own budget.`
        : housingLed
          ? `Housing explains most of it. Housing price levels are ${n1(l, hi.housing)} in ${hiName} and ${n1(l, lo.housing)} in ${loName}, a gap of ${n1(l, p.gaps.housing)} points, while goods differ by ${n1(l, Math.abs(p.gaps.goods))}, utilities by ${n1(l, Math.abs(p.gaps.utilities))} and other services by ${n1(l, Math.abs(p.gaps.otherServices))}. If you rent or buy in either metro, that housing line is where a move changes your budget most.`
          : `The gap is not only housing. The largest difference is in ${drv} (${n1(l, drvGap)} points), against ${n1(l, Math.abs(p.gaps.housing))} points for housing. Everyday spending on goods and services moves with the move, not just the rent.`
      : narrow
        ? `Con una diferencia tan pequeña en conjunto, lo interesante es la composición: la mayor diferencia está en ${drv}, ${n1(l, drvGap)} puntos, y puede jugar a favor o en contra según tu presupuesto.`
        : housingLed
          ? `La vivienda explica la mayor parte. Los niveles de precios de vivienda son ${n1(l, hi.housing)} en ${hiName} y ${n1(l, lo.housing)} en ${loName}, una diferencia de ${n1(l, p.gaps.housing)} puntos, mientras que los bienes difieren en ${n1(l, Math.abs(p.gaps.goods))}, los suministros en ${n1(l, Math.abs(p.gaps.utilities))} y otros servicios en ${n1(l, Math.abs(p.gaps.otherServices))}. Si alquilas o compras en alguna de las dos áreas, ahí es donde la mudanza cambia más tu presupuesto.`
          : `La diferencia no es solo de vivienda. La mayor está en ${drv} (${n1(l, drvGap)} puntos), frente a ${n1(l, Math.abs(p.gaps.housing))} puntos de vivienda. El gasto diario en bienes y servicios también cambia con la mudanza, no solo el alquiler.`;

  const rows = INCOMES.map((inc) => ({ lo: inc, hi: p.needInHi(inc) }));
  const salary =
    l === "en"
      ? `Price parities allow a like-for-like income comparison. Going by the all-items price levels, a pre-tax income of ${usd(l, 100_000)} in ${loName} buys about the same as ${usd(l, p.needInHi(100_000))} in ${hiName}. Income taxes, individual spending and job-market differences are not included.`
      : `Las paridades de precios permiten comparar ingresos en igualdad de poder adquisitivo. Según los niveles generales de precios, ${usd(l, 100_000)} brutos en ${loName} equivalen a unos ${usd(l, p.needInHi(100_000))} en ${hiName}. No se incluyen impuestos sobre la renta, el gasto individual ni las diferencias del mercado laboral.`;

  const rent = p.rentGap
    ? l === "en"
      ? `Median gross rent from the Census Bureau's American Community Survey (${SOURCES.acs.year}) is ${usd(l, p.rentGap.hi)} a month in the ${p.hi.area} metro and ${usd(l, p.rentGap.lo)} in the ${p.lo.area} metro, across all home sizes. The ${p.rentGap.hi >= p.rentGap.lo ? hiName : loName} metro has the higher rent, by ${usd(l, Math.abs(p.rentGap.hi - p.rentGap.lo))} a month.`
      : `El alquiler bruto mediano de la Encuesta sobre la Comunidad Estadounidense (${SOURCES.acs.year}) es de ${usd(l, p.rentGap.hi)} al mes en el área de ${p.hi.area} y de ${usd(l, p.rentGap.lo)} en la de ${p.lo.area}, para todos los tamaños de vivienda. El área de ${p.rentGap.hi >= p.rentGap.lo ? hiName : loName} tiene el alquiler más alto, por ${usd(l, Math.abs(p.rentGap.hi - p.rentGap.lo))} al mes.`
    : null;

  const faq =
    l === "en"
      ? [
          { q: `Is ${loName} cheaper than ${hiName}?`, a: narrow ? `Only slightly. ${lead}` : `Yes. ${lead}` },
          { q: `How much more do I need to earn in ${hiName} than in ${loName}?`, a: `${salary}` },
          { q: `What is the biggest cost difference between ${hiName} and ${loName}?`, a: `${driverText}` },
          ...(rent ? [{ q: `How do rents in ${hiName} and ${loName} compare?`, a: rent }] : []),
          { q: "What does a price level of 100 mean?", a: `Regional price parities compare price levels across regions for the same year, with the US average set to 100. A value above 100 means the same basket of goods and services costs more than the US average. The figures here cover the ${SOURCES.total} US metros on CostTrek.` },
        ]
      : [
          { q: `¿Es ${loName} más barata que ${hiName}?`, a: narrow ? `Solo un poco. ${lead}` : `Sí. ${lead}` },
          { q: `¿Cuánto más tengo que ganar en ${hiName} que en ${loName}?`, a: `${salary}` },
          { q: `¿Cuál es la mayor diferencia de costes entre ${hiName} y ${loName}?`, a: `${driverText}` },
          ...(rent ? [{ q: `¿Cómo se comparan los alquileres de ${hiName} y ${loName}?`, a: rent }] : []),
          { q: "¿Qué significa un nivel de precios de 100?", a: `Las paridades regionales de precios comparan los niveles de precios entre regiones en un mismo año, con la media de EE. UU. fijada en 100. Un valor superior a 100 significa que la misma cesta de bienes y servicios cuesta más que la media. Las cifras cubren las ${SOURCES.total} áreas metropolitanas de EE. UU. de CostTrek.` },
        ];
  void cheaperWord;

  const ui =
    l === "en"
      ? {
          title: `${loName} vs ${hiName}: cost of living compared`,
          home: "Home", crumb: "Compare cities",
          tableTitle: "Price levels side by side (US = 100)", cat: "Category", gap: "Gap (points)",
          whyTitle: "What drives the difference", salaryTitle: "Same purchasing power: income needed", rentTitle: "Rent",
          loCol: loName, hiCol: hiName, incomeLoCol: `Income in ${loName}`, incomeHiCol: `Needed in ${hiName}`,
          cityLinks: "City pages", toolsTitle: "Run your own numbers", faq: "Frequently asked questions",
          mortgage: "Mortgage calculator", loan: "Loan calculator", car: "Car loan calculator",
          sourcesTitle: "Sources",
          bea: `U.S. Bureau of Economic Analysis, Regional Price Parities by metropolitan area, ${year} (released ${longDate(l, SOURCES.bea.released)}, retrieved ${longDate(l, SOURCES.bea.retrieved)}).`,
          acs: `U.S. Census Bureau, American Community Survey ${SOURCES.acs.year}, table B25064, median gross rent, 1-year data, taken from Census Reporter, an open mirror of ACS data (retrieved ${longDate(l, SOURCES.acs.retrieved)}).`,
          note: `Metro areas used: ${p.hi.area} and ${p.lo.area}. The income comparison uses the all-items price levels and ignores taxes. Housing covers rents paid by tenants and an imputed rental value for owner-occupied homes.`,
        }
      : {
          title: `${loName} frente a ${hiName}: coste de vida comparado`,
          home: "Inicio", crumb: "Comparar ciudades",
          tableTitle: "Niveles de precios lado a lado (EE. UU. = 100)", cat: "Categoría", gap: "Diferencia (puntos)",
          whyTitle: "Qué explica la diferencia", salaryTitle: "Mismo poder adquisitivo: ingreso necesario", rentTitle: "Alquiler",
          loCol: loName, hiCol: hiName, incomeLoCol: `Ingreso en ${loName}`, incomeHiCol: `Necesario en ${hiName}`,
          cityLinks: "Páginas de ciudad", toolsTitle: "Haz tus propios cálculos", faq: "Preguntas frecuentes",
          mortgage: "Calculadora de hipoteca", loan: "Calculadora de préstamos", car: "Calculadora de préstamos para coche",
          sourcesTitle: "Fuentes",
          bea: `Oficina de Análisis Económico de EE. UU. (BEA), paridades regionales de precios por área metropolitana, ${year} (publicado el ${longDate(l, SOURCES.bea.released)}, consultado el ${longDate(l, SOURCES.bea.retrieved)}).`,
          acs: `Oficina del Censo de EE. UU., Encuesta sobre la Comunidad Estadounidense ${SOURCES.acs.year}, tabla B25064, alquiler bruto mediano, datos de un año, tomados de Census Reporter, un espejo abierto de los datos de la ACS (consultado el ${longDate(l, SOURCES.acs.retrieved)}).`,
          note: `Áreas metropolitanas utilizadas: ${p.hi.area} y ${p.lo.area}. La comparación de ingresos usa los niveles generales de precios y no incluye impuestos. La vivienda incluye los alquileres pagados por inquilinos y un valor de alquiler imputado para las viviendas ocupadas por sus propietarios.`,
        };

  const description = lead.length > 155 ? `${lead.slice(0, lead.lastIndexOf(" ", 152))}…` : lead;
  return { lead, driverText, salary, rent, rows, faq, ui, description, measures: M[l], n1: (n: number) => n1(l, n), usd: (n: number) => usd(l, n) };
}
