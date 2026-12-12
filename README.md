<div align="center">

<img src="docs/assets/fyuraa-readme-banner.svg" alt="Fyuraa Studio Banner" width="100%" />

<br /><br />

# Fyuraa Studio

**Personal branding platform, proof-of-work catalog, and contract scope studio.**

<p>
  <a href="https://naufallariff.github.io/fyuraa-studio/"><img src="https://img.shields.io/badge/Live_Site-GitHub_Pages-c6f32f?style=for-the-badge&labelColor=101522" alt="Live Site" /></a>
  <img src="https://img.shields.io/badge/Vite-6-6842f5?style=for-the-badge&logo=vite&logoColor=white&labelColor=101522" alt="Vite 6" />
  <img src="https://img.shields.io/badge/React-19-06d6c6?style=for-the-badge&logo=react&logoColor=black&labelColor=101522" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-185be8?style=for-the-badge&logo=typescript&logoColor=white&labelColor=101522" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=101522" alt="Tailwind CSS v4" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-ff853c?style=for-the-badge&labelColor=101522" alt="MIT License" /></a>
</p>

</div>

---

## Overview

**Fyuraa Studio** is a showroom for websites and business tools, with landing pages, product catalogs and small website fixes. The catalog separates personal projects from three deliverables for Uwais Telur: a website, desktop POS and release site. Project details include actual screenshots and links to public work.

---

## Architecture (Separation of Concerns)

| Layer | Directory | Responsibility |
| :--- | :--- | :--- |
| **Contracts** | `src/types/` | Domain TypeScript interfaces (`CatalogItem`, `ServicePackage`) |
| **Content** | `src/data/` | Pure catalog items and service copy separated from UI |
| **Design Tokens** | `src/styles/` | 6-spectrum tokens, brutalist card physics, Tailwind CSS v4 |
| **State** | `src/hooks/` | Reusable theme and UI state hooks |
| **Components** | `src/components/` | `Header`, `BackdropOrbit`, and lazy-loaded `ProjectModal` |
| **Sections** | `src/sections/` | `Hero`, `Catalog`, `Services`, `Craft`, `Process`, `Contract` |
| **Docs & Assets** | `docs/` | `PRD.md`, `DESIGN.md`, `PROGRESS.md`, and curated media assets |

> **Reference Notice:** `fyuraa_personal_branding_web_ai_agents_catalog.html` is preserved untouched as the original visual reference and is excluded from the Vite runtime bundle.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run typecheck and production build
npm run typecheck
npm run build
```

---

## Governance & Links

<div align="left">

- **Product Requirements:** [docs/PRD.md](docs/PRD.md)
- **Design System:** [docs/DESIGN.md](docs/DESIGN.md)
- **Progress Tracker:** [docs/PROGRESS.md](docs/PROGRESS.md)
- **Changelog:** [CHANGELOG.md](CHANGELOG.md)
- **Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **License:** [LICENSE](LICENSE)

</div>
