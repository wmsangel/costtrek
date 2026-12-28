/**
 * "What is left after rent" for a move between two metros. Sources only: the
 * visitor's own take-home pay and rent, BEA price levels for goods and other
 * services, and (for the suggested rent) the ACS median gross rent.
 *
 * Rent is taken out first, so the all-items price level (which contains housing)
 * is never used. ACS gross rent includes utilities, so utilities are not priced
 * again either. BEA publishes no split of the remaining money between goods and
 * other services, so the answer is a range between the two ratios instead of an
 * average with made-up weights.
 */
export type Side = { goods: number; otherServices: number; medianRent: number };

const round10 = (n: number) => Math.round(n / 10) * 10;

/** Rent in the other metro that stands in the same relation to its median. */
export function suggestedRent(rent: number, from: Side, to: Side): number {
  return round10((rent * to.medianRent) / from.medianRent);
}

export function leftover(income: number, rentFrom: number, rentTo: number, from: Side, to: Side) {
  const ratios = [to.goods / from.goods, to.otherServices / from.otherServices].sort((a, b) => a - b);
  const [low, high] = ratios;
  const leftFrom = income - rentFrom;
  const leftTo = income - rentTo;
  return {
    low,
    high,
    leftFrom,
    leftTo,
    /** Take-home in the other metro that buys what `leftFrom` buys here, after rent. */
    needed: leftFrom > 0 ? { min: round10(rentTo + leftFrom * low), max: round10(rentTo + leftFrom * high) } : null,
  };
}
