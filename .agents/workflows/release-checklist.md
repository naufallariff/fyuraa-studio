# Release & Deployment Checklist

1. Run `npm run typecheck` (must pass with 0 errors).
2. Run `npm run build` (must produce `dist/` cleanly).
3. Verify light/dark theme toggle, category filter + search empty state, modal keyboard `Escape` + focus return, and `prefers-reduced-motion`.
4. Verify no broken links or unoptimized large images in `dist/`.
5. Open PR to `main`; wait for `.github/workflows/ci.yml` to pass before merging.
