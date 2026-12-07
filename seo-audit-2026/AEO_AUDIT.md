# Report 6: ANSWER ENGINE OPTIMIZATION (AEO) AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Question coverage, concise direct-answer blocks, comparison tables, FAQ quality, and machine-readable FAQ/Course markup across all `444` live WordPress URLs and `68` React routes.

---

## 1. AEO Readiness Benchmark Across Page Groups

| Group | WP Live AEO Readiness | React Codebase AEO Readiness | Core Gap Identified |
|---|---|---|---|
| **Course Detail Pages (23)** | **Good on WP Courses** (`Course + FAQPage` present on 23, `ItemList` syllabus), **Poor on 2 broken 404s** | **Strong UI, Mixed Accuracy** — Interactive Split-Screen FAQ Reader (`CCNAFaqSection`), 6-Slice overview & `Course + FAQPage` JSON-LD | `CourseDetailTemplate.tsx` lacks `<BreadcrumbList>`, omits concise 40–60 word direct Q&A summary block at top, and leaks CCNA text into comparison/career sections on non-CCNA courses |
| **Location Landing Pages (19)** | **Weak AEO** — `BreadcrumbList` only, **ZERO `FAQPage` or `Course` schema**, verbose `4,200+`w walls | **Strong** — Explicit `aeoAnswers` 3-Q&A callout block + `FAQPage` JSON-LD + `Course` + `LocalBusiness` (Baner Pune only) | Live WP hasn't deployed React's clean AEO blocks; React geo FAQ count (`3–5` FAQs) can expand slightly for key local transport/exam queries where helpful |
| **Course Category Pages (9+1)** | **Very Weak** — `10–20` word headers/titles, `BreadcrumbList` only, zero Q&A | **Good** — `CollectionPage + BreadcrumbList + ItemList` schema, intro guide, course cards, category benefits | Categories lack "Which certification in this vendor track should I pick?" comparison table (e.g., `CCNA vs CCNP vs CCIE`, `PCNSA vs PCNSE vs Multi-Vendor`) |
| **Blog Posts (41+1)** | **Strong Long-Form Q&A Content, Weak Schema** — `2,300–3,100`w interview/cost articles, but **ZERO `Article`/`BlogPosting`/`FAQPage` schema** | Only **1 of 42** blog URLs exists (`/blog/aws-certification-cost/`) | Adding concise summary tables + `BlogPosting` & structured Q&A schema to top 41 blogs is the fastest AEO win across informational queries |
| **Exam Vouchers (29)** | **Weak AEO** — Stale `"2025"` titles, `BreadcrumbList` only, no quick-answer voucher validity/discount/delivery Q&A block | **Missing Completely** (`0` routes) | Missing instant "How much does CCNA/CEH/CompTIA voucher cost in India in 2026?" summary box & `Offer` / `FAQPage` markup |

---

## 2. Coverage Audit of Priority Learner Questions

Checking all major course and location clusters for explicit, scannable answers to the 10 core buyer questions:
- **What is the course / certification?** Covered cleanly on Courses & Blogs; **missing concise 2-sentence definition** at the top of WordPress Categories (`"Fortinet »"`, `"F5 Networks »"`).
- **Who is it for & Prerequisites?** Well structured inside React's 6-Slice Showcase (`02. Who Should Enroll` & `03. Pre-Requisites`); buried inside long scrolling DOM on WordPress.
- **Duration & Total Training Hours?** Verified cleanly across Geo (`durationBadge` + `totalHoursLabel`) & Course pages, except some React global courses display generic `Flexible` fallback badges where `programFacts` lack normalized short hours.
- **Online vs Offline Classroom Availability?** Clarified honestly across React's redesigned `GeoLandingTemplate` (Baner Pune vs Live Online), **not clearly distinguished** on several WordPress location pages where city headers imply physical proximity.
- **Exam Cost & Vouchers?** Covered in 4 cost blogs + 29 voucher pages on WP, **missing cross-links inside React course pages** (e.g., `/courses/ethical-hacking-training/` fails to link `/vouchers/` or exam cost breakdown).

---

## 3. Mandatory Findings

