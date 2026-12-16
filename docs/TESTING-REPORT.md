# Testing & Quality Assurance Report (`docs/TESTING-REPORT.md`)

## 1. Static Code, Type & Design Quality Gates
All checks ran cleanly **after** the final source code edit with zero failures:

| Check | Command | Scope | Result |
|---|---|---|---|
| Linter | `npx oxlint src api` | 285 files, 104 rules | **0 errors, 0 warnings** (`1.0s`) |
| TypeScript | `npx tsc --noEmit` | Full React + Node TS/JS graph | **Exit code 0** |
| Design Hygiene | `npx --yes impeccable detect src/components/voucher-system --json` | Interactive Certification Directory, compact split-media guide showcase, chapter TOC, hero & voucher CSS | **`[]` (`0` findings)** |
| SSG Build | `npm run build` | Client + SSR bundle + `prerender-ssr.mjs` | **161/161 HTML pages emitted cleanly** (`55.82s`, `VoucherPage` CSS `80.73 kB` / `14.78 kB` gzip) |

## 2. Static SEO, Structural & Schema Audit (`audit_all_161.mjs`)
Audited every emitted HTML file across all 160 `public/sitemap.xml` URLs + `404.html`:
- **Total routes verified:** `161 / 161` (`MISSING_FILES: []`)
- **Single landmark invariant (`<main>`):** `161 / 161` have exact count `1` (`BAD_MAIN_COUNT: []`)
- **Single heading invariant (`<h1>`):** `161 / 161` have exact count `1` (`BAD_H1_COUNT: []`)
- **Duplicate titles / descriptions:** `DUP_TITLES: []`, `DUP_DESCS: []`
- **Title length bounds (`25..70` chars):** `TITLE_LEN_LONG (>70): 0`, `TITLE_LEN_SHORT (<25): []`
- **Description length bounds (`80..170` chars):** `DESC_LEN_OUTLIERS (<80 or >170): []`
- **Open Graph & Twitter image tags:** `MISSING_OG_IMG: []`, `MISSING_TW_IMG: []`
- **Image alt attributes:** `IMGS_MISSING_ALT: []`
- **JSON-LD structured data:** `NO_SCHEMA: []` (all 160 indexable pages contain valid Schema.org JSON-LD)
- **Content depth floor (`>=300` visible words):** `THIN_WORDS (<300): []`

## 3. Deep 160-Route Chromium Runtime & Visual Verification (`qa_161_deep.mjs`)
Executed real headless Chrome against the final production `dist/` static build (`http://127.0.0.1:4179`) across **all 160 sitemap routes**:
- **Routes audited:** `TOTAL_ROUTES_AUDITED: 160`
- **Structural, overflow & console failures:** `STRUCT_OVERFLOW_CONSOLE_FAILURES: 0` (every single route verified `h1Count === 1`, `h1Visible === true`, `mainCount === 1`, `overflowD === 0`, `overflowM === 0`, `consoleErrCount === 0`)
- **Dead internal links across `dist/`:** `ROUTES_WITH_DEAD_LINKS: 0 []` (resolved earlier findings `/cisco-ccna-200-301-course-pune/` in `ContactFinalCTA.jsx` -> `/courses/`, and `/contact-us` in `AWSFinalCTA.jsx` -> `/contact/`)
- **Broken visible images (local & external CDN):** `ROUTES_WITH_BROKEN_IMGS: 0 []`
- **Per-route desktop screenshots:** Captured individual PNG screenshots for all 160 canonical routes (`001_home.png` through `160_sitemap.png`) in artifact directory `qa-all-routes/` and visually inspected 35+ representative pages across every archetype (Homepage, About, Contact, Success Stories, Trainers directory & profiles, Courses Catalog, Categories, Course Details including Cisco ISE / Palo Alto / Job Guarantee / AWS, Geo Pune/Bangalore/Delhi/Bootcamp, Blog Index & Articles, Voucher Hub & Pages, B2B/Visa/Payment/FAQ Info pages).

