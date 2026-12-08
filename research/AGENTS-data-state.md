# Черновик замены для AGENTS.md (ждёт «да» владельца)

Заменить разделы «Data provenance status» и «Data source — ⚠️ THE KEY RISK», а в разделе
«Legal & consent» убрать слово placeholder из заголовка.

## Data state (08.12.2026)
- **Shown to visitors** (`src/lib/data/sourced.ts`, each with source and retrieval date): BEA metro
  price parities 2023 and Census ACS 2023 median gross rent for 24 US cities; World Bank life
  expectancy and inflation, OECD average wage, Eurostat minimum wage for countries.
- **In the code but hidden**: city cost breakdowns, 1-bed rents, quality-of-life scores, non-US city
  figures, taxes, visas, salaries. Not checked against primary sources.
- **Return**: US cities 13.12.2026, US comparisons 20.12.2026, countries 03.01.2027, guides and the
  remaining calculators 17.01.2027; non-US cities and rankings have no date. See HANDOFF.md.
- A section returns only through the allow-list in `src/lib/seo/quality.ts`, after its template is
  rewritten on sourced data. Do not scrape Numbeo or Expatistan.
