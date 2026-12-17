import TrackedLink from "@/components/TrackedLink";
import { getCity } from "@/lib/cities";
import { localizedCityName } from "@/lib/i18n/places";
import { openPairs } from "@/lib/data/usCompare";
import type { TextLocale } from "@/lib/content/usCityText";

/** Chips linking to the open US city-vs-city pages (all, or those with `slug`). */
export default function UsPairLinks({ locale, slug, placement, title, sub }: { locale: TextLocale; slug?: string; placement: string; title: string; sub?: string }) {
  const pairs = openPairs(slug);
  if (!pairs.length) return null;
  return (
    <section className="mt-10">
      <h2 className="mag-h2 mb-1.5">{title}</h2>
      {sub && <p className="text-[var(--muted)] mb-4 max-w-[60ch]">{sub}</p>}
      <ul className="flex flex-wrap gap-2">
        {pairs.map(([x, y]) => {
          const a = getCity(x), b = getCity(y);
          if (!a || !b) return null;
          return (
            <li key={`${x}-${y}`}>
              <TrackedLink className="chip" placement={placement} href={`/${locale}/compare/${x}-vs-${y}`}>
                {localizedCityName(locale, a)} {locale === "en" ? "vs" : "frente a"} {localizedCityName(locale, b)}
              </TrackedLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
