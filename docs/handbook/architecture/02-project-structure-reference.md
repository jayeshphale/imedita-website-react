# Document 2 — Complete Project Structure Reference

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Project Root:** `D:\IMEDITA_WEBSITE_REACT`

---

## Table of Contents

1. [Directory Tree Overview](#1-directory-tree-overview)
2. [File Classification & Impact Matrix](#2-file-classification--impact-matrix)
   - [Core Application](#21-core-application)
   - [Pages](#22-pages)
   - [Reusable Components & Batch System](#23-reusable-components--batch-system)
   - [Services & Contexts](#24-services--contexts)
   - [Data Modules & TypeScript Types](#25-data-modules--typescript-types)
   - [Utilities & Serverless Backend](#26-utilities--serverless-backend)
   - [Styling & Design System](#27-styling--design-system)
   - [Configuration, Build & Deployment](#28-configuration-build--deployment)
   - [Static Assets, Testing & Documentation](#29-static-assets-testing--documentation)

---

## 1. Directory Tree Overview

```text
D:\IMEDITA_WEBSITE_REACT\
├── api/
│   └── enquiry.js                          # Vercel serverless CRM lead handler (POST /api/enquiry)
├── docs/                                   # Existing audit reports + docs/handbook/ package
├── public/
│   ├── assets/                             # Static SVGs, course diagrams, WebP images
│   ├── robots.txt                          # Search crawler rules
│   └── sitemap.xml                         # Authoritative 160-URL SEO & SSG route source
├── reports/
│   └── imedita-batch-audit/                # 8 batch audit CSV/JSON/MD deliverables + Copilot input
├── scripts/
│   └── prerender-ssr.mjs                   # Generates 161 static HTML files into dist/ after build
├── src/
│   ├── assets/                             # Bundled WebP/PNG imagery imported by Vite
│   ├── components/
│   │   ├── about/                          # About page visual sections
│   │   ├── batches/                        # BatchSchedule.tsx, BatchSchedule.module.css, BatchesSection.jsx
│   │   ├── blog-aws/, blog-common/, blog-system/
│   │   ├── campus/, career/, categories/, common/, comparison/, contact/
│   │   ├── courses/                        # CourseDetailTemplate.tsx, CourseCurriculum.tsx
│   │   ├── demo/, editorial-journal/, faq/, footer/, hero/, immersive/
│   │   ├── info-pages/, labs/, landing-pages/, layout/, marquee/
│   │   ├── navigation/, partners/, reviews/, success-stories/, trainers/
│   │   ├── voucher-system/, whychoose/
│   ├── context/                            # ExperienceContext.tsx, experienceStore.ts, SsrPreloadContext.tsx
│   ├── data/                               # 23 courses/, 19 landing-pages/, 10 categories/, blogs/, vouchers/, trainersData.js
│   ├── hooks/                              # useCountUp.js, useRevealOnScroll.ts
│   ├── pages/                              # Route-level page components (HomePage, CCNACoursePage, CoursePage, etc.)
│   ├── services/
│   │   └── batchFeedService.ts             # Central Google Sheets CSV parser, validator, cache & 5-min store
│   ├── styles/                             # design-tokens.css, global.css, navbar.css, hero.css, marquee.css
│   ├── types/                              # TypeScript interfaces (course.ts, geoLanding.ts, blog.ts, etc.)
│   ├── utils/                              # enquiryClient.ts, seoHelpers.ts, domainContentHelpers.ts, etc.
│   ├── App.jsx                             # Central React Router manifest & AppErrorBoundary
│   ├── entry-server.tsx                    # SSR prerender renderer & JSON-LD/meta injector
│   ├── main.jsx                            # Browser mount entrypoint with route preloading
│   └── routeRegistry.js                    # Lazy chunk registry & URL path preloader
├── .env.example                            # Documented environment variable template (no real secrets)
├── .gitignore                              # Excludes node_modules, dist, dist-ssr, .env*, scratch/, .vercel
├── .oxlintrc.json                          # Oxlint linter rules (react/oxc)
├── index.html                              # Base HTML shell & Google Fonts
├── package.json                            # Dependencies & npm scripts (dev, build, lint, preview)
├── package-lock.json                       # Exact locked dependency versions
├── tsconfig.json                           # TypeScript strict configuration (ES2020, bundler)
├── vercel.json                             # Vercel security headers (CSP), cleanUrls, 44 301/308 redirects
└── vite.config.js                          # Vite build, chunk splitting & React plugin configuration
```

---

## 2. File Classification & Impact Matrix

### 2.1 Core Application

| File | Exact Path | Purpose & What It Controls | Dependents | Safe to Edit? | What Can Break if Modified | Check After Edit |
|---|---|---|---|---|---|---|
| `main.jsx` | `src/main.jsx` | Mounts React app in browser after route chunk preload | Entire SPA | Dev Only (Caution) | Blank screen on first paint if preload throws | `npm run build` + local dev open |
| `App.jsx` | `src/App.jsx` | All URL routes, `<Navigate>` aliases, `AppErrorBoundary` | Every URL on site | Dev Only (Caution) | 404 errors, broken course/geo URLs | Visit modified route + `npm run build` |
| `entry-server.tsx` | `src/entry-server.tsx` | Renders each route statically during SSG & builds head tags | `scripts/prerender-ssr.mjs` | Dev Only (High Risk) | SSG build crash or wrong SEO `<title>`/meta | `npm run build` (must emit 161 pages) |
| `routeRegistry.js` | `src/routeRegistry.js` | Lazy-loads page bundles & matches URL slugs before hydration | `main.jsx`, `App.jsx` | Dev Only (Medium Risk) | Hydration mismatch / slow page transitions | `npm run build` + Playwright route test |
| `index.html` | `index.html` | HTML document shell, Google Fonts, root `<div id="root">` | Vite & SSG shell | Dev Only (High Risk) | Missing `<div id="root">` aborts SSG prerender! | `npm run build` |

### 2.2 Pages

| File | Exact Path | Purpose & What It Controls | Dependents | Safe to Edit? | What Can Break if Modified | Check After Edit |
|---|---|---|---|---|---|---|
| `HomePage.jsx` | `src/pages/HomePage.jsx` | Homepage layout order, SEO JSON-LD, `<BatchesSection />` | `/` route | Dev Only (Medium Risk) | Homepage layout, SEO schema, demo scroll | `/` desktop + 390px + `npm run build` |
| `CCNACoursePage.jsx` | `src/pages/CCNACoursePage.jsx` | Custom CCNA page (`/courses/ccna-training/`) + `<BatchSchedule />` | `/courses/ccna-training/` | Dev Only (Medium Risk) | CCNA page UX, sticky nav `#batches`, SEO | `/courses/ccna-training/` + Playwright |
| `CoursePage.tsx` | `src/pages/courses/CoursePage.tsx` | Dynamic wrapper for the other 22 `/courses/:courseSlug/` routes | 22 global course routes | Dev Only (Medium Risk) | All 22 course pages | `tsc`, `oxlint`, Playwright 23-route test |
| `GeoLandingPage.tsx` | `src/pages/GeoLandingPage.tsx` | Dynamic wrapper for 19 city/bootcamp landing pages | 19 geo routes | Dev Only (Medium Risk) | All 19 geo landing pages | Spot check `/ccna-training-course-pune/` |
| `CoursesCatalogPage.tsx` | `src/pages/CoursesCatalogPage.tsx` | Directory filtering all 23 courses at `/courses/` | `/courses/` route | Dev Only (Low/Med Risk) | Course search/category filtering | Visit `/courses/` |
| `AWSCertificationCostBlog.jsx` | `src/pages/AWSCertificationCostBlog.jsx` | Special blog post embedding `<BatchesSection />` | `/blog/aws-certification-cost/` | Dev Only (Low Risk) | Blog post layout & batch table display | Visit `/blog/aws-certification-cost/` |
| `BlogIndexPage.tsx` / `BlogPostPage.tsx` | `src/pages/Blog*.tsx` | 41 blog articles & blog hub | `/blog/*` | Dev Only (Low/Med Risk) | Blog reading & JSON-LD | `npm run build` |
| `VoucherPage.tsx` | `src/pages/VoucherPage.tsx` | 31 exam voucher pages | `/vouchers/`, `/voucher/*` | Dev Only (Low/Med Risk) | Voucher guides & forms | `npm run build` |
| `AboutPage.jsx`, `ContactPage.jsx`, `SuccessStoriesPage.tsx`, `TrainerProfilePage.jsx`, `InfoPage.tsx`, `NotFoundPage.jsx` | `src/pages/*.jsx\|tsx` | Core & informational pages | Institutional/support routes | Dev Only (Low/Med Risk) | Institutional forms & 404 page | `npm run build` |

### 2.3 Reusable Components & Batch System

| File | Exact Path | Purpose & What It Controls | Dependents | Safe to Edit? | What Can Break if Modified | Check After Edit |
|---|---|---|---|---|---|---|
| `batchFeedService.ts` | `src/services/batchFeedService.ts` | Live CSV fetch, PapaParse, validation, filtering, 5-min store | `BatchSchedule.tsx` | Dev Only (High Risk) | **All batch tables** across `/` + 23 courses | Unit tests + Playwright + `tsc` |
| `BatchSchedule.tsx` | `src/components/batches/BatchSchedule.tsx` | Reusable table/cards, tabs, empty/loading/error UI, CTAs | `BatchesSection`, `CourseDetailTemplate`, `CCNACoursePage` | Dev Only (High Risk) | Batch display across Homepage & 23 courses | Playwright desktop + 390px + CTA test |
| `BatchSchedule.module.css` | `src/components/batches/BatchSchedule.module.css` | Scoped CSS for desktop table & 960px mobile cards | `BatchSchedule.tsx` | Dev Only (Low Risk) | Mobile card stacking or horizontal overflow | Check 1440px & 390px viewports |
| `BatchesSection.jsx` | `src/components/batches/BatchesSection.jsx` | Homepage & AWS blog wrapper exporting `BatchesSection` & `UpcomingBatchesSection` | `HomePage.jsx`, `AWSCertificationCostBlog.jsx` | Dev Only (Medium Risk) | Export breakage causes import errors on `/` | `tsc`, `oxlint`, `npm run build` |
| `CourseDetailTemplate.tsx` | `src/components/courses/CourseDetailTemplate.tsx` | Shared layout for 22 global course pages (embeds `<BatchSchedule />`) | 22 global courses | Dev Only (High Risk) | Breaks 22 course pages simultaneously | Playwright across sample courses + build |
| `GeoLandingTemplate.tsx` | `src/components/landing-pages/GeoLandingTemplate.tsx` | Shared layout for 19 geo/bootcamp pages (`deliveryModes` table) | 19 geo routes | Dev Only (High Risk) | Breaks 19 geo landing pages | Check `/ccna-training-course-pune/` |
| `MainLayout.jsx` | `src/components/layout/MainLayout.jsx` | Global header, footer, `<Outlet>`, `handleOpenDemo`, `<DemoBookingModal />` | All pages | Dev Only (High Risk) | Global navigation & demo modal behavior | Test Demo button on `/` and `/courses/*` |
| `DemoBookingModal.jsx` | `src/components/navigation/DemoBookingModal.jsx` | Course booking modal with weekday/weekend pills & CRM submit | `MainLayout.jsx` | Dev Only (Medium Risk) | Lead capture & WhatsApp fallback | Open modal on `/courses/ccna-training/` |

### 2.4 Services & Contexts

| File | Exact Path | Purpose & What It Controls | Dependents | Safe to Edit? | What Can Break if Modified | Check After Edit |
|---|---|---|---|---|---|---|
| `batchFeedService.ts` | `src/services/batchFeedService.ts` | Central Google Sheets CSV service & `useBatchFeed` hook | `BatchSchedule.tsx` | Dev Only (High Risk) | Live batch loading across entire site | Unit tests + `tsc` + Playwright |
| `SsrPreloadContext.tsx` | `src/context/SsrPreloadContext.tsx` | Injects preloaded blog/voucher data during SSR | `entry-server.tsx`, `BlogPostPage`, `VoucherPage` | Dev Only (High Risk) | SSG hydration mismatch | `npm run build` |
| `ExperienceContext.tsx` & `experienceStore.ts` | `src/context/Experience*.ts*` | Shared interactive motion/UI preferences state | `immersive/` components | Dev Only (Low/Med Risk) | Animations & reduced-motion handling | `tsc` + `oxlint` |

### 2.5 Data Modules & TypeScript Types

| Directory / File | Exact Path | Purpose & What It Controls | Safe to Edit? | Check After Edit |
|---|---|---|---|---|
| `src/data/courses/` (`23` `.ts` files + `index.ts`) | `src/data/courses/*.ts` | Static syllabus, FAQs, fees/duration copy, SEO metadata | Dev / Content Editor | `tsc` + `npm run build` |
| `src/data/landing-pages/` (`19` `.ts` files + `index.ts`) | `src/data/landing-pages/*.ts` | Localized city & bootcamp page content + `deliveryModes` | Dev / Content Editor | `tsc` + `npm run build` |
| `src/data/categories/`, `blogs/`, `vouchers/` | `src/data/*` | Category hubs, 41 blog manifests/posts, 31 voucher pages | Dev / Content Editor | `npm run build` |
| `src/types/*.ts` | `src/types/*.ts` | TypeScript interfaces (`Course`, `GeoLandingPageData`, etc.) | Dev Only (High Risk) | `tsc --noEmit` |

### 2.6 Utilities & Serverless Backend

| File | Exact Path | Purpose & What It Controls | Safe to Edit? | Check After Edit |
|---|---|---|---|---|
| `api/enquiry.js` | `api/enquiry.js` | Vercel serverless `POST /api/enquiry` (HubSpot Forms v3 / Webhook, fail-closed `503`) | Dev / Backend Admin | Verify `/api/enquiry` JSON handling |
| `src/utils/enquiryClient.ts` | `src/utils/enquiryClient.ts` | Submits enquiries + builds verified WhatsApp/Mailto fallback URLs | Dev Only (High Risk) | Test form validation & fallback URLs |
| `src/utils/seoHelpers.ts` | `src/utils/seoHelpers.ts` | Manages canonical links, meta tags, `BreadcrumbList`, safe JSON-LD | Dev Only (Medium Risk) | Inspect `<head>` & `npm run build` |

### 2.7 Styling & Design System

| File | Exact Path | Purpose | Safe to Edit? |
|---|---|---|---|
| `src/styles/design-tokens.css` | `src/styles/design-tokens.css` | Brand colors (`#0c6bf5`), typography (`Plus Jakarta Sans`, `Newsreader`), spacing | Dev Only (Medium Risk — global impact) |
| `src/styles/global.css`, `navbar.css`, `hero.css`, `marquee.css`, `scroll-animations.css` | `src/styles/*.css` | Base reset, sticky header, hero slider, marquee, scroll animations | Dev Only |
| `*.module.css` | Alongside components/pages | Scoped CSS Modules preventing class name collisions | Dev Only (Low Risk) |

### 2.8 Configuration, Build & Deployment

| File | Exact Path | Purpose & What It Controls | Safe to Edit? | What Can Break |
|---|---|---|---|---|
| `package.json` | `package.json` | Installed libraries (`react`, `papaparse`, `three`, `gsap`, `vite`) & scripts | Dev Only (High Risk) | Build/lint scripts break |
| `vercel.json` | `vercel.json` | Security headers (including CSP `connect-src`), trailing slashes, 44 redirects | Dev / DevOps Admin | **CSP blocks Google Sheets CSV or GA if misconfigured** |
| `vite.config.js` | `vite.config.js` | Rollup chunking (`vendor-react`, `data-courses`, etc.) & ES2020 build target | Dev Only (High Risk) | Client bundle or SSR build fails |
| `tsconfig.json` | `tsconfig.json` | TypeScript compilation settings (`ES2020`, `react-jsx`) | Dev Only (High Risk) | `tsc --noEmit` behavior |
| `.oxlintrc.json` | `.oxlintrc.json` | Oxlint rules (`react/rules-of-hooks`, `only-export-components`) | Dev Only | Linting fails/misses errors |
| `.env.example` | `.env.example` | Template listing `HUBSPOT_*`, `ENQUIRY_WEBHOOK_*`, `VITE_BATCH_FEED_URL` | Admin / Dev (Never put real secrets here!) | Onboarding confusion |
| `scripts/prerender-ssr.mjs` | `scripts/prerender-ssr.mjs` | Loops `public/sitemap.xml` + `/__404__/` to emit 161 HTML files | Dev Only (High Risk) | Broken SEO/SSG deployment |

### 2.9 Static Assets, Testing & Documentation

- `public/sitemap.xml` & `public/robots.txt`: Controls search indexing and which 160 routes get SSG prerendered into `dist/`.
- `docs/`: Pre-existing audit reports + `docs/handbook/` comprehensive documentation suite.
- `reports/imedita-batch-audit/`: Batch management audit & Excel Copilot brief (`README.md`, `COPILOT_INPUT.md`, CSVs, schema).
- `scratch/` (`.gitignore` excluded): Temporary non-production workspace assets. Never commit secrets here.

