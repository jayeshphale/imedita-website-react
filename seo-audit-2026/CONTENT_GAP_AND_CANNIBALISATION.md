# Report 12: CONTENT GAP & CANNIBALISATION AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Keyword overlap, duplicate/boilerplate content, missing topical assets vs competitors, and feature parity gaps between `www.imedita.com` (WordPress) and `D:\IMEDITA_WEBSITE_REACT`.

---

## 1. Major Keyword Cannibalisation Matrix

| Competing URL Cluster | Overlapping Target Query | Severity | Root Cause | Exact Fix (Keep / Reposition / Consolidate) |
|---|---|---|---|---|
| **275 `/events/*` URLs** (`ccna-200-301-2`..`66`, `ccie-ei-8`..`35`) vs **23 `/courses/*` URLs** | `ccna 200-301`, `ccie ei`, `fortigate firewall`, `palo alto firewall` | **Critical** | WordPress publishes each recurring monthly batch as an indexed post with exact duplicate `<title>` (58 titled `CCNA 200-301 »`) and `0`-char meta description | **CONSOLIDATE:** Set `noindex` + disable `event-sitemap1/2.xml` immediately; 301 legacy batch URLs to parent `/courses/<slug>/` |
| `/courses/aws-solution-architect-associate-training/` vs `/aws-training-course-pune/` vs `/cloud-computing-courses-pune/` | `aws training in pune`, `cloud computing course pune` | **High** | Overlapping Pune cloud & AWS SAA-C03 buyer intent | **REPOSITION CLEANLY:** Keep Global Course (`/courses/aws-...`) certification/syllabus-focused nationwide; keep `/aws-training-course-pune/` strictly AWS SAA-C03 Baner classroom/local; reposition `/cloud-computing-courses-pune/` strictly as multi-cloud + Terraform/CI-CD foundation (non-AWS-only) |
| `/courses/ethical-hacking-training/` vs `/ceh-ethical-hacking-training-pune/` vs `/cyber-security-course-pune/` vs `/cyber-security-bootcamp/` | `ceh v13 training pune`, `cyber security course pune` | **High** | All 4 target CEH v13 / Ethical Hacking queries across Pune & India | **REPOSITION CLEANLY:** Global CEH course (`ethical-hacking-training`) = national blueprint; `ceh-ethical-hacking-training-pune` = Baner Pune EC-Council classroom + iLabs/voucher; `cyber-security-course-pune` = multi-domain SOC + Network Security + CEH Pune track; `cyber-security-bootcamp` = short sprint format |
| `/hire-from-us/` vs `/corporate-training/` (Live WP) | `corporate networking training` / `hire network engineers` | **Medium** | Identical 153-char meta description (`"Welcome to I-Medita, your premier Ed-Tech..."`) and both lack `<h1>` | Write distinct B2B H1s, unique meta descriptions, and case studies for Corporate Upskilling vs Employer Hiring Desk |
| `/ccna-training-delhi/`, `/ccna-training-bangalore/`, `/ccna-course-chennai/`, `/ccna-training-hyderabad/` | `ccna online training`, `ccna course <city>` | **Medium** | Shared Baner Pune origin story + similar syllabus summary across online-only cities | Enrich each city page with unique city IT-corridor context, local exam center references, and region-relevant alumni outcomes |

---

## 2. Critical Content & Migration Gaps vs Live Production & Competitors

1. **Missing Content Migration Parity in React (40 Blogs, 29 Vouchers, 16 Core Pages, Fortinet Category):**
   - React currently builds **1** blog (`/blog/aws-certification-cost/`) out of **42** WordPress blog URLs (`40` interview/resume/cost articles unmigrated).
   - React omits all **29** exam voucher pages + **16** B2B/International/Policy pages (`corporate-training`, `hire-from-us`, `industrial-visit`, `visa-help-desk`, `accommodation-and-stay`, `payment-modes`, `free-courses`, `privacy-policy`, `refund-policy`, `terms-and-policies`).
   - React omits `/course-category/fortinet-certifications/` even though it lists `/courses/fortinet-firewall-training/` and live WP maintains 10 category hubs.
