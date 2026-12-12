# Studio content and gallery verification

## Acceptance
Keep the existing theme, typography, animations and page sections. List real work with clear personal/business labels, actual overview images and no invented outcomes. Use the Tauri/Rust desktop edition for POS screenshots. Offer landing pages, inquiry catalogs and small website fixes. Provide direct email contact and keep the brief explicitly copy-only.

## Sources
- Uwais website overview: https://uwais-telur-website.pages.dev/
- Release site overview: https://naufallariff.github.io/uwais-telur-releases/
- Desktop screenshot provenance: [public v2 UI showcase](https://github.com/naufallariff/uwais-telur-releases/blob/main/docs/case-study/UI_SHOWCASE_V2.md), dashboard and empty login screen. The source documents synthetic demo data; image captions distinguish those figures from business results.
- Personal project overview: https://fyura-productivity.vercel.app/dashboard
- Linked source repositories were verified PUBLIC with GitHub repository metadata. Website/POS implementation source links are omitted.

## Validation
- Content acceptance assertions failed before implementation and passed after it.
- `node docs/studio-content.contract.mjs`: PASS, including catalog scope, image metadata and PNG signatures, title, service boundaries and direct email.
- `npm run typecheck`: PASS.
- `npm run build`: PASS.
- `git diff --check`: PASS.
- Desktop and mobile detail views visually reviewed. POS screenshot selection updates the image and caption; images load; Escape closes the modal; Shift+Tab loops within it; focus returns to the invoking control.
- Mobile capture requested at 390 by 844; browser reported actual width 405 with document width 405. Full cross-browser and screen-reader validation has not been completed.

## Pages release gate
The Pages workflow builds with `/fyuraa-studio/` as the Vite base. Gallery image and full-size links use `import.meta.env.BASE_URL`. PR CI must pass before merge. Production updates only after main receives the change and its Pages deployment succeeds; an open PR does not update production.

Pages-base production preview verified at `/fyuraa-studio/`: updated title, catalog and POS gallery render; screenshot URL resolves under `/fyuraa-studio/media/projects/` with `naturalWidth > 0`. Build used the same base as the deployment workflow.
