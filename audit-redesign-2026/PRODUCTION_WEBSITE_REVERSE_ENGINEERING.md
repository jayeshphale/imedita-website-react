# Production Website Reverse Engineering & Skill-Usage Plan

**Date:** 2026-12-11  
**Live Production Audited:** `https://www.imedita.com/` (WordPress + Elementor + Astra + Seraphinite Accelerator 2.30 behind AWS CloudFront)  
**Staging Workspace:** `D:\IMEDITA_WEBSITE_REACT` (`https://imedita-website-react.vercel.app/`)

---

## 1. Mandatory 7-Skill Usage Plan (Installed Antigravity Capabilities)

Every skill installed under `C:\Users\Jayesh Phale\.gemini\config\plugins\` and `D:\temp\ref_repos\` was inspected from its actual `SKILL.md` and scripts before planning:

| Skill | Verified Capability From Source Docs | Exact Project Role in I-Medita Redesign |
|---|---|---|
| **UI UX Pro Max** (`nextlevelbuilder/ui-ux-pro-max-skill`) | Searchable design-intelligence engine (`scripts/search.py`) with 80 styles, 194 palettes, 74 font pairings, 141 UX rules (`ux`, `style`, `color`, `typography`, `accessibility`). Recommended `#2563EB` Trust Blue, `#F8FAFC`/`#FFFFFF`, `Plus Jakarta Sans`, WCAG >=4.5:1 contrast, reduced-motion, no emoji icons. | Govern visual tokens, responsive grid geometry, WCAG >=4.5:1 contrast audits, and pre-delivery UI quality across all new/refactored templates. |
| **Superpowers** (`obra/superpowers`) | Structured engineering lifecycle (`using-superpowers`, `brainstorming`, `writing-plans`, `verification-before-completion`, `systematic-debugging`). | Enforce Discovery -> Reporting -> Checkpoint -> Foundation -> Category Implementation -> Verification-Before-Completion gates without jumping ahead blindly. |
| **ECC** (`affaan-m/ecc`) | Actionable checklists across `seo` (title/meta/canonical/JSON-LD/CWV/internal links), `security-review` (headers, iframes, input bounds, fail-closed API, secret hygiene), and `frontend-design-direction` (evidence-based states, single visual direction, zero card-in-card slop). | Drive technical SEO/AEO/GEO remediation, `api/enquiry.js` + `vercel.json` security hardening, and clean template design states. |
| **REA** (`morluto/rea`) | `reverse-engineer-anything` (`SKILL.md` + references): shipped-artifact and live runtime evidence workflows, clear evidence-vs-inference separation, bundle/archive inspection without guessing. | Reverse-engineer live WordPress production structure (`sitemap_index.xml`, `wp-json`, live HTML extraction) and verify actual React build bundles (`dist/`) cleanly. |
| **Ponytail** (`DietrichGebert/ponytail`) | `ponytail` ("smallest complete change, deletion beats addition, check every caller, add assert-based self-checks") and `ponytail-audit`. | Prune the `76` dead/duplicate files (`about/*`, `blogs/*`, legacy CSS/data modules), eliminate `CCNAAutomationCoursePage` dead code, split oversized chunks cleanly, and keep helpers non-duplicative. |
| **Hallmark** (`Nutlope/hallmark`) | Automated design-lint floor (`scripts/sloplint.mjs`): detects literal colors off token, `transition: all` (`FAIL:10a`), `100vw` overflow (`FAIL:34`), missing `:focus-visible` (`FAIL:26a`), missing reduced-motion (`FAIL:27`), `tabular-nums` (`WARN:F6`), contrast (`WARN:40`), card-in-card (`FAIL:4`). | Audit every touched stylesheet/component in Stage 3–5 to eliminate remaining `FAIL:10a`, `FAIL:15`, `FAIL:4`, contrast warnings, and layout regressions. |
| **Let's Scroll** (`AIwithhassan/lets-scroll`) | Portable scroll-scrub mechanics (`references/scrub-engine.js`), monotonic easing (`lingerEase`), mobile `-m` asset selection, Blob preloading, `prefers-reduced-motion` static poster fallback, IntersectionObserver reveals. | Power interactive hardware lab storytelling (`CinematicLabShowcase`) and lightweight scroll-triggered transitions without scroll hijacking or CWV regression. |

---

