# Report 13: CONVERSION RATE OPTIMIZATION (CRO) & UX AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Hero above-the-fold conversion architecture, enquiry forms, CTA hierarchy, mobile usability, pricing/batch friction, and trust triggers across WordPress (`www.imedita.com`) and React (`D:\IMEDITA_WEBSITE_REACT`).

---

## 1. Environment Comparison (WP vs React Lead Experience)

| CRO / UX Dimension | WordPress Production (`www.imedita.com`) | React Redesign (`D:\IMEDITA_WEBSITE_REACT`) | Impact & Opportunity |
|---|---|---|---|
| **Hero Lead Form Visibility** | Slower render (`3.31s` LCP on `/` with HubSpot forms loading across `7` external `hsforms`/`hubspot` scripts); heavy form lag | Clean floating hero lead card on Courses & all 19 Geo pages; side-by-side above fold on Desktop (`1025px+`) and Tablet (`768–1024px`); `CLS = 0` on course pages | React dramatically reduces layout shift and visual clutter, improving above-fold lead focus |
| **Form Submission Mechanism** | Real HubSpot CRM capture via external `hsforms.net` embeds | **Static Preview Limitation:** Submitting hero enquiry reveals WhatsApp (`wa.me`) + `mailto:` + `tel:` links (**no CRM/API backend POST**, user must click a second time to send!) | **CRITICAL CONVERSION FRICTION BEFORE LAUNCH:** Double-step "click Submit, then click WhatsApp/Email" drops completion vs single-click CRM/webhook submission |
| **Pricing / Fee / EMI Expectation** | Hidden behind counseling forms on almost every page except general payment page | Explicit transparent note (*fee shared by admissions based on mode*), but lacks clear fee *range* or EMI starting figure | Adding transparent fee range / installment availability reduces anxiety & pre-qualifies serious leads |
| **Mobile Usability & Overflow** | Minor CLS (`0.0436` on WP AWS Pune), `65` JS files lagging mobile CPUs | Audited `0px` horizontal overflow across all 8 viewports on Courses & all 19 Geo pages (`stickyNav`, back-to-top, clean forms) | React wins decisively on mobile ergonomics once JS bundle is pre-rendered & split |
| **Trust Bar Alignment** | Disparate student counts & broken `/testimonials/` 404 link | Unified `685+` verified stories on Success Stories, Google Review 3-col marquee (`4.8/5 · 2,000+`), real partner/client logos | Align `4.8/5 (2,000+ Google Reviews)` uniformly across Course cards (instead of mixing `4.9/5` vs `4.8/5`) |

---

## 2. Mandatory CRO & UX Findings

**Finding ID:** CRO-001  
**Affected URL:** React `CourseDetailTemplate.tsx`, `CCNACoursePage.jsx`, `GeoLandingTemplate.tsx`, `DemoBookingModal`, `ContactPage.jsx`  
**Category:** CRO / Lead Capture Friction  
**Severity:** Critical (prior to production cutover)  
**Evidence:** Inspecting `CourseDetailTemplate.tsx` (lines `416–436` & `834–857`) and `GeoLandingTemplate.tsx` shows form submission renders *"Because this portal runs without a backend API, send your validated enquiry... below"* with secondary WhatsApp/Email buttons rather than persisting the lead automatically to HubSpot / CRM / API. (`CCNACoursePage.jsx` lines `1090–1094` shows *"Demo Session Reserved!"* purely in local UI state without transmitting any network request!)  
**Why it matters:** On `CCNACoursePage.jsx`, **submitted leads are silently discarded in browser memory** (zero lead captured!), while two-step WhatsApp/mailto dispatch drops mobile completion rates significantly compared to direct API/HubSpot webhook submission.  
**Recommended fix:** Integrate an authenticated serverless CRM/HubSpot/email API endpoint (e.g., `/api/enquiry` Vercel Serverless Function + HubSpot Forms API + optional instant WhatsApp fallback link AFTER confirmed CRM persistence), and eliminate the fake silent state on `CCNACoursePage.jsx`.  
**Implementation priority:** P0 (blocker for production switch)  
**Validation:** Submit test lead in staging -> confirm `POST 200` CRM record created + confirmation timestamp/callback SLA displayed.

**Finding ID:** CRO-002  
**Affected URL:** `https://www.imedita.com/` & `https://www.imedita.com/register-for-demo/` & `https://www.imedita.com/myfees/`  
**Category:** UX / CRO  
**Severity:** High  
**Evidence:** Live WordPress Homepage triggers `66` JS requests (`1,951 KB`, `domInteractiveMs = 5810ms`) loading HubSpot (`7` hosts) + `ipinfo.io`, slowing CTA interactivity; meanwhile `/register-for-demo/` lacks an `<h1>` and offers no agenda for what happens during the demo class.  
**Why it matters:** Slow mobile hydration/script blocking causes bounce before prospects ever click *"Book Free Demo"*.  
**Recommended fix:** Defer non-critical marketing scripts (`GTM`, chat widgets) on interaction/idle, and add a crisp 3-bullet *"What You Experience in Your 60-Min Free Demo"* value box next to the form.  
**Implementation priority:** P1  
**Validation:** Measure `domInteractive` < 2.0s and higher form interaction start rate via GA4 funnel (**DATA ACCESS REQUIRED** to benchmark baseline).

**Finding ID:** CRO-003  
**Affected URL:** `https://www.imedita.com/courses/*` & Geo Landing Pages (`#batches`)  
**Category:** CRO / Information Clarity  
**Severity:** Medium  
**Evidence:** Static batch tables fallback (`CourseDetailTemplate.tsx` line `1838`: `"Rolling Upcoming Batches"` when `isoDate < today`, and `CCNACoursePage.jsx` hardcoded Nov 2026 static dates) and absence of clear downloadable syllabus PDF files (buttons open demo booking modal instead of delivering a sample curriculum preview or clear post-submit instant download).  
**Why it matters:** *"Download Syllabus"* buttons that surprise users with only a phone-number gate without clear expectation (*"Enter details to unlock instant syllabus PDF + schedule"*) elevate form abandonment.  
**Recommended fix:** Clearly label CTA expectation (*"Get Instant Syllabus & Batch Dates"*), auto-trigger verified syllabus summary download after valid CRM submit, and automate rolling next-Monday / next-Saturday dynamic cohort windows.  
**Implementation priority:** P2  
**Validation:** Inspect button copy clarity and verify actual PDF delivery on form completion.
