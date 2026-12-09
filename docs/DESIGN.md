# DESIGN.md — Fyuraa Design System & Personal Branding Architecture

> **Version:** 3.0.0 (December 2, 2026)  
> **Brand & Portfolio:** Fyuraa (`github.com/naufallariff` & `fyura-productivity.vercel.app`)  
> **Scope:** Public personal branding landing page, proof-of-work catalog, service showcase (Landing Pages & AI Agents Setup), and interactive scope brief studio.  
> **Reference Implementation:** `index.html` & `https://github.com/naufallariff/fyura-productivity/tree/main`

---

## 1. Design Philosophy & Visual Direction

Fyuraa merges **Apple-grade typographic restraint** with **tactile neo-brutalist card depth** and the **Fyura six-color spectrum**.

1. **Apple-Clean Display Hierarchy:** Headlines carry the page using tight tracking (`-0.035em`), high contrast, and crisp system sans-serif typography (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter"`).
2. **Brutalist Stacked & Tilted Cards:** Key cards break rigid grid monotony through intentional micro-tilts (`-1.35deg` to `1.6deg`) and multi-layer stacked card decks (`card-stack-wrapper`). All cards smoothly straighten (`rotate(0deg) translateY(-4px)`) on hover or keyboard focus.
3. **65–80% Calm Neutral Surfaces + 20–35% Spectrum Accents:** High-legibility neutral surfaces (`#f5f5f7` light, `#0c0f17` dark) keep content effortless to read while the six core spectrum tokens anchor CTAs, active filters, stacked card backs, and SVG orbits.
4. **Honest, Minimalist Copywriting:** Zero filler sentences, zero fabricated metrics, and zero synthetic testimonials. Live deployed builds (`Live`) are strictly separated from deployable client blueprints (`Template`).

---

## 2. Color System & Token Architecture

### 2.1 Core Spectrum Tokens

| Token | Value | Primary Role |
| :--- | :--- | :--- |
| `--aqua` | `#06d6c6` | Secondary stacked card layer, orbit rings, live status highlights |
| `--blue` | `#185be8` | Hero secondary headline accent (light mode), web service badge, focus ring |
| `--violet` | `#6842f5` | Primary stacked card layer, orbit rings, design system accents |
| `--pink` | `#c51b62` | Bundle service badge, error validation borders, high-priority tags |
| `--orange` | `#ff853c` | Community & warm contrast accents |
| `--lime` | `#c6f32f` | Primary CTA buttons (`.btn-lime`), active filter pills, dark mode focus ring |

### 2.2 Surface, Ink & Brutalist Shadow Tokens

```css
:root {
  /* Light Mode Surfaces & Ink */
  --canvas: #f5f5f7;
  --surface: rgba(255, 255, 255, 0.92);
  --surface-solid: #ffffff;
  --surface-subtle: #ebedf2;
  --ink: #111318;
  --ink-secondary: #515664;

  /* Brutalist Borders & Hard Offset Shadows */
  --border-subtle: rgba(17, 19, 24, 0.14);
  --border-strong: #111318;
  --brutal-shadow: #111318;

  /* Controls & Focus */
  --field-bg: #ffffff;
  --field-ink: #111318;
  --focus-ring: #185be8;

  /* Subtle Radial Ambient Backdrop */
  --ambient-a: color-mix(in srgb, var(--aqua) 12%, transparent);
  --ambient-b: color-mix(in srgb, var(--violet) 10%, transparent);
  --ambient-c: color-mix(in srgb, var(--lime) 14%, transparent);
}

html.dark {
  /* Deliberate Navy-Tinted Dark Mode */
  --canvas: #0c0f17;
  --surface: rgba(23, 29, 44, 0.90);
  --surface-solid: #161c2b;
  --surface-subtle: #1f273b;
  --ink: #f5f5f7;
  --ink-secondary: #9da4b6;

  --border-subtle: rgba(255, 255, 255, 0.16);
  --border-strong: rgba(255, 255, 255, 0.42);
  --brutal-shadow: #000000;

  --field-bg: #182034;
  --field-ink: #f5f5f7;
  --focus-ring: #c6f32f;

  --ambient-a: color-mix(in srgb, var(--aqua) 11%, transparent);
  --ambient-b: color-mix(in srgb, var(--violet) 14%, transparent);
  --ambient-c: color-mix(in srgb, var(--blue) 12%, transparent);
}
```

### 2.3 Surface & Contrast Contract
- **Dark Orbit Panels (`.ink-orbit-card`):** Always enforce `#101522` background with `#ffffff` primary ink and `rgba(255, 255, 255, 0.80–0.90)` secondary ink in both light and dark modes.
- **Primary Lime CTA (`.btn-lime`):** Always pairs `#c6f32f` fill with `#101522` text and `2px solid #101522` border to guarantee high contrast (`> 11:1`).
- **Focus Visibility:** All interactive buttons, links, and pills preserve a `3px` `--focus-ring` outline (`:focus-visible`), while search containers apply `:focus-within` on the outer pill wrapper.

---

## 3. Typography & Editorial Copy Standards

### 3.1 Font Stack
- **Display & UI Sans:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif`
- **Monospace Metadata:** `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` with `font-variant-numeric: tabular-nums` on counts, dates, and version tags.

### 3.2 Typographic Scale & Hierarchy
- **Hero Display (`h1`):** `clamp(3rem, 5vw, 4.35rem)`, `font-weight: 800`, `line-height: 1.02`, `letter-spacing: -0.035em`, `text-wrap: balance`.
- **Section Headings (`h2`):** `clamp(2.25rem, 3.5vw, 3rem)`, `font-weight: 800`, `letter-spacing: -0.035em`.
- **Card Titles (`h3`):** `1.5rem–1.875rem`, `font-weight: 800`.
- **Section Eyebrows:** `0.75rem` (`12px`) uppercase monospace (`01 / SELECTED WORK`, `02 / SERVICES`, `03 / CRAFT`, `04 / PROCESS`).

### 3.3 Copywriting Rules (Apple-Style Minimalism + Honesty)
- **Short, Declarative Sentences:** Keep hero headlines under 8 words (*"Websites that sell. AI agents that work."*). Keep card descriptions to 1–2 crisp sentences.
- **Strict Honesty Labels:**
  - `Live` — Publicly deployed, inspectable applications (`fyura-productivity.vercel.app/dashboard`, `/foundation`).
  - `Template` — Proven architecture patterns ready to customize and deploy for clients (SMEs, companies, communities).
- **Zero Em-Dashes in UI Labels:** Use periods, commas, colons, or slashes (`/`) in headings, badges, and microcopy.

---

## 4. Brutalist Card Physics & Spatial Mechanics

### 4.1 Tactile Brutalist Cards (`.brutal-card`)
- **Geometry:** `border: 2px solid var(--border-strong)` paired with a hard offset shadow (`box-shadow: 5px 5px 0px var(--brutal-shadow)`).
- **Micro-Tilts:** Cards use subtle alternating rotations (`.tilt-left-1: -1.35deg`, `.tilt-right-1: 1.25deg`, `.tilt-left-2: -0.85deg`, `.tilt-right-2: 1.6deg`) to create an organic physical desk feel.
- **Smooth Apple Leveling:** On `:hover` or `:focus-within`, cards smoothly level to `rotate(0deg) translateY(-4px)` with `box-shadow: 8px 8px 0px var(--brutal-shadow)` over `280ms cubic-bezier(0.22, 1, 0.36, 1)`.

### 4.2 Stacked Card Decks (`.card-stack-wrapper`)
- Used on flagship focal points (Hero `Fyura Productivity` showcase, `AI Agents Setup` service card, and the `Contract Inquiry` studio).
- Layers offset colored back cards (`--violet` rotated `-3.2deg` and `--aqua` rotated `2.6deg`) behind the primary `.ink-orbit-card`. Hovering fans the stack slightly (`-4.8deg` and `4.2deg`).

### 4.3 Motion & Reduced-Motion Guardrails
- Button press feedback uses physical depression (`translate(2px, 2px)` and `1px 1px 0px` shadow) over `160ms`.
- Background SVG orbits rotate slowly (`48s–62s linear infinite`).
- Under `@media (prefers-reduced-motion: reduce)`, all orbit animations, card tilts, and hover transforms are disabled (`transform: none !important; animation: none !important`).

---

## 5. Page Architecture & Interactive Modules

| Section / Module | Layout & Purpose |
| :--- | :--- |
| **1. Sticky Glass Header** | `64px` frosted bar (`.glass-panel`) with Fyuraa orbit mark, section anchors (`Work`, `Services`, `Craft`, `Process`), Light/Dark theme toggle, `Hire Me` CTA, and mobile drawer. |
| **2. Asymmetric Hero** | `7-col` Apple-clean typography + honest proof strip (`Live Code`, `Web + AI`, `SME & Teams`) paired with a `5-col` stacked card deck highlighting `Fyura Productivity`. |
| **3. Selected Work Catalog (`#catalog`)** | Live search input + category tabs (`All`, `Web Apps`, `Landing Pages`, `AI Agents`) + `aria-live` counter + 3-column tilted brutalist cards + accessible **Details** modal (`role="dialog"`). |
| **4. Services (`#services`)** | 3-column contract tiers (`Landing Pages`, stacked `AI Agents Setup`, and `Site + AI Concierge`) with direct prefill buttons into the scope form. |
| **5. Craft Matrix (`#capabilities`)** | Asymmetric `7/5` and `5/7` tilted Bento cards covering Design Systems, Modern Web, Grounded AI Agents, and Honest Copy. |
| **6. Process (`#process`)** | 3-step launch sequence (`01 / Scope`, `02 / Build`, `03 / Ship`). |
| **7. Contract Studio (`#contract`)** | Stacked dark orbit container with direct GitHub/App links and a validated scope brief generator with one-click clipboard copy. |

---

## 6. Accessibility & Six-State Resilience

- **Touch Targets & Keyboard:** Every interactive button, link, and input maintains a minimum `44px` (`h-11` / `h-12`) height, full `Tab`/`Escape` keyboard support, and focus restoration when closing the project details modal.
- **Six UI States Covered:**
  1. **Empty:** Filter/search zero-match card (`#catalogEmptyState`) with a working `Reset Filters` button.
  2. **Loading / Immediate Render:** Zero layout shift (`CLS < 0.1`) with synchronous initial catalog rendering.
  3. **Partial:** Cards without a live deployment URL (`Template` items) omit the `Live` button cleanly while preserving `Code` and `Details ->`.
  4. **Validation / Error:** Inline `role="status"` feedback banner in `#contractForm` for missing fields or clipboard fallback.
  5. **Overflow:** `overflow-x: hidden` on `body` and `min-w-0` / `break-words` on tilted cards prevent horizontal scrollbars even with rotated card corners.
  6. **Reduced Motion:** Full static fallback for users who prefer reduced motion.