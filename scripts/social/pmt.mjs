/** Standard amortization payment, same formula as src/lib/calculators/mortgage.ts. */
export function monthlyPayment(principal, aprPercent, years) {
  const r = aprPercent / 100 / 12;
  const n = years * 12;
  return r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
}
