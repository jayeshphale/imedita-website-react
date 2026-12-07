# SSR / SSG & True HTTP 404 Architecture Plan

**Target Repository:** `D:\IMEDITA_WEBSITE_REACT` (React `19.3.1`, React Router `7.18.5`, Vite `8.3.5`, Vercel Hosting)  
**Document Purpose:** Phase 3 Architectural Specification (Design & Cutover Blueprint — **Not Executed Yet in Phase 0**)  
**Date:** 2026-12-05

---

## 1. Current State Problem Statement

1. **Pure Client-Side Rendering (CSR) Only:**
   - Every route currently compiles down to a single shell `index.html` whose initial raw HTML body contains `0` course/marketing words, `0` `<h1>` elements, and the generic homepage `<title>` / `<meta name="description">`.
   - Search crawlers delaying JS execution and non-JS AI retrieval agents (e.g., `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, social link scrapers) receive empty shells and incorrect OpenGraph tags on inner routes (`/courses/*`, `/course-category/*`, `/trainers/*`, geo pages).
2. **Soft-404 & Wildcard Redirect Anti-Pattern (`src/App.jsx` & `vercel.json`):**
   - `vercel.json` historically caught `/(.*)` -> `/index.html` (`HTTP 200 OK`).
   - `src/App.jsx` resolves unmatched paths via `<Route path="*" element={<Navigate to="/" replace />} />`, causing nonexistent URLs (`/nonexistent-xyz/`) to return HTTP `200 OK` followed by client-side homepage redirect (Google Search Console **Soft-404** defect).
3. **Oversized Initial JS Chunk (`713.71 KB` uncompressed):**
   - Baseline `vite build` produces `dist/assets/index-p0shI0Vb.js` (`713.71 KB`, `190.22 KB` gzip), contributing to slower First Contentful Paint / Largest Contentful Paint on Desktop (`3.95s` baseline on `/`) and mobile 4G networks.

---

## 2. Recommended Target Rendering Strategy

### Option A (Recommended): Build-Time Static Site Generation (Vite SSG / Prerendering) + Serverless CRM API
Best fit for `D:\IMEDITA_WEBSITE_REACT` because `99%` of pages (homepage, courses, categories, geo pages, trainers, policy pages, blog articles) are deterministic TypeScript/JS content files that do not vary per visitor session.

**Implementation Architecture:**
1. **Prerender Every Canonical Route at Build Time:**
   - Adopt `vite-react-ssg` OR a custom Vite post-build prerender pipeline (using React `renderToString` + React Router `StaticRouter` OR Playwright/Node DOM serialization over `dist/`) to emit an explicit directory index for every canonical URL:
     - `dist/index.html` (`/`)
     - `dist/about-us/index.html`, `dist/contact/index.html`, `dist/success-stories/index.html`, `dist/trainers/index.html`
     - `dist/trainers/<11 ids>/index.html`
     - `dist/course-category/<9-10 slugs>/index.html`
     - `dist/courses/<23 slugs>/index.html`
     - `dist/<19 geo slugs>/index.html`
     - `dist/blog/<all migrated blogs>/index.html`
     - `dist/vouchers/.../index.html` and utility/legal routes
2. **Server-Deterministic `<head>` Metadata Emission (`react-helmet-async` or React 19 Head Extraction):**
   - Replace imperative `useEffect(() => { document.title = ... })` mutations with declarative `<title>`, `<meta name="description">`, `<meta property="og:*">`, `<link rel="canonical">`, and JSON-LD `<script type="application/ld+json">` collected during SSR/SSG serialization and injected cleanly into `<head>` before hydration.
3. **Dynamic Islands & Serverless Edge Boundaries:**
   - Keep interactive calculators (`AWSCostCalculator`), lead forms (`submitEnquiry` -> `POST /api/enquiry`), and sticky scroll handlers hydrated on the client without blocking initial HTML paint.

### Option B (Alternative if Per-Request Dynamic Personalization Is Added): React Router v7 Framework Mode SSR
- Migrate `src/App.jsx` routes to React Router v7 `routes.ts` with Vercel SSR adapter (`@vercel/node` / Fluid Compute).
- Loaders return route metadata + dynamic HTTP status codes (`throw data("Not Found", { status: 404 })`) natively per request.
- Higher infrastructure complexity than Option A unless real-time database inventory (e.g., live CRM seat availability counters) is introduced.

---

## 3. True HTTP `404` & Explicit `301` Architecture (Eliminating `* -> /` Catch-All)

| Layer | Current Phase 0 Behavior | Production Cutover Requirement |
|---|---|---|
| **`src/App.jsx`** | `<Route path="*" element={<Navigate to="/" replace />} />` | Render dedicated `<NotFoundPage />` (`<meta name="robots" content="noindex" />`, HTTP 404 copy, course finder links & Admissions phone CTA). Remove wildcard `/` redirect completely. |
| **`vercel.json` Rewrites** | SPA catch-all rewrite matches valid-looking missing URLs -> `200 /index.html` | With SSG (`dist/<route>/index.html` emitted for every real route), **DELETE the catch-all SPA fallback rewrite**. Configure `trailingSlash: true` and `cleanUrls: true` in `vercel.json` so Vercel filesystem resolves real HTML files with `200 OK` and automatically serves `dist/404.html` with true **HTTP `404 Not Found`** for unknown URLs! |
| **`vercel.json` Redirects** | Already includes `11` WP trainer slug `301`s + `cisco-asa/firepower` + `testimonials` `301`s | Expand with all legacy WP URL redirects and trailing-slash normalization verified in `URL_MIGRATION_AND_PARITY_MATRIX.md` BEFORE deleting catch-all SPA rewrite. |
| **Recurring `/events/*` Policy** | Unmapped | Map repeating `/events/<course>-.../` URLs via regex `301` in `vercel.json` directly to their canonical parent `/courses/<slug>/` (or `410 Gone` for expired one-off seminars). |

### Sample Target Production `vercel.json` (Post-SSG Cutover Only — **Do Not Apply Before SSG Build Ready**)
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "cleanUrls": true,
  "trailingSlash": true,
  "redirects": [
    "...verified 301 migration map..."
  ],
  "headers": [
    {
      "source": "/(.*)",
      "has": [{ "type": "host", "value": ".*\\.vercel\\.app" }],
      "headers": [{ "key": "X-Robots-Tag", "value": "noindex, nofollow" }]
    }
  ]
}
```
*(No catch-all rewrite to `/index.html`: missing files hit Vercel's static `/404.html` with genuine `HTTP 404`!)*

---

## 4. JS Bundle & Core Web Vitals Optimization Plan

| Optimization Target | Current Measurement | Action Required | Target Budget |
|---|---|---|---|
| **Entry JS Chunk** | `index-*.js` = `713.71 KB` (`190.22 KB` gzip) | Configure `vite.config.js` `build.rollupOptions.output.manualChunks` splitting `lucide-react`, `react-router-dom`, `lenis`, and large course datasets so route bundles lazy-load cleanly. | Main entry chunk `< 220 KB` uncompressed (`< 70 KB` gzip) |
| **Inline SVG bloat check** | Check `src/components/about/*` & icon packs | Ensure decorative large SVGs or trainer cutouts load only in route chunks via lazy route components. | Zero unused components in initial Home chunk |
| **Pre-rendered LCP Element** | Desktop Home LCP = `3.95s` baseline (CSR) | Once SSG HTML ships `<h1>` and hero layout immediately in initial HTML + `<link rel="preload" as="image" ... fetchPriority="high">`, Home & Course LCP drops to raw CDN/font speed. | Desktop LCP `< 1.5s`, Mobile 4G LCP `< 2.5s` |
| **CLS Protection** | `0.000` on Courses/Geo, `0.0124` on Home | Preserve fixed aspect ratios (`width`/`height` or CSS aspect-ratio boxes) across hero slider images and marquee logos during SSR->CSR hydration. | CLS `<= 0.05` globally |

---

## 5. Pre-Cutover Verification Gate (Go / No-Go Checklist)

Cutover from live WordPress (`www.imedita.com`) to Vercel React **MUST remain blocked** until ALL of the following pass on preview:
1. `curl -s https://<preview>/<sample-course>/` (no JS) returns HTTP `200`, route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, main body copy (`> 800 words`), and valid JSON-LD.
2. `curl -I https://<preview>/this-url-does-not-exist-404/` returns HTTP **`404`** (NOT `200`, NOT `301 -> /`).
3. `curl -I https://<preview>/robots.txt` returns HTTP `200` with `Content-Type: text/plain`.
4. Staging host (`*.vercel.app`) continues returning `X-Robots-Tag: noindex, nofollow`, while custom production host (`www.imedita.com`) omits `X-Robots-Tag: noindex`.
5. Zero P0 content parity losses (all `41` blogs, `29` voucher pages, `Fortinet` category, and `16` utility/B2B/legal routes either live in React OR cleanly reverse-proxied during staged cutover).
