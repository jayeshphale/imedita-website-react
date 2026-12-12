# Remaining Issues, External Dependencies & Deployment Notes

**Repository State:** All repository-scoped Stage 3–5 remediations are implemented and verified cleanly (`oxlint`: `0` errors, `160/160` SSG routes + `404.html` verified). The items below are either **external infrastructure/CRM dependencies (`BLOCKED` from local repo)** or **low-priority non-blocking cleanups (`P2`/`P3`)**.

---

## 1. Deployment & Infrastructure Actions (Require Owner / Dashboard Access)

1. **Vercel Build Environment Compatibility (`IMPORTANT — VERIFY BEFORE PUSHING TO VERCEL`):**
   - **Observation:** `npm run build` now executes `vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender-ssr.mjs`. Because `prerender-ssr.mjs` runs cleanly in **pure Node.js** (`react-dom/static` `prerenderToNodeStream`) with **zero Chrome/Chromium binary dependency**, it is compatible with Vercel's standard Linux build container (`dist/` emits all `160` directories + `404.html`).
   - **Action Needed Before Production Cutover:** Run a staging Vercel preview build (`vercel deploy` / preview branch) and confirm Vercel build timeout (`~4 min` prerender duration on Windows; benchmark on Vercel build container) completes comfortably within Vercel's `45m` build limit and serves HTTP `200` on static directories and HTTP `404` on unknown paths.
2. **WordPress Production DNS / CloudFront Cutover:**
   - Strictly untouched per safety rules. `www.imedita.com` continues serving WordPress untouched until explicit owner approval for production migration.
3. **CRM Backend Credentials Verification (`api/enquiry.js`):**
   - `api/enquiry.js` is hardened with input sanitization, origin checking, `10s` `AbortSignal.timeout`, and fail-closed HTTP `503` when HubSpot/webhook environment variables (`HUBSPOT_ACCESS_TOKEN` or `ENQUIRY_WEBHOOK_URL`) are absent. Live lead submission testing requires configured Vercel environment variables in the staging/production dashboard.
4. **Google Search Console & Analytics Verification:**
   - Upon future cutover to React, submit updated `https://www.imedita.com/sitemap.xml` (`160` canonical URLs) in Google Search Console and verify GA4 / GTM tracking tags if desired in production environment.

---

## 2. Non-Blocking Code & Dependency Notes (`P2` / `P3`)

1. **`oxlint` Pre-Existing Warnings (`85` warnings, `0` errors):**
   - Existing codebase components (`CCNAFaqSection.jsx`, `HeroSlider.jsx`, `TrainersSection.jsx`, `useCountUp.js`, `PageHero.jsx`, `api/enquiry.js`) contain `85` non-blocking lint warnings (`no-unused-vars`, `react/set-state-in-effect`, `only-export-components`, `no-control-regex`). Left untouched outside modified files to avoid unnecessary churn before sign-off.
2. **`devDependencies` Advisories (`npm audit`):**
   - Stage 1 identified `39` dev-only npm advisories concentrated in `vercel ^65.14.0` CLI tooling with `0` runtime `dependencies` vulnerabilities shipped in the browser bundle. Upgrading `vercel` CLI cleanly is safe as a maintenance task.
3. **Individual Large Data Chunks (`data-courses`: `398.21 kB`, `GeoLandingPage`: `285.93 kB`):**
   - Already cleanly split out of the `269.57 kB` entry chunk so homepage visitors never download them. Further splitting individual course files via dynamic `import()` lookup (similar to `ARTICLE_LOADERS` / `VOUCHER_LOADERS`) can reduce per-course chunk download size later if desired (`P3`).
4. **Live Visual Review of All `160` Pre-Rendered URLs After Real CDN Unblocking:**
   - Edge QA (`99/99` checks across `320px–1920px`) passed cleanly across `11` representative pages including external AWS S3 / CloudFront images (`EDGE_QA_BROKEN_IMGS: 0`), while keeping live production WordPress untouched. A final full-domain spot check on Vercel preview after deployment is recommended before switching production DNS.
