"use client";

import { useSyncExternalStore } from "react";

/**
 * Light New Year accent: a thin garland of coloured bulbs along the top edge of
 * the header. Shown automatically from 10 December to 10 January (the visitor's
 * own date, so nothing to switch off in January). No network requests, no layout
 * shift (absolutely positioned, pointer-events: none), no motion for
 * prefers-reduced-motion. Styles: `.ny-garland` in globals.css.
 */
function inSeason(): boolean {
  const d = new Date();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return (m === 12 && day >= 10) || (m === 1 && day <= 10);
}

const subscribe = () => () => {};

export default function NewYear() {
  // Server snapshot is `false`, so SSR/static HTML never carries the garland and
  // there is no hydration mismatch; the client decides by date after hydration.
  const on = useSyncExternalStore(subscribe, inSeason, () => false);
  if (!on) return null;
  return <div className="ny-garland" aria-hidden="true" />;
}