2. **Non-CCNA Topic Dilution in React `CourseDetailTemplate.tsx`:**
   - Unlike the redesigned `GeoLandingTemplate.tsx`, the 22 non-CCNA React courses via `CourseDetailTemplate.tsx` still display hardcoded CCNA/Cisco table benchmarks & salary stages, leaving AWS, Palo Alto, Fortinet, Check Point, F5, and Ethical Hacking learners reading Cisco IOS lab copy inside comparison blocks.
3. **Competitor Content Gaps (India SERP Findings 2026-12-05):**
   - **Transparent Fee/Batch Ranges & Financing / Voucher Bundling:** Competitors clearly surface upfront fee bands/EMI notes or voucher bundle choices; WP/React hide nearly everything behind form submission.
   - **AI-Era Networking & CEH v13 AI Positioning:** Rivals (`Networkers Home`, `WebAsha`, `InfosecTrain`) aggressively foreground AI-integrated security (`CEH v13 AI`, `AI for NetOps / SD-WAN`), whereas I-Medita's live WP titles/headers rarely spotlight these 2026 updates.
   - **Category Comparison Tables & Quick Guides:** Missing *"Which Track Should I Choose?"* tables inside every Category hub.

---

## 3. Mandatory Findings

**Finding ID:** GAP-001  
**Affected URL:** `https://www.imedita.com/blog/*` (40 unmigrated posts), `/voucher/*` (29), `/course-category/fortinet-certifications/`, and `/corporate-training/` + 15 utility pages  
**Category:** Content Gap / Migration Risk  
**Severity:** Critical  
**Evidence:** Cross-referencing `seo_discovery_meta.json` against `src/App.jsx` shows React only implements **68** canonical routes vs **168** non-event live production URLs (`App.jsx` catches remaining legacy paths with `<Route path="*" element={<Navigate to="/" replace />} />`).  
**Why it matters:** Cutting over DNS from WordPress to the current React build would abruptly de-index 100+ active organic URLs (including 40 high-word-count interview/cost guides and 29 commercial voucher pages) without 301 preservation.  
**Recommended fix:** Prior to cutover, migrate the 40 blogs, 29 voucher pages, `Fortinet` category, and B2B/international/legal pages into React (or run clean subdirectory proxying `www.imedita.com/blog/*` -> WP during phased rollout), and eliminate wildcard `* -> /` in favor of explicit 301 maps + proper 404 handling.  
**Implementation priority:** P0  
**Validation:** Zero unmapped high-traffic WordPress URLs in pre-cutover redirect map test.

**Finding ID:** GAP-002  
**Affected URL:** `src/components/courses/CourseDetailTemplate.tsx` (`22` global course pages, especially AWS, Cyber/CEH, Palo Alto, Fortinet, Check Point, F5)  
**Category:** Content Quality / Topic Accuracy  
**Severity:** High  
**Evidence:** `CourseDetailTemplate.tsx` lines `1755–1768` render `<ComparisonSection />` and `<CareerGrowthRoadmap />` without domain-specific overrides, injecting Cisco hardware (`2611XM`, `CCNA 200-301`) text onto AWS cloud & firewall pages.  
**Why it matters:** Confuses prospective cloud/security students and introduces off-topic keywords that hurt single-intent relevance scoring.  
**Recommended fix:** Reuse the `geoDomainHelpers.ts` domain-mapping pattern inside `CourseDetailTemplate.tsx` so Comparison & Career components display authentic domain content for every course.  
**Implementation priority:** P0  
**Validation:** Inspect DOM text on `/courses/aws-solution-architect-associate-training/` and `/courses/ethical-hacking-training/` confirming zero CCNA hardware leakage.
