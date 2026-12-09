# Changelog

All notable changes to **Fyuraa Studio** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, and `LICENSE` (MIT).

## [1.0.0] - 2026-12-09

### Added
- Migrated landing page & catalog to **Vite 6 + React 19 + TypeScript + Tailwind CSS v4** with Separation of Concerns (`src/types/`, `src/data/`, `src/styles/`, `src/hooks/`, `src/components/`, `src/sections/`).
- Preserved 6-spectrum color tokens, deliberate navy dark mode (`#0c0f17`), brutalist card tilts, and `prefers-reduced-motion` support.
- Added lazy-loaded `ProjectModal` with `Escape` key and focus management.
- Standardized `docs/PRD.md`, `docs/DESIGN.md`, `docs/PROGRESS.md`, `AGENTS.md`, and `.agents/`.
- Collected client case study assets for **Uwais Telur** (`docs/assets/uwais-telur-pos/` and `docs/assets/uwais-telur-website/`) in `docs/catalog-uwais-telur-prep.md`.
- Added GitHub Actions CI (`.github/workflows/ci.yml`) and GitHub Pages deployment (`.github/workflows/deploy-pages.yml`).
