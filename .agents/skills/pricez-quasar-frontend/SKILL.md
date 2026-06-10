---
name: pricez-quasar-frontend
description: Use when modifying PriceZ Quasar/Vue pages, components, layouts, calculator forms, responsive UI, navigation, or user-facing calculator workflows.
---

# PriceZ Quasar Frontend Skill

## When To Use

Use this skill for Quasar/Vue UI changes: pages, components, layouts, calculator forms, results, navigation, responsive polish, tool pages, and accessibility.

## Stack

- Quasar 2
- Vue 3
- Vue Router
- SSR mode with static export
- Sass/CSS in `src/css`

## Key Files

- `src/pages`
- `src/pages/calculator`
- `src/components`
- `src/composables`
- `src/layouts/MainLayout.vue`
- `src/css/app.scss`
- `src/router/routes.js`
- `src/i18n/messages.js`

## Rules

- Follow existing Quasar component patterns before adding new abstractions.
- Keep calculator workflows fast, scannable, and seller-focused.
- Keep labels, validation messages, share actions, and result summaries accessible.
- Keep forms data-driven where existing components already support that.
- Do not bury calculator outputs below marketing copy on utility pages.
- Keep user-facing copy aligned between English and PT-BR.

## Validation

```bash
pnpm lint
pnpm test
pnpm build
```
