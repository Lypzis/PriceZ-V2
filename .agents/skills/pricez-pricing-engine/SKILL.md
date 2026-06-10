---
name: pricez-pricing-engine
description: Use when changing PriceZ pricing formulas, marketplace fee presets, fee assumptions, batch import/export, comparison, discount, bundle, ad spend/ROAS logic, or share result helpers.
---

# PriceZ Pricing Engine Skill

## When To Use

Use this skill for calculator math, presets, fee assumptions, batch processing, share helpers, and any seller-facing numeric output.

## Key Files

- `src/utils/calculatorMath.js`
- `src/utils/marketplaceComparison.js`
- `src/utils/discountImpact.js`
- `src/utils/bundlePricing.js`
- `src/utils/adSpendRoas.js`
- `src/utils/batchCsv.js`
- `src/utils/*Share.js`
- `src/data/calculators.js`
- `src/data/feeAssumptions.js`
- `tests/unit`

## Rules

- Keep core formulas in pure utility functions.
- Add or update unit tests for every meaningful formula, preset, batch, or share-output change.
- Preserve batch import/export compatibility, including unknown columns and error reports.
- Preserve route slugs and preset slug resolution unless migration redirects are added.
- Treat marketplace fee presets as planning assumptions, not official guarantees.
- Update fee assumption review dates only when the assumptions were actually reviewed.
- If a shared formula changes, check every affected tool: single, reverse, target margin, comparison, discount impact, bundle pricing, and ad spend / ROAS.

## Validation

Run targeted tests when possible, then:

```bash
pnpm test
pnpm build
```
