# Performance & Accessibility Report

**Build Tooling:** Vite `v8.3.5` (Rolldown) + React `19.3.1`  
**Post-Final-Edit Build:** `BUILD_EXIT: 0` (`161` SSG pages emitted in `157.48s`)

---

## 1. Client Bundle & Asset Measurements (`dist/assets/`)

Total emitted asset files: **`142`** (`verify_dist_assets_and_redirects.mjs`).

### Top JavaScript Chunks (Raw)
| Chunk File | Size (Raw) | Delivery Role |
|---|---|---|
| `data-courses-DGirSjYe.js` | `398.21 kB` | Lazy course catalog dataset (only on course/catalog routes) |
| `GeoLandingPage-DtNrm_Dl.js` | `285.93 kB` | Lazy geo landing chunk (only on the 19 geo routes) |
| `index-mn63O_ng.js` | **`259.86 kB`** (`67.27 kB` gzip) | Core application entry shell |
| `vendor-react-Bo0P_H38.js` | `206.09 kB` | Shared React / ReactDOM / Router chunk |
| `SuccessStoriesPage-CX8VNch4.js` | `177.29 kB` | Lazy route chunk |
| `AWSCertificationCostBlog-D53vyVIo.js` | `122.22 kB` | Lazy article route chunk |
| `data-blog-manifest-DlaDgw80.js` | `89.57 kB` | Blog index manifest |
| `CourseCurriculum-CY0lzP5w.js` | `77.47 kB` | Lazy curriculum accordion chunk |
| `AboutPage-B7W5xCcn.js` | `67.24 kB` | Lazy About page chunk |
| `CCNACoursePage-BYUMnXbv.js` | `66.01 kB` | Lazy CCNA Master route chunk |

### Top CSS Chunks (Raw)
- `index-9fmuth3B.css`: `161.23 kB` (`30.55 kB` gzip)
- `CourseCurriculum-Bw6d9CWC.css`: `116.35 kB`
- `AWSCertificationCostBlog-DrjRpfH6.css`: `68.11 kB`

---

## 2. Headless Edge Web Vitals (Measured Locally Against `dist/` Static Server at `1440px`)

| Route | `FCP` | `LCP` | `CLS` | `DCL` | Transfer Size | Requests |
|---|---|---|---|---|---|---|
| `/` | `728 ms` | `null` *(not emitted in observer window)* | `0` | `469 ms` | `2684 KB` | `109` |
| `/courses/ccna-training/` | `828 ms` | `1816 ms` | `0` | `351 ms` | `2322 KB` | `102` |
| `/aws-training-course-pune/` | `552 ms` | `1480 ms` | `0` | `265 ms` | `2560 KB` | `109` |
| `/blog/aws-certification-cost/` | `936 ms` | `2476 ms` | `0` | `204 ms` | `2314 KB` | `64` |
| `/corporate-training/` | `224 ms` | `688 ms` | `0` | `206 ms` | `1766 KB` | `35` |

> **Note:** Local metrics reflect uncompressed HTTP `127.0.0.1` Node static serving; CDN compression (Brotli/Gzip) on Vercel reduces wire JS/CSS payload further (e.g., `index-mn63O_ng.js`: `67.27 kB` gzipped; `index-9fmuth3B.css`: `30.55 kB` gzipped).

---

## 3. Accessibility & Error Boundary Improvements

- **Zero CLS Across All 5 Measured Core Routes:** `cls: 0` across all sampled pages (`edge_post_fix_qa.json`).
- **Missing Image `alt` Count:** `0` across all `90` route/viewport checks (`imgsMissingAlt: 0`).
- **Duplicate Decorative Links & Headings Fixed:**
  - `EditorialJournalSection.jsx`: Added `aria-hidden="true"` alongside `tabIndex={-1}` on duplicate thumbnail links so screen readers skip redundant links.
  - `Footer.jsx`: Replaced skipped footer `<h4>`/`<h5>` levels with semantic `<h2>`/`<h3>` and added `aria-label="I-Medita Home"` on brand `<Link>`.
  - `global.css`: Global `:focus-visible` indicator and `@media (prefers-reduced-motion: reduce)` handling (`mqMatches: true`, `scrollBehavior: "auto"`, `h1Visible: true` verified in Edge CDP).
- **Resilient Runtime Recovery (`src/App.jsx`):** Added `AppErrorBoundary` to render user-friendly recovery UI instead of blank white screens if a runtime error occurs.
- **Observed Minor Non-Blocking Accessibility Note:** In Edge CDP reduced-motion telemetry (`edge_post_fix_qa.json`), decorative hero orbit layer `.hero-orbit-outer` still reported CSS `animationDuration: "60s"` under `prefers-reduced-motion: reduce` (recorded in `REMAINING_ISSUES.md` as P3); `SmoothScroll.jsx` cleanly disables Lenis RAF scrolling and `global.css` sets `scroll-behavior: auto`.
