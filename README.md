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

## Routes

Primary localized routes:
- `/en`
- `/en/about`
- `/en/privacy-policy`
- `/en/terms`
- `/en/contact`
- `/en/calculators/:platform`
- `/pt-br`
- `/pt-br/about`
- `/pt-br/privacy-policy`
- `/pt-br/terms`
- `/pt-br/contact`
- `/pt-br/calculators/:platform`

Legacy compatibility redirects:
- `/` -> `/en`
- `/about` -> `/en/about`
- `/privacy-policy` -> `/en/privacy-policy`
- `/terms` -> `/en/terms`
- `/contact` -> `/en/contact`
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

- The app now uses Vue Router `history` mode.
- Production hosting must support SPA fallback rewrites.
- This repo uses `public/_redirects` for compatible hosts such as Netlify.
- Marketplace fee policies change frequently, so presets are planning references, not official guarantees.

## Author

Built by **Lypzis**.
