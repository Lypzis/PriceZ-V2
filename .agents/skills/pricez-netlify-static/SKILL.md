---
name: pricez-netlify-static
description: Use when working on PriceZ Netlify deployment, static export, Quasar SSR build config, redirects, headers, analytics, privacy, environment variables, or deployment boundaries.
---

# PriceZ Netlify Static Skill

## When To Use

Use this skill for Netlify config, static export, Quasar SSR build settings, redirects, analytics, privacy, public assets, and deployment-related cleanup.

## Key Files

- `netlify.toml`
- `quasar.config.js`
- `scripts/export-static.mjs`
- `src-ssr`
- `src/boot/analytics.js`
- `package.json`
- `pnpm-lock.yaml`
- `public`

## Deployment Model

- Build command: `pnpm build`.
- Build output: `dist/static`.
- `pnpm build` runs `quasar build -m ssr` and then `scripts/export-static.mjs`.
- Netlify publishes static HTML and assets from `dist/static`.

## Rules

- Do not replace the Netlify static export model unless explicitly requested.
- Keep redirects in `netlify.toml` aligned with route redirects and sitemap entries.
- Keep `scripts/export-static.mjs` route coverage aligned with public indexable pages.
- Do not commit deploy tokens, analytics secrets, or provider credentials.
- If analytics providers change, update privacy/legal copy and related documentation.
- Use `pnpm` and keep `pnpm-lock.yaml` as the package lock.

## Validation

```bash
pnpm lint
pnpm test
pnpm build
```
