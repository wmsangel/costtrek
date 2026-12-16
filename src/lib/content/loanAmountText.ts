/**
 * Short, amount-specific text for the loan-amount pages that are open to the
 * index (see OPEN_LOAN_AMOUNTS in lib/seo/quality.ts). Every number is computed
 * from the standard amortization formula at an illustrative APR — nothing is a
 * rate quote or a market statistic. Each amount gets its own angle so the pages
 * differ in substance, not only in the digits.
 */
import { monthlyPayment } from "@/lib/calculators/mortgage";

export const ILLUSTRATIVE_APR = 8;

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const pay = (a: number, apr: number, years: number) => monthlyPayment(a, apr, years);
const interest = (a: number, apr: number, years: number) => pay(a, apr, years) * years * 12 - a;

/** Months needed to clear `a` when paying `p` a month at `apr` (annual %). */
function monthsToPayOff(a: number, apr: number, p: number): number {
  const r = apr / 100 / 12;
  let bal = a;
  let n = 0;
  while (bal > 0.005 && n < 1200) {
    bal = bal * (1 + r) - p;
    n++;
  }
  return n;
}

type Angle = "short" | "terms" | "rate" | "extra" | "longer" | "ratepoint";
const CONFIG: Record<number, { use: string; angle: Angle }> = {
  5000: { angle: "short", use: "A $5,000 loan sits at the small end of personal borrowing. People usually look at a sum like this for a single purchase or an unplanned bill, and for a small balance the term matters more than the rate." },
  10000: { angle: "terms", use: "A $10,000 loan is a middle-sized personal loan, a common amount to compare when consolidating a few balances or paying for a larger one-off cost. The main choice is how many years to spread it over." },
  15000: { angle: "rate", use: "A $15,000 loan is large enough that the interest rate you are offered changes the bill noticeably. It is a typical size to price when you are comparing lenders, so the rate is the number to test." },
  20000: { angle: "longer", use: "A $20,000 loan is on the scale of a used-car purchase or a larger home project. Lenders often offer long terms at this size, so it is worth seeing what the extra years cost." },
  25000: { angle: "extra", use: "A $25,000 loan is big enough that paying a little extra each month makes a visible difference. It is a useful size to see how overpayments shorten the loan." },
  50000: { angle: "ratepoint", use: "A $50,000 loan is a large personal loan, where even one percentage point of interest moves the total cost by a four-figure sum. Check the rate carefully before you sign." },
};

export const OPEN_AMOUNTS = Object.keys(CONFIG).map(Number);

export type LoanAmountContent = {
  use: string;
  insight: string;
  faq: { q: string; a: string }[];
};

