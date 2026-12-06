# Аудит событий, доступности и скорости — CostTrek

Дата: 2026-12-04 (Asia/Bishkek). Код не менялся. Сборка `.next` от предыдущего `npm run build` (exit 0) использована для HTML-проверок каркаса.

## Сводка

| Часть | Найдено | Критично |
|-------|---------|----------|
| A. События | 9 call-sites `track`; GA4 шлёт `item` вместо `tool`; лишние `share_click`/`filter_apply`; PII-риск в finder/budget; country-compare без ToolTrack; OfferSlot без `data-aff-platform` | средне–высоко (приватность + стандарт сети) |
| B. a11y | нет skip-link; cookie dialog без Escape/фокуса; contrast white/coral 4.07; winner в таблице только цветом; th без scope | средне |
| C. Скорость | ~27 client components; AdSense async в `<head>` до согласия; нет `next/image`; LCP = cover/текст | средне |

---

## Часть A — события

### 1. Все вызовы `track(` / наружу

| файл:строка | событие | GA4 params | маячок | Стандарт? |
|-------------|---------|------------|--------|-----------|
| `src/lib/track.ts:25-31` | (хелпер) | любые | `beaconParams ?? params`; **iznTrack до gtag** | ок (инфра) |
| `ToolTrack.tsx:23` | `tool_opened` | `{item: tool}` | `{tool}` | частично: маячок ок, GA4 ключ `item` вместо `tool` |
| `ToolTrack.tsx:30` | `tool_used` | `{item, action:"input"}` | `{tool, action}` | частично (то же) |
| `ClickTracker.tsx:79-82` | `affiliate_click` | `item/placement/platform` из data-aff-* | `{network, placement}` | ок |
| `ClickTracker.tsx:101-104` | `affiliate_click` (rel=sponsored) | то же | то же | ок |
| `ClickTracker.tsx:107` | `outbound_click` | `item` (+opt placement) | `{host}` только host | ок для маячка |
| `FeaturedPromo.tsx:52-55` | `cta_click` | `{item, placement:"featured"}` | `{placement:"featured"}` | ок |
| `BudgetCalculator.tsx:90` | `tool_used` | `{item, action:"calculate", city}` | `{tool, action}` | **нарушение**: `city` slug в GA4; нестандартный action |
| `BudgetCalculator.tsx:99` | `share_click` | `{item, platform:"link"}` | =params | **вне стандарта** |
| `CityFinder.tsx:155` | `tool_used` | `{item, action:"result", top, count, region}` | `{tool, action}` | **нарушение**: `top`=slug города в GA4 |
| `CityFinder.tsx:162` | `filter_apply` | `{item:"preset", value}` | =params | **вне стандарта** |
| `CityFinder.tsx:172` | `share_click` | `{item, platform}` | =params | **вне стандарта** |

Другие выходы наружу (не через `track`):

- GA4: `Analytics.tsx:58-69` (`gtag` consent + config), `page_location` чистит `q/s/query/search` (`:63-64`).
- Маячок: stub `layout.tsx:151-156`, скрипт `b.izntools.com/b.js` внизу layout.
- AdSense: `layout.tsx:158-162` async в `<head>`.
- Cloudflare beacon / Travelpayouts / Aviasales — см. п.13.
- `sendBeacon`/`fetch` аналитики в `src/` кроме перечисленного не найдено.

### 2. Инструменты

| Инструмент | `tool_opened` | `tool_used` | Пробелы |
|------------|:-------------:|:-----------:|---------|
| Live калькуляторы (`registry` live: mortgage, loan, car-loan, salary, electricity, take-home, budget) | да (`ToolTrack` вокруг виджета, `[slug]/page.tsx:138`, preset `:302`) | да (`action:"input"` при первом input) | нет `print`/`download`/`share` в стандарте; budget дополнительно шлёт свой `tool_used`+`share_click` |
| Find your city | да (`used={false}`, `find-your-city/page.tsx:140`) | да из `CityFinder.tsx:155` (`action:"result"`) | лишние `filter_apply`/`share_click`; в GA4 уходит slug |
| City compare `/compare/...` | да (`used={false}`, `compare/[pair]/page.tsx:265`, tool=`city-compare`) | **нет** | нет `tool_used` при вводе зарплаты в `CostCompareCalculator` |
| Country compare `/compare-countries/...` | **нет** | **нет** | нет `ToolTrack` вообще |

