# Independent Landing Pages — Multi-Viewport QA Report

**QA Date:** December 4, 2026  
**Test Environment:** Built production bundle served via Vite Preview (`127.0.0.1:4199`) & driven by Headless Chrome DevTools (`scratch/qa_geo_pages.cjs all` -> `scratch/qa_geo_all_19.json`).

---

## 1. Automated Verification Summary Across All 19 Pages

| Check Category | Target / Condition | Observed Result | Status |
|---|---|---|---|
| **Pages Audited** | All 19 `/<slug>/` independent routes | `19 / 19` rendered cleanly | **PASS** |
| **Viewports per Page** | `1440×900`, `1366×768`, `1024×768`, `820×1180`, `768×1024`, `390×844`, `375×812`, `320×640` | `152 / 152` viewport checks (`badVPsTotal: 0`, `overflowPx: 0` on all 152 checks) | **PASS** |
| **Hero Layout Rule** | Desktop & Tablet (`>=768px`) side-by-side (`isSideBySide: true`); Mobile (`<768px`) vertical stack (`isStackedBelow: true`) | `19 / 19` pages matched at every breakpoint (`heroOk: true` 152/152) | **PASS** |
| **Courses Navigation Isolation** | Checked `nav a, footer a, #courses a, #categories a` on homepage `/` | `navLeakCheck: []` (0 landing URLs in Courses menus/catalog) | **PASS** |
| **SEO Heading & Meta Tags** | Single `<h1>` (`h1Count === 1`), `meta[name="description"]`, `<link rel="canonical">` | `badH1: 0`; 100% matched `https://www.imedita.com/<slug>/` | **PASS** |
| **Structured Data (`application/ld+json`)** | Safe serialized schemas without fake non-Pune `LocalBusiness` | `5` JSON-LD blocks on all 7 Pune pages (`LocalBusiness` included); `4` JSON-LD blocks on all 12 Non-Pune / Bootcamp pages | **PASS** |
| **XML Sitemap (`public/sitemap.xml`)** | HTTP `GET /sitemap.xml` check | `status: 200`, `locCount: 57`, `hasAll19: true`, `hasNewRoutes: false` | **PASS** |
| **Runtime Exceptions & Broken Images** | Chrome `Runtime.exceptionThrown` + `img.naturalWidth === 0` | `consoleErrors: []`, `brokenImgsCount: 0` across all 19 pages | **PASS** |
| **Enquiry Form Validation & Dispatch** | Interactive form fill + submit tested on `/aws-training-course-pune/` & `/ccie-training-delhi/` | Prefilled course & mode cleanly; rendered direct WhatsApp (`wa.me/918750004411`) & Email (`mailto:info@imedita.com`) links | **PASS** |
| **Visual Screenshot Inspections** | `geo_pilot_aws_1440x900.png`, `geo_pilot_aws_768x1024.png`, `geo_pilot_aws_390x844.png`, `geo_pilot_ccie_delhi_1440x900.png`, `geo_cyber_bootcamp_1440x900.png`, `geo_cyber_bootcamp_390x844.png` | Confirmed clean typography, contrast, hero 2-col desktop/tablet row (including tablet stacked `formRow2` fix), mobile single-col flow | **PASS** |

---

## 2. Per-Page Verification Matrix

| # | Route Verified | Title / H1 Verified | JSON-LD Blocks | Viewports Passing (`8/8`) | Horizontal Overflow (`max px`) |
|---:|---|---|---:|---:|---:|
| 01 | `/aws-training-course-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 02 | `/ccie-training-delhi/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 03 | `/ccie-training-bangalore/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 04 | `/ccie-training-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 05 | `/ccna-course-chennai/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 06 | `/ccna-training-bangalore/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 07 | `/ccna-training-delhi/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 08 | `/ccna-training-hyderabad/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 09 | `/ccna-training-course-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 10 | `/ccna-bootcamp/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 11 | `/ccnp-training-bangalore/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 12 | `/ccnp-training-delhi/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 13 | `/ccnp-training-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 14 | `/ccnp-bootcamp/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 15 | `/cloud-computing-courses-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 16 | `/cyber-security-bootcamp/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |
| 17 | `/cyber-security-course-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 18 | `/ceh-ethical-hacking-training-pune/` | `h1Count: 1` | `5` | `8 / 8` | `0 px` |
| 19 | `/ccie-bootcamp/` | `h1Count: 1` | `4` | `8 / 8` | `0 px` |

---

## 3. Fixes Applied During QA

- **Tablet Form Column Width (`768px–980px`):** First visual inspection of `geo_pilot_aws_768x1024.png` showed two-column form fields (`Email` / `Mobile Number`) appearing narrow inside the right hero card at `768px`. Added `@media (min-width: 768px) and (max-width: 980px)` single-column rule for `.formRow2` in [`GeoLanding.module.css`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/landing-pages/GeoLanding.module.css), re-built, and visually confirmed clean full-width inputs on `768×1024`.
- **Lint Cleanliness:** Removed redundant state-sync effect in [`LandingEnquiryForm.tsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/landing-pages/LandingEnquiryForm.tsx) in favor of `key={data.key}` on [`GeoLandingHero.tsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/landing-pages/GeoLandingHero.tsx), bringing `oxlint` down to `0 warnings, 0 errors`.
