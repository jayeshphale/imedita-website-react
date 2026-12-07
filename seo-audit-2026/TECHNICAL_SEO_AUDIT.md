# Report 8: TECHNICAL SEO AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Crawlability, sitemaps, `robots.txt`, HTTP/HTTPS/www resolution, rendering architecture (WordPress vs React SPA), trailing slashes, HTTP status errors, structured data, and measured synthetic Core Web Vitals.

---

## 1. Protocol, Domain & Hosting Architecture Verification

| Tested URL | Redirect Chain | Final Status | Server Header | X-Robots-Tag | Finding |
|---|---|---:|---|---|---|
| `http://imedita.com/` | 301 -> `https://imedita.com/` -> 301 -> `https://www.imedita.com/` | `200` | `Apache` | `null` | Works, though 2 redirect hops (http->https->www) could be collapsed to 1 hop |
| `http://www.imedita.com/` | 301 -> `https://www.imedita.com/` | `200` | `Apache` | `null` | Clean |
| `https://imedita.com/` | 301 -> `https://www.imedita.com/` | `200` | `Apache` | `null` | Clean canonical host (`https://www.imedita.com/`) |
| `https://www.imedita.com/` | Direct | `200` | `Apache` | `null` | Live production runs **WordPress**, NOT React |
| `https://imedita-website-react.vercel.app/` | Direct | `200` | `Vercel` | **`null` (INDEXABLE!)** | **CRITICAL:** Staging preview is indexable and duplicates `www.imedita.com` |

---

## 2. Raw HTML Rendering & React Preview Technical Audit

Testing raw HTTP responses (without headless JS execution) on `https://imedita-website-react.vercel.app/`:

| Tested Vercel Preview URL | Raw HTTP Status | Raw `<title>` | Raw Canonical | Raw `<h1>` | Raw Body Words | Raw JSON-LD |
|---|---:|---|---|---:|---:|---|
| `/` | `200` | Homepage title (`I-MEDITA | ...`) | **None** | `0` | `0` | `[]` |
| `/courses/ccna-training/` | `200` | **Homepage title (Wrong!)** | **None** | `0` | `0` | `[]` |
| `/course-category/cisco-certifications/` | `200` | **Homepage title (Wrong!)** | **None** | `0` | `0` | `[]` |
| `/aws-training-course-pune/` | `200` | **Homepage title (Wrong!)** | **None** | `0` | `0` | `[]` |
| `/nonexistent-test-url-404/` | **`200` (Soft-404!)** | Homepage title | None | `0` | `0` | `[]` |
| `/robots.txt` | **`200 text/html` (Broken!)** | Homepage HTML shell! | None | `0` | `0` | `[]` |

**Diagnosis:** `vercel.json` rewrites `/(.*) -> /index.html` with status 200 and no `public/robots.txt` exists (`public/` contains `career-roadmap.png`, `sitemap.xml`, etc., NO `robots.txt`). Googlebot / AI crawlers without JS execution (ChatGPT-User, PerplexityBot, ClaudeBot, curl/scrapers) see **zero content** on the React preview! Furthermore, client-side routing has **no HTTP 404 status** (`App.jsx` line `333`: `<Route path="*" element={<Navigate to="/" replace />} />`).

---

## 3. Core Web Vitals & Payload Measurements (`2026-12-05`)

**Test Conditions:** Headless Chrome `1440×900` Desktop, unthrottled network (`scratch/measure_cwv_sample.cjs`). Mobile 4G field CrUX metrics (`INP`, mobile `LCP`) require Google Search Console / PageSpeed Insights API (**DATA ACCESS REQUIRED**).

| URL | Environment | TTFB | FCP | LCP | CLS | Requests (JS) | Transfer KB | 3rd-Party Hosts |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `https://www.imedita.com/` | WP Live | 37ms | **3308ms** | **3308ms** | 0.011 | 100 (66 JS) | **1951 KB** | **13 hosts** (HubSpot×7, GTM, GA, DoubleClick, ipinfo) |
| `https://www.imedita.com/courses/ccna-training/` | WP Live | 19ms | 1344ms | 1692ms | 0.0081 | 96 (60 JS) | 722 KB | 6 hosts (GTM, HubSpot, OpenStreetMap, ipinfo) |
| `https://www.imedita.com/aws-training-course-pune/` | WP Live | 16ms | 1320ms | 1320ms | 0.0436 | 117 (65 JS) | 400 KB | 11 hosts |
| `https://imedita-website-react.vercel.app/` | React SPA | 13ms | **2976ms** | **3952ms** | 0.0124 | 59 (5 JS) | 481 KB | 2 hosts (`fonts.googleapis`, CloudFront) |
| `https://imedita-website-react.vercel.app/courses/ccna-training/` | React SPA | 17ms | 348ms | **2724ms** | **0.000** | 60 (8 JS) | 72 KB | 3 hosts |
| `https://imedita-website-react.vercel.app/aws-training-course-pune/` | React SPA | 12ms | 288ms | 2236ms | **0.000** | 62 (8 JS) | 97 KB | 3 hosts |

Local `vite build` output confirms `dist/assets/index-*.js` is **`713.71 KB` uncompressed (`190.22 KB` gzip)**, triggering Vite's chunk size warning (`> 600 kB`), explaining why React CSR Homepage waits until **3.95s** for LCP even on Desktop!

---

## 4. Mandatory Technical Findings

