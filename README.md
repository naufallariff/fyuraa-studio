# FYURAA STUDIO // CATALOG

```text
+-----------------------------------------------------------------------+
|  WEBSITES THAT SELL. AI AGENTS THAT WORK.                             |
|  STACK   : VITE 6 + REACT 19 + TYPESCRIPT + TAILWIND CSS v4           |
|  DESIGN  : APPLE-CLEAN TYPOGRAPHY + NEO-BRUTALIST CARD DEPTH          |
|  DEPLOY  : GITHUB ACTIONS -> GITHUB PAGES                             |
+-----------------------------------------------------------------------+
```

Public personal branding platform, proof-of-work catalog, and contract scope studio for **Fyuraa** (`github.com/naufallariff`). Built with strict Separation of Concerns, zero fabricated metrics, and accessible contrast across light and deliberate navy dark modes.

---

## 01 / ARCHITECTURE (SEPARATION OF CONCERNS)

```text
fyuraa-studio/
├── .github/workflows/       # CI (typecheck + build) and GitHub Pages deploy
├── docs/                    # PRD.md, DESIGN.md, PROGRESS.md, client prep & assets
├── src/
│   ├── types/               # Domain contracts (CatalogItem, ServicePackage)
│   ├── data/                # Pure catalog & service copy separated from UI
│   ├── styles/              # 6-spectrum CSS tokens, brutalist physics, Tailwind v4
│   ├── hooks/               # Theme & state hooks
│   ├── components/          # Header, BackdropOrbit, lazy-loaded ProjectModal
│   └── sections/            # Hero, Catalog, Services, Craft, Process, Contract
└── fyuraa_personal_branding_web_ai_agents_catalog.html  [REFERENCE ONLY / UNTOUCHED]
```

> **Note:** `fyuraa_personal_branding_web_ai_agents_catalog.html` is preserved untouched as the original visual reference and is excluded from the Vite runtime bundle.

---

## 02 / QUICK START

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Typecheck & production build
npm run typecheck
npm run build
```

---

## 03 / DESIGN & HONESTY GUARDRAILS

- **Zero Fake Proof:** No fabricated client counts, revenue figures, or synthetic testimonials.
- **Strict Status Labels:** `Live` (deployed apps), `Case Study` (client builds), and `Template` (deployable blueprints).
- **Accessibility:** `>= 44x44px` interactive targets, `3px` visible focus rings, and full `prefers-reduced-motion` support.

---

## 04 / DOCUMENTATION & GOVERNANCE

- [Product Requirements](docs/PRD.md)
- [Design System Specification](docs/DESIGN.md)
- [Progress Tracker](docs/PROGRESS.md)
- [Changelog](CHANGELOG.md)
- [Contributing Guide](CONTRIBUTING.md)
- [License (MIT)](LICENSE)