export function loanAmountContent(amount: number): LoanAmountContent | null {
  const c = CONFIG[amount];
  if (!c) return null;
  const A = usd(amount);
  const apr = ILLUSTRATIVE_APR;
  const note = `The ${apr}% APR used here is an illustrative rate for the example, not an offer or a market average.`;
  const p3 = pay(amount, apr, 3), p5 = pay(amount, apr, 5), p7 = pay(amount, apr, 7), p2 = pay(amount, apr, 2);
  let insight = "";
  let q3 = { q: "", a: "" };

  switch (c.angle) {
    case "short":
      insight = `Over 2 years a ${A} loan at ${apr}% costs ${usd(p2)} a month and ${usd(interest(amount, apr, 2))} in interest. Over 5 years the payment drops to ${usd(p5)} a month, but interest grows to ${usd(interest(amount, apr, 5))}. Stretching a small loan saves ${usd(p2 - p5)} a month and costs ${usd(interest(amount, apr, 5) - interest(amount, apr, 2))} more in total. ${note}`;
      q3 = { q: `Is it better to repay a ${A} loan in 2 years or 5?`, a: `At ${apr}% APR, 2 years means ${usd(p2)} a month and ${usd(interest(amount, apr, 2))} of interest; 5 years means ${usd(p5)} a month and ${usd(interest(amount, apr, 5))} of interest. The shorter term costs ${usd(interest(amount, apr, 5) - interest(amount, apr, 2))} less in total if you can afford the higher payment. ${note}` };
      break;
    case "terms":
      insight = `At ${apr}% APR a ${A} loan is ${usd(p3)} a month over 3 years with ${usd(interest(amount, apr, 3))} of interest, and ${usd(p5)} a month over 5 years with ${usd(interest(amount, apr, 5))} of interest. The extra 2 years cut the payment by ${usd(p3 - p5)} and add ${usd(interest(amount, apr, 5) - interest(amount, apr, 3))} to the total. ${note}`;
      q3 = { q: `Should I take a ${A} loan over 3 or 5 years?`, a: `That depends on the payment you can carry. At ${apr}% APR the 3-year loan is ${usd(p3)} a month and the 5-year loan ${usd(p5)}, but the 5-year loan costs ${usd(interest(amount, apr, 5) - interest(amount, apr, 3))} more in interest. ${note}` };
      break;
    case "rate":
      insight = `For a ${A} loan over 5 years the monthly payment is ${usd(pay(amount, 6, 5))} at 6%, ${usd(pay(amount, 8, 5))} at 8% and ${usd(pay(amount, 12, 5))} at 12%. Total interest runs from ${usd(interest(amount, 6, 5))} to ${usd(interest(amount, 12, 5))}: a gap of ${usd(interest(amount, 12, 5) - interest(amount, 6, 5))} between the lowest and highest rate. These rates are illustrative examples for comparison, not offers.`;
      q3 = { q: `How much does the interest rate change a ${A} loan?`, a: `Over 5 years, a ${A} loan costs ${usd(interest(amount, 6, 5))} in interest at 6%, ${usd(interest(amount, 8, 5))} at 8% and ${usd(interest(amount, 12, 5))} at 12%. These are illustrative example rates for comparison, not offers.` };
      break;
    case "longer":
      insight = `At ${apr}% APR a ${A} loan is ${usd(p5)} a month over 5 years and ${usd(p7)} over 7 years, which saves ${usd(p5 - p7)} a month. The longer loan costs ${usd(interest(amount, apr, 7) - interest(amount, apr, 5))} more in interest (${usd(interest(amount, apr, 7))} against ${usd(interest(amount, apr, 5))}). ${note}`;
      q3 = { q: `What does a longer term cost on a ${A} loan?`, a: `Going from 5 to 7 years at ${apr}% APR lowers the payment from ${usd(p5)} to ${usd(p7)} a month but adds ${usd(interest(amount, apr, 7) - interest(amount, apr, 5))} of interest. ${note}` };
      break;
    case "extra": {
      const extra = 100;
      const n = monthsToPayOff(amount, apr, p5 + extra);
      const saved = interest(amount, apr, 5) - (((p5 + extra) * n) - amount);
      insight = `A ${A} loan over 5 years at ${apr}% APR is ${usd(p5)} a month. Paying ${usd(extra)} extra each month clears it in about ${n} months instead of 60 and saves roughly ${usd(saved)} in interest, assuming the lender takes extra payments without a penalty. ${note}`;
      q3 = { q: `What if I pay extra on a ${A} loan?`, a: `On a 5-year loan at ${apr}% APR, an extra ${usd(extra)} a month finishes the loan in about ${n} months and saves around ${usd(saved)} of interest. Check that your lender does not charge a prepayment fee. ${note}` };
      break;
    }
    case "ratepoint": {
      const d = interest(amount, apr + 1, 5) - interest(amount, apr, 5);
      insight = `Over 5 years a ${A} loan costs ${usd(p5)} a month at ${apr}% and ${usd(pay(amount, apr + 1, 5))} at ${apr + 1}%. That one extra point adds ${usd(d)} to the total interest. Over 7 years the payment falls to ${usd(p7)} at ${apr}%. ${note}`;
      q3 = { q: `How much does 1% more interest cost on a ${A} loan?`, a: `Over 5 years, raising the rate from ${apr}% to ${apr + 1}% adds about ${usd(d)} in interest and ${usd(pay(amount, apr + 1, 5) - p5)} a month to the payment. ${note}` };
      break;
    }
  }

  const faq = [
    { q: `What is the monthly payment on a ${A} loan?`, a: `At ${apr}% APR it is about ${usd(p3)} a month over 3 years, ${usd(p5)} over 5 years and ${usd(p7)} over 7 years. Your payment depends on the rate and term you are actually offered. ${note}` },
    q3,
    { q: `How is the payment on a ${A} loan calculated?`, a: `The standard amortization formula spreads the ${A} principal and its interest into equal monthly payments: payment = P × r ÷ (1 − (1 + r)^−n), where r is the monthly rate and n the number of months. This page computes it in your browser from the numbers you enter.` },
  ];
  return { use: c.use, insight, faq };
}