Везде в GA4 для tool-событий уходит `item`, не `tool` (`ToolTrack.tsx:23,30`).

### 3. Приватность

| Риск | Где | Деталь |
|------|-----|--------|
| Город в GA4 | `BudgetCalculator.tsx:90` `city: city.slug` | идентификатор выбора пользователя |
| Топ-город + region | `CityFinder.tsx:155` `top`, `region` | результат подбора |
| Текст поиска | не шлётся | Combobox query локальный; `search` event отсутствует — ок |
| `outbound_click` | только host в маячке | ок |
| `page_location` | strip q/s/query/search | `Analytics.tsx:63-64` — ок |
| Consent Mode default denied | `Analytics.tsx:60-61` | решение владельца — не менять |

### 4. Порядок и SSR

- `track.ts:26` — ранний return на сервере → **нет SSR track**.
- `track.ts:29-31` — `iznTrack` / очередь **до** проверки `gtag`.
- Очередь: stub `layout.tsx:154` пушит в `iznTrackQ` до загрузки `b.js`.
- `tool_opened`: `useEffect` без ref-guard (`ToolTrack.tsx:22-24`) — в React Strict Mode (dev) может уйти дважды; в prod обычно один раз. Нет зависимости, гасящей повтор при ререндере с тем же `tool` beyond effect deps `[tool]`.

### 5. Партнёрские data-aff-*

| Блок | item | placement | platform | Файл |
|------|:----:|:---------:|:--------:|------|
| PlanYourMove | ✓ | toolkit | ✓ | `PlanYourMove.tsx:75-77` |
| City offers | ✓ | city-offers | ✓ | `CityProfileSections.tsx:385-387` |
| MyTripCard | ✓ | city-flights | ✓ | `MyTripCard.tsx:18-20` |
| AmazonPicks | ✓ | country-reading | ✓ | `AmazonPicks.tsx:32-34` |
| Compare Aviasales CTA | ✓ | compare-cta | ✓ | `compare/[pair]/page.tsx:369-371` |
| best hubs | ✓ | best-hub / best-region-hub | ✓ | `best/.../page.tsx` |
| **OfferSlot (калькуляторы)** | ✓ | calculator | **нет** | `OfferSlot.tsx:54-55` |
| Footer «Made by» | item only | **нет** | **нет** | `layout.tsx:258-262` (по сути outbound) |

### 6. Словарь `izn-tools.json`

`route.ts:11-16` отдаёт: `find-your-city`, `city-compare`, + все `CALCULATORS` с `live:true`.

Совпадает со слагами `ToolTrack` на calc/finder/city-compare. **Нет** `country-compare` (и события для него нет). Budget slug `cost-of-living-budget-calculator` есть в реестре и в словаре.

---

## Часть B — доступность

### 7. Каркас (HTML)

Проверено на `.next/server/app/en.html`, `en/compare/austin-tx-vs-bali-id.html`, `en/cost-of-living/lisbon-pt.html`:

| Правило | Факт |
|---------|------|
| `<html lang>` | `en-US` (из `LOCALE_BCP47`) — ок |
| header / nav / main / footer | есть (`layout.tsx:172-206`) |
| ровно один `<h1>` | 1 на выборке |
| Skip link | **нет** |
| `target="_blank"` | у партнёрок обычно `rel` с `noopener`; footer `nofollow noopener` + видимый текст «Igor Zagorodnyi» — ок |

### 8. Интерактив

