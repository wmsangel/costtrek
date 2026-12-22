"use client";

import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/track";
import type { MetroRow } from "@/lib/content/usHubText";

const TOOL = "us-metro-table";
type Key = "name" | "allItems" | "housing" | "goods" | "utilities" | "otherServices" | "rent";
type Labels = { metro: string; all: string; housing: string; goods: string; utilities: string; other: string; rent: string; need: string; from: string; income: string; csv: string; na: string };

/** Sortable table of the metros with an income converter and a CSV export. */
export default function UsMetroTable({ locale, rows, t, sources }: { locale: "en" | "es"; rows: MetroRow[]; t: Labels; sources: string[] }) {
  const tag = locale === "en" ? "en-US" : "es-ES";
  const [sort, setSort] = useState<{ key: Key; asc: boolean }>({ key: "allItems", asc: false });
  const [from, setFrom] = useState(rows[rows.length - 1].slug);
  const [income, setIncome] = useState("70000");
  const base = rows.find((r) => r.slug === from) ?? rows[0];
  const amount = Math.max(0, Number(income.replace(/[^\d.]/g, "")) || 0);
  const need = (r: MetroRow) => Math.round((amount * r.allItems) / base.allItems / 100) * 100;
  const n1 = (n: number) => n.toLocaleString(tag, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const usd = (n: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  const sorted = [...rows].sort((a, b) => {
    const x = a[sort.key] ?? -1;
    const y = b[sort.key] ?? -1;
    const d = typeof x === "string" ? x.localeCompare(String(y)) : x - (y as number);
    return sort.asc ? d : -d;
  });
  const cols: [Key, string][] = [["name", t.metro], ["allItems", t.all], ["housing", t.housing], ["goods", t.goods], ["utilities", t.utilities], ["otherServices", t.other], ["rent", t.rent]];

  const download = () => {
    const q = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const head = [...cols.map(([, l]) => l), `${t.need} (USD ${amount}, ${base.name})`];
    const body = sorted.map((r) => [r.name, r.allItems, r.housing, r.goods, r.utilities, r.otherServices, r.rent ?? "", need(r)]);
    const csv = [head, ...body, [], ...sources.map((s) => [s]), ["https://costtrek.com/" + locale + "/cost-of-living"]]
      .map((line) => line.map(q).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "us-metro-cost-of-living.csv";
    a.click();
    URL.revokeObjectURL(url);
    track("download", { item: TOOL, format: "csv" }, { tool: TOOL, format: "csv" });
  };

  const input = "w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 min-h-[44px]";
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-sm font-medium">{t.from}
          <select className={input} value={from} onChange={(e) => setFrom(e.target.value)}>
            {[...rows].sort((a, b) => a.name.localeCompare(b.name)).map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">{t.income}
          <input className={input} inputMode="numeric" value={income} onChange={(e) => setIncome(e.target.value)} />
        </label>
        <button type="button" onClick={download} className="min-h-[44px] rounded-xl border border-[var(--border)] px-4 font-semibold hover:border-[var(--accent)]">{t.csv}</button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left align-bottom">
              {cols.map(([k, l], i) => (
                <th key={k} aria-sort={sort.key === k ? (sort.asc ? "ascending" : "descending") : "none"} className={`py-2 pr-3 ${i === 0 ? "sticky left-0 bg-[var(--background)]" : ""}`}>
                  <button type="button" className="font-semibold hover:text-[var(--accent)]" onClick={() => { setSort((s) => ({ key: k, asc: s.key === k ? !s.asc : k === "name" })); track("tool_used", { item: TOOL, action: "sort" }, { tool: TOOL, action: "sort" }); }}>
                    {l}{sort.key === k ? (sort.asc ? " ↑" : " ↓") : ""}
                  </button>
                </th>
              ))}
              <th className="py-2">{t.need}</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.slug} className={`border-t border-[var(--border)] ${r.slug === from ? "font-semibold" : ""}`}>
                <th scope="row" className="sticky left-0 bg-[var(--background)] py-2 pr-3 text-left font-medium">
                  <Link className="hover:text-[var(--accent)] underline-offset-2 hover:underline" href={`/${locale}/cost-of-living/${r.slug}`}>{r.name}</Link>
                </th>
                {(["allItems", "housing", "goods", "utilities", "otherServices"] as const).map((k) => <td key={k} className="py-2 pr-3 tabular-nums">{n1(r[k])}</td>)}
                <td className="py-2 pr-3 tabular-nums">{r.rent == null ? t.na : usd(r.rent)}</td>
                <td className="py-2 tabular-nums">{amount ? usd(need(r)) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
