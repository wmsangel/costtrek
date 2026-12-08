"use client";

import { useParams } from "next/navigation";

/** Widget labels for the calculators: English is the key. */
type Lang = "es" | "de" | "fr" | "pt";
const L: Record<string, Record<Lang, string>> = {
  "Your numbers": { es: "Tus cifras", de: "Deine Zahlen", fr: "Vos chiffres", pt: "Os seus números" },
  Currency: { es: "Moneda", de: "Währung", fr: "Devise", pt: "Moeda" },
  "Home price": { es: "Precio de la vivienda", de: "Kaufpreis", fr: "Prix du bien", pt: "Preço do imóvel" },
  "Down payment": { es: "Entrada", de: "Anzahlung", fr: "Apport", pt: "Entrada" },
  "Interest rate": { es: "Tipo de interés", de: "Zinssatz", fr: "Taux d’intérêt", pt: "Taxa de juro" },
  "Interest rate (APR)": { es: "Tipo de interés (TAE)", de: "Effektiver Jahreszins", fr: "Taux d’intérêt (TAEG)", pt: "Taxa de juro (TAEG)" },
  "Loan term": { es: "Plazo del préstamo", de: "Laufzeit", fr: "Durée du prêt", pt: "Prazo do empréstimo" },
  yrs: { es: "años", de: "Jahre", fr: "ans", pt: "anos" },
  months: { es: "meses", de: "Monate", fr: "mois", pt: "meses" },
  Term: { es: "Plazo", de: "Laufzeit", fr: "Durée", pt: "Prazo" },
  "Property tax / yr": { es: "Impuesto sobre la propiedad / año", de: "Grundsteuer / Jahr", fr: "Taxe foncière / an", pt: "Imposto sobre o imóvel / ano" },
  "Home insurance / yr": { es: "Seguro de hogar / año", de: "Gebäudeversicherung / Jahr", fr: "Assurance habitation / an", pt: "Seguro da casa / ano" },
  "HOA / month": { es: "Comunidad / mes", de: "Hausgeld / Monat", fr: "Charges de copropriété / mois", pt: "Condomínio / mês" },
  "Monthly payment": { es: "Cuota mensual", de: "Monatsrate", fr: "Mensualité", pt: "Prestação mensal" },
  "Principal & interest": { es: "Capital e intereses", de: "Tilgung und Zinsen", fr: "Capital et intérêts", pt: "Capital e juros" },
  "Property tax": { es: "Impuesto sobre la propiedad", de: "Grundsteuer", fr: "Taxe foncière", pt: "Imposto sobre o imóvel" },
  "Home insurance": { es: "Seguro de hogar", de: "Gebäudeversicherung", fr: "Assurance habitation", pt: "Seguro da casa" },
  HOA: { es: "Comunidad", de: "Hausgeld", fr: "Charges de copropriété", pt: "Condomínio" },
  "Loan amount": { es: "Importe del préstamo", de: "Darlehensbetrag", fr: "Montant emprunté", pt: "Montante do empréstimo" },
  "Total interest": { es: "Intereses totales", de: "Zinsen gesamt", fr: "Total des intérêts", pt: "Juros totais" },
  "Total of payments": { es: "Total a pagar", de: "Summe aller Zahlungen", fr: "Total des paiements", pt: "Total dos pagamentos" },
  "Total paid": { es: "Total pagado", de: "Gezahlt gesamt", fr: "Total payé", pt: "Total pago" },
  Borrowed: { es: "Capital prestado", de: "Geliehen", fr: "Emprunté", pt: "Emprestado" },
  "Show yearly amortization": { es: "Ver amortización anual", de: "Tilgungsplan nach Jahren", fr: "Voir l’amortissement annuel", pt: "Ver amortização anual" },
  Year: { es: "Año", de: "Jahr", fr: "Année", pt: "Ano" },
  Principal: { es: "Capital", de: "Tilgung", fr: "Capital", pt: "Capital" },
  Interest: { es: "Intereses", de: "Zinsen", fr: "Intérêts", pt: "Juros" },
  Balance: { es: "Saldo pendiente", de: "Restschuld", fr: "Solde", pt: "Saldo" },
  "Vehicle price": { es: "Precio del vehículo", de: "Fahrzeugpreis", fr: "Prix du véhicule", pt: "Preço do veículo" },
  "Trade-in value": { es: "Valor del vehículo entregado", de: "Inzahlungnahme", fr: "Valeur de reprise", pt: "Valor de retoma" },
  "Sales tax": { es: "Impuesto sobre la venta", de: "Verkaufssteuer", fr: "Taxe sur la vente", pt: "Imposto sobre a venda" },
  "Amount financed": { es: "Importe financiado", de: "Finanzierter Betrag", fr: "Montant financé", pt: "Montante financiado" },
  "Total cost (with down)": { es: "Coste total (con entrada)", de: "Gesamtkosten (mit Anzahlung)", fr: "Coût total (apport inclus)", pt: "Custo total (com entrada)" },
};

export function useLabels(): (en: string) => string {
  const locale = useParams<{ locale?: string }>()?.locale;
  return (en) => L[en]?.[locale as Lang] ?? en;
}
