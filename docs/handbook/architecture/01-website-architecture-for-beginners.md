# Document 1 — Website Architecture Explained for Beginners

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Audience:** Non-Technical Staff, Admissions Coordinators, Academic Operations, New Developers  
**Live Website:** https://imedita-website-react.vercel.app/  
**Local Project Folder:** `D:\IMEDITA_WEBSITE_REACT`

---

## Table of Contents

1. [Purpose of This Guide](#1-purpose-of-this-guide)
2. [Plain-English Glossary of Technologies](#2-plain-english-glossary-of-technologies)
3. [How Everything Works Together in I-Medita](#3-how-everything-works-together-in-imedita)
4. [System Architecture Diagram](#4-system-architecture-diagram)
5. [Real Example: How a Visitor Sees a Batch](#5-real-example-how-a-visitor-sees-a-batch)

---

## 1. Purpose of This Guide

If you work in admissions, marketing, or operations—or if you are a developer joining the I-Medita project for the first time—you do not need a computer science degree to understand how the website operates.

This guide explains every building block in plain language and shows why updating upcoming batch dates in **Google Sheets** updates the website automatically without touching code.

---

## 2. Plain-English Glossary of Technologies

| Term | Plain-English Meaning | How I-Medita Uses It |
|---|---|---|
| **React** (`react` `19.3.1`) | A toolkit for building website screens out of small, snap-together visual blocks instead of one huge messy HTML file. | Powers every interactive page, filter tab, enquiry form, modal, and navigation menu. |
| **Vite** (`vite` `8.3.5`) | A fast workshop/bundler tool. During development it shows edits instantly; for launch it packages all code cleanly for fast loading. | Serves local previews (`http://localhost:5173/`) and creates the production `dist/` folder via `npm run build`. |
| **TypeScript** (`src/types/`, `.ts`, `.tsx`) | JavaScript with built-in spell-checking and data-shape rules so typos and missing fields are caught before publishing. | Protects course data (`src/types/course.ts`) and live batch parsing (`src/services/batchFeedService.ts`). |
| **Component** | One reusable visual building block on a page—like a header bar, footer, or batch schedule box. | Examples: `MainNavbar.jsx`, `Footer.jsx`, `BatchSchedule.tsx`, `DemoBookingModal.jsx`. |
| **Reusable Component** | One component designed once and reused across dozens of pages so fixing it once updates everywhere. | `BatchSchedule.tsx` powers **both** the Homepage table and **all 23** global course pages. |
| **Route** | The URL address after the domain name (for example `/courses/ccna-training/` or `/contact/`). | Configured in `src/App.jsx` (`react-router-dom`) across 160 indexed pages + 1 `404` page. |
| **API / Data Feed** | A live connection where the website asks another system for fresh information instead of hardcoding facts into code. | `/api/enquiry` sends enquiry leads; the Google Sheets CSV URL feeds live batch schedules. |
| **CSV (Comma-Separated Values)** | A simple plain-text spreadsheet format where each column is separated by a comma, readable by any app. | Google Sheets exports the `Website_Export` tab as CSV, parsed in-browser by `papaparse`. |
| **Environment Configuration** | Settings stored outside source code (in `.env` or Vercel dashboard) so URLs and credentials can change cleanly. | `VITE_BATCH_FEED_URL` configures which Google Sheets CSV URL the site reads; `HUBSPOT_*` powers `/api/enquiry`. |
| **Vercel** | The cloud hosting platform that puts the built website on global fast servers (`https://imedita-website-react.vercel.app/`). | Configured via `vercel.json` (redirects, caching, and Content Security Policy headers). |
| **Production Build** | Turning developer source files (`src/`) into compressed, browser-ready files inside `dist/`. | Executed via `npm run build`. |
| **Deployment** | Publishing the tested production build onto Vercel so visitors worldwide see the updated code. | Requires administrator approval (`npx --no-install vercel --prod`). |
| **SSG (Static Site Generation)** | Pre-rendering every route into real HTML files ahead of time during the build so Google Search and visitors get instant pages. | `scripts/prerender-ssr.mjs` generates **161** static HTML pages into `dist/` during `npm run build`. |

---

## 3. How Everything Works Together in I-Medita

Think of the I-Medita website as having **two layers**:

1. **Static Content Layer (Pre-built on Vercel):**
   - Page layouts, course syllabi, trainer profiles, campus photos, SEO structured data, 41 blog articles, 30 voucher guides, and 19 city/bootcamp pages rarely change hour-to-hour.
   - `vite build` + `scripts/prerender-ssr.mjs` builds all 161 pages into fast static HTML stored on Vercel's global CDN.

2. **Live Dynamic Data Layer (Google Sheets + CRM API):**
   - Upcoming batch dates, timings, modes, and seat availability (`Admissions Open`, `Filling Fast`, `Sold Out`, `Full`) change frequently.
   - Instead of asking developers to edit code every week, admissions/operations staff maintain the **I-Medita Website Batch Management System** Google Sheet (`Batch_Master` → `Website_Export`).
   - Every visitor's browser fetches the `Website_Export` CSV directly from Google Sheets (`batchFeedService.ts`), filters and validates rows automatically, displays them in `BatchSchedule.tsx`, and refreshes every **5 minutes**.

> **Important Guarantee:** Updating batch dates in Google Sheets requires **zero code changes** and **zero Vercel redeployments**.

---

## 4. System Architecture Diagram

![I-Medita System Architecture Diagram](../assets/diagrams/01-system-architecture.png)

```text
Google Sheets Workbook (Batch_Master: 42 cols, internal controls & audit)
      ↓  (Automatic filter formula exports ONLY 23 public columns)
Website_Export Tab
      ↓  (HTTPS CORS CSV Feed via VITE_BATCH_FEED_URL)
src/services/batchFeedService.ts  (PapaParse + validation + 5-min auto-refresh)
      ↓  (React useBatchFeed hook)
src/components/batches/BatchSchedule.tsx
      ├── Homepage (/) & AWS Blog Page (via BatchesSection.jsx)
      └── All 23 Global Course Pages (/courses/<slug>/)
            ├── 22 pages via CourseDetailTemplate.tsx
            └── 1 custom page via CCNACoursePage.jsx
      ↓
Website Visitors (Desktop Table & Mobile Cards + DemoBookingModal / Enquiry CTAs)
```

---

## 5. Real Example: How a Visitor Sees a Batch

1. An operations coordinator opens Google Sheets (`Batch_Master`), confirms a future **CCNA Training** date (`2027-01-16`), selects `course_slug = ccna-training`, `lifecycle_status = Upcoming`, `visibility = Public`, `show_on_homepage = TRUE`, `homepage_category_tab = enterprise`, and marks verification as `CONFIRMED`.
2. When `is_active_formula` (`AP`) becomes `TRUE`, the `Website_Export` sheet automatically includes that row (and omits internal owner names, seat counts, Zoom links, and coordinator notes).
3. A student visits `https://imedita-website-react.vercel.app/courses/ccna-training/`.
4. `CourseDetailTemplate.tsx` / `CCNACoursePage.jsx` renders the static SEO course page immediately while `BatchSchedule.tsx` shows a clean loading shimmer for a fraction of a second.
5. `batchFeedService.ts` fetches the Google Sheets CSV, verifies the date is today or future in **IST (`Asia/Kolkata`)**, verifies the slug matches `ccna-training`, formats the time window (`10:00 AM – 01:00 PM (IST)`), and displays the row cleanly.
6. The student clicks **Book Seat**, opening `DemoBookingModal.jsx` pre-filled with `"CCNA Training - January 16, 2027"`.

