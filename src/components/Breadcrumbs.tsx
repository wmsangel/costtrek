import Link from "next/link";

/** Visible breadcrumb trail; the last item is the current page. */
export default function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 text-sm text-[var(--muted)]">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {it.href ? <Link href={it.href} className="hover:text-[var(--accent)] hover:underline">{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
