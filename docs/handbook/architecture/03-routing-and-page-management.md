# Document 3 — Routing and Page Management

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Authoritative Route Files:** `src/App.jsx`, `src/routeRegistry.js`, `public/sitemap.xml`, `vercel.json`

---

## Table of Contents

1. [Route Inventory Summary (160 Indexed + 404 = 161 SSG Pages)](#1-route-inventory-summary)
2. [All 23 Global Course Routes](#2-all-23-global-course-routes)
3. [All 19 Geo & Bootcamp Landing Routes](#3-all-19-geo--bootcamp-landing-routes)
4. [Category, Blog, Voucher, Trainer & Core Info Routes](#4-category-blog-voucher-trainer--core-info-routes)
5. [How Routing & SSG Prerendering Work Together](#5-how-routing--ssg-prerendering-work-together)
6. [Step-by-Step: Safely Adding or Updating a Page](#6-step-by-step-safely-adding-or-updating-a-page)
7. [Avoiding Route Conflicts & Identifying 404 Errors](#7-avoiding-route-conflicts--identifying-404-errors)

---

## 1. Route Inventory Summary

Verified directly from `public/sitemap.xml` (`160` indexed `<loc>` URLs) plus `/__404__/` in `scripts/prerender-ssr.mjs` (`161` total static HTML files generated in `dist/`):

| Route Group | Count | Primary Component / Template | Uses Live Google Sheets Batches? |
|---|---:|---|---|
| Homepage (`/`) | 1 | `HomePage.jsx` → `BatchesSection.jsx` → `BatchSchedule.tsx` | **Yes** (`variant="homepage"`) |
| Courses Catalog (`/courses/`) | 1 | `CoursesCatalogPage.tsx` | Links to all 23 courses |
| Global Course Detail (`/courses/<slug>/`) | 23 | `CCNACoursePage.jsx` (1) + `CoursePage.tsx` → `CourseDetailTemplate.tsx` (22) | **Yes — All 23** (`variant="course"`) |
| Course Categories (`/course-category/<slug>/`) | 10 | `CourseCategoryPage.tsx` → `CourseCategoryTemplate.tsx` | Category hub links |
| Geo & Bootcamp Landing Pages (`/<slug>/`) | 19 | `GeoLandingPage.tsx` → `GeoLandingTemplate.tsx` | No (`GeoDeliveryModeCard` availability) |
| Blog Hub & Articles (`/blog/`, `/blog/<slug>/`) | 42 | `BlogIndexPage`, `AWSCertificationCostBlog`, `BlogPostPage` | `/blog/aws-certification-cost/` embeds `BatchesSection` |
| Vouchers (`/vouchers/`, `/voucher/<slug>/`) | 31 | `VoucherPage.tsx` | No |
| Trainers (`/trainers/`, `/trainers/<slug>/`) | 12 | `TrainerProfilePage.jsx` | No |
| Core & Info Pages (`/about-us/`, `/contact/`, `/success-stories/`, + 18 info slugs) | 21 | `AboutPage`, `ContactPage`, `SuccessStoriesPage`, `InfoPage` | No |
| **Total Indexed (`sitemap.xml`) + `404.html`** | **160 + 1** | `NotFoundPage.jsx` | **25 pages** render `BatchSchedule.tsx` (`/` + 23 courses + AWS blog) |

---

## 2. All 23 Global Course Routes

Exact `course_slug` values verified in `src/data/courses/index.ts`, `src/services/batchFeedService.ts` (`VALID_COURSE_SLUGS`), and Google Sheets `Courses_Master`:

| # | Course Route URL | Exact `course_slug` | Course Title | Renderer |
|---:|---|---|---|---|
| 1 | `/courses/ccna-training/` | `ccna-training` | CCNA Training | `CCNACoursePage.jsx` |
| 2 | `/courses/ansible-for-network-engineers/` | `ansible-for-network-engineers` | Ansible for Network Engineers | `CourseDetailTemplate.tsx` |
| 3 | `/courses/aws-advanced-networking-specialty/` | `aws-advanced-networking-specialty` | AWS Advanced Networking Specialty | `CourseDetailTemplate.tsx` |
| 4 | `/courses/aws-solution-architect-associate-training/` | `aws-solution-architect-associate-training` | AWS Solutions Architect – Associate | `CourseDetailTemplate.tsx` |
| 5 | `/courses/cisco-ise-training/` | `cisco-ise-training` | Cisco ISE Training (300-715 SISE) | `CourseDetailTemplate.tsx` |
| 6 | `/courses/vpn-training/` | `vpn-training` | Cisco VPN Training (300-730 SVPN) | `CourseDetailTemplate.tsx` |
| 7 | `/courses/ccie-training/` | `ccie-training` | CCIE Enterprise Infrastructure | `CourseDetailTemplate.tsx` |
| 8 | `/courses/ccie-security-training/` | `ccie-security-training` | CCIE Security Training | `CourseDetailTemplate.tsx` |
| 9 | `/courses/checkpoint-firewall-training/` | `checkpoint-firewall-training` | Check Point Firewall (CCSA / CCSE) | `CourseDetailTemplate.tsx` |
| 10 | `/courses/ccnp-security-training/` | `ccnp-security-training` | CCNP Security Training | `CourseDetailTemplate.tsx` |
| 11 | `/courses/ccnp-training/` | `ccnp-training` | CCNP Enterprise Training | `CourseDetailTemplate.tsx` |
| 12 | `/courses/cisco-devnet-associate-training/` | `cisco-devnet-associate-training` | Cisco DevNet Associate Training | `CourseDetailTemplate.tsx` |
| 13 | `/courses/sd-wan-training/` | `sd-wan-training` | Cisco SD-WAN Training (ENSDWI) | `CourseDetailTemplate.tsx` |
| 14 | `/courses/cisco-sda-training/` | `cisco-sda-training` | Cisco SD-Access (SDA) Training | `CourseDetailTemplate.tsx` |
| 15 | `/courses/job-guaranteed-training-for-cyber-security-engineers/` | `job-guaranteed-training-for-cyber-security-engineers` | Cyber Security Engineer Job Guarantee | `CourseDetailTemplate.tsx` |
| 16 | `/courses/ethical-hacking-training/` | `ethical-hacking-training` | Certified Ethical Hacker (CEH v13) | `CourseDetailTemplate.tsx` |
| 17 | `/courses/f5-training/` | `f5-training` | F5 BIG-IP LTM & DNS Training | `CourseDetailTemplate.tsx` |
| 18 | `/courses/fortinet-firewall-training/` | `fortinet-firewall-training` | Fortinet FortiGate Firewall Training | `CourseDetailTemplate.tsx` |
| 19 | `/courses/job-guaranteed-training-for-network-engineers/` | `job-guaranteed-training-for-network-engineers` | Multi-Track Job Guarantee Network Engineer | `CourseDetailTemplate.tsx` |
| 20 | `/courses/ccna-automation-training/` | `ccna-automation-training` | CCNA Automation Training (200-901) | `CourseDetailTemplate.tsx` |
| 21 | `/courses/multi-vendor-training/` | `multi-vendor-training` | Network Security Multi-Vendor Training | `CourseDetailTemplate.tsx` |
| 22 | `/courses/palo-alto-firewall-training/` | `palo-alto-firewall-training` | Palo Alto Firewall (PCNSA / PCNSE) | `CourseDetailTemplate.tsx` |
| 23 | `/courses/ansible-network-automation-training/` | `ansible-network-automation-training` | Red Hat Ansible Network Automation | `CourseDetailTemplate.tsx` |

---

## 3. All 19 Geo & Bootcamp Landing Routes

All 19 routes render through `src/pages/GeoLandingPage.tsx` → `src/components/landing-pages/GeoLandingTemplate.tsx` using data in `src/data/landing-pages/*.ts` (`GEO_ROUTE_SLUGS` in `src/routeRegistry.js`):

- **Pune Local Tracks (7):** `/aws-training-course-pune/`, `/ccie-training-pune/`, `/ccna-training-course-pune/`, `/ccnp-training-pune/`, `/cloud-computing-courses-pune/`, `/cyber-security-course-pune/`, `/ceh-ethical-hacking-training-pune/`
- **Delhi NCR / Bengaluru / Chennai / Hyderabad (8):** `/ccie-training-delhi/`, `/ccie-training-bangalore/`, `/ccna-course-chennai/`, `/ccna-training-bangalore/`, `/ccna-training-delhi/`, `/ccna-training-hyderabad/`, `/ccnp-training-bangalore/`, `/ccnp-training-delhi/`
- **Pan-India Intensive Bootcamps (4):** `/ccna-bootcamp/`, `/ccnp-bootcamp/`, `/cyber-security-bootcamp/`, `/ccie-bootcamp/`

---

## 4. Category, Blog, Voucher, Trainer & Core Info Routes

- **10 Category Routes (`/course-category/<slug>/`):** `cisco-certifications`, `job-guarantee-courses`, `cyber-security`, `checkpoint-certifications`, `ec-council-certifications`, `f5-networks-certifications`, `palo-alto-certifications`, `fortinet-certifications`, `network-automation-certifications`, `aws-certifications`.
- **18 Info Routes (`InfoPage.tsx`):** `corporate-training`, `hire-from-us`, `industrial-visit`, `privacy-policy`, `refund-policy`, `terms-and-policies`, `payment-modes`, `myfees`, `submit-support-ticket`, `visa-help-desk`, `accommodation-and-stay`, `frequently-asked-questions`, `register-for-demo`, `interview-guides`, `resume-samples`, `free-courses`, `gallery`, `sitemap`.
- **Legacy Redirects:** `vercel.json` defines **44** permanent `301/308` redirects (e.g., `/events/` → `/courses/`, `/courses/ccna/` → `/courses/ccna-training/`, `/our-trainers/` → `/trainers/`), and `src/App.jsx` mirrors client-side `<Navigate replace />` redirects.

---

## 5. How Routing & SSG Prerendering Work Together

![I-Medita Routing Architecture Diagram](../assets/diagrams/03-routing-map.png)

1. Every route works both **client-side** (`App.jsx` `<Routes>`) and **at build time** (`entry-server.tsx` + `scripts/prerender-ssr.mjs`).
2. `App.jsx` defines both non-trailing and trailing-slash paths (`path="courses"` and `path="courses/"`), while `vercel.json` enforces `"trailingSlash": true`.
3. Every `CoursePage.tsx` reads `courseSlug` from React Router, fetches static content from `src/data/courses/<file>.ts`, and passes `course` + `relatedCourses` into `CourseDetailTemplate.tsx`.

---

## 6. Step-by-Step: Safely Adding or Updating a Page

**Updating Existing Course Content (Low Risk — Developer Only):**
1. Locate the file in `src/data/courses/<course>.ts`.
2. Edit curriculum, FAQs, or overview copy (preserve `slug`!).
3. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.

**Adding a Brand-New Global Course Route (Medium/High Risk — Developer Only):**
1. Create `src/data/courses/<newCourse>.ts` matching `Course` in `src/types/course.ts`.
2. Register it in `src/data/courses/index.ts`.
3. Add the exact `slug` to `VALID_COURSE_SLUGS` in `src/services/batchFeedService.ts` (and `Courses_Master` in Google Sheets).
4. Add `<loc>https://www.imedita.com/courses/<new-slug>/</loc>` to `public/sitemap.xml`.
5. Run `npx tsc --noEmit && npm run lint && npm run build` and verify `dist/courses/<new-slug>/index.html` is generated.

---

## 7. Avoiding Route Conflicts & Identifying 404 Errors

- **Exact Route Precedence:** Static routes (`/courses/ccna-training`, `/courses/ccna-automation-training`) must stay explicitly listed in `App.jsx` and `resolvePreloadKey` in `src/routeRegistry.js`.
- **Preventing Duplicate URLs:** Never create a new route that matches an existing `redirects[*].source` in `vercel.json`.
- **Diagnosing 404s:** If a route shows `NotFoundPage` (`404 — Page Not Found`), check:
  1. Does the path exist in `src/App.jsx`?
  2. For `/courses/:courseSlug/`, does `getCourseBySlug(slug)` return a valid object in `src/data/courses/index.ts`?
  3. Was the slug misspelled in `Courses_Master` or `public/sitemap.xml`?

