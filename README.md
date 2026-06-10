# PriceZ

PriceZ is a Quasar + Vue application for marketplace sellers who need quick pricing decisions.

It helps estimate selling price, fees, and profit across:
- Mercado Livre
- Shopee
- Amazon
- Etsy
- Shopify

Live site: `https://pricezapp.com`

## Current Scope

- Single calculator flow for recommended selling price
- Reverse calculator flow for profit from an existing sale price
- Dedicated utility tools for marketplace comparison, discount impact, and bundle pricing
- Batch processing with `.csv`, `.xlsx`, `.xls`, and `.ods`
- Batch column mapping for non-standard spreadsheets
- Batch error report export
- Platform fee presets with descriptions and notes
- English and Brazilian Portuguese localized URLs
- FAQ structured data, canonical URLs, and `hreflang` metadata
- Accessibility and performance improvements for production pages

## Tech Stack

- [Quasar](https://quasar.dev/) with Vue 3 and Vite
- Vue Router
- `xlsx` for spreadsheet import/export
- Vitest for unit tests
- ESLint + Prettier

## Quick Start

Requirements:
- Node.js 20+
- pnpm 9.10+ recommended

Install dependencies:

```bash
pnpm install
```

Run in development:

```bash
pnpm dev
```

Run checks:

```bash
pnpm lint
pnpm test
```

Build for production:

```bash
pnpm build
```

## CI/CD

GitHub Actions CI runs on pushes and pull requests to `main`, plus manual dispatch. It installs dependencies with the pinned pnpm version, then runs lint, tests, and the production static build.

Deployment remains handled by Netlify from `netlify.toml` using `pnpm build` and publishing `dist/static`.

## AI-First Project Notes

Codex-facing project instructions live in [AGENTS.md](./AGENTS.md). Repo-specific skills live under [.agents/skills](./.agents/skills):

- `$pricez-quasar-frontend`: Quasar/Vue pages, components, forms, responsive UI, and calculator workflows.
- `$pricez-pricing-engine`: pricing math, presets, fee assumptions, batch processing, share helpers, and formula tests.
- `$pricez-seo-i18n`: localized routes, i18n copy, SEO metadata, sitemap, structured data, and static export route coverage.
- `$pricez-netlify-static`: Netlify config, static export, SSR build settings, analytics, privacy, and deployment boundaries.

## Routes

Primary localized routes:
- `/en`
- `/en/about`
- `/en/privacy-policy`
- `/en/terms`
- `/en/contact`
- `/en/fee-assumptions`
- `/en/compare-marketplaces`
- `/en/bundle-pricing-calculator`
- `/en/ad-spend-roas-calculator`
- `/en/discount-impact-calculator`
- `/en/calculators/:platform`
- `/pt-br`
- `/pt-br/about`
- `/pt-br/privacy-policy`
- `/pt-br/terms`
- `/pt-br/contact`
- `/pt-br/fee-assumptions`
- `/pt-br/compare-marketplaces`
- `/pt-br/bundle-pricing-calculator`
- `/pt-br/ad-spend-roas-calculator`
- `/pt-br/discount-impact-calculator`
- `/pt-br/calculators/:platform`

Legacy compatibility redirects:
- `/about` -> `/en/about`
- `/privacy-policy` -> `/en/privacy-policy`
- `/terms` -> `/en/terms`
- `/contact` -> `/en/contact`
- `/fee-assumptions` -> `/en/fee-assumptions`
- `/compare-marketplaces` -> `/en/compare-marketplaces`
- `/bundle-pricing-calculator` -> `/en/bundle-pricing-calculator`
- `/ad-spend-roas-calculator` -> `/en/ad-spend-roas-calculator`
- `/discount-impact-calculator` -> `/en/discount-impact-calculator`
- `/calculator/:platform` -> `/en/calculators/:platform`
- `/ml`, `/shp`, `/amz`, `/etsy`, `/sfy` -> canonical calculator URLs

## Main Features

### Calculator Modes

- `Single`: calculate recommended sell price from cost, fees, shipping, and desired profit
- `Reverse`: calculate actual profit and margin from an existing sell price
- `Batch`: upload spreadsheets, process many rows, and export the result file

### Batch Processing

- Accepts `.csv`, `.xlsx`, `.xls`, and `.ods`
- Preserves unknown columns in output
- Suggests mappings for alternate header names
- Validates rows before processing
- Exports a separate error report when validation fails

### Presets

Each supported platform can define marketplace fee presets in `src/data/calculators.js`.

Presets currently support:
- marketplace fee percentage
- payment fee percentage
- ads fee percentage
- localized label, description, and note

Users can apply a preset, then customize the values manually.

## SEO and Discoverability

- Canonical URLs for indexable pages
- `hreflang` alternate links for `en` and `pt-BR`
- FAQ JSON-LD on calculator pages
- `sitemap.xml`
- `robots.txt`
- Open Graph and Twitter card metadata

## Product Roadmap

Next tool ideas, ordered by leverage and fit with the current pricing engine:

1. Marketplace comparison calculator
   Status: shipped in v1.
   One product input, multiple platform outputs. Helps sellers decide where a listing is most profitable.
   Follow-up ideas:
   - support `feeBase: price | price+shipping`
   - allow comparing only selected marketplaces instead of all supported ones
   - add shareable comparison query params
   - add comparison SEO pages later, such as `amazon-vs-etsy-fees`
   - consider fixed-fee support for marketplaces with per-item or per-order charges
3. Discount impact calculator
   Status: shipped in v1.
   Estimates profit and margin after a planned discount or campaign price change.
   V1 scope:
   - Inputs: original sale price, discount mode (`%` or fixed amount), discount value, product cost, shipping, marketplace fee, payment fee, ads fee, and optional preset selection
   - Outputs: discounted price, discount amount, break-even discount, profit before discount, profit after discount, margin before discount, margin after discount, and deltas for profit, margin, and fees
   - Calculation model: reuse `calculateReverseMetrics()` twice, once for the original price and once for the discounted price
   - UX: one shared form, a price change summary, before/after result cards, quick discount presets, a break-even discount insight, and a warning when the discounted scenario becomes unprofitable
   - Route: `/:locale/discount-impact-calculator`
   - Implementation shape: `src/pages/calculator/DiscountImpactPage.vue` plus a small helper in `src/utils/discountImpact.js`, localized copy, static export, sitemap entry, and unit tests
4. Target margin calculator
   Status: shipped in v1.
   Adds a dedicated calculator mode that solves for the selling price required to keep a chosen margin percentage after marketplace, payment, and ads fees.
5. Bundle pricing calculator
   Status: shipped in v1.
   Models kits and multi-unit offers with combined product cost and shared shipping.
   V1 scope:
   - Inputs: marketplace, optional preset, bundle line items (item name, unit cost, quantity), shared shipping, and desired profit
   - Outputs: bundle subtotal cost, total cost with shipping, recommended selling price, total fees, expected profit, profit margin, and effective price per included unit
   - Calculation model: aggregate line-item cost first, then reuse the existing single-price calculator math for fees and recommended selling price
   - UX: dedicated bundle builder with add/remove item rows, preset support, one result card, share link/result actions, and a clear cost breakdown before pricing
   - Route: `/:locale/bundle-pricing-calculator`
   - Implementation shape: `src/pages/calculator/BundlePricingPage.vue` plus a small helper in `src/utils/bundlePricing.js`, localized copy, static export, sitemap entry, and unit tests
6. Ad spend / ROAS calculator
   Status: shipped in v1.
   Helps sellers estimate allowable acquisition cost while protecting profit.
   V1 scope:
   - Inputs: marketplace, optional preset, sale price, product cost, shipping, marketplace fee, payment fee, marketplace ads fee, target profit, and optional actual ad spend
   - Outputs: profit before ad spend, max ad spend, required ROAS, break-even ROAS, actual profit after ad spend, margin after ad spend, and fee breakdown
   - Calculation model: reuse reverse calculator math for marketplace-side fees, then subtract external ad spend to model allowable acquisition cost
   - UX: dedicated page with preset support, threshold summary, actual-spend scenario card, warnings when ad spend exceeds the target-profit threshold, and share link/result actions
   - Route: `/:locale/ad-spend-roas-calculator`
   - Implementation shape: `src/pages/calculator/AdSpendRoasPage.vue` plus shared helpers in `src/utils/adSpendRoas.js` and `src/utils/adSpendRoasShare.js`, localized copy, static export, sitemap entry, and unit tests
7. Fee assumption tracker
   Status: shipped in v1.
   A tool/content hybrid page that shows current fee assumptions by platform, last reviewed date, and links into calculators.
   V1 scope:
   - Inputs: none, this is a reference page rather than an interactive calculator
   - Outputs: marketplace sections, preset fee percentages, assumption notes, last reviewed dates, and links into the related preset calculators
   - Calculation model: reuses the existing preset percentages from `src/data/calculators.js` and pairs them with editorial review metadata from a dedicated assumptions file
   - UX: dedicated page with one section per marketplace, methodology notes, FAQ, and direct links into the relevant calculators
   - Route: `/:locale/fee-assumptions`
   - Implementation shape: `src/pages/FeeAssumptionsPage.vue` plus `src/data/feeAssumptions.js`, localized copy, static export, sitemap entry, and unit tests

Current recommendation:
- Observe `Bundle pricing calculator` and `Ad spend / ROAS calculator` usage before expanding either with more advanced scenarios.
- Treat `feeBase: price | price+shipping` as a shared pricing-engine upgrade, not a single-tool patch, because it affects calculator, comparison, and discount-impact logic together.
- Revisit whether `Break-even calculator` still needs a dedicated route, since the current single calculator already supports that intent.
- Revisit follow-up improvements for `Marketplace comparison calculator` after initial usage feedback.
- Wait for Search Console results from the new preset landing pages before expanding the SEO page set further.

## Project Structure

```text
src/
  components/
  composables/
  css/
  data/
  i18n/
  layouts/
  pages/
    calculator/
  utils/
tests/
  unit/
public/
```

## Notes

- Production deploys as prerendered static HTML.
- Netlify publishes `dist/static` using the settings in `netlify.toml`.
- Marketplace fee policies change frequently, so presets are planning references, not official guarantees.

## Author

Built by **Lypzis**.
