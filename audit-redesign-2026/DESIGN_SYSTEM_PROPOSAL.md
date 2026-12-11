# Unified Design System Proposal (I-Medita Design System 2.0)

**Governing Skills Applied:** `ui-ux-pro-max`, `hallmark`, `ecc/frontend-design-direction`, `lets-scroll`, `ponytail`  
**Inspiration Synthesis:** Blends I-Medita's proven enterprise course palette + visual direction of `madegood.space` (editorial hierarchy, generous measure, deliberate section cadence) + approved Course Detail master (`/courses/ccna-training`).

---

## 1. Visual Identity & Core Design Tokens (`src/styles/design-tokens.css`)

Keep I-Medita's established brand color family and Plus Jakarta Sans typography unified across **all** page categories without introducing discordant themes:

| Token Category | Token Name | Value | Contrast / Usage Rule |
|---|---|---|---|
| **Brand Trust Blue** | `--color-brand-primary` | `#0B63E5` (Hover `#0952C2`) | Primary CTAs, active tabs, trust badges (`#FFFFFF` ink = 5.1:1 contrast >= 4.5:1) |
| **Dark Navy Surface** | `--color-surface-navy` | `#071429` -> `#0F172A` | Dark Hero bands, `CinematicLabShowcase`, Footer, high-impact CTA strips (`#F8FAFC` / `#CBD5E1` ink) |
| **Subtle Sky Tint** | `--color-surface-tint` | `#F8FAFC` / `#F1F5F9` | Alternating light content bands (curriculum, trust metrics, category matrices) |
| **Pure Light Surface** | `--color-surface-white` | `#FFFFFF` | Cards, editorial reading columns, primary comparison surfaces |
| **Editorial Ink** | `--color-text-heading` / `body` / `muted` | `#0F172A` / `#334155` / `#475569` | Body & secondary text kept `#475569` or darker (`#64748B` only on `#FFFFFF` >= 4.7:1, never on tinted `#EFF6FF` badges; use `#0452CC` or `#0369A1` for blue pills on tint!) |
| **Typography Scale** | `--font-sans` / `--font-editorial` / `--font-mono` | `'Plus Jakarta Sans'`, `'Newsreader'` (editorial serif display accent where appropriate), `'JetBrains Mono'` (exam codes / CLI snippets / `tabular-nums`) | All `h1, h2, h3` carry `text-wrap: balance`; all large KPI counters enforce `font-variant-numeric: tabular-nums`. |
| **Shape & Elevation** | `--radius-card` / `--radius-btn` / `--shadow-card` | `14px–16px` cards, `10px` buttons, crisp `1px solid #E2E8F0` hairlines + soft slate shadow | **Zero card-in-card borders** (`Hallmark FAIL:4` eliminated); one radius per nesting tier. |

---

## 2. Alternating Section Surface Rhythm (Zero Monotonous White Grids)

Inspired by `madegood.space` pacing and `UI UX Pro Max` readability discipline, pages alternate purposefully across 4 surface modes:
1. **Navy Editorial Hero** (`#071429` subtle grid/radial vignette, crisp typography, side-by-side Form/Visual on desktop & tablet -> clean stack on mobile).
2. **Crisp Paper Surface** (`#FFFFFF` — overview grids, interactive comparison tables, trainer expertise cards).
3. **Cool Engineering Tint** (`#F8FAFC` with `1px solid #E2E8F0` top/bottom separators — curriculum accordions, lab specs, category grids).
4. **Cinematic Dark Lab / CTA Band** (`#061733` — `CinematicLabShowcase` video-scrubbed diorama experience & high-conversion bottom CTA).

---

## 3. Component & Motion Floor (`Hallmark` + `Let's Scroll` + `UI UX Pro Max`)

Every shared and new component MUST satisfy:
- **Zero `transition: all` (`Hallmark FAIL:10a`):** Only animate specific compositor properties (`transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow` non-focus).
- **Focus Ring Integrity (`Hallmark FAIL:26a, 15`):** Every interactive control carries instant `:focus-visible` (`outline: 2px solid #0B63E5 / #38BDF8; outline-offset: 2px;`) never delayed by `box-shadow` transitions.
- **No Nested Decorative Cards (`Hallmark FAIL:4`) & No Stock-Emoji Icons (`UI UX Pro Max`):** Use `lucide-react` vector icons cleanly; replace any fake `api.dicebear.com` avatars with local typographic/initials badges.
- **Reduced-Motion Compliance (`prefers-reduced-motion: reduce`):** Disables Lenis wheel hijacking, swaps `CinematicLabShowcase` to static WebP cross-dissolve, sets `CampusLife` horizontal track flat (`transform: none`), and forces immediate visibility (`opacity: 1`).
- **Scroll Choreography:** Keep GPU-mutated `translate3d` / `scaleX` refs on scroll handlers (never 60fps React `useState`) and lazy-fetch MP4 blobs only within `600px` IntersectionObserver proximity.
