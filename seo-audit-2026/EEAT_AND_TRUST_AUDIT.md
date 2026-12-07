# Report 9: E-E-A-T & TRUST AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Experience, Expertise, Authoritativeness, Trustworthiness across instructors, corporate claims, job guarantee rules, policy pages, student testimonials, and review citations on `www.imedita.com` and React preview `D:\IMEDITA_WEBSITE_REACT`.

---

## 1. E-E-A-T Assets Observed (Strengths)

- **Named Credentialed Faculty (`src/data/trainersData.js` & WordPress `/trainers/`):** 11 named instructors including Triple CCIE #46962 (`Saurabh Yadav`, 15+ yrs), Triple CCIE #43614 (`Praveen Mishra`, 12+ yrs), CCIE Sec #37094 (`Baldev Singh`, 15+ yrs), CCIE #41212 (`Sudhanshu Bhat`, 12+ yrs), CCIE EI #60346 (`Surendra Singh`), Cisco CCSI #33871 (`Sugandh Kansal`), plus dedicated Multi-Cloud (`Rahul Kamble`) and DevOps/Automation (`Deep Lepcha`) mentors.
- **Physical Datacenter Lab Proof:** Authentic lab photographs hosted on `imeditaoffload.s3.ap-south-1.amazonaws.com` (Physical hardware racks, Catalyst 9300/ISR 4331 rigs, smart classrooms in Baner, Pune).
- **Editorial Transparency on Verification:** Existing blog `/blog/ccie-verification-tool-how-to-verify-ccie-number/` empowers prospects to independently verify instructor CCIE numbers against official Cisco tools — a top-tier trust signal.
- **Genuine Alumni Proof:** Verified LinkedIn-linked / YouTube interview testimonials (`685+` career transitions cited on Success Stories, `45` documented detailed story cards + YouTube playlist videos).

---

## 2. E-E-A-T & Trust Gaps Identified

1. **Inconsistent Metric Citations Across Pages:**
   - Course schema & badges quote **`4.9/5` by `11,210+` students** (`CCNACoursePage.jsx` / `awsSolutionsArchitect.ts`), while `GoogleReviews.jsx` displays **`4.8/5.0` from `2,000+ Verified Google Reviews`**, and Success Stories quotes `685+ Verified Placements` vs earlier `45`. Unqualified variations look contradictory to discerning buyers and automated quality evaluators.
2. **Author & Reviewer Disconnection on All 41 WordPress Blogs:**
   - High-stakes career & technical articles (`cisco-certification-cost`, `top-ccna-interview-questions`, `ccie-lab-booking-process`) publish under generic `/author/imedita/` instead of attributing expert writers/reviewers (`Saurabh Yadav` / `Sudhanshu Bhat` / `Praveen Mishra`) with dates & `Person` schema.
3. **"Job Guarantee" Public Sentiment Risk (`2026-12-05` Search Verification):**
   - External search results surfaced Quora & aggregator criticism specifically questioning *"100% Job Guarantee"* fine print (mandatory attendance, assessment benchmarks, timeline stipulations). Meanwhile `CCNACoursePage.jsx` states `"100% Written Placement Support"` while `Course` pages advertise `"100% Job Guaranteed"` without always elevating eligibility criteria (`attendance >= 90%`, lab exam clearance, interview participation) above the fold.
4. **Live WordPress Legal Page Typos & Missing H1s (`Trust Hygiene`):**
   - `https://www.imedita.com/privacy-policy/` renders `<h1>Policy Privacy</h1>` (word-order error).
   - `https://www.imedita.com/refund-policy/` renders `<h1>payment, Late Fees & Refund Policies</h1>` (lowercase `payment`).
   - `https://www.imedita.com/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/accommodation-and-stay/` render **0 `<h1>` headings**!
5. **WordPress Trainer Page Structural Defect (`multiH1NonEvent`):**
   - ALL `11` trainer profile pages on live `www.imedita.com/trainers/*` render `h1Count = 2` where the first `<h1>` is literally `"Trainer -"`!

---

## 3. Mandatory E-E-A-T Findings

**Finding ID:** EEAT-001  
**Affected URL:** `https://www.imedita.com/blog/*` (`41` posts) & `https://www.imedita.com/author/imedita/`  
**Category:** E-E-A-T / Authorship  
**Severity:** High  
**Evidence:** All `41` live WP blogs attribute authorship to `/author/imedita/` and emit zero `Person` or `Article`/`BlogPosting` schema (`seo_audit_digest.json`).  
**Why it matters:** Without named human technical reviewers/authors on career/technical guides, Google's Helpful Content and Quality Rater guidelines assign lower E-E-A-T authority than competitors publishing signed instructor tutorials.  
**Recommended fix:** Add visible *"Technical Review by [Instructor Name], [CCIE/Cert #]"* bylines on all 41 blogs linking to their verified `/trainers/.../` page, emit `author` + `reviewedBy` `Person` JSON-LD, and `noindex` generic `/author/imedita/`.  
**Implementation priority:** P1  
**Validation:** Inspect `Article.author` & visible byline links on 100% of blog articles.

**Finding ID:** EEAT-002  
**Affected URL:** `https://www.imedita.com/privacy-policy/`, `/refund-policy/`, and `https://imedita.com/` React policy migration gaps  
**Category:** Trust / Legal Compliance  
**Severity:** High  
**Evidence:** Live WP `/privacy-policy/` has `<h1>Policy Privacy</h1>` and `/refund-policy/` has `<h1>payment, Late Fees & Refund Policies</h1>`; React codebase currently lacks local routes for `/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/`, pointing footer links out to `https://imedita.com/...` (non-www 301).  
**Why it matters:** Legitimate training businesses selling multi-lakh CCIE/Job-Guarantee programs lose trust when legal terms have typos or bounce to external URLs mid-checkout.  
**Recommended fix:** Fix WP H1s immediately (`Privacy Policy` and `Payment, Late Fees & Refund Policies`), migrate clean policy components into React before launch, and display Baner Pune corporate registration & GST/support details cleanly.  
**Implementation priority:** P1  
**Validation:** HTTP `200`, clean `<h1>`, and canonical self-reference across all legal pages.

**Finding ID:** EEAT-003  
**Affected URL:** `https://www.imedita.com/courses/job-guaranteed-training-for-network-engineers/`, `/courses/job-guaranteed-training-for-cyber-security-engineers/`, `CCNACoursePage.jsx`  
**Category:** E-E-A-T / Verifiable Claims  
**Severity:** Medium  
**Evidence:** External search review sentiment (`2026-12-05`) highlights user skepticism around conditional job guarantee terms; `CCNACoursePage.jsx` quotes `11,210+` students / `4.9/5` in `Course` microdata while `GoogleReviews.jsx` quotes `4.8/5.0` from `2,000+` Google Reviews.  
**Why it matters:** Transparent scoping of ratings (*Google Reviews* vs *internal feedback*) and prominent placement of Job Guarantee terms protects brand credibility and satisfies Google structured data review guidelines.  
**Recommended fix:** Align visible rating badges strictly with verified third-party review counts (`4.8/5 on Google (2,000+ reviews)`), remove synthetic avatar/demo claims where unbacked, and link *"See Job Guarantee Eligibility Terms"* next to any guarantee badge.  
**Implementation priority:** P2  
**Validation:** Content review confirming 100% consistent rating metrics and explicit terms visibility.
