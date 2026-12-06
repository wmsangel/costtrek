# Аудит SEO-инвариантов CostTrek

Дата: 2026-12-04 (Asia/Bishkek). Сборка: `npm run build` → exit 0. Проанализировано **11 905** HTML в `.next/server/app/{en,es,de,fr,pt}/**`. Sitemap: **1 158** URL. Код сайта не менялся.

## Сводка

| # | Проверка | Результат | Страниц затронуто |
|---|----------|-----------|-------------------|
| 1 | Индексация по локалям | **ок** (с оговоркой про on-demand) | 0 нарушений в статике; тонкие пары не в сборке |
| 2 | Sitemap | **ок** с намеренными пропусками | 1 158 URL; вне sitemap: ~3 060 indexable city-compare, 390 country-compare, 84 best/region, 70 calc-presets |
| 3 | hreflang | **ок** | 11 905/11 905 полный набор 5+x-default, цели существуют |
| 4 | Пары и редиректы | **частично** | Статика — только канон; reverse 308 только в рантайме; 5 hardcoded reverse-ссылок в гайдах |
| 5 | Внутренние ссылки | **нарушено** (тонкий хвост) | 23 585 ссылок → on-demand compare; 10 → reverse (308); 0 «мёртвых» вне compare |
| 6 | JSON-LD | **ок** с пробелами | 40 страниц без BreadcrumbList; BlogPosting/FAQ валидны; Organization ×1 |
| 7 | Тексты метаданных | **нарушено** | title>65: 8 472; description>160: 11 637; пустых/коротких desc: 0; дублей title: 0 |
| 8 | Утечки перевода | **нарушено** | 1 500 страниц (`{pct}`/`{word}` на cover country-compare) |
| 9 | OpenGraph | **ок** | 0 нарушений |

---

## 1. Индексация по локалям

**Результат: ок** для всей статической сборки.

| Сегмент | Всего | Self-canonical | Правильный robots |
|---------|------:|---------------:|------------------:|
| en/es | 4 762 | 4 762 | index,follow (все) |
| de/fr/pt | 7 143 | 7 143 | noindex,follow (все) |

- Ровно один `<link rel="canonical">` на страницу; совпадает с `https://costtrek.com{path}`.
- Примеров нарушения canonical/noindex в статике **нет**.

### Исключения en/es с noindex

В собранном HTML **0** страниц en/es с `noindex`. Это согласуется с кодом:

- `generateStaticParams` для city-compare печёт только `cityPairIndexable` пары (`src/app/[locale]/compare/[pair]/page.tsx:56-65`); тонкий хвост — `dynamicParams` + `noindex: !cityPairIndexable` (`:92`).
- Аналогично country-compare через `countryPairIndexable`.

Онлайн (не в этой сборке) noindex получат пары вне `MAJOR_CITY_SLUGS` / `MAJOR_COUNTRY_CODES` (`src/lib/seo/indexable.ts:89-105`). Пресеты калькуляторов и `best/.../region` в статике **индексируемы**, хотя пресеты намеренно выкинуты из sitemap.

---

## 2. Sitemap

**Результат: ок** (детерминизм, локали, lastmod); состав уже́же полной indexable-поверхности — **намеренно**.

| Проверка | Факт |
|----------|------|
| Число `<loc>` | 1 158 (уникальных 1 158, дублей 0) |
| de/fr/pt в sitemap | 0 |
| Все URL есть как HTML 200 | да (0 «не собрано») |
| URL с noindex в sitemap | 0 |
| `lastmod` | `2026-12-04` (ISO date), валидна на всех записях |
| Детерминизм | два вызова `sitemap()` через tsx → идентичный JSON, count=1158 |

### Indexable типы вне sitemap (кроме пресетов)

| Тип | Count (en+es) | Примеры | Намерение в коде |
|-----|--------------:|---------|------------------|
| City compare (major↔major, не TOP) | 3 060 | `/en/compare/amsterdam-nl-vs-austin-tx`, `…-vs-bali-id` | `cityPairInSitemap` уже́же `cityPairIndexable` (`indexable.ts:98-99`, `sitemap.ts:71`) |
| Country compare (major, не TOP) | 390 | `/en/compare-countries/argentina-vs-australia` | `countryPairInSitemap` (`indexable.ts:112-113`, `sitemap.ts:44`) |
| `best/<list>/<region>` | 84 | `/en/best/best-healthcare/asia` | комментарий в `sitemap.ts:54-56` |
| Calc presets | 70 | `/en/calculators/loan-calculator/10000` | `sitemap.ts:36-38` — near-duplicate |

