# Report 1: MASTER SEO, AEO, GEO & COMPETITOR AUDIT — EXECUTIVE SUMMARY

**Client / Organization:** I-Medita Learning Solutions Private Limited (`https://www.imedita.com/`)  
**React Staging Preview:** `https://imedita-website-react.vercel.app/` (`D:\IMEDITA_WEBSITE_REACT`)  
**Audit Date:** 2026-12-05  
**Standards Applied:** Google Search Essentials, Google SEO Starter Guide, Google Spam Policies, Google Structured Data Documentation (`Course`, `CourseInfo`, `FAQPage`, `LocalBusiness`, `Article`, `Person`), Core Web Vitals  

---

## 1. Executive Architecture Verdict (Production vs React Preview)

This audit verified **both live environments** before scoring:
1. **Live Production (`https://www.imedita.com/`):** Currently serves **WordPress on Apache** (`444` unique URLs discovered via `sitemap_index.xml` and navigation/footer refs: `440` HTTP 200, `4` HTTP 404). HTTP/non-www canonicalizes via clean 301 chains to `https://www.imedita.com/`.
2. **React/Vercel Preview (`https://imedita-website-react.vercel.app/`):** Currently serves a **Vite client-side React SPA** on Vercel (`68` active React routes verified post-hydration). It is **NOT** what users or Googlebot receive on `www.imedita.com` today.

Crucially, **neither environment is production-optimized for search yet**:
- **WordPress Production** has strong organic footprints across `23` courses, `41` high-word-count blogs, `19` geo pages, and `29` exam voucher guides, **but suffers severe technical & editorial neglect**: a degraded Homepage (`0` H1s, `8`-character meta description `"CCNA R&S"`), **`275` indexed recurring `/events/*` duplicate clones** (avg score **39.8/100**), broken `testimonials-sitemap.xml` (404), `10` category pages with `8–19`-char titles, `11` trainer pages with duplicate H1s (`"Trainer -"`), and stale `2025` voucher titles.
- **React Preview (`D:\IMEDITA_WEBSITE_REACT`)** modernizes UI/UX, category schemas (`CollectionPage + ItemList`), course structured data (`Course + FAQPage`), and the 19 geo-landing architecture, **but blocks organic launch today because**: (a) raw HTML returns `0` content words and `0` H1s across all routes (no SSR/SSG pre-rendering), (b) `/robots.txt` serves HTTP `200 text/html`, (c) Vercel staging has no `X-Robots-Tag: noindex`, (d) `15` core routes (`Home`, `About`, `Contact`, `Trainers`, `11` trainer profiles) lack `<link rel="canonical">`, (e) non-CCNA React `CourseDetailTemplate` pages inject hardcoded CCNA comparisons/roadmaps, and (f) React currently omits **40 blog articles, 29 voucher pages, 1 category (`Fortinet`), and 16 service/policy/international pages**, while catching all legacy URLs in a `* -> /` soft redirect.

---

## 2. Audit Coverage & Aggregate Numbers

| Metric | Measured Result |
|---|---|
| **Live Production URLs Discovered (`www.imedita.com`)** | **444** unique URLs (`1` Home, `24` Main/Utility, `10` Category, `26` Course refs, `19` Location/Bootcamp, `12` Trainer, `42` Blog, `29` Voucher, `5` Archive/Hook, `276` Event URLs) |
| **Live Production Audited Status** | **444 / 444 (100%)** individually crawled & scored (`440` HTTP 200, `4` HTTP 404) |
| **React Preview Routes Audited** | **68 / 68 (100%)** rendered via headless Chrome + `5` raw SSR HTML checks on Vercel (`https://imedita-website-react.vercel.app/`) |
| **Inaccessible / Private-Data Metrics** | `4` live URLs returned `404`; GSC impressions/clicks, GA4 conversions, crUX field INP, and Google Keyword Planner volumes marked **DATA ACCESS REQUIRED** |
| **Per-Page Defect Instances Found (`www.imedita.com`, 444 URLs)** | **295 Critical** · **735 High** · **1,116 Medium** · **4 Low** (includes 276 event-bloat instances) |
| **Systemic Architecture Findings Documented** | **28** core systemic findings across Reports 5–13 (P0–P3 prioritised in Report 14) |

### Production Average Scores by Page Type (Out of 100)

