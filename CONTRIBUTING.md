# Contributing to Fyuraa Studio

Contributions, bug reports, and UI/accessibility improvements are welcome.

## Branch & Commit Rules

1. **Never commit or push directly to `main`.**
2. Branch from `main` using descriptive prefixes:
   - `feat/...` for new features or catalog entries
   - `fix/...` for bug fixes
   - `docs/...` for documentation updates
   - `chore/...` for tooling or CI updates
3. Use **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).

## Local Verification Before Opening a PR

```bash
npm run typecheck
npm run build
```

## Project Constraints

- Keep `fyuraa_personal_branding_web_ai_agents_catalog.html` untouched as the original visual reference.
- Follow `docs/PRD.md` honesty rules (no fabricated metrics or testimonials) and `docs/DESIGN.md` accessibility rules (`>= 44px` targets, `prefers-reduced-motion`).
- Keep catalog/service content in `src/data/`, separate from React UI components.