Других indexable типов вне sitemap нет.

**Предложение:** по мере роста домена расширять `TOP_CITY_SLUGS` / `TOP_COUNTRY_CODES` (`src/lib/seo/indexable.ts:46-86`) по данным GSC, а не возвращать весь major-хвост разом.

---

## 3. hreflang

**Результат: ок.**

- У всех 11 905 страниц набор `alternate`: en, de, fr, es, pt + `x-default`.
- Целевые URL существуют в сборке.
- Взаимность: полный обход — 0 разрывов (`mutualFail: 0`).

Страниц, где hreflang ведёт на отсутствующую/редиректящую цель, в статике нет (редиректы reverse-пар в HTML не материализованы).

---

## 4. Пары и редиректы

**Результат: частично ок** (статика канонична; reverse только в рантайме).

| Факт | Число |
|------|------:|
| `en/compare/*.html` | 1 830 |
| `en/compare-countries/*.html` | 300 |
| `.meta` со status≠200 в compare* | 0 |

Код reverse: `permanentRedirect` если `a.slug > b.slug` (`compare/[pair]/page.tsx:126-127`). Обратные URL **не** попадают в `generateStaticParams` и не имеют `.meta` в `.next` — 308 появляется только при запросе на воркер. Цепочек в статике нет. В sitemap только канонические направления (`a.slug < b.slug` / `countrySlug` порядок). noindex-пары в sitemap не попали (их и нет в статике).

**Нарушение ссылок на reverse:** в гайдах захардкожен non-canonical URL (5 уникальных href × локали = 10 вхождений):

- `/…/compare-countries/portugal-vs-germany` → должен быть `germany-vs-portugal`
- Источники: `guides/tax-breaks-for-new-residents`, `guides/taxes-when-you-relocate`

**Предложение:** заменить href на канон в MDX/контенте гайдов (искать `portugal-vs-germany`).

---

## 5. Внутренние ссылки

**Результат: нарушено** (массовые ссылки на on-demand compare).

| Класс | Вхождений | Уник. href | Примеры |
|-------|----------:|-----------:|---------|
| Цель есть в сборке (200) | 390 349 | — | — |
| Reverse → существующий канон (рантайм 308) | 10 | 5 | `portugal-vs-germany` из гайдов |
| Compare/country-compare без статической страницы (thin / non-prerendered) | 23 585 | 11 780 | `/en/compare/amsterdam-nl-vs-san-diego-ca` с city page |
| Прочие битые | 0 | 0 | — |

Ссылки с city pages на пары с non-major вторым городом ведут на страницы, которых нет в SSG; в проде они соберутся on-demand с `noindex` (см. п.1). С индексируемых страниц это передаёт crawl на noindex-хвост.

**Предложения:**

1. На city pages линковать только `cityPairIndexable` (или TOP) пары — фильтр рядом с генерацией списка сравнений в `cost-of-living/[city]/page.tsx`.
2. Заменить reverse-ссылки в гайдах на канон (п.4).

---

## 6. JSON-LD

**Результат: ок** по валидности; пробел по BreadcrumbList на служебных.

| Метрика | Значение |
|---------|----------|
| Страниц с LD | 11 905 (Organization из layout на каждой) |
| Invalid JSON | 0 |
| Дубли Organization | 0 |
| BlogPosting без обязательных полей | 0 (75 BlogPosting) |
| FAQPage с пустыми name/acceptedAnswer | 0 (11 605 FAQPage) |
| Без BreadcrumbList | **40** |

Без BreadcrumbList (по 8 типов × 5 локалей): home, about, contact, cookies, methodology, privacy, terms, support.

Типы (counts): Organization 11905, BreadcrumbList 11865, FAQPage 11605, City/Dataset 460, SoftwareApplication 210, ItemList 290, BlogPosting 75, WebApplication 5, WebSite 5.

**Предложение:** добавить `breadcrumbJsonLd` на служебные страницы и (опционально) home — по аналогии с `guides/page.tsx:40-41`.

---

## 7. Тексты метаданных

**Результат: нарушено** (длины).

