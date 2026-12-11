# Architecture Restructuring Plan (`D:\IMEDITA_WEBSITE_REACT`)

**Goal:** Transform the React SPA into a build-time pre-rendered (SSG) multi-route platform with true HTTP 404 responses, zero dead files, lean code-split bundles, complete live-site route parity, and defense-in-depth HTTP security headers.

---

## 1. Build-Time Static Pre-Rendering (SSG) & True HTTP 404 Architecture

### Chosen Pattern: Vite Build + Headless Chromium / DOM Static Pre-render Pipeline (`scripts/prerender.mjs`)
Why post-build headless Chrome serialization (`dist/` -> `dist/<route>/index.html`) beats invasive React-Router-framework rewrite here:
- Preserves **100%** of existing CSS Modules, `React.lazy` splits, client `BrowserRouter` hydration (`hydrateRoot`/`createRoot`), SVG/JSON-LD injection, and `vercel.json` cleanly without breaking any of the `139+` existing course, geo, blog, voucher, or trainer components.
- Executes a real browser pass over `vite preview` after `vite build` for every canonical route in `public/sitemap.xml` (expanded to **`160+` routes** once missing WP routes are added), captures exact rendered `<head>` (`title`, `description`, `canonical`, `og:*`, JSON-LD) + `<div id="root">...</div>` rendered HTML, and writes static `dist/<route>/index.html`.
- Strips duplicate runtime script tags cleanly and emits **`dist/404.html`** (for a dedicated `<NotFoundPage />` rendered when `path="*"` or invalid course/category/geo/trainer slugs occur!).
- **Vercel Cutover Routing Update (`vercel.json`):** Once verified in build, remove aggressive wildcards on nonexistent URLs by adding `"cleanUrls": true`, `"trailingSlash": true`, and serving `404.html` cleanly (note: keeping explicit `redirects` + static pre-rendered routes allows Vercel to return genuine **HTTP `404`** on unknown paths!). *Note: test `vercel` static routing behavior carefully so valid SPA routes resolve to pre-rendered `<route>/index.html` with `200`, while unknown URLs hit `404.html` with HTTP `404`!*

---

## 2. Target Directory Consolidation (`Ponytail`: Delete Dead Weight Safely)

Audit verified **78 unreachable / duplicate files** in `src/` (0 runtime callers):
1. **Unregister dead `CCNAAutomationCoursePage`:** Remove dead lazy import (`App.jsx:22-24`) + `CCNAAutomationCoursePage.jsx/.module.css` (`2` files).
2. **Prune Dead Prototype & Duplicate Files (`76` files):** Remove unimported files across `src/components/about/` (`30` legacy files — preserving active `AboutPage.jsx`!), `src/components/blogs/` (`8`), unused `editorial-journal/*` (`6`), unused `blog-common/*` (`6`), duplicate component wrappers (`10`), dead `src/data/*.js` (`6`), and dead `src/styles/*.css` (`10`) — **ONLY after verifying zero static imports across the entire repo via `grep`/`oxlint` and keeping Git checkpoint `075782d` intact!**

---

## 3. Route & Template Expansion (Stage 4 Parity Modules)

Add clean, reusable, data-driven templates for the remaining **20–21 missing WP URLs**:
1. **Fortinet Course Category (`1`):** `src/data/categories/fortinet.ts` -> `/course-category/fortinet-certifications/` registered in `src/data/categories/index.ts`.
2. **Fortinet Exam Voucher (`1`):** `src/data/vouchers/fortinet-exam-vouchers.ts` -> `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/` registered in `src/data/vouchers/manifest.ts`.
3. **Reusable `<ResourceHubTemplate />` / `<InfoPageTemplate />` (`19` URLs):**
   - **Master Courses Directory (`/courses/`):** Displays all 23 global courses grouped by 10 categories (strictly excluding 19 geo campaign pages!).
   - **Enterprise & B2B (`/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`):** Preserved original copy + dedicated B2B inquiry flow (`submitEnquiry()`).
   - **Legal & Compliance (`/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/`):** Preserved policy copy with corrected semantic H1s (`Privacy Policy`, `Payment, Late Fees & Refund Policies`, `Terms of Use`).
   - **Support, Payment & International (`/payment-modes/`, `/myfees/`, `/submit-support-ticket/`, `/visa-help-desk/`, `/accommodation-and-stay/`, `/frequently-asked-questions/`, `/register-for-demo/`).**
   - **Resource & Navigation Hubs (`/interview-guides/`, `/resume-samples/`, `/free-courses/`, `/gallery/`, `/sitemap/`).**
   - **`vercel.json` Redirect Rule:** `/events/` -> `/courses/` (or dedicated hub/redirect, plus documented `/events/*` regex plan for cutover).

---

## 4. Performance, SEO & Security Plumbing

- **Bundle Code Splitting (`vite.config.js`):** Split `lenis` + heavy datasets cleanly from `index-*.js` (`736.65 kB` -> target `< 250 kB` initial shell).
- **SEO Helpers Consistency:** Switch `CourseDetailTemplate.tsx`, `CourseCategoryTemplate.tsx`, `GeoLandingTemplate.tsx`, and `SuccessStoriesPage.tsx` onto `upsertCanonical()` & `safeJsonLd()`. Add `BreadcrumbList` + `CollectionPage` JSON-LD to `SuccessStoriesPage.tsx` and update `EditorialJournal` / `Footer` / `coursesData` / `categories` internal links.
- **Security Hardening (`vercel.json`, `api/enquiry.js`, Components):**
  - Add response headers in `vercel.json`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
  - Add `sandbox` + `referrerPolicy` on embeds (`ContactCampusShowcase.jsx`, `VideoModal.tsx`), `rel="noopener noreferrer"` on external `_blank` links, `AbortController` 10s timeouts on upstream CRM fetches in `api/enquiry.js`, and replace `api.dicebear.com` avatar URLs in `GoogleReviews.jsx` + `index.html` cleanly.
