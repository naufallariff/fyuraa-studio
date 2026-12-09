---
project_id: fyuraa-catalog
status: active-vite-react-ts
updated: 2026-12-09
---

# Fyuraa Catalog — Context

Root: `C:/dev/apps/personal/fyuraa-landing-page`  
Stack: **Vite + React 19 + TypeScript + Tailwind CSS v4** (deployed to GitHub Pages).

## Documentation Map
- `docs/PRD.md` — Product requirements, honesty & anti-fabrication guardrails, launch checklist.
- `docs/DESIGN.md` — Design system tokens, brutalist card physics, typography, 6-state UI rules.
- `docs/PROGRESS.md` — Milestone tracker.
- `docs/catalog-uwais-telur-prep.md` — Prepared client case study data & screenshot inventory for Uwais Telur.
- `fyuraa_personal_branding_web_ai_agents_catalog.html` — **Untouched original HTML reference** (keep intact).

## Architecture (Separation of Concerns)
- `src/types/` — Domain TypeScript interfaces (`CatalogItem`, `ServicePackage`, `CraftItem`, etc.).
- `src/data/` — Pure content/catalog data separated from UI components.
- `src/styles/` — CSS custom properties (`tokens.css`), brutalist card physics, and Tailwind entry (`index.css`).
- `src/components/` — Reusable UI primitives (`Header`, `ProjectModal`, `StackedCardDeck`, `ThemeToggle`, `OrbitSvg`).
- `src/sections/` — Page sections (`HeroSection`, `CatalogSection`, `ServicesSection`, `CraftSection`, `ProcessSection`, `ContractSection`).
- `src/hooks/` — Reusable hooks (`useTheme`, `useCatalogFilter`).
