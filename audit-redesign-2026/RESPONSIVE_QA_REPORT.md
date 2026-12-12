# Responsive & Functional QA Report

**Test Runner:** Microsoft Edge Headless (`scratch/edge_responsive_qa.cjs`) + Node Strict Static Hosting & Link Suite (`scratch/stage5_node_qa.cjs`)  
**Matrix Tested:** `11` representative routes &times; `9` viewport widths (`320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`) = **`99` layout checks**

---

## 1. Multi-Viewport Layout & Asset Verification Matrix

| Metric / Check | Scope | Result |
|---|---|---|
| Total Viewport Layout Checks | `11` routes &times; `9` widths (`320px–1920px`) | **`99 / 99` passed** |
| Horizontal Overflow (`scrollWidth > innerWidth`) | All `99` checks | **`0` overflows** |
| Rendered `<h1>` Check | All `99` checks | **`0` missing H1s** |
| Broken Visible Images (`naturalWidth === 0`) | All `99` checks | **`0` broken images** |
| Runtime JavaScript Exceptions | All `11` routes & transitions | **`0` exceptions** |
| Enquiry Form Validation (Fail-Closed) | `/corporate-training/` aside `<form>` | **PASS** — Empty submit blocked client-side with accessible `role="alert"` (`"Please enter your full name (minimum 2 characters)."`); `submitEnquiry()` never fakes CRM persistence on network/5xx errors |
| HTTP `404` Response Verification | `/nonexistent-page-404-qa/` | **HTTP `404`** serving `dist/404.html` (`X-Robots-Tag: noindex, nofollow`) |

---

## 2. Issues Caught During QA & Resolved Before Final Build

1. **Trainer Mini-Card Image & Profile Path Mismatch (`InfoPageTemplate.tsx`):**
   - **Caught:** Edge QA reported `brokenImgs` on `/corporate-training/` because initial implementation referenced `trainer.image`, `trainer.slug`, and `trainer.certificationsText`, whereas `src/data/trainersData.js` exposes `trainer.imageUrl`, `trainer.id`, and `trainer.credentials`.
   - **Fixed:** Updated `InfoPageTemplate.tsx` to `trainer.imageUrl`, `/trainers/${trainer.id}/`, and `trainer.credentials`; re-tested across all `99` viewport checks &rarr; **`EDGE_QA_BROKEN_IMGS: 0`**.
2. **Search Label Overlap at Mobile Width (`CoursesCatalogPage.tsx` / `CoursesCatalogPage.module.css`):**
   - **Caught:** Visual inspection of `scratch/qa_courses_390.png` showed `<label className="sr-only">` rendered visibly above the `.searchInput` icon because `sr-only` was not defined in global CSS.
   - **Fixed:** Added scoped `.srOnly` helper rules in both `CoursesCatalogPage.module.css` and `InfoPageTemplate.module.css` and updated TSX usages cleanly; visually re-verified in `scratch/qa_courses_390.png` with zero text/icon collision.
3. **Fortinet Category Hero Visual (`src/data/categories/fortinet.ts`):**
   - **Caught:** Visual inspection at `768px` showed external raster image framing mismatched the dark schematic hero aesthetic used across sibling security categories.
   - **Fixed:** Switched `fortinetCategory.heroImage` to local verified `/assets/courses/fortinet-nse.svg` and visually confirmed on `scratch/qa_fortinet_cat_768.png`.
4. **Pre-render Shell Leakage & Duplicate Meta Tags (`scripts/prerender-ssr.mjs`):**
   - **Caught:** Initial `stage5_node_qa.cjs` flagged `CANONICAL_MISMATCH` when re-running without a pristine backed-up shell (`dist/index.html` had already been overwritten by route `/`).
   - **Fixed:** Saved pristine Vite output to `dist-ssr/shell.html` and added a strict check ensuring `<div id="root"></div>` exists before injection, plus cleaned up `dist-ssr/` at completion &rarr; **`STATIC_FAILURES: 0`** across all `160` routes + `404.html`.

---

## 3. Routes Inspected Visually & Programmatically

- `/` (Home), `/courses/` (All 23 Courses Catalog), `/courses/ccna-training/`, `/course-category/fortinet-certifications/`, `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`, `/corporate-training/`, `/visa-help-desk/`, `/frequently-asked-questions/`, `/sitemap/`, `/aws-training-course-pune/`, `/nonexistent-page-404-qa/`.
- Visually inspected PNG renders: `scratch/qa_home_1440.png`, `scratch/qa_courses_1440.png`, `scratch/qa_courses_390.png`, `scratch/qa_corporate_1440.png`, `scratch/qa_corporate_390.png`, `scratch/qa_fortinet_cat_768.png`, `scratch/qa_fortinet_voucher_1440.png`, `scratch/qa_404_1440.png`.
