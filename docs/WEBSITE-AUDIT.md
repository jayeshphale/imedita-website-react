# I-Medita Website Comprehensive Audit (`/docs/WEBSITE-AUDIT.md`)

**Date:** 2026-12-14  
**Workspace:** `D:\IMEDITA_WEBSITE_REACT`  
**Live Legacy Reference Inspected:** `https://www.imedita.com/` (WordPress/Elementor — returned HTTP `200`, empty `H1: []`, thin meta description `"CCNA R&S"`)  
**Stack:** React `19.3.1`, React Router `7.18.5`, Vite `8.3.5`, Lenis `1.3.27`, Lucide React `1.63.0`, CSS Modules, Custom React SSG (`src/entry-server.tsx` + `scripts/prerender-ssr.mjs`) + Vercel Serverless (`api/enquiry.js`).

---

## 1. Site Inventory Summary

| Content Surface | Verified Route Count | Canonical Prefix |
|---|---|---|
| Core Pages | 5 | `/`, `/about-us/`, `/contact/`, `/success-stories/`, `/trainers/`, `/trainers/:id/` |
| Courses Catalog & Courses | 24 | `/courses/`, `/courses/<course-slug>/` (23 courses) |
| Course Categories | 10 | `/course-category/<category-slug>/` |
| Editorial Technical Blog | 42 | `/blog/`, `/blog/<slug>/` (41 articles) |
| Official Exam Vouchers | 31 | `/vouchers/`, `/voucher/<slug>/`, `/vouchers/ec-council/` |
| Institutional & Info Pages | 18 | `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/payment-modes/`, `/myfees/`, `/visa-help-desk/`, etc. |
| Geo & Bootcamp Landings | 19 | `/*-training-in-<city>/`, `/*-bootcamp/` (strictly isolated from main nav/catalog) |
| **Total Sitemap Routes (`public/sitemap.xml`)** | **160** | Pre-rendered to **161** static HTML files (`160` + `404.html`) |

---

## 2. Baseline Diagnostic Measurements

- **TypeScript (`npx tsc --noEmit`):** Exit `0` (clean).
- **Linter (`npx oxlint src api`):** `0` errors, **`85` warnings** across 280 files (`75` `eslint(no-unused-vars)`, `7` `react(set-state-in-effect)`, `2` `react(only-export-components)`, `1` `eslint(no-control-regex)`).
- **Mechanical Craft & Anti-Slop Scan (`npx -y impeccable detect src`):** **`58` findings** (`45` warnings, `13` advisories):
  - `gradient-text` (`background-clip: text + gradient`): **25 warnings** across About, Blog AWS, Category, Contact, Demo, Editorial Journal, Hero, CCNACoursePage, Global CSS.
  - `side-tab` & `border-accent-on-rounded` (one-sided 3–5px borders / pseudo-element top stripes): **20 warnings** across `AboutOriginStory`, `AWSCareerRoles`, `AWSPreparationGuide`, `AWSPricingCards`, `AWSSelfStudyVsTraining`, `BlogPost.module.css`, `CategoryPage`, `TopCategories`, `ContactOptions`, `CourseDetailTemplate.tsx`, `RelatedPrograms`, `GeoLandingTemplate.tsx`, `SuccessStories`, `VoucherPage`, `CCNACoursePage`.
  - `codex-grid-background` (two-axis repeating gradient grids): **13 advisories** across Hero, Category, PageHero, ContactFinalCTA, RelatedPrograms, DemoRequestSection, DemoBookingModal, SuccessStories, TrainersSection, VoucherPage, CCNACoursePage, TrainerProfilePage, AboutHeroBrand.
- **Security Audit (`npm audit --omit=dev`):** `0` vulnerabilities across 12 production runtime packages (`npm audit` devDependencies: `39` advisories inside `vercel` CLI dev package only).
- **Playwright Runtime Baseline (`http://127.0.0.1:4175/` at `1440x900`, `390x844`, `360x800`):**
  - `scrollWidth - clientWidth`: `0` on homepage across checked widths.
  - `<img>` count on homepage DOM: **`172` images**, `0` missing `alt` attribute.
  - Navigation duration on localhost static server: `~3370.8ms` (affected by heavy third-party S3/CloudFront/font waterfalls and unoptimized assets).
  - Console errors: `0`.

