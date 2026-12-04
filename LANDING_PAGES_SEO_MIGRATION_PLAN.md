# Independent Landing Pages — SEO & Production Migration Plan

**Scope:** Safe transition strategy from WordPress (`https://www.imedita.com/`) to the React + Vite application (`d:\IMEDITA_WEBSITE_REACT`) without losing indexed search equity or creating duplicate/doorway URLs.

---

## 1. URL & Canonical Strategy

| Item | Configuration Implemented | Rationale |
|---|---|---|
| **Canonical Production URLs** | Self-canonical `<link rel="canonical" href="https://www.imedita.com/<slug>/">` on all 19 pages | Preserves 100% of historical WordPress URL slugs, backlinks, and Google Search equity. Never points to `*.vercel.app`. |
| **WordPress `/new-*` Testing URLs** | Excluded completely from React routes (`App.jsx`) and `public/sitemap.xml` | The 12 `/new-*` staging pages on WordPress carry `follow, noindex`. Not publishing them prevents duplicate indexation. |
| **JSON-LD Structured Data** | `EducationalOrganization`, `Course`, `BreadcrumbList`, `FAQPage` on all 19 pages; `LocalBusiness` (Baner, Pune) **ONLY** on the 7 Pune pages | Complies with Google Structured Data guidelines by never generating fabricated `LocalBusiness` nodes for Delhi NCR, Bengaluru, Chennai, or Hyderabad. |
| **XML Sitemap (`public/sitemap.xml`)** | Generated with `57` URLs (`6` core + `9` categories + `23` global courses + `19` geo/bootcamp pages) | Tested live over HTTP (`200 OK`, `57 <loc>` entries, `hasNewRoutes: false`, `hasAll19: true`). |

---

## 2. Vercel Preview vs. Production Safety

- **No Production WordPress Overwrites:** WordPress pages on `www.imedita.com`, CloudFront rules, and AWS Route 53 DNS records remain untouched during this React build.
- **Staging Protection Recommendation:** Before sharing Vercel preview URLs externally, enable **Vercel Deployment Protection** or add `X-Robots-Tag: noindex, nofollow` in `vercel.json` specifically on `*.vercel.app` hosts so Google does not index preview builds alongside `www.imedita.com`.
- **Internal Discovery Without Catalog Pollution:** All 19 landing pages remain absent from `MainNavbar`, Mega Menus, Homepage Course Grids, `PopularCourses`, and the 9 Category Pages (`navLeakCheck: []`), while [`RegionalLandingLinks.tsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/landing-pages/RegionalLandingLinks.tsx) on [`/contact/`](file:///d:/IMEDITA_WEBSITE_REACT/src/pages/ContactPage.jsx) and `public/sitemap.xml` provide clean crawl paths.

---

## 3. Cutover & Redirect Checklist (For Final Release Window Only — Do Not Apply Unapproved)

1. **Historical Redirect Rules to Confirm on Edge/Vercel before Go-Live:**
   - Ensure `301` (or clean normalization) between non-trailing-slash `/slug` and trailing-slash `/slug/` on production origin so crawlers consolidate signals onto `/<slug>/`.
   - For the 12 WordPress `/new-*` staging URLs (`/new-ccie-training-delhi/`, `/new-cyber-security-bootcamp/`, etc.): keep them `410 Gone` or `301` redirect to their canonical `/ccie-training-delhi/`, `/cyber-security-bootcamp/` targets if any internal bookmarks reference them.
2. **Pre-Cutover Organic Equity Verification (Search Console Check):**
   - Export 90-day clicks/impressions/top queries per URL from Google Search Console for all 19 URLs before DNS cutover.
   - Verify no backlinks or high-ranking course comparison tables on the old WordPress pages are missing from the new datasets (especially fee transparency notes on older bootcamp pages if admissions chooses to keep published pricing).
3. **Backend Form Endpoint Integration:**
   - Connect `LandingEnquiryForm.tsx` to a production CRM/email serverless endpoint (`/api/lead`) protected by Turnstile CAPTCHA and server-side validation before switching `www.imedita.com` DNS.
4. **Post-Cutover Monitoring (First 14 Days):**
   - Submit updated `https://www.imedita.com/sitemap.xml` in Google Search Console.
   - Monitor Search Console **Coverage / Page Indexing** for any unexpected soft-404s, canonical mismatches, or doorway-page impression drops across the non-Pune CCNA metro cohort (`Chennai`, `Bengaluru`, `Delhi`, `Hyderabad`).
