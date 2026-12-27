/**
 * "Since 2008" block of a US city page: BEA price levels year by year. Every
 * sentence is computed from the series. Levels are relative to the US average of
 * the same year, so a change here is not inflation.
 */
import { LOCALE_BCP47 } from "@/lib/i18n/config";
import { priceHistory } from "@/lib/data/usCities";
import type { TextLocale } from "./usCityText";

export function priceHistoryText(l: TextLocale, name: string, slug: string) {
  const h = priceHistory(slug);
  if (!h) return null;
  const n1 = (n: number) => new Intl.NumberFormat(LOCALE_BCP47[l], { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
  const { years, allItems, housing } = h;
  const first = years[0];
  const last = years[years.length - 1];
  const a0 = allItems[0];
  const a1 = allItems[allItems.length - 1];
  const change = Math.round((a1 - a0) * 10) / 10;
  const max = Math.max(...allItems);
  const min = Math.min(...allItems);
  const maxYear = years[allItems.lastIndexOf(max)];
  const minYear = years[allItems.lastIndexOf(min)];
  const flat = Math.abs(change) < 1;

  const summary =
    l === "en"
      ? `${flat ? `${name} has stayed about where it was against the US average` : change > 0 ? `${name} has become more expensive relative to the US average` : `${name} has become cheaper relative to the US average`}: its price level was ${n1(a0)} in ${first} and ${n1(a1)} in ${last}. The highest value of the period was ${n1(max)} (${maxYear}) and the lowest ${n1(min)} (${minYear}). Housing went from ${n1(housing[0])} to ${n1(housing[housing.length - 1])}.`
      : `${flat ? `${name} se mantiene más o menos donde estaba frente a la media de EE. UU.` : change > 0 ? `${name} se ha encarecido frente a la media de EE. UU.` : `${name} se ha abaratado frente a la media de EE. UU.`}: su nivel de precios era ${n1(a0)} en ${first} y ${n1(a1)} en ${last}. El valor más alto del periodo fue ${n1(max)} (${maxYear}) y el más bajo ${n1(min)} (${minYear}). La vivienda pasó de ${n1(housing[0])} a ${n1(housing[housing.length - 1])}.`;

  const ui =
    l === "en"
      ? {
          title: `How ${name} compares with the US since ${first}`,
          note: `Each year is compared with the US average of that same year (100). A rising line means prices here moved away from the national average; it does not show inflation. Source: BEA Regional Price Parities, ${first}–${last}.`,
          all: "All items", housing: "Housing", year: "Year", average: "US average", table: "Show every year", csv: "Download CSV",
          chart: `Price level of ${name} from ${first} to ${last}, US average = 100`,
        }
      : {
          title: `${name} frente a EE. UU. desde ${first}`,
          note: `Cada año se compara con la media de EE. UU. de ese mismo año (100). Una línea que sube indica que los precios aquí se alejaron de la media nacional; no mide la inflación. Fuente: BEA, paridades regionales de precios, ${first}–${last}.`,
          all: "Todos los bienes y servicios", housing: "Vivienda", year: "Año", average: "Media de EE. UU.", table: "Ver todos los años", csv: "Descargar CSV",
          chart: `Nivel de precios de ${name} de ${first} a ${last}, media de EE. UU. = 100`,
        };

  return { years, allItems, housing, summary, ui };
}
