"use client";

import { useState } from "react";
import ToolTrack from "@/components/ToolTrack";
import { leftover, suggestedRent, type Side } from "@/lib/leftover";
import type { leftoverText } from "@/lib/content/leftoverText";

export type LeftoverCity = Side & { slug: string; name: string };

/** Money left after rent in two metros, from the visitor's own pay and rent. */
export default function LeftoverCalculator({ locale, cities, t }: { locale: "en" | "es"; cities: [LeftoverCity, LeftoverCity]; t: ReturnType<typeof leftoverText> }) {
  const [fromIndex, setFromIndex] = useState(0);
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState(String(cities[0].medianRent));
  const [otherRent, setOtherRent] = useState<string | null>(null);
  const from = cities[fromIndex];
  const to = cities[1 - fromIndex];
  const num = (s: string) => Math.max(0, Number(s.replace(/[^\d]/g, "")) || 0);
  const usd = (n: number) => new Intl.NumberFormat(locale === "en" ? "en-US" : "es-ES", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  const rentTo = otherRent ?? String(suggestedRent(num(rent), from, to));
  const pay = num(income);
  const r = leftover(pay, num(rent), num(rentTo), from, to);

  const diff = () => {
    if (!r.needed) return "";
    const lo = r.needed.min - pay;
    const hi = r.needed.max - pay;
    const span = (a: number, b: number) => (a === b ? usd(a) : `${usd(a)}–${usd(b)}`);
    if (lo > 0) return t.more.replace("{amount}", span(lo, hi));
    if (hi < 0) return t.less.replace("{amount}", span(-hi, -lo));
    return t.same;
  };

  const input = "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 min-h-[44px]";
  return (
    <ToolTrack tool="us-leftover">
      <fieldset className="flex flex-wrap items-center gap-3">
        <legend className="text-sm font-medium mb-1">{t.from}</legend>
        {cities.map((c, i) => (
          <label key={c.slug} className={`chip cursor-pointer min-h-[44px] content-center ${i === fromIndex ? "border-[var(--accent)] font-semibold" : ""}`}>
            <input type="radio" name="from" className="mr-2" checked={i === fromIndex} onChange={() => { setFromIndex(i); setRent(String(c.medianRent)); setOtherRent(null); }} />
            {c.name}
          </label>
        ))}
      </fieldset>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-medium">{t.income}
          <input className={input} inputMode="numeric" value={income} onChange={(e) => setIncome(e.target.value)} />
        </label>
        <label className="text-sm font-medium">{t.rentFrom}
          <input className={input} inputMode="numeric" value={rent} onChange={(e) => setRent(e.target.value)} />
        </label>
        <label className="text-sm font-medium">{t.rentTo.replace("{city}", to.name)}
          <input className={input} inputMode="numeric" value={rentTo} onChange={(e) => setOtherRent(e.target.value)} />
        </label>
      </div>
      <p className="mt-2 text-sm text-[var(--muted)]">{t.rentHint}</p>
      <div className="mt-5" aria-live="polite" data-leftover-result>
        {!pay ? (
          <p>{t.empty}</p>
        ) : !r.needed ? (
          <p>{t.over}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="bignum"><div className="n">{usd(r.leftFrom)}</div><div className="k">{t.leftFrom.replace("{city}", from.name)}</div></div>
            <div className="bignum"><div className="n">{usd(r.leftTo)}</div><div className="k">{t.leftTo.replace("{city}", to.name)}</div></div>
            <div className="bignum">
              <div className="n">{r.needed.min === r.needed.max ? usd(r.needed.min) : `${usd(r.needed.min)}–${usd(r.needed.max)}`}</div>
              <div className="k">{t.needed.replace("{city}", to.name)} ({t.perMonth}); {diff()}</div>
            </div>
          </div>
        )}
      </div>
      <h3 className="mt-6 font-semibold">{t.methodTitle}</h3>
      <ul className="mt-2 list-disc pl-5 space-y-1 text-sm max-w-[70ch]">
        {t.method.map((m) => <li key={m}>{m}</li>)}
      </ul>
      <p className="mt-2 text-sm text-[var(--muted)] max-w-[70ch]">{t.limits}</p>
    </ToolTrack>
  );
}
