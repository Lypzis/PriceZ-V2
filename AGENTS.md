# AGENTS.md

## Repository Expectations

- This is a Quasar 2 / Vue 3 / Vite SSR app for `PriceZ`.
- Production deploy is prerendered static HTML: `pnpm build` runs Quasar SSR build and `scripts/export-static.mjs`, then Netlify publishes `dist/static`.
- Prefer small, focused changes that preserve calculator math, localized routes, SEO metadata, and static export behavior.
- Use `rg` for searching and read the relevant page, component, utility, i18n copy, route, and test before editing.
- Use `pnpm` for package scripts. Do not introduce npm/yarn lockfiles.
- Do not commit secrets, private analytics/provider credentials, or unofficial fee claims presented as guarantees.
- Marketplace fees change frequently. Presets and assumptions are planning references, not official platform guarantees.

## What Is PriceZ?

PriceZ is a pricing calculator hub for marketplace sellers. It helps sellers estimate selling price, fees, profit, margin, discount impact, bundle economics, marketplace comparison, and ad spend / ROAS for:

- Mercado Livre
- Shopee
- Amazon
- Etsy
- Shopify

The product should stay focused on fast pricing decisions for sellers. Avoid turning it into a generic ecommerce admin suite before the calculator workflows and SEO surfaces are strong.

## Architecture Overview

```text
Quasar SSR app
  |
  +-- localized Vue routes
  |     - /en
  |     - /pt-br
  |     - localized tools and calculator pages
  |
  +-- calculator pages and shared components
  |     - CalculatorForm
  |     - CalculationResult
  |     - ToolLayout
  |
  +-- pricing utilities
  |     - calculatorMath
  |     - marketplace comparison
  |     - discount impact
  |     - bundle pricing
  |     - ad spend / ROAS
  |
  +-- content and metadata
  |     - i18n messages
  |     - SEO helpers
  |     - fee assumptions
  |
  +-- static export
        - Quasar SSR build
        - export-static script
        - Netlify publishes dist/static
```

## Project Shape

- `src/pages`: route-level pages, including calculator tools.
- `src/pages/calculator`: marketplace and utility calculator pages.
- `src/components`: reusable calculator, FAQ, layout, and result components.
- `src/composables`: shared UI/calculator flow helpers.
- `src/utils`: pure pricing math, share text, SEO, routing, CSV, and comparison helpers.
- `src/data/calculators.js`: supported marketplace calculators, slugs, shortcuts, SEO examples, and fee presets.
- `src/data/feeAssumptions.js`: review dates for fee assumptions.
- `src/i18n/messages.js`: English and Brazilian Portuguese copy.
- `src/router/routes.js`: localized routes and legacy redirects.
- `scripts/export-static.mjs`: prerenders static HTML routes from the SSR build.
- `tests/unit`: Vitest coverage for math, routes, SEO, i18n, batch, share, and component behavior.
- `netlify.toml`: Netlify build, publish directory, and redirects.

## Common Commands

Install dependencies:

```bash
pnpm install
```

Run locally:

```bash
pnpm dev
pnpm dev:ssr
```

Run checks:

```bash
pnpm lint
pnpm test
```

Build production static output:

```bash
pnpm build
```

## Important Rules

- Keep calculator math in pure utilities and cover meaningful formula changes with unit tests.
- Keep platform fee presets in `src/data/calculators.js` and assumption review dates in `src/data/feeAssumptions.js`.
- Do not describe fee presets as official or guaranteed. They are planning assumptions.
- When adding a route, add localized routes, static export coverage, sitemap entries, SEO metadata, redirects if needed, and tests.
- Keep English and PT-BR copy aligned when adding user-facing text.
- Preserve canonical URLs, `hreflang`, FAQ JSON-LD, and structured data behavior.
- Keep `scripts/export-static.mjs` in sync with indexable routes.
- Preserve legacy redirects and short marketplace paths unless intentionally replacing them.
- Keep batch import/export compatible with CSV/XLSX/XLS/ODS behavior and tests.
- Analytics changes must respect privacy/legal copy and provider configuration boundaries.

## Things Agents Should Never Change

- Do not commit real secrets, Netlify tokens, private analytics credentials, or ad provider credentials.
- Do not add unsupported marketplace claims without clear assumptions and tests.
- Do not silently change existing pricing formulas without updating tests and README/fee assumptions where relevant.
- Do not remove localized routes, canonical metadata, `hreflang`, FAQ schema, sitemap entries, or legacy redirects as a shortcut.
- Do not switch deployment away from Netlify static export unless explicitly requested.
- Do not introduce a backend/database for calculator state unless explicitly requested.
- Do not add heavyweight state management or UI frameworks beyond existing Quasar/Vue patterns.

## Repo Skills

Use these skills when work matches their scope:

- `$pricez-quasar-frontend`: Quasar/Vue pages, components, forms, responsive UI, and calculator workflows.
- `$pricez-pricing-engine`: pricing math, presets, fee assumptions, batch processing, share helpers, and formula tests.
- `$pricez-seo-i18n`: localized routes, i18n copy, SEO metadata, sitemap, structured data, and static export route coverage.
- `$pricez-netlify-static`: Netlify config, static export, SSR build settings, analytics, privacy, and deployment boundaries.
