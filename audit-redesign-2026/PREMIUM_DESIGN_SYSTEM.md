# Premium Design System (`src/styles/design-tokens.css` & `src/styles/global.css`)

**Foundation Reference:** `https://imedita-website-react.vercel.app/courses/ccna-training` + `madegood.space` Editorial Pacing  
**Quality Gate:** `Hallmark sloplint.mjs` (`0 FAIL, 0 WARN`) + `UI/UX Pro Max` + `ECC make-interfaces-feel-better`

---

## 1. Core Design Tokens (`src/styles/design-tokens.css`)

All UI surfaces inherit strictly from `design-tokens.css` variables rather than ad-hoc palettes:

| Group | Tokens Defined & Active | Role |
|---|---|---|
| **Brand Accent & Tints** | `--color-brand-primary` (`#0B63E5`), `--color-brand-tint`, `--color-brand-border-soft`, `--color-brand-border-mid`, `--color-brand-ink-accent` | Primary actions, verified status badges, editorial step numbers (`01`–`06`), high-contrast text accents on light & tinted panels. |
| **Ink & Paper Contrast Surfaces** | `--color-bg-ink` (`#0b1120`), `--color-border-ink`, `--color-ink-heading`, `--color-ink-body`, `--color-ink-muted`, `--color-ink-paper` | High-contrast alternating light editorial bands and deep navy-ink milestone/hero sections (`10,000+`, `100%`, `24/7`, `15+ Years`). |
| **Editorial Typography Stack** | `--font-sans` (`Plus Jakarta Sans`), `--font-editorial` (`Newsreader`, serif fallback), `--font-mono` (`JetBrains Mono`) | Crisp UI legibility paired with `Newsreader` editorial subheading leads, large architectural numerals (`01`–`06`), and tabular KPI displays. |

---

## 2. Global Typographic, Focus & Overflow Rules (`src/styles/global.css`)

- **Typography Wrapping:** `h1, h2, h3, h4` enforce `text-wrap: balance; overflow-wrap: break-word; min-width: 0;`; `p, li` enforce `text-wrap: pretty;`.
- **Keyboard Accessibility:** Global `:focus-visible` ring ensures interactive buttons, links, and form inputs display clear keyboard focus without blurry focus delays.
- **Tactile Feedback:** `button:active:not(:disabled)` applies subtle `transform: scale(0.985)` micro-press response without disturbing layout.
- **Overflow Safety:** `html, body` use `max-width: 100%; overflow-x: clip;` (preserving `position: sticky` in asymmetric layouts such as `WhyChooseUs` and sticky course navbars).
- **Reduced Motion Parity:** `@media (prefers-reduced-motion: reduce)` suppresses decorative motion automatically across components and works alongside `SmoothScroll.jsx` Lenis teardown.