## 4. Voucher Guide, Blog & Campus/Placement Integration Verification (`qa_vouchers_31.mjs`, Chrome 1440px + 390px)
Executed headless Chrome against the final production `dist/` static build (`http://127.0.0.1:4181`) across **all 31 certification voucher routes** (`/vouchers/`, 4 vendor hubs, and 26 single-exam pages) plus representative blog routes (`/blog/`, `/blog/cisco-certification-cost/`, `/blog/aws-certification-cost/`):
- **Routes audited:** `31 / 31` voucher routes + `3` blog routes (`failureCount: 0`, `failures: []`, `blogFailures: []`) — every route verified `h1Count === 1`, `overflowD === 0`, `overflowM === 0`, zero visible broken images, zero dead internal links, zero console/page errors, and presence of `#campus` (`Campus & Lab Facilities`), `#partners` (`Placement Alliances`), and `ENTERPRISE RECOGNITION`.
- **Interactive guide & directory checks (`/voucher/cisco/#exam-details`):** Verified `deadGuideAnchors: 0`, `tocCount: 14` clean chapter entries, `initialDirCards: 25` grouped tracks, tier filtering (`Professional-Level` -> `proDirCards: 8`), live exam code search (`ENCOR` -> `encorDirCards: 1` matching track & filtered CCNP CORE table), and balanced compact `split-media` showcase for `exam-voucher.avif` (`voucher__cisco__compact_voucher_hand__1440.png`, `voucher__cisco__guide__1440.png`, `voucher__cisco__table__1440.png`, `voucher__cisco__support__1440.png`, `voucher__cisco__guide__390.png`, `blog__cisco_cost__partners__1440.png`).
- **Interactive DOM controls verified cleanly without sending production leads:**
  - `/vouchers/` hero showcase deck tab switched active front credential pass to EC-Council (`deckSwitchedToEC: true`), vendor tabs filtered catalog from `26` -> `14` (`EC-Council`), and keyword search (`"Security+"`) narrowed cards cleanly to `2`.
  - `/voucher/ccna-exam-voucher-discount/` segmented `Bulk / Corporate (5+)` toggle switched label and placeholder to team-size/GST prompt, empty submission raised accessible inline `role="alert"` validation, 4-step redemption scrubber advanced (`Step 03 of 04`), and FAQ `aria-expanded` toggled `true -> false`.
  - `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/` verified sticky `.sectionSubNav` positioning flush beneath `MainNavbar` after scrolling (`stickyDesktop: mainBottom 75, subTop 75, visibleBelowNav: true`; `stickyMobile: mainBottom 65, subTop 65, visibleBelowNav: true`).
- **Visual screenshot inspection (`qa-vouchers/`):** Verified `1440px` desktop and `390px` mobile captures across `/vouchers/`, `/vouchers/ec-council/`, `/voucher/aws-solutions-architect-associate-voucher/`, `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`, and `/voucher/ccna-exam-voucher-discount/` — confirming the per-vendor dark gradient hero with crisp component visibility (`voucher__ccna-exam-voucher-discount__1440.png`, `voucher__ccna-exam-voucher-discount__390.png`, `voucher__aws-solutions-architect-associate-voucher__1440.png`, `voucher__buy-official-fortinet-exam-vouchers-at-discounted-prices__1440.png`, `vouchers__ec-council__1440.png`, `vouchers__1440.png`), sticky jump bar below the main header, redesigned obsidian Table of Contents outline, editorial Overview spotlight + obsidian specification sheet (`voucher__ccna__overview__1440.png`), bento `What Is Included` deliverables matrix + dark Eligibility brief (`voucher__ccna__included__1440.png`), obsidian interactive Redemption Console (`voucher__ccna__timeline__1440.png`), balanced dual-track Related Vouchers & obsidian-capped Training & Prep Guides explorer (`voucher__ccna__related__1440.png`), and clean masked `1.5px` perimeter pass border.

## 5. Prior Responsive 6-Viewport & Interactive Check Coverage (`pw_all_routes.mjs` & `qa_161_deep.mjs`)
- **All-route static HTML audit (`audit_all_161.mjs`):** Re-run **after** the final voucher edit across all `161` `dist/` HTML files (`MISSING_FILES: []`, `BAD_MAIN_COUNT: []`, `BAD_H1_COUNT: []`, `DUP_TITLES: []`, `DUP_DESCS: []`, `THIN_WORDS (<300): []`, `NO_SCHEMA: []`).
- **6-viewport matrix (`pw_all_routes.mjs`):** Verified `1440`, `1280`, `1024`, `768`, `390`, `360` widths across 15 archetype routes (`90` renders, `0` issues) prior to the voucher redesign pass; `qa_161_deep.mjs` covered all 160 routes prior to the voucher redesign pass, superseded on all 31 voucher routes by `qa_vouchers_31.mjs`.
