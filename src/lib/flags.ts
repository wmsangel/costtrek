/**
 * Site feature flags. Flip a value and redeploy (git push → CI → Cloudflare).
 *
 * TRAVELPAYOUTS_DRIVE — the Travelpayouts "Drive" web-monetization script
 * (native contextual travel affiliate; marker 567317). It is loaded site-wide
 * in the root layout when this is `true`.
 *
 * ⚠️ Set to `false` and push BEFORE any AdSense review — Drive's optional
 * "open offer in a background tab" (Visitor Intelligence) is a Better-Ads /
 * pop-under concern; that specific feature should also be turned off in the
 * Travelpayouts Drive dashboard. The rest of Drive (keyword links, contextual
 * previews, native recommendation blocks) is AdSense-friendly.
 */
export const TRAVELPAYOUTS_DRIVE = false; // OFF 2026-11-29 for the AdSense review (submission 03.12); re-enable by decision after Google answers

/**
 * AMAZON_ENABLED — renders the native "Recommended reading & gear" Amazon
 * Associates block (country pages). Kept behind a flag so it can be turned off
 * with a single flip + push if an AdSense/Ezoic review flags extra affiliate
 * links. The Associates tracking tag lives in `src/lib/amazon.ts`.
 */
export const AMAZON_ENABLED = true;
