# Remediation Changelog (Phase 0 + Safe React Repository Fixes)

**Repository:** `D:\IMEDITA_WEBSITE_REACT`  
**Date:** 2026-12-05  
**Scope:** Repository-safe SEO, AEO, GEO, internal linking, domain accuracy, schema/canonical, and honest CRM lead-capture fixes. Zero live WordPress, DNS, CloudFront, or production Vercel settings were modified, and no Git push/deploy was performed.

---

## Summary of Code & Configuration Changes

| File | Stage | Change Summary |
|---|---|---|
| `public/robots.txt` | Stage 2.2 | Created explicit `robots.txt` (`User-agent: *`, `Allow: /`, `Disallow: /api/`, `Sitemap: https://www.imedita.com/sitemap.xml`) so `/robots.txt` serves `200 text/plain`. |
| `vercel.json` | Stage 2.1, 2.2, 2.5 | Added conditional host header rule (`has: [{ type: "host", value: ".*\\.vercel\\.app" }]`) setting `X-Robots-Tag: noindex, nofollow` on preview hosts only (`www.imedita.com` unaffected); added `Content-Type` headers for `/robots.txt` and `/sitemap.xml`; added `17` permanent `301` redirects (`11` legacy WP trainer slugs -> canonical `/trainers/<id>/`, `2` broken WP 404 courses -> `/courses/ccnp-security-training/`, `/testimonials/` -> `/success-stories/`); excluded `/api/`, `/robots.txt`, `/sitemap.xml`, `/assets/`, and static extensions from the SPA rewrite fallback. |
| `src/data/footerData.js` & `src/components/footer/Footer.jsx` | Stage 2.3 | Consolidated `Footer.jsx` onto `footerData.js` as a single source of truth; replaced broken `404` URLs (`/courses/cisco-asa-firewall-training/`, `/courses/cisco-firepower-training/`) with live `/courses/ccnp-security-training/` and `/courses/cisco-ise-training/`; replaced stale external paths (`/terms-of-use/`, `/payment/`, `/support/`, `/free-resources/`, `/industrial-visit-pune/`) with verified live WordPress paths (`/terms-and-policies/`, `/payment-modes/`, `/submit-support-ticket/`, `/interview-guides/`, `/resume-samples/`, `/vouchers/`, `/industrial-visit/`); converted migrated routes (`about-us`, `contact`, `success-stories`, `trainers`, `courses/*`, `/blog/aws-certification-cost/`) to internal React `<Link>` paths; eliminated non-www `https://imedita.com/...` URLs. |
| `src/data/vouchersMenuData.js` | Stage 2.3 | Replaced `29` inert `#...` hash links with verified live `https://www.imedita.com/voucher/...` / `/vouchers/...` URLs until React voucher pages are built; updated stale `2025` CompTIA year references to `2026`. |
| `src/data/internationalMenuData.js` | Stage 2.3 | Replaced `4` inert `#...` hash links (`#visa-help-desk`, `#accommodation`, `#international-faqs`, `#payment-modes`) with verified live `https://www.imedita.com/...` URLs (`/visa-help-desk/`, `/accommodation-and-stay/`, `/frequently-asked-questions/`, `/payment-modes/`). |
| `src/components/editorial-journal/editorialJournalData.js` | Stage 2.3 | Replaced `5` non-existent WordPress blog URLs and `2` non-www URLs with verified live `https://www.imedita.com/blog/...` or internal `/courses/...` routes; fixed `Surendra Singh` credential label from `Triple CCIE #52981` to `CCIE EI #60346` matching `trainersData.js`. |
| `src/utils/seoHelpers.ts` | Stage 2.4, 6 | Added shared `SITE_ORIGIN`, `normalizeCanonicalUrl`, deduplicating `upsertMeta`/`upsertCanonical` (preventing duplicate `<head>` tags during SPA navigation), and `buildBreadcrumbListSchema` helpers alongside `safeJsonLd` and `trackLandingEvent`. |
| `index.html` | Stage 2.4, 6 | Refined default meta description fallback to state `"dedicated placement assistance"` rather than blanket guarantee wording across non-JG routes. |
| `src/pages/HomePage.jsx` | Stage 2.4, 6 | Added `useEffect` setting Homepage title, meta description, OpenGraph URL/metadata, `<link rel="canonical" href="https://www.imedita.com/" />`, and root `EducationalOrganization` + `WebSite` JSON-LD using `safeJsonLd`. |
| `src/pages/AboutPage.jsx` | Stage 2.4, 6 | Added self-referencing `<link rel="canonical" href="https://www.imedita.com/about-us/" />`, `og:url`, `BreadcrumbList` JSON-LD, and `safeJsonLd`. |
| `src/pages/ContactPage.jsx` | Stage 2.4, 6 | Added self-referencing `<link rel="canonical" href="https://www.imedita.com/contact/" />`, `og:url`, `BreadcrumbList` JSON-LD, `safeJsonLd`, and aligned hero review card to `4.8/5 Google Rating (2,000+ Verified Reviews)` + `Placement Support`. |
| `src/pages/TrainerProfilePage.jsx` | Stage 2.4, 2.5, 6 | Added dynamic `<link rel="canonical">` for `/trainers/` directory and all `11` `/trainers/<id>/` profiles; normalized legacy WP credential slugs via `navigate('/trainers/' + trainer.id + '/', { replace: true })`; added directory `ItemList` schema, `BreadcrumbList` schema, `knowsAbout` on `Person`, and `safeJsonLd`. |
| `public/sitemap.xml` | Stage 2.5 | Added all `11` canonical `/trainers/<id>/` profile URLs (`57` -> `68` sitemap `<loc>` entries). |
| `src/utils/domainContentHelpers.ts` & `src/utils/geoDomainHelpers.ts` | Stage 2.6 | Extracted domain-aware comparison & career roadmap helpers (`aws-cloud`, `cyber-ceh`, `firewall-security`, `f5-adc`, `net-automation`, `job-guarantee`, `ccnp-ccie`, `ccna`) into `domainContentHelpers.ts`; refactored `geoDomainHelpers.ts` to delegate cleanly with zero code duplication; standardized comparison rating header (`4.8/5 Google Rated...`). |
| `src/components/courses/CourseDetailTemplate.tsx` | Stage 2.6, 4, 6 | Wired `buildDomainComparisonConfig` and `buildDomainCareerSteps` (`hideSalaryMetrics={true}`) eliminating hardcoded CCNA (`2611XM`, `CCNA 200-301`, `₹2.5 – 4.5`) text across all `22` non-CCNA courses; added dynamic `BreadcrumbList` JSON-LD linking category breadcrumb to matching `/course-category/.../` route; wrapped schemas in `safeJsonLd`; wired `submitEnquiry` client helper. |
| `.env.example`, `api/enquiry.js`, `src/utils/enquiryClient.ts` | Stage 4 | Added serverless `POST /api/enquiry` scaffold supporting `HUBSPOT_PORTAL_ID` + `HUBSPOT_FORM_GUID` (+ optional `HUBSPOT_ACCESS_TOKEN` / `ENQUIRY_WEBHOOK_URL`), strict validation/sanitization, sliding-window IP rate limit (`429 RATE_LIMITED`), and fail-closed `HTTP 503 (CRM_NOT_CONFIGURED)` when unconfigured; created client `submitEnquiry` helper with WhatsApp/Email fallback links. |
| `src/pages/CCNACoursePage.jsx`, `src/components/landing-pages/GeoLandingTemplate.tsx`, `src/components/contact/ContactFormSection.jsx`, `src/components/demo/DemoRequestSection.jsx`, `src/components/navigation/DemoBookingModal.jsx` | Stage 4, 6 | Wired `submitEnquiry` across all active lead forms; replaced fake local-only states (`"Demo Session Reserved!"`, `"Inquiry Sent Successfully!"`, `"Demo Request Submitted!"`, `"Confirmed"`) when unpersisted with `"CRM Not Connected — Send Manually"` and pre-filled WhatsApp / Email / Phone dispatch options; harmonized review badges to `4.8/5` (`2,000+ Google Reviews`); migrated `CCNACoursePage.jsx` metadata/canonical to deduplicating `useEffect` (`upsertMeta` + `upsertCanonical`), aligned breadcrumbs & `safeJsonLd`. |

---

## Audit Report & Architecture Plans Created (`seo-audit-2026/`)

- `seo-audit-2026/REMEDIATION_VERIFICATION_MATRIX.md`
- `seo-audit-2026/SSR_SSG_AND_404_ARCHITECTURE_PLAN.md`
- `seo-audit-2026/URL_MIGRATION_AND_PARITY_MATRIX.md`
- `seo-audit-2026/REMEDIATION_CHANGELOG.md`
- `seo-audit-2026/REMEDIATION_QA_REPORT.md`
- `seo-audit-2026/BLOCKED_DEPENDENCIES_AND_OWNER_ACTIONS.md`
