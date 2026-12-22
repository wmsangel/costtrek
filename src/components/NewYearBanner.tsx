"use client";

import TrackedLink from "@/components/TrackedLink";
import type { Locale } from "@/lib/i18n/config";
import { NY_STORAGE_KEY } from "@/lib/newYear";

const T: Record<Locale, { text: string; link: string; path: string; close: string }> = {
  en: { text: "Happy New Year from CostTrek! Planning a move in 2027? Start with official price levels.", link: "24 US metros", path: "cost-of-living", close: "Close" },
  es: { text: "¡Feliz Año Nuevo de parte de CostTrek! ¿Mudanza en 2027? Empieza por los precios oficiales.", link: "24 áreas de EE. UU.", path: "cost-of-living", close: "Cerrar" },
  de: { text: "Frohes neues Jahr von CostTrek! Pläne für 2027? Rechnen Sie sie vorher durch.", link: "Zu den Rechnern", path: "calculators", close: "Schließen" },
  fr: { text: "Bonne année de la part de CostTrek ! Des projets pour 2027 ? Chiffrez-les d’abord.", link: "Les calculatrices", path: "calculators", close: "Fermer" },
  pt: { text: "Feliz Ano Novo da CostTrek! Planos para 2027? Faça primeiro as contas.", link: "Calculadoras", path: "calculators", close: "Fechar" },
};

/** Hidden by CSS unless the inline script put data-ny on <html> before paint. */
export default function NewYearBanner({ locale }: { locale: Locale }) {
  const t = T[locale];
  const close = () => {
    delete document.documentElement.dataset.ny;
    try {
      localStorage.setItem(NY_STORAGE_KEY, "1");
    } catch {}
  };
  return (
    <aside className="ny-banner">
      <p>
        <span aria-hidden="true">✦ </span>
        {t.text}{" "}
        <TrackedLink placement="newyear" href={`/${locale}/${t.path}`}>{t.link} →</TrackedLink>
      </p>
      <button type="button" onClick={close} aria-label={t.close}>×</button>
    </aside>
  );
}
