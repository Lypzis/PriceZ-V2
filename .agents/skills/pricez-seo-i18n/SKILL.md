---
name: pricez-seo-i18n
description: Use when changing PriceZ localized routes, English/PT-BR copy, SEO metadata, FAQ schema, canonical URLs, hreflang links, sitemap, robots.txt, public content, or static export route coverage.
---

# PriceZ SEO And I18n Skill

## When To Use

Use this skill for localized pages, translation copy, route slugs, SEO metadata, structured data, sitemap, robots, canonical URLs, `hreflang`, and static export route coverage.

## Locales

Supported route locales:

- `en`
- `pt-br`

Internal locale values:

- `en`
- `pt-BR`

## Key Files

- `src/i18n/messages.js`
- `src/i18n/index.js`
- `src/i18n/localePreference.js`
- `src/utils/localeRouting.js`
- `src/utils/seo.js`
- `src/router/routes.js`
- `scripts/export-static.mjs`
- `public/sitemap.xml`
- `public/robots.txt`
- `netlify.toml`
- `tests/unit/i18n.test.js`
- `tests/unit/routes.test.js`
- `tests/unit/seo.test.js`

## Rules

- Add English and PT-BR copy together.
- When adding an indexable route, update:
  - Vue routes
  - localized navigation/copy
  - static export route list
  - `public/sitemap.xml`
  - Netlify redirects if a legacy or shortcut URL exists
  - route/SEO/i18n tests
- Preserve canonical trailing-slash behavior from `src/utils/seo.js`.
- Preserve `hreflang` alternates and `x-default` behavior.
- Keep FAQ JSON-LD truthful and tied to visible page content.
- Avoid thin duplicate SEO pages. Each route should serve a distinct seller intent.

## Validation

```bash
pnpm test
pnpm build
```