---

## 3. Critical & High-Priority Issues Discovered

### A. Visual Craft, Architecture & Consistency Issues
1. **58 Anti-Pattern Violations:** Overuse of gradient-clipped display text, left/top accent bars on cards, and boilerplate gridline backgrounds creates a generic AI-generated look rather than an authoritative engineering academy aesthetic.
2. **Hardcoded Colors Bypassing `design-tokens.css`:** Hex literals (`#0c6bf5`, `#0066ff`, `#0f172a`, `#f8fafc`) are duplicated verbatim inside individual CSS modules instead of semantic custom properties.
3. **Homepage Taxonomy & Sync Drift:**
   - `TopCategories.jsx` manually hardcodes **9** categories and completely **omits the 10th category** (`fortinet-certifications` / Fortinet Firewall & NSE training).
   - `PopularCourses.jsx` reads from a separate legacy `src/components/courses/coursesData.js` instead of canonical `src/data/courses/`, risking title/link divergence and maintenance duplication.
   - Homepage spans **13 dense vertical sections**, causing excessive scrolling fatigue (`172` homepage images).
4. **Factual / Compliance Messaging Defect (`HeroSlider.jsx:115`):**
   - Slide 4 states: *"Official exam vouchers for CCNA, CCNP, CEH v13, CompTIA Security+ with 100% pass guarantee."* Official certification exam vouchers provide discounted exam fee vouchers (`05-20% OFF`), **not** a pass guarantee. This violates accuracy and credibility rules and must be corrected immediately.

### B. Technical SEO, GEO & AEO Issues
1. **Duplicate Metadata Helpers:** `CourseDetailTemplate.tsx`, `CourseCategoryTemplate.tsx`, and `GeoLandingTemplate.tsx` re-implement private `upsertMeta()` helpers instead of reusing `src/utils/seoHelpers.ts`.
2. **Incomplete SSR Open Graph / Twitter Coverage (`src/entry-server.tsx`):** Core static pages (`/`, `/about-us/`, `/contact/`, `/courses/`, `/success-stories/`) omit default `ogImage` and social card metadata during SSG pre-rendering.
3. **Legacy WordPress Artifacts in Voucher Metadata:** `VOUCHER_MANIFEST` contains legacy breadcrumb symbols (`"Vouchers »"`, `"EC-Council Vouchers »"`) in `<title>` / H1 slots.
4. **Navbar Social Profile Mismatch (`TopNavbar.jsx`):** All 5 social links (`facebook.com`, `twitter.com`, `youtube.com`, `linkedin.com`, `instagram.com`) point to generic social network root domains instead of I-Medita's verified accounts (`facebook.com/imeditaindia/`, `twitter.com/i_medita`, `youtube.com/user/imeditaindia`, `linkedin.com/company/i-medita/`, etc.).
5. **GEO / LLM Discovery Gap:** Missing `/llms.txt` authoritative entity index and missing AEO "Quick Answer" executive summaries on Category and Core Course pages to clarify Baner Pune classroom vs. Live Online delivery and 24/7 physical rack differentiation.
6. **Structured Data Enrichment Needed:** `CourseDetailTemplate.tsx` & `entry-server.tsx` should emit structured `Course` + `CourseInstance` (distinguishing Pune physical classroom vs. Live Online cohorts) and verify `WebSite` `SearchAction` targets `/courses/?q=...`.

### C. Performance & Media Optimization Issues
1. **Redundant Uncompressed Static Images (`~7.4 MB` wasted):**
   - Identical copies of `instructors.png` (854 KB x 3 = 2.56 MB), `exam-vouchers-team.png` (627.5 KB x 2 + 263 KB = 1.52 MB), `server-datacenter-engineer.png` (587.8 KB x 2 + 192.3 KB = 1.37 MB), `career-roadmap.png` (586.3 KB x 2 = 1.17 MB), and `certified-badge.png` (275.6 KB x 3 = 0.83 MB) sit in `public/`, `public/assets/`, and `src/assets/`, even where compressed `.webp` counterparts already exist (`instructors.webp` 147.5 KB, `career-roadmap.webp` 223 KB).
