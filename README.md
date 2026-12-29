# I-Medita Website React — Master Documentation

**Single Source of Truth Documentation** for **I-Medita Learning Solutions Private Limited**  
**Last Verified:** December 22, 2026  
**Live Preview:** https://imedita-website-react.vercel.app/  
**Official Business Domain:** https://www.imedita.com/  
**GitHub Repository:** https://github.com/jayeshphale/imedita-website-react.git  
**Local Workspace:** `D:\IMEDITA_WEBSITE_REACT`  

> This single file consolidates all architecture guides, routing inventories, Google Sheets live batch integration specs, design tokens, SEO/AEO/GEO strategy, security & environment configuration, non-technical operations troubleshooting, QA gates, and Vercel deployment/rollback procedures into one authoritative document.

---

## Table of Contents

1. [Project Overview & Architecture for Beginners](#1-project-overview--architecture-for-beginners)
2. [Complete Project Structure Reference](#2-complete-project-structure-reference)
3. [Routing & Page Management (160 Indexed Routes + 404 = 161 SSG Pages)](#3-routing--page-management-160-indexed-routes--404--161-ssg-pages)
4. [Google Sheets Live Batch Integration](#4-google-sheets-live-batch-integration)
5. [Design System & UI Standards](#5-design-system--ui-standards)
6. [Security, Environment Variables & Lead Capture (`/api/enquiry`)](#6-security-environment-variables--lead-capture-apienquiry)
7. [SEO, AEO & GEO Architecture](#7-seo-aeo--geo-architecture)
8. [Non-Technical Operations & Troubleshooting Handbook](#8-non-technical-operations--troubleshooting-handbook)
9. [Developer Maintenance, QA, Deployment & Rollback Runbook](#9-developer-maintenance-qa-deployment--rollback-runbook)
10. [Pending Owner & Operations Action Items](#10-pending-owner--operations-action-items)

---

## 1. Project Overview & Architecture for Beginners

### 1.1 Tech Stack & Locked Versions (`package.json`)

| Technology | Package / Version | Plain-English Role in I-Medita |
|---|---|---|
| **React** | `react` `19.3.1`, `react-dom` `19.3.1` | Component UI library powering every page, interactive filter tab, modal, and form |
| **React Router** | `react-router-dom` `7.18.5` | Client & SSR route matching across 160 indexed URLs and `/__404__/` fallback |
| **Vite** | `vite` `8.3.5`, `@vitejs/plugin-react` `6.1.2` | Dev server (`http://localhost:5173/`), production bundler, and SSR bundle compiler |
| **TypeScript** | Strict `.ts`/`.tsx` (`tsconfig.json`) | Compile-time type safety for courses, blogs, geo pages, info pages, and batch records |
| **CSS Modules** | Scoped `*.module.css` + tokens | Prevents style collisions across templates (`InfoPageTemplate`, `BatchSchedule`, `TrainerProfilePage`) |
| **PapaParse** | `papaparse` `5.7.2` | Parses live Google Sheets `Website_Export` CSV data directly in the browser |
| **UI & Motion** | `lucide-react` `1.63.0`, `gsap` `3.15.1`, `lenis` `1.3.27`, `three` `0.187.0` | SVG iconography, smooth scroll (desktop), and interactive hero/lab visuals |
| **Tooling** | `oxlint` `1.89.0`, `sharp` `0.35.5`, `vercel` `65.14.0` | Fast lint verification, image optimization, and Vercel deployment CLI |

### 1.2 Two-Layer System Architecture

1. **Static Pre-Rendered Content Layer (Built into `dist/`):**
   - Page layouts, course syllabi, trainer dossiers, voucher guides, 41 blog articles, 19 geo/bootcamp pages, and JSON-LD structured data are pre-rendered into static HTML at build time (`npm run build` → `scripts/prerender-ssr.mjs` emits **161** HTML pages into `dist/`).
2. **Live Dynamic Data Layer (Google Sheets + Serverless CRM API):**
   - **Upcoming Batches:** Operations updates `Batch_Master` in Google Sheets → formulas publish safe columns to `Website_Export` → visitor browsers fetch the public CSV via `batchFeedService.ts`, filter/sort in IST (`Asia/Kolkata`), display via `BatchSchedule.tsx`, and auto-refresh every **5 minutes** — requiring **zero code edits and zero Vercel redeploys**.
   - **Lead Capture:** Enquiry forms POST to Vercel Serverless endpoint `/api/enquiry` (`api/enquiry.js`), which sanitizes input, enforces rate limits/honeypot, and forwards leads to HubSpot or a configured CRM webhook (failing closed with direct WhatsApp/Email actions when CRM env vars are unset).

```text
Google Sheets Workbook (Batch_Master: internal audit/controls omitted from frontend)
      ↓  (Formula exports ONLY 23 safe public columns)
Website_Export Tab
      ↓  (HTTPS CSV Feed via VITE_BATCH_FEED_URL)
src/services/batchFeedService.ts  (PapaParse + IST date filter + dedup + 5-min auto-refresh)
      ↓  (React useBatchFeed hook via useSyncExternalStore)
src/components/batches/BatchSchedule.tsx
      ├── Homepage (/) & /blog/aws-certification-cost/ (via BatchesSection.jsx)
      └── All 23 Global Course Pages (/courses/<slug>/)
            ├── 22 pages via CourseDetailTemplate.tsx
            └── 1 custom page via CCNACoursePage.jsx
      ↓
Visitors (Desktop table & 390px stacked mobile cards + DemoBookingModal / Enquiry CTAs)
```

---

## 2. Complete Project Structure Reference

```text
D:\IMEDITA_WEBSITE_REACT\
├── api/
│   └── enquiry.js                    # Serverless POST /api/enquiry handler (HubSpot / Webhook, rate limit, fail-closed)
├── public/
│   ├── assets/                       # Static SVGs, diagrams, course illustrations
│   ├── llms.txt                      # AI / GEO discovery manifesto for LLM crawlers
│   ├── robots.txt                    # Search crawler directives (Disallow: /api/)
│   └── sitemap.xml                   # Authoritative 160-URL sitemap consumed by prerender & crawlers
├── scripts/
│   └── prerender-ssr.mjs             # Node SSR runner emitting 161 static HTML pages into dist/
├── src/
│   ├── assets/                       # Bundled imagery (e.g., src/assets/trainers/*.webp for HeroTrainersStage)
│   ├── components/
│   │   ├── about/                    # About page narrative, timeline, lab tour & photo lightbox sections
│   │   ├── batches/                  # BatchSchedule.tsx, BatchSchedule.module.css, BatchesSection.jsx
│   │   ├── blog-aws/, blog-common/, blog-system/   # Shared FAQAccordion, breadcrumbs, editorial blocks
│   │   ├── campus/, career/, categories/, common/  # CampusLife, ScrollRevealManager, TopCategories
│   │   ├── comparison/, contact/, courses/         # CourseDetailTemplate.tsx, CourseCurriculum.tsx
│   │   ├── demo/, editorial-journal/, faq/, footer/# DemoRequestSection, DemoBookingModal, Footer
│   │   ├── hero/, immersive/         # HeroSlider, HeroTrainersStage (layered cutouts), immersive shaders
│   │   ├── info-pages/               # InfoPageTemplate.tsx & CSS (serves 18 info routes incl. legal/myfees/sitemap)
│   │   ├── labs/, landing-pages/, layout/, marquee/# CinematicLabShowcase, GeoLandingTemplate, MainLayout
│   │   ├── navigation/, partners/, reviews/        # MainNavbar, AuthorizedPartnersSection, GoogleReviewsSection
│   │   ├── success-stories/, trainers/, voucher-system/, whychoose/
│   ├── context/                      # ExperienceContext, experienceStore, SsrPreloadContext
│   ├── data/                         # 23 courses/, 19 landing-pages/, 10 categories/, blogs/, vouchers/, trainersData.js, infoPagesData.ts
│   ├── hooks/                        # useCountUp.js, useRevealOnScroll.ts
│   ├── pages/                        # HomePage, CCNACoursePage, CoursePage, InfoPage, TrainerProfilePage, VoucherPage, etc.
│   ├── services/
│   │   └── batchFeedService.ts       # Central Google Sheets CSV parser, validator, cache & 5-min store
│   ├── styles/                       # design-tokens.css, global.css, scroll-animations.css, hero.css, navbar.css
│   ├── types/                        # TS interfaces (course.ts, geoLanding.ts, blog.ts, infoPage.ts, etc.)
│   ├── utils/                        # enquiryClient.ts, seoHelpers.ts, domainContentHelpers.ts
│   ├── App.jsx                       # Route manifest, trailing-slash parity, legacy <Navigate> aliases, AppErrorBoundary
│   ├── entry-server.tsx              # SSR HTML & route head/JSON-LD generator
│   ├── main.jsx                      # Client mount with route preloading
│   └── routeRegistry.js              # Dynamic chunk registry & URL path matching
├── .env.example                      # Safe env template (no real credentials)
├── .gitignore                        # Excludes node_modules, dist, dist-ssr, .env*, .vercel, scratch/
├── .oxlintrc.json                    # Oxlint configuration
├── index.html                        # Root HTML shell
├── package.json                      # Dependencies & scripts
├── README.md                         # This single master documentation file
├── tsconfig.json                     # TypeScript configuration
├── vercel.json                       # Security headers, CSP, trailingSlash, 44 permanent redirects
└── vite.config.js                    # Vite build & chunking configuration
```

### Key File Safety Rules
- **High-Risk Shared Infrastructure (Full QA + `npm run build` required after edits):** `src/services/batchFeedService.ts`, `src/components/batches/BatchSchedule.tsx`, `src/App.jsx`, `src/entry-server.tsx`, `src/routeRegistry.js`, `api/enquiry.js`, `vercel.json`, `index.html`.
- **SSR Guard Rule:** Never read `window`, `document`, or start intervals directly during module load or render without `typeof window !== 'undefined'` or `useEffect`, otherwise `scripts/prerender-ssr.mjs` will throw `ReferenceError` in Node.js.
- **Sticky Anchor Preservation:** Keep `id="batches"` on `<BatchSchedule />` and `#enquiry-desk` on `InfoPageTemplate` enquiry sidebars so deep links and CTAs scroll properly.

---

## 3. Routing & Page Management (160 Indexed Routes + 404 = 161 SSG Pages)

### 3.1 Complete Route Inventory by Category

| Route Group | Count | Primary Renderer | Live Google Sheets Batches? |
|---|---:|---|---|
| Homepage (`/`) | 1 | `HomePage.jsx` → `BatchesSection.jsx` | Yes (`variant="homepage"`) |
| Courses Catalog (`/courses/`) | 1 | `CoursesCatalogPage.tsx` | Links to all 23 courses |
| Global Course Detail (`/courses/<slug>/`) | 23 | `CCNACoursePage.jsx` (1) + `CoursePage.tsx` → `CourseDetailTemplate.tsx` (22) | Yes — All 23 (`variant="course"`) |
| Course Categories (`/course-category/<slug>/`) | 10 | `CourseCategoryPage.tsx` → `CourseCategoryTemplate.tsx` | No |
| Geo & Bootcamp Landing (`/<slug>/`) | 19 | `GeoLandingPage.tsx` → `GeoLandingTemplate.tsx` | No |
| Blog Hub & Articles (`/blog/`, `/blog/<slug>/`) | 42 | `BlogIndexPage.tsx`, `AWSCertificationCostBlog.jsx`, `BlogPostPage.tsx` | `/blog/aws-certification-cost/` embeds `BatchesSection` |
| Vouchers Hub & Vendor Pages (`/vouchers/`, `/voucher/<slug>/`) | 31 | `VoucherPage.tsx` | No |
| Trainers Directory & Dossiers (`/trainers/`, `/trainers/<slug>/`) | 12 | `TrainerProfilePage.jsx` (1 directory + 11 profiles) | No |
| Core & Info Pages (`/about-us/`, `/contact/`, `/success-stories/`, + 18 `InfoPage`) | 21 | `AboutPage`, `ContactPage`, `SuccessStoriesPage`, `InfoPageTemplate` | No |
| Custom 404 (`/__404__/` → `404.html`) | 1 | `NotFoundPage.jsx` | — |
| **Total Emitted SSG Pages (`dist/`)** | **161** | `scripts/prerender-ssr.mjs` | **25 pages** consume live CSV |

### 3.2 All 23 Global Course Slugs (`VALID_COURSE_SLUGS`)

1. `/courses/ccna-training/` (`ccna-training` — custom `CCNACoursePage.jsx`)
2. `/courses/ansible-for-network-engineers/` (`ansible-for-network-engineers`)
3. `/courses/aws-advanced-networking-specialty/` (`aws-advanced-networking-specialty`)
4. `/courses/aws-solution-architect-associate-training/` (`aws-solution-architect-associate-training`)
5. `/courses/cisco-ise-training/` (`cisco-ise-training`)
6. `/courses/vpn-training/` (`vpn-training`)
7. `/courses/ccie-training/` (`ccie-training`)
8. `/courses/ccie-security-training/` (`ccie-security-training`)
9. `/courses/checkpoint-firewall-training/` (`checkpoint-firewall-training`)
10. `/courses/ccnp-security-training/` (`ccnp-security-training`)
11. `/courses/ccnp-training/` (`ccnp-training`)
12. `/courses/cisco-devnet-associate-training/` (`cisco-devnet-associate-training`)
13. `/courses/sd-wan-training/` (`sd-wan-training`)
14. `/courses/cisco-sda-training/` (`cisco-sda-training`)
15. `/courses/job-guaranteed-training-for-cyber-security-engineers/` (`job-guaranteed-training-for-cyber-security-engineers`)
16. `/courses/ethical-hacking-training/` (`ethical-hacking-training`)
17. `/courses/f5-training/` (`f5-training`)
18. `/courses/fortinet-firewall-training/` (`fortinet-firewall-training`)
19. `/courses/job-guaranteed-training-for-network-engineers/` (`job-guaranteed-training-for-network-engineers`)
20. `/courses/ccna-automation-training/` (`ccna-automation-training`)
21. `/courses/multi-vendor-training/` (`multi-vendor-training`)
22. `/courses/palo-alto-firewall-training/` (`palo-alto-firewall-training`)
23. `/courses/ansible-network-automation-training/` (`ansible-network-automation-training`)

### 3.3 All 19 Geo & Bootcamp Landing Routes

- **Pune Local Tracks (7):** `/aws-training-course-pune/`, `/ccie-training-pune/`, `/ccna-training-course-pune/`, `/ccnp-training-pune/`, `/cloud-computing-courses-pune/`, `/cyber-security-course-pune/`, `/ceh-ethical-hacking-training-pune/`
- **Online Regional Cities (8):** `/ccie-training-delhi/`, `/ccie-training-bangalore/`, `/ccna-course-chennai/`, `/ccna-training-bangalore/`, `/ccna-training-delhi/`, `/ccna-training-hyderabad/`, `/ccnp-training-bangalore/`, `/ccnp-training-delhi/`
- **Pan-India Intensive Bootcamps (4):** `/ccna-bootcamp/`, `/ccnp-bootcamp/`, `/cyber-security-bootcamp/`, `/ccie-bootcamp/`

### 3.4 Category, Info, Trainer & Legacy Redirect Summary

- **10 Category Routes (`/course-category/<slug>/`):** `cisco-certifications`, `job-guarantee-courses`, `cyber-security`, `checkpoint-certifications`, `ec-council-certifications`, `f5-networks-certifications`, `palo-alto-certifications`, `fortinet-certifications`, `network-automation-certifications`, `aws-certifications`.
- **18 Info Routes (`InfoPageTemplate.tsx`):**
  - *Legal Workspace (sticky Clause Directory + Policy Switcher):* `/privacy-policy/`, `/terms-and-policies/`, `/refund-policy/`
  - *Utility Portals:* `/myfees/` (4 verified payment channels + security bar), `/payment-modes/` (Kotak NEFT/IFSC), `/submit-support-ticket/` (3-step SLA bar + category topic chips), `/register-for-demo/`
  - *Resource Hubs (search + track filter pills):* `/interview-guides/` (25 guides), `/resume-samples/`, `/free-courses/` (7 playlists, 60+ hrs), `/gallery/`
  - *Interactive Directory:* `/sitemap/` (live keyword search + category tabs covering courses, categories, 19 geo/bootcamps, vouchers, blogs, institutional/legal desks)
  - *B2B & International:* `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/`, `/visa-help-desk/`, `/accommodation-and-stay/`, `/frequently-asked-questions/`
- **Trainers (`/trainers/` & 11 `/trainers/<slug>/`):** Single unified filterable dossier roster on `/trainers/` (avoiding duplicate sections) + Track Ownership Matrix + Google Reviews + Campus Life + Placement Partners + Live Demo section above footer. All 11 mentors use crisp `500×500` square studio portraits (`Saurabh Yadav`, `Praveen Mishra`, `Baldev Singh`, `Sudhanshu Bhat`, `Surendra Singh`, `Shubham Singh`, `Vikas Nichal`, `Deep Lepcha`, `Rahul Kamble`, `Sugandh Kansal`, `Shweta Goswami`), while `HeroTrainersStage.jsx` retains local layered `.webp` cutouts for Homepage Slide 1.
- **44 Permanent Redirects (`vercel.json`):** Maps legacy WordPress slugs cleanly (e.g., `/events/` → `/courses/`, `/courses/ccna/` → `/courses/ccna-training/`, `/our-trainers/` → `/trainers/`).

### 3.5 Safely Adding a New Route
1. Add data module (e.g., `src/data/courses/<slug>.ts`) and register in its index (`src/data/courses/index.ts` + `VALID_COURSE_SLUGS` in `batchFeedService.ts` if applicable).
2. Register route with and without trailing `/` in `src/App.jsx`, chunk loader in `src/routeRegistry.js`, and head/JSON-LD resolver in `src/entry-server.tsx`.
3. Add canonical trailing-slash `<loc>` entry in `public/sitemap.xml`.
4. Run `npx tsc --noEmit && npm run lint && npm run build` and verify emitted SSG page count increments by `1`.

---

## 4. Google Sheets Live Batch Integration

### 4.1 23-Column Public `Website_Export` Contract

The React frontend strictly parses ONLY the **23 public columns** in `Website_Export!A1:W1`. Internal columns (`max_seats_internal`, `enrolled_count_internal`, meeting links, owner names, coordinator notes) remain strictly inside `Batch_Master` and never reach the browser.

| # | Header | Required | Accepted Values & Frontend Behavior |
|---:|---|---|---|
| 1 | `batch_id` | **Yes** | Unique string (e.g., `IMP-008`). Deduplicated in `batchFeedService.ts` (duplicates dropped). |
| 2 | `course_slug` | **Yes** | Must match one of the 23 `VALID_COURSE_SLUGS`. Primary join key for `/courses/<slug>/`. |
| 3 | `course_name` | **Yes*** | Canonical name (`batch_title` fallback). Clickable link on Homepage table. |
| 4 | `batch_title` | **Yes*** | Cohort label (e.g., `CCNA 200-301 (Regular)`). |
| 5 | `start_date` | **Yes** | `YYYY-MM-DD` or `dd-mmm-yyyy`. Validated calendar date `>= today` in **IST (`Asia/Kolkata`)**. |
| 6 | `start_date_label` | Optional | Display label (auto-formatted cleanly if omitted). |
| 7 | `start_time_start` | Optional | `HH:mm` / `HH:mm:ss` / `10:00 AM`. Paired cleanly with `start_time_end`. |
| 8 | `start_time_end` | Optional | End time string. |
| 9 | `time_zone` | Optional | `Asia/Kolkata` displays as `IST`; `UTC`, `EST`, `GST` supported. |
| 10 | `days` | Optional | `Sat - Sun`, `Mon - Thu`, `Regular`, `Weekends` (`Flexible Schedule` fallback). |
| 11 | `delivery_mode` | Optional | `Classroom`, `Live Online`, `Hybrid`, `Fast Track`. Styled blue or green badge. |
| 12 | `lab_environment` | Optional | Hardware/rack pod subtitle beneath delivery badge. |
| 13 | `duration` | Optional | e.g., `80 Hours (2-3 Months)`. |
| 14 | `trainer_name` | Optional | Displays `Mentor: <name>` when provided. |
| 15 | `lifecycle_status` | **Yes** | Only **`Upcoming`** renders. `Started`, `Completed`, `Cancelled` are excluded. |
| 16 | `availability_status` | **Yes** | `Admissions Open`, `Seats Available`, `Filling Fast`, `Few Seats Left`, **`Sold Out`**, **`Full`**. |
| 17 | `visibility` | **Yes** | `Public`, `Homepage_Only`, `Course_Only`. `Draft`/`Hidden` excluded. |
| 18 | `show_on_homepage` | Conditional | Must be `TRUE` (with `Public` or `Homepage_Only`) to appear on Homepage `/`. |
| 19 | `homepage_category_tab` | Conditional | `enterprise`, `security`, or `cloud` (powers Homepage track tabs). |
| 20 | `enquiry_url` | Optional | Safe `https://` or `/...` fallback CTA (`javascript:`/`data:` blocked). |
| 21 | `registration_url` | Optional | Safe external/internal link; shows `Register Now` unless `Sold Out` / `Full`. |
| 22 | `seat_information` | Optional | Shown beneath status badge if distinct. |
| 23 | `display_order` | Optional | Ascending integer sort (`9999` default), then `start_date`. |

### 4.2 Service & UI Behavior (`batchFeedService.ts` & `BatchSchedule.tsx`)
- **Feed Resolution:** Uses `import.meta.env.VITE_BATCH_FEED_URL`, falling back to `DEFAULT_BATCH_FEED_URL` (`https://docs.google.com/spreadsheets/d/1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ/gviz/tq?tqx=out:csv&sheet=Website_Export`).
- **Auto-Refresh & Deduplication:** Module singleton store (`useSyncExternalStore`) shares one in-flight `fetch()`, caches for **5 minutes (`300,000 ms`)**, refreshes on interval while subscribed, and revalidates on browser tab focus (`visibilitychange`).
- **Strict State Handling:**
  - **Loading:** Accessible skeleton shimmer (`role="status"`).
  - **Populated:** Responsive table on desktop (`> 960px`); zero-overflow 2-col/1-col stacked cards on mobile (`<= 960px`).
  - **Sold Out / Full Preservation:** Displays red `Sold Out` / `Full` pill, hides registration links, and turns action button into `"Enquire Next Date"`.
  - **Empty (`0` active matches):** Renders exact copy `"Upcoming batch dates will be announced soon."` + enquiry CTA.
  - **Error / HTML / Missing Headers:** Renders alert card (`role="alert"`) + **Retry Feed** + enquiry fallback — never injects fake dates.

---

## 5. Design System & UI Standards

- **Visual Direction:** Clean light editorial surfaces (`#ffffff` / `#f8fafc` / `#f1f5f9`) alternating intentionally with precision dark-navy showcases (`#040d1e` / `#0b1120`, `#38bdf8` cyan glow, `#0c6bf5` primary action blue) — zero consecutive bands share identical card scaffolds.
- **Tokens (`src/styles/design-tokens.css`):**
  - `--color-bg-primary` (`#ffffff`), `--color-bg-secondary` (`#f8fafc`), `--color-bg-muted` (`#f1f5f9`), `--color-bg-ink` (`#0b1120`)
  - `--color-brand-blue` (`#0b63e5`, `5.17:1` contrast with `#ffffff`), `--color-brand-bright` (`#0369a1`), `--color-brand-emerald` (`#047857`)
  - `--color-text-primary` (`#0f172a`), `--color-text-secondary` (`#334155`), `--color-text-muted` (`#475569`)
- **Typography:**
  - `--font-sans`: `'Plus Jakarta Sans'` (UI, tables, navigation, headings with `text-wrap: balance`)
  - `--font-editorial`: `'Newsreader'` (pull quotes & editorial highlights)
  - `--font-mono`: `'JetBrains Mono'` (exam codes, CCIE numbers, CLI commands, `tabular-nums` on dates/prices/indices)
- **Engineering Rules (`oxlint` & Craft Checklist):**
  - Explicit `transition-property` only (no `transition: all`).
  - Top-aligned avatar framing (`object-fit: cover; object-position: center top`) so mentor faces never crop.
  - Strict `@media (prefers-reduced-motion: reduce)` support disabling Lenis smooth scroll and CSS animations.
  - `overflow-x: clip` and `minmax(0, 1fr)` grid tracks guaranteeing `0px` horizontal overflow across `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `360px`.

---

## 6. Security, Environment Variables & Lead Capture (`/api/enquiry`)

### 6.1 Environment Variables (`.env.example`)

| Variable | Layer | Browser Exposed? | Purpose |
|---|---|---|---|
| `VITE_BATCH_FEED_URL` | Frontend (Vite build) | Yes (read-only CSV URL) | Overrides Google Sheets `Website_Export` CSV endpoint |
| `HUBSPOT_PORTAL_ID` | Serverless (`/api/enquiry`) | **No** | Primary HubSpot CRM portal ID |
| `HUBSPOT_FORM_GUID` | Serverless (`/api/enquiry`) | **No** | Primary HubSpot form GUID |
| `HUBSPOT_ACCESS_TOKEN` | Serverless (`/api/enquiry`) | **No (Secret)** | Optional HubSpot Private App Bearer token |
| `ENQUIRY_WEBHOOK_URL` | Serverless (`/api/enquiry`) | **No** | Optional JSON webhook fallback |
| `ENQUIRY_WEBHOOK_SECRET` | Serverless (`/api/enquiry`) | **No (Secret)** | Sent as `x-enquiry-secret` webhook header |

> **Security Rule:** Never prefix secrets or tokens with `VITE_`, and never commit `.env`, `.env.local`, or `.vercel` files.

### 6.2 HTTP Security Headers (`vercel.json`)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`
- **`Content-Security-Policy` (`connect-src`):** Whitelists `'self'`, `https://docs.google.com`, `https://*.googleusercontent.com`, and Google Analytics (`www.google-analytics.com`, `region1.google-analytics.com`). Changing the CSV host requires updating `connect-src` and redeploying.
- **Preview Indexing Guard:** All `*.vercel.app` hosts receive `X-Robots-Tag: noindex, nofollow`.

### 6.3 Serverless Lead API (`api/enquiry.js`) & Dependencies
- **Validation & Rate Limiting:** Restricts to `POST` (`405` otherwise), caps IP rate limit to `8` requests / `60s`, drops `companyTrap` honeypot bots silently, strips ASCII control characters, validates email and 7–15 digit phone numbers, and enforces a `10s` upstream `AbortController` timeout.
- **Fail-Closed CRM Fallback:** When HubSpot/Webhook env vars are missing, `/api/enquiry` returns `503 CRM_NOT_CONFIGURED` and `enquiryClient.ts` displays honest WhatsApp/Email/Phone dispatch links instead of faking lead storage.
- **Dependency Audit:** Production runtime tree (`npm audit --omit=dev`, `12` packages) has **0 vulnerabilities**. Any transitive advisories reside strictly in the local `vercel` devDependency CLI tooling and are never bundled into `dist/` or `api/enquiry.js`.

---

## 7. SEO, AEO & GEO Architecture

- **Authoritative Entity (`EducationalOrganization` + `LocalBusiness`):**
  - Name: `I-Medita Learning Solutions` (`alternateName: "I-Medita"`), founded `2014`.
  - **Campus Truth Guardrail:** Sole physical classroom campus is **Baner, Pune** (`3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045`). Non-Pune geo landing pages accurately state **Live Online Instructor-Led Training + 24/7 Remote Rack Access** without inventing fake physical branches.
- **AI Crawler Discovery (`public/llms.txt` & `public/robots.txt`):** Concise entity summary, course tracks, verified CCIE mentors, voucher hubs, and canonical directory links (`Disallow: /api/`).
- **Schema.org Coverage (`src/entry-server.tsx` & `src/utils/seoHelpers.ts`):** Every route emits SSR-hydrated canonical links (`https://www.imedita.com/<path>/`), Open Graph/Twitter tags, unique single `<h1>`, `BreadcrumbList`, plus entity schemas (`Course` / `CourseInstance`, `Person`, `BlogPosting`, `FAQPage`, `CollectionPage`/`ItemList`, `Product`/`Offer` only when real verified data exists — zero fabricated ratings or fake guarantees).

---

## 8. Non-Technical Operations & Troubleshooting Handbook

**Role Legend:** 🟢 Operations Staff (Google Sheets / Browser check) | 🟡 Technical Admin (Sheets Formulas / Vercel Env) | 🔴 Developer (Code / `vercel.json` / Git)

### Quick Operations & Error Resolution Matrix

| Symptom / Error Message | Likely Cause | Fix & Owner |
|---|---|---|
| **"Upcoming batch dates will be announced soon."** shown when batches exist in Sheet | `lifecycle_status` ≠ `Upcoming`, `visibility` = `Draft`/`Hidden`, `start_date` is past IST, `show_on_homepage` = `FALSE`, `data_quality = WARNING` blocking `Batch_Master!AP`, or broken `__xludf.DUMMYFUNCTION` in `Website_Export!A2` | 🟢 Check `Website_Export` tab & click **Refresh Schedule**. 🟡 Verify `Batch_Master!AP` formula & fix `Website_Export!A2` native `=IFERROR(SORT(FILTER(...)), "")`. |
| **Old batch date/time still visible** | Browser cache (< 5 min old) or row still marked `Upcoming` + `Public` | 🟢 Set old row `visibility = Hidden` or `lifecycle_status = Completed`/`Cancelled` in `Batch_Master`; click **Refresh Schedule**. |
| **"Live batch schedule is temporarily unavailable"** / CSV HTML error | `VITE_BATCH_FEED_URL` points to `/edit` or SharePoint login instead of CSV, or Sheet access is Restricted | 🟡 Open CSV URL in Incognito (`Ctrl+Shift+N`). It must return raw text starting with `batch_id,course_slug,...`. Enable View access or Publish `Website_Export` as CSV. |
| **Batch appears in `Website_Export` but missing on Course page** | Typo in `course_slug`, past date, or duplicate `batch_id` | 🟢 Pick `course_slug` strictly from dropdown `Courses_Master!B2:B24`, use unique `batch_id`, and enter future IST calendar date (`YYYY-MM-DD`). |
| **`Refused to connect ... Content Security Policy`** in Console | New CSV domain not listed under `connect-src` in `vercel.json` | 🔴 Add host to `vercel.json` `connect-src`, run build checks, and redeploy after approval. |
| **Register button missing on Sold Out batch** | Expected behavior for `Sold Out` / `Full` status | 🟢 Intentional safeguard: UI swaps external registration to **Enquire Next Date** waitlist CTA. |
| **Build crash: `window is not defined` or missing `#root`** | Browser API executed at module/render level during SSR, or `vite build` skipped before `prerender` | 🔴 Guard with `typeof window !== 'undefined'` / `useEffect`; always run full `npm run build`. |
| **Oxlint `react(set-state-in-effect)` warning** | Calling `setState` synchronously inside `useEffect` | 🔴 Derive state during render (e.g., slug-keyed state or `useSyncExternalStore`). |
| **Vercel CLI error: version `< 47.2.2`** | Calling outdated global `vercel` instead of project-pinned CLI `65.14.0` | 🟡 / 🔴 Run `npx --no-install vercel` inside `D:\IMEDITA_WEBSITE_REACT`. |

> **Non-Technical Staff Guardrail:** Never rename columns in `Website_Export!A1:W1`, never publish `Batch_Master`/`Dashboard` tabs publicly, and never edit `.ts`/`.tsx`/`.jsx`/`.json` files.

---

## 9. Developer Maintenance, QA, Deployment & Rollback Runbook

### 9.1 Verified Local Commands (`D:\IMEDITA_WEBSITE_REACT`)

```powershell
npm ci                  # Clean install exact locked versions from package-lock.json
npm run dev             # Starts Vite dev server on http://localhost:5173/ (use -- --port 5173 --strictPort if needed)
npx tsc --noEmit        # TypeScript static typecheck (must exit 0)
npm run lint            # Runs oxlint across src/ (must report 0 warnings, 0 errors)
npm run build           # Vite client build + SSR build + 161-route SSG prerender into dist/
npm run preview         # Serves built dist/ locally for final production check
```

### 9.2 Verified Quality Assurance Baseline (Dec 22, 2026)
- `npx tsc --noEmit`: **0 errors**
- `npm run lint`: **0 warnings, 0 errors** across `297` files
- `npm run build`: **`SSG_SSR_COMPLETE: 161 pages emitted cleanly into dist/`**
- Live Batch Unit Tests: **`16/16` passed** (statuses, `dd-mmm-yyyy`, invalid/past IST rejection, dedup, HTML CSV rejection)
- Playwright Visual & Functional QA: Verified `/` (desktop + 390px mobile + batch tabs), all `23` course routes, all `18` info routes (including legal switcher, `myfees`, `submit-support-ticket` topic chips, interactive `sitemap` search/filters, `interview-guides` filters, `free-courses`), and `/trainers/` directory + profile portraits (`HTTP 200`, `0` broken images, `0` console/page errors, `0px` horizontal overflow).

### 9.3 Safe Change & Deployment Flow

1. Make minimal scoped changes → check `git status --short` (confirm no `.env*` or `scratch/` files staged).
2. Run `npx tsc --noEmit && npm run lint && npm run build`.
3. Verify visually in Chrome at `1440px` and `390px` (`npm run dev` or `npm run preview`).
4. **Commit & Push** *(after approval)*:
   ```powershell
   git add <files>
   git commit -m "feat(scope): clear summary"
   git push origin main
   ```
5. **Vercel Preview → Production** *(after approval)*:
   ```powershell
   npx --no-install vercel               # Safe *.vercel.app preview first
   npx --no-install vercel --prod --yes  # Promote to https://imedita-website-react.vercel.app/
   ```
6. **Emergency Instant Rollback:** In Vercel Dashboard → `imedita-website-react` → **Deployments** → **`...` → Instant Rollback** on the last healthy production deploy (restores live site in seconds), or `npx --no-install vercel promote <previous-deployment-url>`.

---

## 10. Pending Owner & Operations Action Items

1. **Configure Production CRM Secrets in Vercel:** Add `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`, `HUBSPOT_ACCESS_TOKEN` (or `ENQUIRY_WEBHOOK_URL` + `ENQUIRY_WEBHOOK_SECRET`) in Vercel Environment Variables so `/api/enquiry` transitions from fail-closed `503` WhatsApp/Email fallback to persisted CRM submissions.
2. **Switch to Standalone Publish-to-Web CSV Link (Optional Operations Hardening):** Currently `batchFeedService.ts` uses the verified `gviz/tq?tqx=out:csv&sheet=Website_Export` endpoint. If restricting general sheet link-sharing later, publish `Website_Export` explicitly as CSV (`File → Share → Publish to web`) and set `VITE_BATCH_FEED_URL` in Vercel + redeploy.
3. **Google Sheets Workbook Cleanup:** Ensure `Batch_Master!AP` allows valid rows cleanly and `Dashboard` `B001` uses an authentic course/enquiry URL.
4. **Production Domain Cutover (`www.imedita.com`):** Legacy WordPress (`www.imedita.com`) remains untouched; execute Search Console, GA4 validation, and DNS cutover checks only when authorized by the site owner.
