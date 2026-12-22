# Documentation Accuracy & Verification Report

**Audit & Verification Date:** December 21, 2026  
**Scope:** Cross-verification of all guides in `docs/handbook/` against the actual source files in `D:\IMEDITA_WEBSITE_REACT`, `https://imedita-website-react.vercel.app/`, and live Google Sheet `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ`.

---

| Documented Fact / Claim | Status | Verification Evidence |
|---|---|---|
| Package versions (`react` `19.3.1`, `vite` `8.3.5`, `papaparse` `5.7.2`, `vercel` `65.14.0`, `oxlint` `1.89.0`) | **Verified** | Read directly from `package.json` |
| All `package.json` scripts (`dev`, `build`, `prerender`, `build:ssg`, `lint`, `preview`) | **Verified** | Executed `tsc`, `lint`, `build` cleanly (`exit 0`) |
| Exact `160` indexed URLs in `public/sitemap.xml` + `404.html` = `161` SSG pages | **Verified** | Counted via Python parser on `sitemap.xml` + `npm run build` output (`SSG_SSR_COMPLETE: 161 pages`) |
| Exact 23 global course slugs & 19 geo/bootcamp slugs match `src/App.jsx`, `src/routeRegistry.js`, `src/data/courses/`, `Courses_Master` | **Verified** | Cross-checked across code and workbook |
| `src/services/batchFeedService.ts`, `BatchSchedule.tsx`, `BatchesSection.jsx`, `CourseDetailTemplate.tsx`, `CCNACoursePage.jsx` behavior & symbols | **Verified** | Direct source reads + Playwright live verification |
| `vercel.json` security headers, `44` redirects, and `connect-src` CSP allowing `https://docs.google.com` | **Verified** | Direct read + live HTTP header inspection on `https://imedita-website-react.vercel.app/` |
| All environment variable names (`VITE_BATCH_FEED_URL`, `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`, `HUBSPOT_ACCESS_TOKEN`, `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET`) | **Verified** | Read from `.env.example` & `api/enquiry.js` |
| Live Google Sheets batch table populated with **42 live upcoming batches** across Homepage tabs (`Enterprise (26)`, `Security (14)`, `Cloud (2)`) | **Verified** | Observed live in Chromium on `http://localhost:5173/` (`task-4327`, `03:29 PM IST`) |
| Authentic screenshots (`docs/handbook/assets/screenshots/*.png`) & architecture PNGs (`assets/diagrams/*.png`) | **Verified** | Captured directly from running Playwright Chromium instances (empty & error states clearly labeled as controlled state captures) |
| Live 5-minute wall-clock auto-refresh & live HubSpot lead creation POST | **Not Verified (Runtime)** | Timer constant (`300_000ms`) & `/api/enquiry` logic inspected in code; avoided artificial 5-min sleep & fake production CRM leads |
| Standalone Google Sheets `/pub?output=csv` Publish-to-Web link | **Requires Admin Action** | Site currently uses verified `gviz/tq?tqx=out:csv&sheet=Website_Export` (with sheet view access); switching to Publish-to-Web CSV requires owner setting `VITE_BATCH_FEED_URL` in Vercel |
| Workbook `Instructions` tab legacy wording & `Dashboard` `B001` placeholder URL | **Requires Admin Action** | Observed in read-only audit of workbook; left untouched per rules |

