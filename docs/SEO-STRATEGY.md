# I-Medita Technical SEO Strategy (2026)

## 1. Strategic Objectives

Preserve 100% URL equity from `https://www.imedita.com/` while transforming the React + Vite SSG platform into a fast, crawlable, schema-complete technical architecture across all **160 canonical sitemap URLs** (plus clean `404.html` and legacy 301 redirect parity).

## 2. Technical Architecture & Audit Findings

### 2.1 Crawlability, Indexability & URL Discipline
- **Canonical Trailing-Slash Enforcement:** `vercel.json` enforces `"cleanUrls": true` and `"trailingSlash": true`. Every internal link, `<link rel="canonical">`, and JSON-LD `@id` must normalize through `normalizeCanonicalUrl()` in `src/utils/seoHelpers.ts` to `https://www.imedita.com/<path>/`.
- **Pre-Render Parity (`src/entry-server.tsx` + `scripts/prerender-ssr.mjs`):**
  - All 160 sitemap routes render full SSR markup at build time so search and AI crawlers receive complete `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Card, H1, structured data, and semantic body copy without executing JavaScript.
  - **Gap Found & Remediation:** `entry-server.tsx` previously omitted default `og:image`, `twitter:card`, `twitter:title`, and `twitter:description` tags for core pages (`/`, `/about-us/`, `/contact/`, `/courses/`, `/success-stories/`), and three templates (`CourseDetailTemplate.tsx`, `CourseCategoryTemplate.tsx`, `GeoLandingTemplate.tsx`) duplicated `upsertMeta()` locally with missing cleanup/canonical safeguards. Consolidate all metadata mutations into `seoHelpers.ts` and ensure SSR injects complete OG/Twitter metadata across every route.
- **Geo Landing Isolation Rule:** All 19 regional/bootcamp geo landing pages (`/ccna-training-in-bangalore/`, `/ccie-training-in-pune/`, etc.) remain crawlable via `sitemap.xml` and direct footer/regional links where appropriate, without polluting global `MainNavbar`, `/courses/`, or `/course-category/*`.
- **Campus Truth Policy:** Baner, Pune (`3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045`) is the sole physical classroom campus. All non-Pune geo pages describe **Live Online Instructor-Led Training + 24/7 Remote Rack Access**, never fabricated physical branches.

### 2.2 Title, Meta & Heading Hygiene
- **Legacy Title Cleanup:** `VOUCHER_MANIFEST` contains legacy WordPress `»` artifacts (`"Vouchers »"`, `"EC-Council Vouchers »"`). Replace with crisp, intent-aligned titles (`"Official Certification Exam Vouchers (CCNA, CEH, CompTIA, AWS) | I-Medita"`).
- **Duplicate Title/H1 Audit (`INFO_PAGES`, `COURSES`, `CATEGORIES`):** Ensure every route has:
  - 1 unique `<h1>` describing the page entity/offering.
  - 50–60 character compelling `<title>` front-loading the primary intent.
  - 140–160 character `<meta name="description">` grounded in verified labs, trainers, and outcomes.
  - Clean H1 -> H2 -> H3 hierarchy (zero heading skips, zero styling-driven heading tags).

### 2.3 Structured Data (Schema.org JSON-LD)
Every schema object must reflect visible page content verbatim — zero fabricated ratings, aggregate reviews, or unverified prices:
1. **Homepage (`/`):** `@graph` containing `EducationalOrganization` (verified `sameAs` profiles, `foundingDate: "2014"`, Baner Pune postal address, contactPoint `+91 8750004411`) + `LocalBusiness` (Baner Pune lab campus, geo coordinates `18.562253, 73.784405`) + `WebSite` with `SearchAction` pointing to `/courses/?q={search_term_string}`.
2. **Courses Catalog (`/courses/`) & Categories (`/course-category/*/`):** `CollectionPage` + `ItemList` + `BreadcrumbList`.
3. **Course Detail (`/courses/*/`):** `Course` + `CourseInstance` (Classroom in Baner, Pune where offline lab applies + Online instructor-led cohort) + `teaches` + `educationalLevel` + `BreadcrumbList` + visible `FAQPage` where page includes genuine course FAQs.
4. **Trainers (`/trainers/` & `/trainers/*/`):** `Person` with verified credentials (`CCIE #46962`, `#43614`, etc.), `worksFor` referencing `https://www.imedita.com/#organization`.
5. **Blog Guides (`/blog/*/`):** `BlogPosting` (`headline`, `author`, `datePublished`, `dateModified`, `wordCount`, `publisher`) + `FAQPage` (only when visible Q&As exist) + `BreadcrumbList`.
6. **Exam Vouchers (`/voucher/*/`):** `Product` + `Offer` (ONLY where official price/discount currency is visibly verified; otherwise clean `Service` / `WebPage` without fabricated numeric `price`).

### 2.4 Core Web Vitals & Asset Delivery
- Remove duplicate multi-hundred-KB uncompressed `.png` files from `public/` & `src/assets/` (`instructors.png`, `exam-vouchers-team.png`, `server-datacenter-engineer.png`, `career-roadmap.png`, `certified-badge.png` already have/can use `.webp` variants via `sharp`, cutting local static bloat by several MB).
- Enforce explicit `width`, `height`, `decoding="async"`, `loading="lazy"` on below-the-fold images, and `fetchPriority="high"` (without lazy loading) on hero LCP visuals.
- Replace generic social links in `TopNavbar.jsx` (`https://facebook.com`, etc.) with verified official I-Medita social URLs matching `EducationalOrganization.sameAs`.

### 2.5 Security & Indexing Directives
- Maintain `Disallow: /api/` in `public/robots.txt`; ensure `*.vercel.app` previews carry `X-Robots-Tag: noindex, nofollow`.
- Preserve all legacy WordPress 301 redirects in `vercel.json` and client-side `<Navigate>` fallbacks in `App.jsx`.
