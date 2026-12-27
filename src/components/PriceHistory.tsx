"use client";

import { track } from "@/lib/track";
import type { priceHistoryText } from "@/lib/content/priceHistoryText";

const TOOL = "us-price-history";
type Data = NonNullable<ReturnType<typeof priceHistoryText>>;

/** Line chart, year table and CSV export of a metro's price level since 2008. */
export default function PriceHistory({ locale, slug, data }: { locale: "en" | "es"; slug: string; data: Data }) {
  const { years, allItems, housing, summary, ui } = data;
  const tag = locale === "en" ? "en-US" : "es-ES";
  const n1 = (n: number) => n.toLocaleString(tag, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const W = 640, H = 240, L = 40, R = 12, T = 12, B = 26;
  const all = [...allItems, ...housing, 100];
  const lo = Math.floor((Math.min(...all) - 3) / 10) * 10;
  const hi = Math.ceil((Math.max(...all) + 3) / 10) * 10;
  const x = (i: number) => L + (i * (W - L - R)) / (years.length - 1);
  const y = (v: number) => T + ((hi - v) * (H - T - B)) / (hi - lo);
  const path = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const ticks = [lo, 100, hi].filter((v, i, a) => a.indexOf(v) === i);

  const download = () => {
    const rows = [[ui.year, ui.all, ui.housing], ...years.map((yr, i) => [yr, allItems[i], housing[i]]), [], [ui.note], [`https://costtrek.com/${locale}/cost-of-living/${slug}`]];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}-price-level-${years[0]}-${years[years.length - 1]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    track("download", { item: TOOL, format: "csv" }, { tool: TOOL, format: "csv" });
  };

  return (
    <section className="mt-12" data-price-history>
      <h2 className="mag-h2 mb-3">{ui.title}</h2>
      <p className="max-w-[70ch] leading-relaxed">{summary}</p>
      <p className="mt-4 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden className="inline-block w-4 h-1 align-middle mr-1 bg-[var(--accent)]" />{ui.all}</span>
        <span><span aria-hidden className="inline-block w-4 h-1 align-middle mr-1 bg-[var(--teal,#0d7d70)]" />{ui.housing}</span>
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full max-w-3xl" role="img" aria-label={ui.chart}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={v === 100 ? 0.55 : 0.15} strokeDasharray={v === 100 ? "4 4" : undefined} />
            <text x={L - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill="currentColor">{v}</text>
          </g>
        ))}
        {[0, Math.floor((years.length - 1) / 2), years.length - 1].map((i) => (
          <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === years.length - 1 ? "end" : "middle"} fontSize="12" fill="currentColor">{years[i]}</text>
        ))}
        <path d={path(housing)} fill="none" stroke="var(--teal, #0d7d70)" strokeWidth="2.5" />
        <path d={path(allItems)} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      </svg>
      <p className="mt-2 text-sm text-[var(--muted)] max-w-[70ch]">{ui.note}</p>
      <details className="mt-3" onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) track("tool_used", { item: TOOL, action: "table" }, { tool: TOOL, action: "table" }); }}>
        <summary className="cursor-pointer font-semibold min-h-[44px] content-center">{ui.table}</summary>
        <table className="mt-2 text-sm tabular-nums">
          <thead><tr className="text-left"><th className="py-1 pr-6">{ui.year}</th><th className="py-1 pr-6">{ui.all}</th><th className="py-1">{ui.housing}</th></tr></thead>
          <tbody>
            {years.map((yr, i) => (
              <tr key={yr} className="border-t border-[var(--border)]"><th scope="row" className="py-1 pr-6 text-left font-medium">{yr}</th><td className="py-1 pr-6">{n1(allItems[i])}</td><td className="py-1">{n1(housing[i])}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
      <button type="button" onClick={download} className="mt-3 min-h-[44px] rounded-xl border border-[var(--border)] px-4 font-semibold hover:border-[var(--accent)]">{ui.csv}</button>
    </section>
  );
}
