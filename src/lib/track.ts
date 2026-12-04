/**
 * Tiny analytics helper. One call goes to two places:
 *
 * 1. The network's cookieless beacon (`window.iznTrack`, b.izntools.com) — for
 *    EVERY visitor, no consent needed, no cookies, no ids. Called BEFORE the gtag
 *    check on purpose: visitors with an ad blocker lose gtag far more often, and an
 *    early return would drop exactly them. Until b.js has loaded the call is queued
 *    in `window.iznTrackQ` (the inline stub in the root layout drains it).
 * 2. GA4's gtag, which our consent-gated `Analytics` component defines on `window`
 *    only after the visitor accepts cookies — so that half stays a safe no-op
 *    before consent, during SSR, or if analytics never loads.
 *
 * `beaconParams` are the beacon's standard keys ({tool, action}, {network,
 * placement}, {host}, {placement}); omit them and `params` is sent as-is (the
 * Worker drops unknown keys and anything beyond three). Never pass user input —
 * text, files, e-mail — in either set.
 */
type Params = Record<string, string | number | boolean | undefined>;
type W = {
  gtag?: (...a: unknown[]) => void;
  iznTrack?: (event: string, params?: Params) => void;
  iznTrackQ?: unknown[];
};

export function track(event: string, params?: Params, beaconParams?: Params): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as W;
  const bp = beaconParams ?? params;
  if (typeof w.iznTrack === "function") w.iznTrack(event, bp);
  else (w.iznTrackQ = w.iznTrackQ || []).push([event, bp]);
  if (typeof w.gtag === "function") w.gtag("event", event, params ?? {});
}