## 2. Production Website Architecture (`https://www.imedita.com/`)

Verified via live requests on **2026-12-11** (`scratch/live_prod_verify_stage1.json` + `scratch/missing_wp_pages_extracted.json`):

### 2.1 Infrastructure & Platform Stack
- **CMS & Builder:** WordPress (`7.1.5` exposed in generator meta Baseline) with Elementor + Pro + ElementsKit + Xpro + Events Manager + Contact Form 7 + HubSpot `leadin` + Rank Math SEO + Seraphinite Accelerator (`x-seraph-accel-cache: 2.30`) + WP Offload Media (AWS S3 `imeditaoffload.s3.ap-south-1.amazonaws.com`).
- **CDN:** AWS CloudFront caching HTML and assets.
- **Sitemap Index (`sitemap_index.xml` — HTTP `200`, `440` unique URLs / `441` `<loc>` entries):**
  - `post-sitemap.xml`: **42** (`/blog/` + `41` articles)
  - `page-sitemap.xml`: **56** (Homepage, Main/Service/Legal/Utility pages, `19` Geo/Bootcamp landing pages, `9–10` Category links, etc.)
  - `courses-sitemap.xml`: **23** (All 23 core training courses)
  - `voucher-sitemap.xml`: **29** (Including `buy-official-fortinet-exam-vouchers-at-discounted-prices/`, `cisco/`, `aws/`, `comptia/`, and individual exam vouchers)
  - `trainers-sitemap.xml`: **11** (Trainer profile pages)
  - `event-sitemap1.xml` (`200`) + `event-sitemap2.xml` (`75`): **275** recurring batch/event clone URLs (`/events/*`) causing major crawl-budget & index bloat
  - `testimonials-sitemap.xml`: **HTTP `404`** (broken child sitemap still referenced in `sitemap_index.xml`!)
  - `category-sitemap.xml` (`3`), `author-sitemap.xml` (`1`), `astra-advanced-hook-sitemap.xml` (`1`)
- **WordPress REST API (`wp-json/wp/v2/`):** Reports `72` pages, `41` posts, `3` categories publicly queryable.

### 2.2 Business Positioning & Primary User Journeys
1. **Organic Course Searcher (National & International):**  
   `Google Search ("CCNA training" / "Palo Alto training") -> /courses/<slug>/ (syllabus, labs, trainer creds, FAQs) -> Demo Booking / Enquiry Form -> Admissions Callback / WhatsApp`
2. **Local / Intent-Specific Searcher (Pune / Delhi / Bangalore / Chennai / Hyderabad):**  
   `Google Local Search ("CCNA course Pune" / "AWS training Pune") -> Standalone Geo Landing Page (preserving campaign isolation outside catalog) -> /courses/<slug>/ or Direct Lead Form`
3. **Researcher / Interview Candidate (Top/Mid-Funnel):**  
   `Google / AI Search ("Top CCNA interview questions" / "AWS certification cost India") -> /blog/<article>/ -> Contextual Course CTA & Related Voucher`
4. **Exam Candidate (Bottom-Funnel Transactional):**  
   `Google Search ("CEH exam voucher discount" / "CompTIA Security+ voucher India") -> /voucher/<slug>/ -> Request Latest Voucher Price Form`
5. **Enterprise & International Learner:**  
   `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/visa-help-desk/`, `/accommodation-and-stay/` -> Custom Enquiry

### 2.3 Live Production Weaknesses Discovered (Evidence from Live Fetches 2026-12-11)
1. **Missing `<h1>` Tags on Live Commercial & B2B Pages:** Live HTML fetches returned **empty `<h1>`** on `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/accommodation-and-stay/`, `/gallery/`, `/register-for-demo/`, and `/sitemap/`.
2. **Broken H1 Copy on Legal Pages:** `/privacy-policy/` renders `"Policy Privacy"` and `/refund-policy/` renders `"payment, Late Fees & Refund Policies"`.
3. **Massive Index Bloat + Broken Child Sitemap:** `275` thin recurring `/events/*` pages in sitemaps + `testimonials-sitemap.xml` returning HTTP `404`.
4. **Heavy Legacy Elementor Asset Payload & Security Exposure:** Unauthenticated `/wp-json/wp/v2/users` & 43 exposed REST endpoints (`elementor-mcp-composer`, `wp-rollback`), plus missing CloudFront security headers.