**Finding ID:** AEO-001  
**Affected URL:** All `41` blog posts on `https://www.imedita.com/blog/*`  
**Category:** AEO / Structured Data  
**Severity:** High  
**Evidence:** Crawl digest (`seo_audit_digest.json`) confirms `schemaTypes` on all `41` live WP blogs (`top-ccna-interview-questions/`, `cisco-certification-cost/`, `ccie-lab-booking-process-step-by-step-guide/`, etc.) contains **ONLY `["BreadcrumbList"]`** despite `2,300–3,100+` words of Q&A content.  
**Why it matters:** Answer engines and Google rich-result parsers cannot reliably identify article headline, publish/modified dates, author credentials, or summary answers without `Article`/`BlogPosting` + semantic Q&A blocks.  
**Recommended fix:** Add a **"Quick Summary / Key Takeaways" 45-word answer box** at the top of each high-traffic cost and interview guide, plus valid `BlogPosting` JSON-LD referencing `Person` author (`Saurabh Yadav` / `Sudhanshu Bhat` / editorial reviewer).  
**Implementation priority:** P1  
**Validation:** Inspect `application/ld+json` in rendered HTML via Rich Results Test & JSON-LD validator.

**Finding ID:** AEO-002  
**Affected URL:** All `19` Live WordPress location URLs (`https://www.imedita.com/*-pune/`, `*-delhi/`, `*-bangalore/`, `*-chennai/`, `*-hyderabad/`, `*-bootcamp/`)  
**Category:** AEO / Schema  
**Severity:** High  
**Evidence:** All 19 live WP location URLs emit `schemaTypes: ["BreadcrumbList"]` only (zero `FAQPage`, zero `Course`), whereas the React preview already builds structured `aeoAnswers` and `FAQPage` + `Course` JSON-LD in `GeoLandingTemplate.tsx`.  
**Why it matters:** Featured snippets and AI Overviews extract Q&A pairs cleanly when visible concise answers align 1:1 with `FAQPage` markup (when eligible for authoritative orgs/education sites).  
**Recommended fix:** Deploy the structured visible Q&A summary block (`aeoAnswers`) + aligned `Course` / `FAQPage` JSON-LD onto live production pages (via SSR React launch or WP template sync).  
**Implementation priority:** P1  
**Validation:** Crawl response confirms `Course` + `FAQPage` + `BreadcrumbList` matching visible DOM FAQs.

**Finding ID:** AEO-003  
**Affected URL:** React `https://imedita-website-react.vercel.app/course-category/*` (`9` pages) & WP `/course-category/*` (`10` pages)  
**Category:** AEO / Content Structure  
**Severity:** Medium  
**Evidence:** Neither WordPress nor React category pages feature a concise **"Track Comparison Matrix"** comparing overlapping courses in the same vendor group (e.g., *CCNA vs CCNA Automation vs CCNP Enterprise vs CCIE EI*; *CEH v13 vs Cyber Security JGP vs Multi-Vendor Firewall*).  
**Why it matters:** Comparison queries ("CCNA vs CCNP", "Which Cisco certification first?", "AWS SAA vs Advanced Networking") trigger high-visibility AEO table snippets and AI overview citations.  
**Recommended fix:** Add a 4-column semantic `<table>` comparison widget (*Track | Prerequisites | Core Focus | Duration/Exam*) to each Category page.  
**Implementation priority:** P2  
**Validation:** Verify semantic `<thead>`/`<tbody>` table markup present on all 9+1 category pages.

**Finding ID:** AEO-004  
**Affected URL:** React `src/components/courses/CourseDetailTemplate.tsx` (`22` non-CCNA courses)  
**Category:** AEO / Accuracy  
**Severity:** High  
**Evidence:** `CourseDetailTemplate.tsx` (lines `1755–1768`) renders `<ComparisonSection />` and `<CareerGrowthRoadmap />` with CCNA-hardcoded defaults (`"Cisco CCNA 200-301 v1.1"`, `"Physical 2611XM routers"`, `"CCNA Certification (200-301)"`) on AWS, Ethical Hacking, Palo Alto, Fortinet, Check Point, and F5 course pages.  
**Why it matters:** Contradictory Cisco hardware/salary claims inside an AWS or Ethical Hacking page confuse LLM extractors and poison direct answer accuracy.  
**Recommended fix:** Port the domain-aware helpers created for `GeoLandingTemplate.tsx` (`geoDomainHelpers.ts`) into `CourseDetailTemplate.tsx` so every course comparison and career table strictly reflects that course's vendor domain.  
**Implementation priority:** P0 (before React cutover)  
**Validation:** Assert string `"200-301"` / `"2611XM"` / `"NOC"` never renders inside `#comparison` or `#career-growth` on `/courses/aws-*`, `/courses/ethical-hacking-*`, or firewall pages.
