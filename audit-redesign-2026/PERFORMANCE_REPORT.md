# Performance & Bundle Optimization Report

**Build Tool:** Vite `v8.3.5` (Rolldown bundler) + React `19.3.1`  
**Verified Final Entry Chunk (`dist/assets/index-*.js`):** **`269.57 kB`** raw (down from **`736.32 kB`** before chunk optimization — a **`63.4%` reduction**)  
**Chunk Size Warning (`>600 kB`):** **`0` warnings** across all client chunks (`vite build` exit `0`)

---

## 1. Client Bundle Splitting Results (`vite.config.js`)

| Chunk Group | Final File | Size (Raw) |
|---|---|---|
| Course Dataset (`src/data/courses/`) | `data-courses-DGirSjYe.js` | `398.21 kB` (lazy on course/catalog routes) |
| Geo Landings (`GeoLandingPage`) | `GeoLandingPage-CjZjGhYb.js` | `285.93 kB` (lazy on geo routes only) |
| Application Entry (`index`) | `index-BGYvzClY.js` | **`269.57 kB`** |
| React Core (`react`, `react-dom`, `react-router-dom`) | `vendor-react-Bo0P_H38.js` | `206.09 kB` |
| Success Stories (`SuccessStoriesPage`) | `SuccessStoriesPage-SOrYuPbA.js` | `177.29 kB` (lazy) |
| AWS Cost Special Blog | `AWSCertificationCostBlog-CKWaqT2d.js` | `122.22 kB` (lazy) |
| Blog Manifest (`src/data/blogs/manifest`) | `data-blog-manifest-DlaDgw80.js` | `89.57 kB` |
| Course Curriculum Component | `CourseCurriculum-B3OaI15J.js` | `77.44 kB` (lazy) |
| About Page | `AboutPage-DvaRA1eY.js` | `67.24 kB` (lazy) |
| CCNA Master Page | `CCNACoursePage-Bi6GyHju.js` | `66.01 kB` (lazy) |
| Generic Course Template | `CoursePage-D6uTultF.js` | `60.30 kB` (lazy) |
| Largest Single Interview Blog | `cyber-security-interview-questions-DNmsrAmi.js` | `58.65 kB` (lazy per slug) |

*Additional dedicated split chunks (`vite.config.js` `manualChunks`):* `vendor-icons`, `vendor-lenis`, `data-info-pages`, and per-article / per-voucher dynamic ESM chunks (~12–55 kB each).

---

## 2. Rendering & Runtime Performance Enhancements

- **Zero-JS First Paint Ready (SSG):** All `160` canonical pages + `dist/404.html` ship complete HTML inside `<div id="root">` generated in **`230.88s`** via `scripts/prerender-ssr.mjs`.
- **Dead Code Removal:** Removed `78` verified unreachable files (and unused dead import `CCNAAutomationCoursePage` from `App.jsx`), keeping repository tree lean and `oxlint` at `0` errors.
- **External Network Reduction:** Removed external `api.dicebear.com` avatar image dependency from `GoogleReviews.jsx` and `<link rel="preconnect" href="https://api.dicebear.com">` from `index.html`.
- **Reduced Motion & Mobile Efficiency:**
  - `SmoothScroll.jsx` bypasses Lenis `requestAnimationFrame` loops automatically when `prefers-reduced-motion: reduce` is active.
  - `CampusLife.jsx`, `CoursesCatalogPage.module.css`, and `InfoPageTemplate.module.css` honor `@media (prefers-reduced-motion: reduce)` cleanly without `transition: all` broad paints.

---

## 3. Caching & Delivery Headers (`vercel.json`)

- `/robots.txt`: `Content-Type: text/plain; charset=utf-8`, `Cache-Control: public, max-age=3600`
- `/sitemap.xml`: `Content-Type: application/xml; charset=utf-8`, `Cache-Control: public, max-age=3600`
- Security headers applied globally across `/(.*)`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
