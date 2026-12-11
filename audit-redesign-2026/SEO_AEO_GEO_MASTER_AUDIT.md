# SEO, AEO & GEO Master Audit Report

**Audit Date:** 2026-12-11  
**Scope:** Live Production (`www.imedita.com`), React Preview (`imedita-website-react.vercel.app`), and Local Repo (`D:\IMEDITA_WEBSITE_REACT`)

---

## 1. Technical SEO Scorecard

| Area | Live WordPress Status | Current React Repo Status | Target Post-Redesign State |
|---|---|---|---|
| **Pre-JS Crawlable HTML** | Server-rendered HTML (heavy Elementor DOM) | **FAIL (P0):** Empty `<div id="root"></div>`, generic homepage `<title>` on sub-routes | **PASS:** Build-time SSG prerendering emitting `dist/<route>/index.html` (`160+` routes) |
| **404 Status Codes** | WordPress returns 404 (plus broken `testimonials-sitemap.xml`) | **FAIL (P0):** `* -> /` redirect + Vercel rewrite serves HTTP `200` on invalid URLs | **PASS:** `<NotFoundPage />` + `dist/404.html` + true HTTP `404` for unknown paths |
| **`robots.txt` & Staging Protection** | Valid WP `robots.txt` | **PASS (in repo + live Vercel):** `public/robots.txt` + host-conditional `X-Robots-Tag: noindex, nofollow` on `*.vercel.app` | **PASS:** Custom production `www.imedita.com` remains cleanly indexable |
| **XML Sitemap Hygiene** | `440` URLs (`275` recurring `/events/*` bloat, broken child sitemap) | `139` clean URLs (`public/sitemap.xml`) | **`160` clean canonical URLs** (adding missing `Fortinet` category, `Fortinet` voucher, & 19 utility/service/legal pages; zero `/events/*` bloat) |
| **Canonical Discipline** | Rank Math canonicals | 4 templates bypass `upsertCanonical()` | **100% Unified** via SSG head emission + `upsertCanonical()` fallback |
| **Redirect Map** | Live WP endpoints | `17` `301`s in `vercel.json` (11 trainer slugs + 4 course merges + testimonials) | Complete `301` map including legacy `/events/*` consolidation at cutover |

---

## 2. AEO (Answer Engine Optimization) Findings

1. **What Is Working:** All 23 course pages include explicit syllabi, prerequisites, duration, mode (`Online / Classroom Pune`), and structured `FAQPage` blocks; 41 blog articles preserve numbered interview Q&As and direct cost breakdowns; 30 voucher pages clarify official pricing-request workflows without inventing fees.
2. **Gaps to Close:**
   - **Utility & FAQ Hub Gap:** Live WP's `/frequently-asked-questions/`, `/payment-modes/`, `/interview-guides/`, `/resume-samples/`, `/free-courses/`, and `/courses/` (master comparison catalog) are missing in React — losing high-intent direct Q&A entry points.
   - **Direct Answer Opening on Category & Service Hubs:** `/corporate-training/`, `/hire-from-us/`, and category hubs (`/course-category/*`) need concise 40–60 word direct-answer openings clarifying audience, delivery format, and certification alignment.
   - **Success Stories Schema Gap:** `SuccessStoriesPage.tsx` emits zero structured data (`BreadcrumbList` + `CollectionPage`).

---

## 3. GEO (Generative Engine Optimization) & India Search Intent Findings

1. **Entity Consistency (`Organization`, `EducationalOrganization`, `Person`, `LocalBusiness`):**
   - Strictly restrict `LocalBusiness` schema to verified Baner Road, Pune campus ONLY (never emit branch/classroom claims for Bangalore, Delhi, Chennai, or Hyderabad).
   - Link trainer `Person` entities (with verifiable CCIE numbers `#46962`, `#43614`, `#37094`, `#41212`, `#60346`) bidirectionally across courses, geo pages, and editorial guides.
2. **India Multi-Vendor Positioning Fix:**
   - Ensure Fortinet (`/course-category/fortinet-certifications/` + `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`) and AWS/Cybersecurity clusters link internally so generative models recognize I-Medita across Networking, Cloud, and Security — not Cisco alone.
3. **Cannibalization & Geo Isolation Rule (Strict):**
   - Keep all `19` geographic/bootcamp campaign pages **isolated** from `MainNavbar`, `/courses/`, and `/course-category/*` pages.
   - Global Course Pages target certification + technical curriculum intent; Geo Landing Pages target city + training availability intent (`Baner Classroom` vs `Live Online Interactive`); Blog Guides target informational cost/interview intent; Voucher Pages target transactional exam voucher enquiry intent.

---

## 4. Security & Privacy Compliance Check (`SEO` x `Security`)
- Escape JSON-LD via `safeJsonLd()` across **100%** of routes (`CourseCategoryTemplate.tsx` still needs migration).
- Ensure zero `noindex` leaks onto `www.imedita.com` via host-gated header rules in `vercel.json`.
- Remove stale `"2025"` year labels in `src/data/vouchers/manifest.ts` headers/taglines while keeping official voucher facts intact.