2. **Large External Third-Party Asset Dependency:** `172` unique S3 URLs (`493` total refs) and `122` unique CloudFront URLs (`192` total refs) force heavy external DNS/TLS overhead — including core above-the-fold/global UI elements like the header/footer logo and campus showcase gallery.
3. **Large Client Chunks:** `data-courses` (~398 KB), `GeoLandingPage` (~286 KB), main `index` (~254 KB), `index.css` (~157.5 KB).

### D. Accessibility & Security Issues
1. **Nested `<main>` Landmarks (WCAG 1.3.1 Violation):** `MainLayout.jsx` already renders `<main id="main-content">`, yet `AboutPage.jsx`, `BlogIndexPage.tsx`, `BlogPostTemplate.tsx`, `CourseDetailTemplate.tsx`, `InfoPageTemplate.tsx`, `GeoLandingTemplate.tsx`, `AWSCertificationCostBlog.jsx`, `CCNACoursePage.jsx`, `TrainerProfilePage.jsx`, and `CCNAFaqSection.jsx` also render nested `<main>` tags inside `<main>`!
2. **Missing Skip-to-Content Link & Reduced Motion Bug:**
   - No skip navigation link (`Skip to main content`) before `TopNavbar` / `MainNavbar`.
   - `hero.css` `.hero-orbit-outer` continues rotating under `@media (prefers-reduced-motion: reduce)`.
3. **Security Hardening (`vercel.json` & `api/enquiry.js`):**
   - `vercel.json` currently lacks `Strict-Transport-Security` (HSTS) and a carefully scoped `Content-Security-Policy` header protecting against injection while permitting Google Fonts, S3/CloudFront images, and YouTube embeds.
   - `npm audit` flags `39` advisories inside dev-only `@vercel/*` dependencies (`vercel` CLI), while runtime dependencies report `0` vulnerabilities.

---

## 4. Prioritized Remediation Roadmap

| Priority | Action | Impact Area |
|---|---|---|
| **P0 (Immediate)** | Fix `<main>` landmark nesting, add Skip-to-Content link, fix `TopNavbar` real social URLs, fix Hero Slide 4 factual voucher copy ("100% pass guarantee" -> verified 05–20% discount), fix `hero.css` reduced-motion, sync `TopCategories` to all 10 categories & `PopularCourses` to `src/data/courses/`. | Trust, Accessibility, UX Correctness |
| **P1 (Design System & Anti-Slop)** | Upgrade `design-tokens.css` & `global.css`; eliminate all `58` `impeccable` findings (`gradient-text`, `side-tab`, `codex-grid-background`, `border-accent-on-rounded`) across every CSS module and TSX template; establish cohesive agency-grade layout variety & visual hierarchy. | Visual Design & Brand Authority |
| **P1 (Technical SEO / GEO / AEO)** | Deduplicate `upsertMeta` into `seoHelpers.ts`; clean `VOUCHER_MANIFEST` `»` titles; enrich SSR OG/Twitter + `CourseInstance` / `LocalBusiness` JSON-LD in `entry-server.tsx`; publish `public/llms.txt`; add AEO Quick-Answer summaries on courses & categories; run Humanizer prose polish. | Search & AI Engine Visibility |
| **P2 (Media & Bundle Performance)** | Convert & consolidate redundant static PNGs -> optimized `.webp` using `sharp`, remove dead duplicate PNG copies in `public/` & `src/assets/` after verifying zero broken refs, add explicit image dimensions + `fetchPriority`, resolve all `85` `oxlint` warnings (`0` errors, `0` warnings). | Core Web Vitals & Code Quality |
| **P2 (CRO & Security)** | Wire `trackLandingEvent` consistently on Hero/Navbar/Footer/WhatsApp/Phone/Form CTAs, harden `vercel.json` HSTS + CSP headers, check `vercel` devDependency upgrade safety, and run full multi-viewport Playwright QA + documentation suite. | Conversion & Defense-in-Depth |
