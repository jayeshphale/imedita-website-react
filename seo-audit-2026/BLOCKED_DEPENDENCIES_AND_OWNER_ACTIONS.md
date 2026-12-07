# Blocked Dependencies & Owner Actions Required

**Project:** I-Medita SEO / AEO / GEO Remediation (`D:\IMEDITA_WEBSITE_REACT` vs `https://www.imedita.com/`)  
**Last Updated:** 2026-12-05

---

## 1. Blocked External Credentials & Telemetry (`BLOCKED`)

| Item | Why It Is Blocked | Impact | Exact Action Needed From Owner / Team |
|---|---|---|---|
| **HubSpot / CRM API Credentials** (`HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`, `HUBSPOT_ACCESS_TOKEN`, or `ENQUIRY_WEBHOOK_URL`) | No production CRM secrets exist in repository or local `.env`. `/api/enquiry` intentionally fails closed (`503 CRM_NOT_CONFIGURED`) and forms display explicit manual WhatsApp/Email/Phone dispatch instead of faking lead capture. | Forms cannot save leads directly into CRM on staging or post-launch until configured. | Supply HubSpot Portal ID & Form GUID (or CRM webhook URL + secret) in Vercel Environment Variables (`HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`, etc.) matching `.env.example`, then re-verify `POST /api/enquiry` returns `200 persisted: true`. |
| **Google Search Console (GSC), GA4, & CrUX Access** | Private analytics properties are inaccessible from repo/public crawl (`DATA ACCESS REQUIRED`). | Cannot measure organic clicks/impressions, conversion funnel drop-off, or real-user mobile `INP` / `LCP` percentiles. | Grant Search Console + GA4 access or export top query/page metrics and enhanced conversion funnel metrics post-deployment. |
| **Vercel Header Verification on Live Deploy** | `vercel.json` preview-only `X-Robots-Tag: noindex, nofollow` & `/robots.txt` rules were implemented locally but **not pushed/deployed** (per explicit approval rule). | Live preview `imedita-website-react.vercel.app` still runs previous deployment until approved push/deploy. | Approve Git commit/push/Vercel preview deploy, then verify `curl -I https://imedita-website-react.vercel.app/` returns `x-robots-tag: noindex, nofollow` and `curl -I https://imedita-website-react.vercel.app/robots.txt` returns `200 text/plain`. |

---

## 2. Live WordPress Production Fixes (`NEEDS HUMAN APPROVAL` — Out of Repo Scope)

These high-priority SEO fixes on **live `https://www.imedita.com/`** could not be edited from the React repo by safety rule:
1. **Homepage (`www.imedita.com/`):** Add primary `<h1>` heading (`h1Count=0` today), replace `8`-char `"CCNA R&S"` meta description with ~150-char multi-domain description, and emit `EducationalOrganization` schema.
2. **WordPress Sitemap & Event Index Bloat:** Disable/clean `event-sitemap1.xml` + `event-sitemap2.xml` (`275` duplicate recurring batches), `astra-advanced-hook-sitemap.xml`, `testimonials-sitemap.xml` (`404`), `/author/imedita/`, `/uncategorized/`, and deduplicate `fortinet-certifications` in `page-sitemap.xml`.
3. **WordPress `404`s & Broken Footer/Body Links:** Set server `301`s for `/courses/cisco-asa-firewall-training/`, `/courses/cisco-firepower-training/`, and `/testimonials/`.
4. **WordPress Category Titles (`10` pages):** Replace `8–19` character category titles (`"Fortinet »"`, etc.) with full 50–60c SEO titles and 145–155c descriptions.
5. **WordPress Trainer Duplicate H1s (`11` profiles):** Remove theme's `"Trainer -"` H1 so each instructor profile has 1 clean `<h1>`.
6. **WordPress Legal Page H1 Typos & Missing H1s (`10` utility pages):** Fix `"Policy Privacy"` -> `"Privacy Policy"`, `"payment, Late Fees..."` -> `"Payment, Late Fees..."`, update `2025` voucher pages to `2026`, and add H1s to `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/accommodation-and-stay/`.

---

## 3. Remaining Production Cutover Blockers (React Architecture & Content Parity)

Before ever switching `www.imedita.com` DNS to Vercel React:
1. **Execute SSR / SSG Pre-Rendering (`SSR_SSG_AND_404_ARCHITECTURE_PLAN.md`):** Build static HTML / SSR routes for `68+` pages so raw HTML returns full copy/H1s/canonicals without JS, reduce main JS chunk from `722 KB`, replace `<Route path="*" element={<Navigate to="/" replace />} />` with a real `<NotFoundPage />` returning **HTTP `404`**, and delete the SPA catch-all rewrite.
2. **Migrate Missing Production Content (`URL_MIGRATION_AND_PARITY_MATRIX.md`):**
   - `41` unmigrated Blog URLs (`/blog/` + `40` Q&A/cost/resume guides)
   - `31` unmigrated Exam Voucher hubs & pages (`/vouchers/`, `/voucher/*`)
   - `1` missing Category (`/course-category/fortinet-certifications/`)
   - `19` B2B / Policy / International / Service utility URLs (`/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/visa-help-desk/`, `/accommodation-and-stay/`, `/payment-modes/`, `/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/`, `/interview-guides/`, `/resume-samples/`, `/free-courses/`, `/courses/`, `/myfees/`, etc.)
3. **Full `301` Rule Deployment:** Add topic-matched `/events/*` `301` consolidation rules to `vercel.json` once cutover parity is achieved.
4. **Geo Doorway Enrichment (`Phase 4` Copywriting):** Enrich the `8` `city-online` geo landing pages (`Chennai`, `Delhi`, `Bangalore`, `Hyderabad`) with region-specific IT corridor context, verified city Pearson VUE centers, and alumni outcomes.
