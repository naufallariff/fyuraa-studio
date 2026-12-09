# Project Standards & Rules

1. **Honesty & Anti-Fabrication (`docs/PRD.md` §5.1):**
   - Never invent client counts, revenue, uptime, testimonials, or logos.
   - Distinguish `Live`, `Case Study`, and `Template` clearly.
2. **Design Fidelity (`docs/DESIGN.md`):**
   - Preserve the 6-spectrum tokens (`--aqua`, `--blue`, `--violet`, `--pink`, `--orange`, `--lime`) and deliberate navy dark mode (`#0c0f17`).
   - Keep `>= 44x44px` interactive targets, `3px` `--focus-ring`, and `prefers-reduced-motion` support.
   - Zero em-dashes (`—`) in UI headings, badges, and microcopy.
3. **Separation of Concerns:**
   - Content/data lives in `src/data/` — never hardcode catalog items or service copy inside JSX components.
   - Heavy modules (3D canvases, video/Remotion players) must be `React.lazy()` loaded.
4. **Git & CI Hygiene:**
   - Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).
   - Never push directly to `main`; all changes go through feature branches and PR checks (`.github/workflows/ci.yml`).
