import type { Locale } from "@/lib/i18n/config";

const TEXT: Record<Locale, string> = {
  en: "CostTrek provides general information, not financial advice. Results are calculated from the figures you enter; your actual rate, taxes and insurance will differ. Confirm details with a qualified lender or advisor.",
  es: "CostTrek ofrece información general, no asesoramiento financiero. Los resultados se calculan con las cifras que introduces; tu tipo de interés, impuestos y seguro reales serán distintos. Confirma los detalles con una entidad o un asesor cualificado.",
  de: "CostTrek bietet allgemeine Informationen, keine Finanzberatung. Die Ergebnisse werden aus deinen Eingaben berechnet; Zinssatz, Steuern und Versicherung weichen in der Praxis ab. Kläre die Details mit einem Kreditgeber oder Berater.",
  fr: "CostTrek fournit des informations générales et non un conseil financier. Les résultats sont calculés à partir de vos saisies ; votre taux, vos taxes et votre assurance réels seront différents. Vérifiez auprès d’un prêteur ou d’un conseiller.",
  pt: "A CostTrek presta informação geral, não aconselhamento financeiro. Os resultados são calculados a partir dos valores que introduz; a sua taxa, impostos e seguro reais serão diferentes. Confirme com uma entidade ou um consultor qualificado.",
};

export const calcDisclaimer = (locale: Locale): string => TEXT[locale];
