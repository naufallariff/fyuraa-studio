<!-- BEGIN FYURAA WORKSPACE v2 -->
Read `.agents/context.md` first; start with at most 1–3 relevant documents. Global source: `C:/knowledge/Obsidian-Vault/01-global/agent-context/bootstrap.md`.
HARD DENY: never inspect `.env*`, auth.json, credentials/token stores, private keys, .npmrc/.pypirc/.netrc; never traverse node_modules, target, dist, build, .next/.nuxt, coverage, cache, vendor, logs or .git contents. Native credential managers may authenticate without exposing secrets. Use ordinary git status/diff metadata commands when relevant, not manual .git browsing.
PRD/SRS/design/ADR/roadmap/state stay INTERNAL project. Contract/test before feature code; targeted cheap RED/GREEN per slice; heavy gates at checkpoints, not each edit. No automatic install/push/deploy.
<!-- END FYURAA WORKSPACE v2 -->

# Fyuraa Catalog — Agent Entrypoint

1. Read `.agents/context.md` first for current architecture, conventions, and doc pointers.
2. Reference `docs/PRD.md` for copywriting, honesty rules, and functional requirements.
3. Reference `docs/DESIGN.md` for color tokens, typography, brutalist card physics, and accessibility rules.
4. **Do NOT modify or delete** `fyuraa_personal_branding_web_ai_agents_catalog.html` — it is the original visual reference.
5. **Git Rule:** Never commit or push directly to `main`. Work on feature/fix branches (`feat/*`, `fix/*`, `docs/*`) using Conventional Commits and PRs.
