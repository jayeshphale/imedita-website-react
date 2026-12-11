# Existing React Codebase & Technical Audit (`D:\IMEDITA_WEBSITE_REACT`)

**Audit Date:** 2026-12-11  
**Stack:** React `19.3.1`, React Router DOM `7.18.5`, Vite `8.3.5`, Lenis `1.3.27`, Lucide React `1.63.0`, Oxlint `1.89.0`, Sharp `0.35.5` (dev), Vercel Serverless Functions (`api/enquiry.js`).  
**Repository Footprint:** `432` files in `src/` (`.ts`: 143, `.jsx`: 108, `.css`: 108, `.tsx`: 41, `.js`: 15, media: 17).  
**Verification Baseline:** `npx oxlint src api` exits `0` (`0` errors, `166` warnings across `308` files); `npm run build` succeeds.

---

## 1. What Works Well (Preserve Strictly)

1. **Course & Geo Content Architecture:** All `23` global courses (`src/data/courses/*`) + `19` geo/bootcamp pages (`src/data/landing-pages/*`) use clean, domain-isolated data templates (`CourseDetailTemplate.tsx`, `GeoLandingTemplate.tsx`, `domainContentHelpers.ts`) with geo pages isolated from `MainNavbar` and course catalogs.
2. **Blog & Voucher Ecosystems:** All `41` blog articles + `/blog/` hub (`src/data/blogs/*`, `BlogPostTemplate.tsx`, `ReadingProgressBar.tsx`) and `30` voucher routes (`src/data/vouchers/*`, `VoucherPostTemplate.tsx`) preserve 100% original content cleanly.
3. **Fail-Closed Lead API (`api/enquiry.js`) & `submitEnquiry()` Client:** All `7` forms enforce honeypot anti-spam, length sanitization, IP rate limiting (`8/60s`), and HTTP `503 CRM_NOT_CONFIGURED` fallback to verified WhatsApp/Phone/Email — zero fake confirmation popups.
4. **Already Implemented Remediations:** `public/robots.txt`, preview-only `X-Robots-Tag: noindex, nofollow` in `vercel.json`, `11` trainer legacy `301` redirects + `4` dead-URL `301`s in `vercel.json`, `CinematicLabShowcase.tsx` (in-flow `lets-scroll` showcase), and reduced-motion/GPU-compositor fixes in `SmoothScroll.jsx`, `CampusLife.jsx`, `navbar.css`, and `Footer.jsx`.

---

## 2. Verified Architectural, SEO, Security & Performance Defects (Still Open)

### 2.1 Critical Rendering & Routing Defects (`P0`)
1. **Pure CSR HTML Shell Only (Confirmed Live on Staging 2026-12-11):** Fetching `https://imedita-website-react.vercel.app/courses/ccna-training/` without JS returns only generic homepage `<title>` and empty `<div id="root"></div>`. Non-JS search/AI bots receive zero course content, zero route canonicals, and zero JSON-LD.
2. **Soft-404 Redirect Anti-Pattern (`App.jsx:424` + `vercel.json:135`):** `vercel.json` rewrites unknown paths to `/index.html` (HTTP `200 OK`), and `App.jsx:424` renders `<Route path="*" element={<Navigate to="/" replace />} />` (plus `CoursePage.tsx:22`, `CourseCategoryPage.tsx:20`, `GeoLandingPage.tsx:19` redirecting bad slugs to `/`). Verified live on `/nonexistent-check-404/` returning HTTP `200`.

### 2.2 Parity & Internal Link Defects (`P1`)
3. **21 Active WP Routes Still Unmigrated in React:**
   - Missing 10th Category: `/course-category/fortinet-certifications/`
   - Missing 30th Voucher: `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`
   - Missing 19 Main / B2B / Legal / Support / Hub routes: `/courses/`, `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/`, `/payment-modes/`, `/submit-support-ticket/`, `/visa-help-desk/`, `/accommodation-and-stay/`, `/frequently-asked-questions/`, `/interview-guides/`, `/resume-samples/`, `/free-courses/`, `/gallery/`, `/myfees/`, `/register-for-demo/`, `/sitemap/` (plus `/events/` consolidation).
