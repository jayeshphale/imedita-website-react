# Master Implementation Roadmap (Controlled Stages 3 → 6)

**Status:** Stage 1 & Stage 2 Complete -> Entering Stage 3 Foundation  
**Safety Policy:** Git checkpoint committed (`git checkpoint` before dead-code pruning / SSG changes); zero unverified claims; zero production DNS/WP mutations.

---

## Stage 3: Foundation, Safety & Design System Consolidation
1. **Git Safety Checkpoint:** Commit current verified working changes (`CinematicLabShowcase` + Ponytail/Hallmark UI fixes + Stage 2 discovery reports) cleanly before structural refactoring.
2. **Design System & Hallmark Floor Sweep:**
   - Unify focus rings (`RelatedPrograms.module.css`, `TrainersSection.module.css` `FAIL:15`), resolve nested-card pattern in mega-menus (`FAIL:4`), remove `<em>` inside display headings (`SuccessStoriesHero`, `FinalSuccessCTA` `FAIL:38i`), add `tabular-nums` (`WhyChooseUs`, `AWSCertificationCostBlog` `WARN:F6`), replace `api.dicebear.com` avatars in `GoogleReviews.jsx` + `index.html` (`FAIL:F9`).
3. **Security & Link Hygiene Baseline:**
   - Add `vercel.json` HTTP security headers (`nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `COOP`).
   - Add `sandbox` + `referrerPolicy` on `<iframe>` embeds; add `noopener noreferrer` on all `_blank` anchors.
   - Add `AbortController` 10s upstream fetch timeout in `api/enquiry.js`.
   - Fix dead WP `cisco-asa` / `cisco-firepower` URLs in `coursesData.js` and external `www.imedita.com/blog/` hrefs in `src/data/categories/*.ts`.
4. **Dead Code Pruning (`78` Verified Unreachable Files):**
   - Clean `App.jsx` dead `CCNAAutomationCoursePage` import and delete the verified `78` dead files after checking zero references repo-wide, then verify build + `oxlint`.
5. **SEO Consistency & `<NotFoundPage />`:**
   - Migrate remaining 4 templates (`CourseDetailTemplate`, `CourseCategoryTemplate`, `GeoLandingTemplate`, `SuccessStoriesPage`) onto `upsertCanonical()` & `safeJsonLd()`.
   - Create `src/pages/NotFoundPage.jsx` replacing `* -> /` soft-404 redirects cleanly in `App.jsx`, `CoursePage`, `CourseCategoryPage`, `GeoLandingPage`, and `TrainerProfilePage`.
   - Refresh stale `"2025"` copy in `src/data/vouchers/manifest.ts` titles/taglines only.

---

## Stage 4: Full Route Parity Implementation & Build-Time Pre-Rendering
1. **Add Fortinet Category & Fortinet Exam Voucher:**
   - `src/data/categories/fortinet.ts` (`/course-category/fortinet-certifications/`)
   - `src/data/vouchers/fortinet-exam-vouchers.ts` (`/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`)
2. **Implement Remaining 19 Production Utility/Service/Legal/Hub Pages (`InfoPageTemplate` + Data Preserved from Live WP Extraction):**
   - `/courses/` (Course Directory Index — strictly excludes 19 geo campaign pages!)
   - `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`
   - `/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/`
   - `/payment-modes/`, `/myfees/`, `/submit-support-ticket/`, `/visa-help-desk/`, `/accommodation-and-stay/`, `/frequently-asked-questions/`, `/register-for-demo/`
   - `/interview-guides/`, `/resume-samples/`, `/free-courses/`, `/gallery/`, `/sitemap/`
   - Update `public/sitemap.xml` (`160` clean canonical URLs!) & `Footer` / `InternationalMegaMenu` links cleanly to internal React routes.
3. **Implement Bundle Chunk Optimization & Static Pre-rendering (`scripts/prerender.mjs`):**
   - Refine `vite.config.js` `manualChunks` (`index-*.js` well below `350 kB` target!).
   - Build & run `scripts/prerender.mjs` emitting pre-rendered `dist/<route>/index.html` for all `160` canonical routes + `dist/404.html`!
   - Configure `vercel.json` cleanly so static pre-rendered routes serve `200`, legacy redirects serve `301`, and unknown URLs serve `404.html` with true HTTP `404`!

---

## Stage 5: Comprehensive Automated QA & Multi-Viewport Verification
- `npm run build` + `npx oxlint src api` (`0` errors)
- Prerender HTML Audit across all `160` static files: verify `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, JSON-LD, and word count > `150` pre-JS!
- True 404 test against built `dist/` (`vite preview` / local server check).
- Headless Chromium multi-viewport sweep (`320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`) verifying `0px` horizontal overflow, `0` console errors, broken-image checks, internal link integrity (`100%` pass), form validation/fail-closed behavior, and visual PNG screenshot inspection via `read_file`!

---

## Stage 6: Final Reporting & Documentation
Write all 6 final deliverables cleanly inside `audit-redesign-2026/`:
1. `IMPLEMENTATION_COMPLETION_REPORT.md`
2. `SEO_AEO_GEO_REMEDIATION_REPORT.md`
3. `PERFORMANCE_REPORT.md`
4. `RESPONSIVE_QA_REPORT.md`
5. `CONTENT_PRESERVATION_REPORT.md`
6. `REMAINING_ISSUES.md`