**Finding ID:** TECH-001  
**Affected URL:** `https://imedita-website-react.vercel.app/*` (`D:\IMEDITA_WEBSITE_REACT`)  
**Category:** Technical SEO / Rendering  
**Severity:** Critical  
**Evidence:** Raw HTML fetches on Vercel return `bodyWords: 0`, `h1Count: 0`, `canonical: ""`, `schemas: []`; `LCP = 3952ms` on `/` Desktop unthrottled; `index-*.js` = `713.71 KB`. Additionally, `robots.txt` returns HTTP `200 text/html` and Vercel sends `x-robots-tag: null`.  
**Why it matters:** Launching the React SPA as-is would drop 100% of server-rendered HTML visibility to AI bots (most do not run React JS), cause soft-404s, delay LCP past 2.5s (worse on 4G mobile), and risks indexing `imedita-website-react.vercel.app` against `www.imedita.com`.  
**Recommended fix:** (1) Add `"headers": [{ "source": "/(.*)", "headers": [{ "key": "X-Robots-Tag", "value": "noindex, nofollow" }] }]` on staging preview; (2) Implement SSR or static pre-rendering (`vite-react-ssg` / React Router v7 framework SSR / Vercel prerender) before deploying to `www.imedita.com`; (3) Add real `public/robots.txt`; (4) Code-split `index-*.js` < 250 KB uncompressed; (5) Serve a true HTTP 404 page instead of redirecting `*` to `/`.  
**Implementation priority:** P0  
**Validation:** `curl -s https://...` returns full rendered `<h1>`, `<link rel="canonical">`, body text, and JSON-LD without JS execution; `curl /robots.txt` returns `text/plain`.

**Finding ID:** TECH-002  
**Affected URL:** `https://www.imedita.com/sitemap_index.xml`, `event-sitemap1.xml`, `event-sitemap2.xml`, `testimonials-sitemap.xml`, `astra-advanced-hook-sitemap.xml`, `page-sitemap.xml`  
**Category:** Technical SEO / Sitemaps & Indexation  
**Severity:** Critical  
**Evidence:** Live WordPress `sitemap_index.xml` lists `testimonials-sitemap.xml` (**HTTP 404**), `astra-advanced-hook-sitemap.xml` (1 internal hook `/404-page/`), `275` recurring `/events/*` clones across 2 sitemaps, `/author/imedita/`, `/uncategorized/`, and **lists `https://www.imedita.com/course-category/fortinet-certifications/` twice** inside `page-sitemap.xml`. Meanwhile React `public/sitemap.xml` omits `/trainers/` individual 11 profiles.  
**Why it matters:** Crawl budget is wasted across ~280 low-value/duplicate/hook URLs and a broken 404 sub-sitemap while real trainer profiles are missing from React sitemap.  
**Recommended fix:** Disable Yoast/RankMath sitemaps for `events`, `astra-advanced-hook`, `testimonials`, `author`, and `uncategorized`; apply `noindex` to past/recurring event clones + 301 to parent courses; deduplicate `fortinet-certifications`; add all 11 canonical trainer URLs to React `sitemap.xml`.  
**Implementation priority:** P0  
**Validation:** Inspect `sitemap_index.xml` / `sitemap.xml` returning only HTTP 200 indexable canonical URLs.

**Finding ID:** TECH-003  
**Affected URL:** `https://www.imedita.com/courses/cisco-asa-firewall-training/`, `/courses/cisco-firepower-training/`, `/testimonials/`  
**Category:** Technical SEO / Broken Links  
**Severity:** Critical  
**Evidence:** All 3 URLs return **HTTP `404`** on live WordPress (`seo_audit_digest.json`), yet `src/data/footerData.js` (lines `41–42`) links directly to `/courses/cisco-asa-firewall-training/` and `/courses/cisco-firepower-training/`!  
**Why it matters:** Broken footer links waste crawl equity sitewide and terminate user buyer journeys in 404 dead ends.  
**Recommended fix:** Set server `301` redirects on `www.imedita.com` from `/courses/cisco-asa-firewall-training/` and `/courses/cisco-firepower-training/` to `/courses/ccnp-security-training/` or `/courses/multi-vendor-training/`, redirect `/testimonials/` to `/success-stories/`, and update `footerData.js` links immediately.  
**Implementation priority:** P0  
**Validation:** Zero `404` status codes from header/footer internal crawls.

**Finding ID:** TECH-004  
**Affected URL:** React routes missing canonical: `/`, `/about-us/`, `/contact/`, `/trainers/`, and all `11` `/trainers/<id>/` routes (`15` total)  
**Category:** Technical SEO / Canonicals  
**Severity:** High  
**Evidence:** Headless Chrome audit (`react_routes_crawl_all.json`) verified `<link rel="canonical">` is **absent (`""`)** after hydration on all `15` routes above, AND `/trainers/:id` uses shortened React slugs (`/trainers/saurabh-yadav/`) vs live WordPress credential slugs (`/trainers/saurabh-yadav-triple-ccie-46962/`). Plus `HomePage` emits **0** JSON-LD schemas and `4` images without `alt` attributes (`missingAltImgs: 4`), and `App.jsx` allows both trailing-slash and non-trailing-slash paths to resolve `200 OK` without 301 normalization.  
**Why it matters:** Without self-referencing canonicals and trailing-slash enforcement, query parameters (`?utm_source=...`) and slash variants create duplicate URLs, while changing trainer slugs on launch without 301 redirects breaks existing trainer backlinks.  
**Recommended fix:** Add dynamic self-referencing `<link rel="canonical" href="https://www.imedita.com..." />` across Home, About, Contact, and TrainerProfilePage; enforce trailing slash consistently; map all 11 legacy WordPress trainer URLs via `301` redirects in `vercel.json`.  
**Implementation priority:** P1  
**Validation:** Post-render crawl shows `missingCanonical: []` (0 missing across all routes).
