# I-Medita Design System (2026 Agency Architecture)

## 1. Visual Identity & Architectural Direction

- **Brand Domain:** Enterprise Cisco Networking, Multi-Vendor Firewall, Cybersecurity, Cloud & Network Automation Training Academy (Baner, Pune + Live Online).
- **Physical Scene & Register:** High-trust technical academy inspired by enterprise infrastructure engineering hubs — clean daylight surfaces (`#f8fafc` / `#ffffff`) paired with precision obsidian datacenter bands (`#0b1120`) reserved strictly for high-focus hardware lab/hero environments.
- **Anti-Slop Standard (`impeccable` Craft Floor Compliance):**
  - Zero `-webkit-background-clip: text` / gradient-text headings (`0` findings target).
  - Zero one-sided accent stripes (`border-left: 3px/4px/5px solid` or pseudo-element `border-top` stripes on rounded cards). Use crisp `1px solid` borders, hairline dividers, tonal surfaces, or semantic icon badges instead.
  - Zero boilerplate CSS two-axis repeating-grid (`linear-gradient` gridlines) textures behind content bands.
  - Clear visual rhythm across sections (alternating ink hero band, tactile Bento grids, interactive hardware stage, data-density matrices, editorial typography bands) so consecutive sections never share the same card scaffold.

## 2. Color Tokens (`src/styles/design-tokens.css`)

All component stylesheets and TSX inline styles must reference CSS custom properties rather than scattered raw hex codes:

| Token | Hex Value | Semantic Role | WCAG Contrast Notes |
|---|---|---|---|
| `--color-bg-primary` | `#ffffff` | Primary card & surface background | Base light canvas |
| `--color-bg-secondary` | `#f8fafc` | Page canvas & subtle alternating bands | Pairs cleanly with `#0f172a` (>16:1) |
| `--color-bg-muted` | `#f1f5f9` | Pill tabs, input wells, code/table headers | Pairs with `#0f172a` & `#334155` |
| `--color-bg-ink` | `#0b1120` | Obsidian hardware showcase / Hero / Footer anchor | Pairs with `#f8fafc` (>15:1) |
| `--color-bg-ink-elevated` | `#111827` | Cards & panels inside obsidian bands | Subtle surface elevation |
| `--color-brand-blue` | `#0b63e5` | Primary brand action fill & active indicator | With `#ffffff` text: `5.17:1` (AA Pass) |
| `--color-brand-blue-hover` | `#0952c4` | Hover/pressed state for primary CTAs | High contrast |
| `--color-brand-bright` | `#0369a1` | Secondary informational accent / links on light bg | With `#ffffff`: `5.9:1` (AA Pass) |
| `--color-brand-sky` | `#38bdf8` | Highlights & focus accents exclusively on dark `--color-bg-ink` surfaces | High contrast on `#0b1120` |
| `--color-brand-emerald` | `#047857` | Verified lab access / active status badges (light surfaces) | With `#ffffff`: `5.48:1` (AA Pass) |
| `--color-text-primary` | `#0f172a` | Primary headings & high-emphasis body copy | `17.8:1` on `#ffffff` |
| `--color-text-secondary` | `#334155` | Standard body paragraphs & descriptions | `10.7:1` on `#ffffff` |
| `--color-text-muted` | `#475569` | Captions, metadata, timestamps (raised from `#64748b` where tight) | `7.5:1` on `#ffffff` |
| `--color-border-subtle` | `#e2e8f0` | Structural card & section hairlines | Subtle boundary |
| `--color-border-strong` | `#cbd5e1` | Hover borders, inputs, tabular rules | Clear control boundary |

## 3. Typography & Scale

- **Primary Sans (`--font-sans`):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — geometric precision with clean numerals for UI controls, navigation, and structured curricula.
- **Editorial Accent (`--font-editorial`):** `'Newsreader', Georgia, serif` — selectively deployed for pull quotes, origin story highlights, and technical journal lead-ins.
- **Data / CLI (`--font-mono`):** `'JetBrains Mono', ui-monospace, monospace` — used strictly for authentic CLI commands, CCIE numbers (`#46962`), exam codes (`200-301`, `350-401`), and packet/spec tables.
- **Scale & Readability Constraints:**
  - Body text: `1rem` (`16px`) baseline, line-height `1.65`, prose measure constrained to `65–72ch`.
  - Display headings: fluid `clamp()` sizing with `text-wrap: balance` and tight tracking (`-0.025em` to `-0.03em`).
  - Browser surface polish: custom `::selection`, `caret-color`, smooth `scroll-padding-top: 84px`, `font-variant-numeric: tabular-nums` on statistics, prices, and batch dates.

## 4. Spacing, Container & Breakpoints

- **Container:** `max-width: var(--container-max)` (`1240px`), responsive side gutters (`16px` on mobile -> `24px` tablet/desktop).
- **Grid Rules:** All image-bearing grids use `minmax(0, 1fr)` to prevent track blowout on small viewports; explicit `overflow-x: clip` on `html`, `body`, and `.app-root`.
- **Tested Breakpoints:** `1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`.
- **Touch Targets:** Minimum `44x44px` effective tap target on mobile buttons, accordion triggers, tabs, and footer links.

## 5. Motion & Reduced-Motion Grammar

- **Purposeful Motion Only:** Smooth Lenis vertical scroll (desktop), GPU-composited hover elevations (`transform` + `box-shadow`), and intersection reveals (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Banned Motion:** Zero `transition: all`, zero `width`/`height`/`top`/`left` keyframe transitions, zero content hidden permanently if JS fails.
- **Strict Reduced Motion (`@media (prefers-reduced-motion: reduce)`):**
  - Disables Lenis (`SmoothScroll.jsx` already watches `matchMedia`).
  - Immediately reveals all sections in `ScrollRevealManager.jsx`.
  - Halts `.hero-orbit-inner`, `.hero-orbit-outer`, and ambient pulses (`animation: none`) in `hero.css`.