| Page Type | Count | Avg Score (/100) | Primary Reason for Score |
|---|---:|---:|---|
| Location & Bootcamp | 19 | **84.8** | Deep local copy, but WP lacks `Course`/`FAQPage` schema and city-online pages carry doorway risk |
| Course Detail | 26 | **77.5** | Strong content on 23 live courses; dragged down by 2 broken `404` course URLs linked in nav/footer |
| Blog Posts | 42 | **77.3** | Rich `2,300–3,100+` word interview/cost guides, but zero `BlogPosting`/`Article` or `Person` author schema |
| Exam Vouchers | 29 | **76.8** | Strong transactional pages, penalized for stale `"2025"` year stamps and zero `Product`/`Offer` schema |
| Trainers | 12 | **71.8** | Authentic CCIE credentials, but all 11 WP profiles render duplicate H1 (`"Trainer -"`) |
| Homepage | 1 | **63.0** | Live WP has `0` H1s, `"CCNA R&S"` meta desc, `3.31s` FCP/LCP, `66` JS files / `13` 3P hosts |
| Archive & Hooks | 5 | **61.2** | `uncategorized/` and `astra-advanced-hook/404-page/` exposed in sitemaps |
| Main & Utility | 24 | **57.0** | `10` pages missing H1s (`corporate-training`, `hire-from-us`, `success-stories`), duplicate B2B descriptions |
| Course Categories | 10 | **55.2** | Critically short `8–19` char WP titles & descriptions, duplicate `fortinet-certifications` sitemap row |
| Events / Batches | 276 | **39.8** | `275` thin/duplicate `/events/*` clones cannibalising parent courses with zero meta descriptions |

---

## 3. Website-Wide Strengths vs Weaknesses

### Strengths
- **Verifiable Technical Pedigree (E-E-A-T Core):** Named practicing CCIE faculty (`Saurabh Yadav` Triple CCIE #46962, `Praveen Mishra` Triple CCIE #43614, `Baldev Singh` CCIE Sec #37094, `Surendra Singh` CCIE EI #60346, `Sudhanshu Bhat` CCIE #41212) and physical Baner, Pune rack infrastructure provide authentic differentiators rarely matched by generic aggregators.
- **High-Intent Editorial Assets:** 41 live WordPress Q&A and certification cost articles averaging ~`2,600` words and 29 dedicated vendor voucher pages capture bottom/middle-of-funnel IT buyers.
- **Clean React Redesign Foundations:** `D:\IMEDITA_WEBSITE_REACT` eliminates WordPress's `66`-script/HubSpot waterfall (`domInteractive` drops from `5.8s` to `326ms`), adds rich category `ItemList` + course/location schemas, enforces trailing-slash canonical alignment on courses/categories/locations, and establishes clean Baner-Pune vs Live-Online honesty.

### Critical Weaknesses & Risks
1. **SEO-001 (P0):** WordPress Homepage missing `<h1>` and carrying `<meta name="description" content="CCNA R&S">`.
2. **SEO-002 (P0):** WordPress `/events/*` index bloat (`275` duplicate recurring event URLs + `astra-advanced-hook` + `404` `testimonials-sitemap.xml`).
3. **TECH-001 / TECH-002 (P0):** React preview (`imedita-website-react.vercel.app`) is an un-rendered CSR SPA (`0` words pre-hydration), returns HTTP `200 HTML` for `/robots.txt` and 404s, and lacks `X-Robots-Tag: noindex`.
4. **GAP-001 (P0):** Migrating React to production today would wipe **40 blog articles, 29 voucher pages, 16 service/international/policy pages, and the Fortinet category** (catching them in `* -> /` soft redirects).
5. **GEO-001 (P1):** Live Google/AI Overview checks (`2026-12-05`) show I-Medita **absent** in AWS Training Pune, CEH v13 Pune, and top CCIE EI India AI summaries where competitors (NITS Global, WebAsha, Networkers Home, Network Bulls, PyNet Labs, ExcelR) dominate citations.

---

## 4. Top 10 Immediate Actions

1. Fix live WP Homepage `<meta description>` and primary `<h1>` immediately (`www.imedita.com/`).
2. Add `X-Robots-Tag: noindex` to Vercel preview (`vercel.json` / Vercel settings) so `*.vercel.app` is not indexed.
3. Noindex + prune `275` `/events/*` URLs, `uncategorized/`, `author/imedita/`, `astra-advanced-hook/`, and broken `testimonials-sitemap.xml` on WordPress.
4. Fix/redirect broken `404` endpoints (`/courses/cisco-asa-firewall-training/`, `/courses/cisco-firepower-training/`, `/testimonials/`) and repair broken React footer links (`footerData.js`).
5. Rewrite all `10` WordPress `/course-category/*` SEO titles & meta descriptions (or ship SSR React categories + add `Fortinet` category).
6. Add missing `<link rel="canonical">` tags to Home, About, Contact, Trainers directory, and all 11 Trainer pages in React + add Organization/Person/BlogPosting schemas.
7. Update `2025` voucher titles/H1s to `2026` on live WP and build `/vouchers/` + top blog routes before cutover.
8. Add SSR/SSG pre-rendering (or Vite SSG / React Router v7 framework / Vercel Edge prerender) and real HTTP `404` + `robots.txt` to React before DNS cutover.
9. Remove hardcoded Cisco/CCNA comparison & career text leaking onto AWS, Cloud, Security & Firewall pages in `CourseDetailTemplate.tsx`.
10. Upgrade AWS Pune, CEH Pune, CCIE India, and 8 city-online pages with structured answers, trainer schema, and genuine local IT corridor/exam center value to close GEO & SERP gaps.