4. **Dead & External Internal Links (`coursesData.js`, `categories/*.ts`):**
   - `src/components/courses/coursesData.js:138,154` (used by `HomePage` -> `PopularCourses`) still links externally to dead WP 404s (`cisco-asa-firewall-training/`, `cisco-firepower-training/`).
   - `src/data/categories/*.ts` still point `href` to external `https://www.imedita.com/blog/` / `.../free-resources/` instead of internal React `<Link>` routes.
   - `src/data/vouchers/manifest.ts` still contains `"2025"` in titles/taglines across ~10 entries.

### 2.3 Canonical & Structured Data Inconsistencies (`P1`)
5. **Template Canonical Bypass:** `CourseDetailTemplate.tsx:387-393`, `CourseCategoryTemplate.tsx:48-56`, `GeoLandingTemplate.tsx:163-169`, and `SuccessStoriesPage.tsx:56-62` manually mutate `link[rel="canonical"]` instead of using deduplicating `upsertCanonical()` in `src/utils/seoHelpers.ts`.
6. **JSON-LD Gaps:** `SuccessStoriesPage.tsx` emits `0` JSON-LD (`BreadcrumbList` missing); `CourseCategoryTemplate.tsx:120` uses raw `JSON.stringify()` instead of XSS-safe `safeJsonLd()`.

### 2.4 Dead Code, Bloat & Bundle Weight (`P2`)
7. **78 Unreachable / Duplicate Source & Style Files:**
   - `src/pages/CCNAAutomationCoursePage.jsx` + `.module.css` (`2` dead files imported in `App.jsx:22-24` but never rendered).
   - `76` unreachable files across `src/components/about/*` (`30` legacy experiment components), `src/components/blogs/*` (`8` legacy widgets), `src/components/editorial-journal/` (`6` unused subcomponents), `src/components/blog-common/` (`6` unused widgets), `src/components/` duplicate wrappers (`HeroSection`, `EventsSection`, `SiteFooter`, `TopCategoriesSection`, `PopularCoursesSection`, `CampusLifeSection`, `UpcomingBatchesSection`, `WhyChooseIMedita` = `10` files), `src/data/` (`6` old JS data files), `src/styles/` (`10` legacy stylesheets).
8. **Oversized Main Entry Chunk:** `dist/assets/index-*.js` builds at **`736.65 kB` (`197.53 kB` gzip)** (`vite.config.js` only isolates `react`/`react-router-dom` and `lucide-react`, leaving `lenis`, global homepage datasets, and shared UI all bundled into the initial entry script).

### 2.5 Security & Design-Lint Hardening (`P1–P2`)
9. **Missing Browser Security Headers (`vercel.json`):** Zero `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, or CSP header baseline in `vercel.json`.
10. **Client Iframe & Link Hygiene:** `ContactCampusShowcase.jsx:171` and `VideoModal.tsx:70` render `<iframe>` without `sandbox` / `referrerPolicy`; `11` `<a target="_blank">` anchors omit `noopener`; `GoogleReviews.jsx:112` + `index.html:13` preconnect/fetch external `api.dicebear.com` avatars; `api/enquiry.js` lacks explicit `AbortController` timeouts on CRM fetches.
11. **Remaining Hallmark / A11y Polish:** Nested card structure in mega-menus (`FAIL:4`), `transition: box-shadow` vs `:focus-visible` in `RelatedPrograms` & `TrainersSection` (`FAIL:15`), `<em>` inside headings in `SuccessStories` (`FAIL:38i`), missing `tabular-nums` on `WhyChooseUs` & `AWSCertificationCostBlog` stats (`WARN:F6`), and dev-only `npm audit` flags (`39` total advisories concentrated in `vercel ^65.14.0` CLI devDependency, `0` runtime vulns).
