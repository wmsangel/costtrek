# Calculator presets — canonical / loan SEO

Дата: 2026-12-04 (Asia/Bishkek). Ветка `cursor/calc-preset-locales`.

## Что изменено

| Файл | Изменение |
|------|-----------|
| `src/lib/seo/site.ts` | Опции `canonicalLocale?`, `noAlternates?`; при чужом canonical — `robots: index,follow` (без связки canonical+noindex) |
| `src/app/[locale]/calculators/[slug]/[preset]/page.tsx` | Все пресеты: `noAlternates`; не-en → `canonicalLocale: en`; loan-таблица 5–15% APR + 84 mo; блок «Other loan amounts» |
| `src/lib/calculators/presets.ts` | `LOAN_PRESETS` title/description/intro с платежами через `monthlyPayment` (та же формула, что таблица и `LoanCalculator` → `computeLoan`); экспорт `LOAN_AMOUNTS` |
| `src/lib/i18n/dictionaries.ts` + `*.json` | Ключ `calculators.otherLoanAmounts` (en/es/de/fr/pt) |

Sitemap и ипотека/автокредит-тексты не трогались.

## Платежи при 8% APR (`monthlyPayment` → округление `$`)

| Сумма | 3 года (36 mo) | 5 лет (60 mo) | 7 лет (84 mo) |
|------:|---------------:|--------------:|--------------:|
| $5,000 | $157 | $101 | $78 |
| $10,000 | $313 | $203 | $156 |
| $15,000 | $470 | $304 | $234 |
| $20,000 | $627 | $406 | $312 |
| $25,000 | $783 | $507 | $390 |
| $30,000 | $940 | $608 | $468 |
| $40,000 | $1,253 | $811 | $623 |
| $50,000 | $1,567 | $1,014 | $779 |

Проверка HTML `/en/calculators/loan-calculator/10000`: description содержит `$313` / `$203` / `$156`; в таблице строка 8% × колонки 36/60/84 mo — те же числа.

## Canonical / hreflang (после сборки)

| URL | canonical | hreflang |
|-----|-----------|----------|
| `/en/calculators/loan-calculator/10000` | self en | нет |
| `/es|de|fr|pt/.../loan-calculator/10000` | → en URL | нет |
| `/en` , city, compare, guides, `/calculators/loan-calculator` | self | 6 (5 локалей + x-default) |
| mortgage/car presets en | self | нет |
| mortgage/car presets es/de | → en | нет |

## Проверки

- `npm run build` → 0  
- `npx tsc --noEmit -p .` → 0  
- `npm run lint` → 14855 problems (как на `main`, без новых)