| Контрол | Оценка |
|---------|--------|
| ThemeToggle / LanguageDropdown | иконки — проверить aria (ThemeToggle); LanguageDropdown имеет текст локали |
| CookieBanner | `role="dialog"` + `aria-label="Cookies"` (`CookieBanner.tsx:40-41`); **нет** `aria-modal`, focus trap, закрытия Escape, возврата фокуса |
| CityCombobox | `role="combobox"`, `aria-expanded`, `aria-controls`, listbox/option, стрелки/Enter/Escape (`CityCombobox.tsx:86-74`); нет `aria-activedescendant` |
| Поля калькуляторов | `fields.tsx` + labels; Budget steppers с `aria-label` Increase/Decrease |
| `:focus-visible` | `globals.css:253+` — есть |

### 9. Контраст (формула WCAG: `(L1+0.05)/(L2+0.05)`, sRGB relative luminance)

| Пара | Тема | Цвета | Отношение | Порог | Итог |
|------|------|-------|----------:|------:|------|
| foreground / background | light | `#171310` / `#faf6ee` | 17.13 | 4.5 | ок |
| muted / background | light | `#7a7062` / `#faf6ee` | 4.51 | 4.5 | ок (на грани) |
| muted / card | light | `#7a7062` / `#ffffff` | 4.86 | 4.5 | ок |
| accent-fg / accent (кнопки, coral-band) | light | `#ffffff` / `#e0492f` | **4.07** | 4.5 | **fail** (для large text ≥3 — ок) |
| mustard-ink / mustard (cover) | light | `#171310` / `#f4c020` | 10.91 | 4.5 | ок |
| ink-fg / ink | light | `#f7efe0` / `#171310` | 16.16 | 4.5 | ок |
| good / background | light | `#0d7d70` / `#faf6ee` | 4.66 | 4.5 | ок |
| foreground / background | dark | `#f2ebdf` / `#1a1611` | 15.19 | 4.5 | ок |
| muted / background | dark | `#a89a86` / `#1a1611` | 6.54 | 4.5 | ок |
| accent-fg / accent | dark | `#1a1611` / `#ec6a4c` | 5.77 | 4.5 | ок |
| mustard-ink / mustard | dark | `#1a1611` / `#d9ad42` | 8.58 | 4.5 | ок |

**Предложение для light coral:** `--accent: #c73a24` (или темнее) → белый текст ≥4.5; либо оставить coral и не ставить на него мелкий текст (`text-xs` на coral-band уже `text-white/70` — ещё хуже).

### 10. Моторика / motion

- Cookie / budget steppers: `min-h-[44px]` — ок.
- Finder chips: `min-h-[36px]` / `40px` (`CityFinder.tsx:194,297`) — ≥24, <44.
- Header nav links: без явного min-height (`layout.tsx:182-198`).
- `prefers-reduced-motion`: `globals.css:258-260` глушит transition; `:284-285` глушит `.ny-garland`; `NewYear.tsx` документирует это.
- Фикс. ширины: `max-w-*` преобладают; явного `w-[1200px]` без overflow не видно — горизонтальный скролл на 375 маловероятен (таблицы compare — `overflow-auto`).

### 11. Таблицы сравнения

- `MetricComparison.tsx:68-77`: `<th>` **без** `scope`; нет `aria-label`/`<caption>` у таблицы.
- Победитель только `color: var(--good)` (`:98-105`) — **цвет единственный носитель**; нет «✓ cheaper» / `aria-label`.
- `AffordabilityCard.tsx` — `scope="col"|"row"` заданы — образец для копирования.

---

## Часть C — скорость

### 12. Client components (`"use client"`)

Список: NewYear, ToolTrack, FeaturedPromo, BudgetCalculator, CityFinder, ClickTracker, Analytics, TravelpayoutsScript, FlightWidget, FeedbackFab, SupportPage, CompareInCurrency, CostInCurrency, CookieBanner, LanguageDropdown, ThemeToggle, TakeHome/Electricity/Salary/Loan/CarLoan/Mortgage calculators, fields, CostCompareCalculator, CityCombobox, CompareForm, `useFirstInteraction`.

Тяжёлые: калькуляторы + CityFinder + CostCompareCalculator (математика + DOM). Кандидаты:

- `JsonLd`/`Mountains` уже серверные.
- `FeaturedPromo` можно сделать серверным + тонкий onClick через ClickTracker data-атрибут.
- `TravelpayoutsScript` / `FlightWidget` — грузить только после first interaction (`useFirstInteraction` уже есть в lib).

### 13. Сторонние скрипты

| Скрипт | Стратегия | До первого ввода? |
|--------|-----------|-------------------|
| AdSense `adsbygoogle.js` | async в `<head>` (`layout.tsx:158-162`) | да, блокирует сеть/CPU рано |
| GA4 | `afterInteractive` (`Analytics.tsx:58-69`), только prod host | после гидрации; consent denied |
| iznTrack stub | inline head | мгновенно (крошечный) |
| `b.izntools.com/b.js` | внизу body | да, но late |
| Cloudflare beacon | layout footer | late |
| Travelpayouts / Aviasales | client widgets | при монтировании виджета на city/compare |

### 14. Изображения и шрифты

- `next/image` / `<img>` в `src/` **не используются** — визуалы SVG (`Mountains`) и CSS bands → CLS от картинок низкий.
- Шрифты: Archivo + Geist через `next/font` в layout (self-host, preload от Next).
- LCP-кандидаты: home — mustard `.cover` + H1; city — cover band + H1; compare — cover + H1. Не изображение.

---

## Топ-15 исправлений

| # | Польза/труд | Правка | Где |
|---|-------------|--------|-----|
| 1 | ★★★★★ / легко | Убрать `city`/`top`/`region`/`count` из GA4 params tool_used | `BudgetCalculator.tsx:90`, `CityFinder.tsx:155` |
| 2 | ★★★★☆ / легко | GA4: слать `{tool}` вместо `{item}` (или оба) для tool_* | `ToolTrack.tsx:23,30` |
| 3 | ★★★★☆ / легко | Добавить `ToolTrack tool="country-compare"` (+ словарь) | `compare-countries/[pair]/page.tsx`, `izn-tools.json/route.ts` |
| 4 | ★★★☆☆ / средне | City compare: `tool_used` при первом вводе зарплаты (обернуть калькулятор или used=true) | `compare/[pair]/page.tsx:265`, `CostCompareCalculator.tsx` |
| 5 | ★★★☆☆ / легко | `data-aff-platform` в OfferSlot | `OfferSlot.tsx:54-56` |
| 6 | ★★★☆☆ / средне | Cookie: Escape + focus trap + `aria-modal="true"` | `CookieBanner.tsx` |
| 7 | ★★★☆☆ / легко | Skip link «Skip to content» → `#main` | `layout.tsx` перед header |
| 8 | ★★★☆☆ / легко | `scope="col"` + caption/aria-label; дубль победителя текстом/✓ | `MetricComparison.tsx:68-105` |
| 9 | ★★☆☆☆ / легко | Light `--accent` темнее для ≥4.5 с белым (напр. `#c73a24`) | `globals.css:17` |
| 10 | ★★☆☆☆ / легко | Убрать/переименовать `share_click`/`filter_apply` в стандарт сети или дроп | `CityFinder.tsx`, `BudgetCalculator.tsx` |
| 11 | ★★☆☆☆ / средне | AdSense после first interaction или ниже fold (без ломки review — согласовать) | `layout.tsx:158` |
| 12 | ★★☆☆☆ / легко | `tool_opened` once-ref guard | `ToolTrack.tsx:22-24` |
| 13 | ★★☆☆☆ / легко | Header/finder hit targets ≥44px | `layout.tsx:182+`, `CityFinder.tsx` chips |
| 14 | ★☆☆☆☆ / средне | Lazy FlightWidget/Travelpayouts via `useFirstInteraction` | соответствующие компоненты |
| 15 | ★☆☆☆☆ / легко | `aria-activedescendant` в CityCombobox | `CityCombobox.tsx` |

---

## Критерий готовности

- Этот файл покрывает пункты 1–14 и топ-15.
- `git status` должен показывать только `docs/audit-events-a11y.md`.
