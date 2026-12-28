/**
 * Text for the /cost-of-living hub (en/es). Every number is computed from the
 * BEA and Census rows in `usCities.ts`; nothing is typed by hand.
 */
import { usCityStats, US_CITY_SLUGS, SOURCES, type UsCityStats } from "@/lib/data/usCities";
import { getCity } from "@/lib/cities";
import { localizedCityName } from "@/lib/i18n/places";
import type { TextLocale } from "@/lib/content/usCityText";

export type MetroRow = {
  slug: string;
  name: string;
  allItems: number;
  housing: number;
  goods: number;
  utilities: number;
  otherServices: number;
  rent: number | null;
};

export function metroRows(locale: TextLocale): MetroRow[] {
  return [...US_CITY_SLUGS]
    .map((slug) => ({ slug, s: usCityStats(slug) as UsCityStats, city: getCity(slug)! }))
    .map(({ slug, s, city }) => ({ slug, name: localizedCityName(locale, city), ...s.values, rent: s.rent?.value ?? null }))
    .sort((a, b) => b.allItems - a.allItems);
}

export function usHubText(locale: TextLocale, rows: MetroRow[]) {
  const en = locale === "en";
  const tag = en ? "en-US" : "es-ES";
  const n1 = (n: number) => n.toLocaleString(tag, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const usd = (n: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  const date = (iso: string) => new Intl.DateTimeFormat(tag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

  const top = rows[0];
  const bottom = rows[rows.length - 1];
  const above = rows.filter((r) => r.allItems > 100).length;
  const by = (k: "housing" | "utilities" | "goods") => [...rows].sort((a, b) => b[k] - a[k]);
  const housing = by("housing");
  const utilities = by("utilities");
  const goods = by("goods");
  const rented = rows.filter((r) => r.rent != null).sort((a, b) => (b.rent as number) - (a.rent as number));
  const rentTop = rented[0];
  const rentLow = rented[rented.length - 1];
  const gap = ((top.allItems - bottom.allItems) / bottom.allItems) * 100;
  const need = (from: number, to: number) => usd(Math.round((100000 * to) / from / 100) * 100);
  const [hTop, hLow] = [housing[0], housing[housing.length - 1]];

  if (en) {
    return {
      title: `Cost of living in ${rows.length} US metro areas`,
      metaTitle: `Cost of living in ${rows.length} US cities: price levels and rent compared`,
      description: `Price levels for ${rows.length} US metro areas from BEA ${SOURCES.bea.year} data and median rent from the Census: from ${top.name} (${n1(top.allItems)}) to ${bottom.name} (${n1(bottom.allItems)}). Sortable table, income converter and CSV.`,
      home: "Home",
      crumb: "Cost of living",
      lead: `${top.name} has the highest price level of the ${rows.length} metro areas here (${n1(top.allItems)}, where the US average is 100) and ${bottom.name} the lowest (${n1(bottom.allItems)}). That is a difference of ${n1(gap)}% for the same basket of goods and services. Sort the table, or enter an income to see what matches it in every other metro.`,
      tableTitle: "Price levels and rent, metro by metro",
      standsTitle: "What stands out",
      stands: [
        `${above} of the ${rows.length} metros are above the US average and ${rows.length - above} are at or below it. Most of the spread comes from housing: its price level runs from ${n1(hLow.housing)} in ${hLow.name} to ${n1(hTop.housing)} in ${hTop.name}, while goods stay between ${n1(goods[goods.length - 1].goods)} and ${n1(goods[0].goods)}.`,
        `Utilities are the other surprise. They range from ${n1(utilities[utilities.length - 1].utilities)} (${utilities[utilities.length - 1].name}) to ${n1(utilities[0].utilities)} (${utilities[0].name}), so a metro with moderate rent can still have expensive power and water. Median gross rent, all home sizes together, is highest in ${rentTop.name} at ${usd(rentTop.rent as number)} a month and lowest in ${rentLow.name} at ${usd(rentLow.rent as number)}.`,
        `In money terms: ${usd(100000)} of spending in ${bottom.name} corresponds to about ${need(bottom.allItems, top.allItems)} in ${top.name}, using the all-items price levels. Income taxes differ by state and are not part of these figures.`,
      ],
      howTitle: "How to use the table",
      steps: [
        "Pick the metro you live in and type your yearly income before tax.",
        "Read the income column: it shows the amount with the same purchasing power in each metro.",
        "Sort by housing or rent if you care most about where you will live.",
        "Download the table as CSV to keep it or to add your own columns.",
      ],
      faqTitle: "Questions",
      faq: [
        { q: "Which US city here has the lowest cost of living?", a: `${bottom.name}, with a price level of ${n1(bottom.allItems)} against a US average of 100, among the ${rows.length} metro areas in this table. It is not a ranking of every city in the country.` },
        { q: "What does a price level of 100 mean?", a: "It is the US average for the same year. A metro at 110 is about 10% more expensive than average for the same basket of goods and services; one at 95 is about 5% cheaper." },
        { q: "Are these city limits or metro areas?", a: "Metro areas as defined by the US Bureau of Economic Analysis, so suburbs are included. Prices in a single neighbourhood can be higher or lower." },
        { q: "Why is the income converter not a salary recommendation?", a: "It only scales your income by the price levels. It does not know your taxes, household size, commute or the pay for your job in the other metro." },
        { q: "How old are the figures?", a: `BEA Regional Price Parities for ${SOURCES.bea.year}, released ${date(SOURCES.bea.released)}; rent is from the Census American Community Survey ${SOURCES.acs.year}. They are replaced when a newer official release appears.` },
      ],
      sourcesTitle: "Sources",
      bea: `U.S. Bureau of Economic Analysis, Regional Price Parities by metro area, ${SOURCES.bea.year} (released ${date(SOURCES.bea.released)}, retrieved ${date(SOURCES.bea.retrieved)})`,
      acs: `U.S. Census Bureau, American Community Survey ${SOURCES.acs.year}, table B25064, median gross rent, 1-year data, taken from Census Reporter, an open mirror of ACS data (retrieved ${date(SOURCES.acs.retrieved)})`,
      pairsTitle: "Side-by-side comparisons",
      toolsTitle: "Run the numbers on a move",
      table: { metro: "Metro area", all: "All items", housing: "Housing", goods: "Goods", utilities: "Utilities", other: "Other services", rent: "Median rent", need: "Same purchasing power", from: "I live in", income: "My income per year, USD", csv: "Download CSV", na: "no data" },
    };
  }
  return {
    title: `Coste de vida en ${rows.length} áreas metropolitanas de EE. UU.`,
    metaTitle: `Coste de vida en ${rows.length} ciudades de EE. UU.: precios y alquiler`,
    description: `Niveles de precios de ${rows.length} áreas metropolitanas de EE. UU. con datos de la BEA ${SOURCES.bea.year} y alquiler mediano del Census: de ${top.name} (${n1(top.allItems)}) a ${bottom.name} (${n1(bottom.allItems)}). Tabla ordenable, conversor de ingresos y CSV.`,
    home: "Inicio",
    crumb: "Coste de vida",
    lead: `${top.name} tiene el nivel de precios más alto de las ${rows.length} áreas de esta tabla (${n1(top.allItems)}, con la media de EE. UU. en 100) y ${bottom.name} el más bajo (${n1(bottom.allItems)}). Es una diferencia del ${n1(gap)} % para la misma cesta de bienes y servicios. Ordena la tabla o escribe un ingreso para ver a cuánto equivale en cada área.`,
    tableTitle: "Precios y alquiler, área por área",
    standsTitle: "Lo que llama la atención",
    stands: [
      `${above} de las ${rows.length} áreas están por encima de la media de EE. UU. y ${rows.length - above} en la media o por debajo. La mayor parte de la diferencia viene de la vivienda: su nivel de precios va de ${n1(hLow.housing)} en ${hLow.name} a ${n1(hTop.housing)} en ${hTop.name}, mientras que los bienes se quedan entre ${n1(goods[goods.length - 1].goods)} y ${n1(goods[0].goods)}.`,
      `Los suministros son la otra sorpresa. Van de ${n1(utilities[utilities.length - 1].utilities)} (${utilities[utilities.length - 1].name}) a ${n1(utilities[0].utilities)} (${utilities[0].name}), así que un área con alquiler moderado puede tener luz y agua caras. El alquiler bruto mediano, para todos los tamaños de vivienda, es más alto en ${rentTop.name}, con ${usd(rentTop.rent as number)} al mes, y más bajo en ${rentLow.name}, con ${usd(rentLow.rent as number)}.`,
      `En dinero: ${usd(100000)} de gasto en ${bottom.name} corresponden a unos ${need(bottom.allItems, top.allItems)} en ${top.name}, según el nivel general de precios. El impuesto sobre la renta cambia según el estado y no está incluido.`,
    ],
    howTitle: "Cómo usar la tabla",
    steps: [
      "Elige el área donde vives y escribe tu ingreso anual antes de impuestos.",
      "Mira la columna de ingresos: muestra la cantidad con el mismo poder adquisitivo en cada área.",
      "Ordena por vivienda o alquiler si lo que más te importa es dónde vas a vivir.",
      "Descarga la tabla en CSV para guardarla o añadir tus propias columnas.",
    ],
    faqTitle: "Preguntas",
    faq: [
      { q: "¿Qué ciudad de la tabla tiene el coste de vida más bajo?", a: `${bottom.name}, con un nivel de precios de ${n1(bottom.allItems)} frente a una media de 100, entre las ${rows.length} áreas metropolitanas de esta tabla. No es una clasificación de todas las ciudades del país.` },
      { q: "¿Qué significa un nivel de precios de 100?", a: "Es la media de EE. UU. del mismo año. Un área en 110 es un 10 % más cara que la media para la misma cesta de bienes y servicios; una en 95, un 5 % más barata." },
      { q: "¿Son ciudades o áreas metropolitanas?", a: "Áreas metropolitanas según la definición de la Bureau of Economic Analysis, así que incluyen los suburbios. En un barrio concreto los precios pueden ser más altos o más bajos." },
      { q: "¿Por qué el conversor no es una recomendación de salario?", a: "Solo escala tu ingreso según los niveles de precios. No conoce tus impuestos, tu hogar, tus desplazamientos ni cuánto se paga tu puesto en la otra área." },
      { q: "¿De cuándo son las cifras?", a: `Paridades regionales de precios de la BEA de ${SOURCES.bea.year}, publicadas el ${date(SOURCES.bea.released)}; el alquiler es de la American Community Survey ${SOURCES.acs.year} del Census. Se sustituyen cuando sale una publicación oficial más reciente.` },
    ],
    sourcesTitle: "Fuentes",
    bea: `U.S. Bureau of Economic Analysis, Regional Price Parities por área metropolitana, ${SOURCES.bea.year} (publicado el ${date(SOURCES.bea.released)}, consultado el ${date(SOURCES.bea.retrieved)})`,
    acs: `U.S. Census Bureau, American Community Survey ${SOURCES.acs.year}, tabla B25064, alquiler bruto mediano, datos de un año, tomados de Census Reporter, un espejo abierto de los datos de la ACS (consultado el ${date(SOURCES.acs.retrieved)})`,
    pairsTitle: "Comparaciones lado a lado",
    toolsTitle: "Calcula las cuentas de una mudanza",
    table: { metro: "Área metropolitana", all: "General", housing: "Vivienda", goods: "Bienes", utilities: "Suministros", other: "Otros servicios", rent: "Alquiler mediano", need: "Mismo poder adquisitivo", from: "Vivo en", income: "Mi ingreso anual, USD", csv: "Descargar CSV", na: "sin datos" },
  };
}