| Локаль | title >65 | description >160 | description <70 | пустые |
|--------|----------:|-----------------:|----------------:|-------:|
| en | 861 | 2 318 | 0 | 0 |
| es | 2 016 | 2 326 | 0 | 0 |
| de | 1 978 | 2 335 | 0 | 0 |
| fr | 2 075 | 2 336 | 0 | 0 |
| pt | 1 542 | 2 324 | 0 | 0 |

Суффикс ` · CostTrek` из layout удлиняет title (~10 символов).

Примеры длинных title:

- `/en/calculators/electricity-cost-calculator/portable-air-conditioner-1000w` — 79
- `/es/best/best-transit/north-america` — 72
- `/fr/best/best-healthcare/north-america` — 71

Пример description 182 символа: `/en/compare/austin-tx-vs-bali-id` — шаблон `meta.compareDescription`.

**Дубли title:** среди 11 905 страниц групп с одинаковым title>1 **не найдено** (топ-20 пуст).

**EN country pairs:** формат `Is X cheaper than Y? Yes, about N% · CostTrek` — на выборке 20/20 и счётчике pattern совпадает с ожиданием (`dict.compareCountries.titleVerdict`).

**Предложения:** укоротить шаблоны в `dictionaries/*.json` → `meta.*` / `compareCountries.descVerdict` / пресеты electricity; либо не дублировать бренд в слишком длинных title.

---

## 8. Утечки ключей перевода

**Результат: нарушено.**

| Match | Страниц | Где |
|-------|--------:|-----|
| `{pct}` (рядом `{word}`) | 1 500 | cover/subtitle **всех** compare-countries × 5 локалей (300 пар × 5) |

Контекст: `Australien ist {pct} {word} als Argentinien…`

**Причина:** в теле страницы `fill(dict.compareCountries.subtitle, { a, b })` **без** `pct`/`word` — `src/app/[locale]/compare-countries/[pair]/page.tsx:359` (в `generateMetadata` те же ключи заполняются правильно, `:147`).

Других утечек (`undefined`, `NaN`, `[object`, точечных ключей словаря) в видимом тексте не найдено.

**Предложение (1 строка):** передать в `fill` те же `pct`/`word`, что в metadata (`:147-152`).

---

## 9. OpenGraph

**Результат: ок.**

- `og:image` — абсолютный `https://costtrek.com/og?...` на всех 11 905
- `og:url` = canonical
- `twitter:card` задан (`summary_large_image`)

---

## Топ-10 исправлений

| # | Польза / труд | Что сделать | Где |
|---|---------------|-------------|-----|
| 1 | ★★★★★ / легко | Подставить `pct` и `word` в cover `subtitle` | `compare-countries/[pair]/page.tsx:359` |
| 2 | ★★★★☆ / средне | Укоротить `meta.compareDescription` / country desc до ≤160 | `dictionaries/{en,es,…}.json` meta + compareCountries |
| 3 | ★★★★☆ / средне | На city pages не ссылать non-indexable / non-prerendered compare | `cost-of-living/[city]/page.tsx` (список «compare with») |
| 4 | ★★★☆☆ / легко | Канонизировать `portugal-vs-germany` → `germany-vs-portugal` в гайдах | content guides tax-* |
| 5 | ★★★☆☆ / легко | Укоротить title пресетов electricity / best-region | `calculators/presets.ts`, словари best |
| 6 | ★★☆☆☆ / легко | BreadcrumbList на about/legal/support (+ опц. home) | соответствующие `page.tsx` |
| 7 | ★★★☆☆ / средне | `noindex` или canonical→родитель для calc presets (near-dup в индексе) | `calculators/[slug]/[preset]/page.tsx` + `pageMetadata` |
| 8 | ★★☆☆☆ / низко | Расширять `TOP_*` в sitemap по GSC, не возвращать весь major-хвост | `indexable.ts` |
| 9 | ★★☆☆☆ / проверка | Smoke: reverse pair URL отдаёт один 308 на канон (после деплоя/local worker) | `compare/[pair]/page.tsx:127` |
| 10 | ★☆☆☆☆ / низко | Title без лишнего удлинения суффиксом там, где уже >60 до суффикса | template layout title |

---

## Воспроизведение

```bash
npm run build > /tmp/costtrek-build.log 2>&1; echo $?   # 0
# скрипты аудита жили в /tmp/costtrek-seo-audit*.mjs — в репозиторий не добавлялись
```

`git status` после аудита должен показывать только `docs/audit-seo-invariants.md`.
