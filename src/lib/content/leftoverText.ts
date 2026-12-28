/** Labels and the visible method of the "what is left after rent" calculator (en, es). */
import { SOURCES } from "@/lib/data/usCities";
import type { TextLocale } from "./usCityText";

export function leftoverText(l: TextLocale) {
  const bea = SOURCES.bea.year;
  const acs = SOURCES.acs.year;
  return l === "en"
    ? {
        title: "How much money is left after rent?",
        intro: "Enter your monthly take-home pay and rent. See what remains in both cities and the take-home you would need in the other one to live the same way.",
        from: "I live in", income: "Monthly take-home pay (USD)", rentFrom: "My rent there, with utilities (USD)", rentTo: "Expected rent in {city}, with utilities (USD)",
        rentHint: `Prefilled from the ${acs} median gross rent of each metro. Change it to your own or to a real listing.`,
        leftFrom: "Left after rent in {city}", leftTo: "Same pay in {city}: left after rent",
        needed: "Take-home needed in {city} for the same life after rent", perMonth: "a month",
        more: "{amount} more than you take home now", less: "{amount} less than you take home now", same: "about what you take home now",
        empty: "Enter your take-home pay to see the result.",
        over: "The rent is as high as the pay or higher, so nothing is left to compare.",
        methodTitle: "How it is calculated",
        method: [
          "Left after rent = take-home pay − rent.",
          "Needed in the other city = rent there + (money left here × price ratio).",
          `Price ratio = the other city's price level ÷ this city's, taken separately for goods and for other services (BEA ${bea}). The answer is the range between the two, because BEA does not say how your remaining money splits between them.`,
          `Housing and utilities are not priced again: they are in your rent. The suggested rent in the other city is your rent × (its median gross rent ÷ this city's median), Census ACS ${acs}.`,
        ],
        limits: "Taxes are not calculated: enter pay after tax, and note that another state may tax the same salary differently. Insurance, debt payments and your personal habits are not modelled.",
        q: "How much will I have left after rent if I move?",
        a: "Use the calculator on this page: it subtracts your rent from your take-home pay in both cities and shows the pay you would need in the other city to keep the same spending on goods and services.",
      }
    : {
        title: "¿Cuánto dinero queda después del alquiler?",
        intro: "Escribe tu sueldo neto mensual y tu alquiler. Verás lo que te queda en las dos ciudades y el sueldo neto que necesitarías en la otra para vivir igual.",
        from: "Vivo en", income: "Sueldo neto mensual (USD)", rentFrom: "Mi alquiler allí, con suministros (USD)", rentTo: "Alquiler previsto en {city}, con suministros (USD)",
        rentHint: `Rellenado con el alquiler bruto mediano de ${acs} de cada área. Cámbialo por el tuyo o por un anuncio real.`,
        leftFrom: "Queda tras el alquiler en {city}", leftTo: "Con el mismo sueldo en {city} queda",
        needed: "Sueldo neto necesario en {city} para vivir igual tras el alquiler", perMonth: "al mes",
        more: "{amount} más de lo que cobras ahora", less: "{amount} menos de lo que cobras ahora", same: "más o menos lo que cobras ahora",
        empty: "Escribe tu sueldo neto para ver el resultado.",
        over: "El alquiler es igual o mayor que el sueldo: no queda nada que comparar.",
        methodTitle: "Cómo se calcula",
        method: [
          "Queda tras el alquiler = sueldo neto − alquiler.",
          "Necesario en la otra ciudad = alquiler allí + (dinero que queda aquí × ratio de precios).",
          `Ratio de precios = nivel de precios de la otra ciudad ÷ el de esta, por separado para bienes y para otros servicios (BEA ${bea}). El resultado es el intervalo entre los dos, porque la BEA no dice cómo repartes el dinero restante entre ellos.`,
          `La vivienda y los suministros no se vuelven a contar: ya están en tu alquiler. El alquiler propuesto para la otra ciudad es tu alquiler × (su alquiler mediano ÷ el de esta), Census ACS ${acs}.`,
        ],
        limits: "No se calculan impuestos: escribe el sueldo ya neto y ten en cuenta que otro estado puede gravar el mismo salario de otra forma. No se modelan seguros, deudas ni tus hábitos.",
        q: "¿Cuánto me quedará después del alquiler si me mudo?",
        a: "Usa la calculadora de esta página: resta tu alquiler de tu sueldo neto en las dos ciudades y muestra el sueldo que necesitarías en la otra para mantener el mismo gasto en bienes y servicios.",
      };
}
