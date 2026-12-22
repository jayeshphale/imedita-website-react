# Document 9 — Testing and Quality Assurance Guide

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Verified Baseline:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` warnings, `0` errors across `297` files), `npm run build` (`161` SSG pages)

---

## Table of Contents

1. [Quality Assurance Testing Matrix](#1-quality-assurance-testing-matrix)
2. [How to Run Each Check](#2-how-to-run-each-check)
3. [Passing Criteria & Failure Playbook](#3-passing-criteria--failure-playbook)

---

## 1. Quality Assurance Testing Matrix

| Check / Test Suite | What It Verifies | Why It Matters | Executed & Status |
|---|---|---|---|
| **Batch Feed Unit Tests** (`parseAndFilterBatchesCsv`) | `Upcoming` + `Admissions Open`, `Filling Fast`, `Full`, `Sold Out`, `Draft`/`Cancelled`/`Completed`/`Started` exclusion, `dd-mmm-yyyy` + invalid/past date rejection, `batch_id` dedup, invalid `course_slug` rejection, header-only & malformed CSV handling | Prevents bad spreadsheet edits from corrupting live website UI | **Verified (16/16 passed)** |
| **Homepage Category Tabs** | `All`, `Cisco & Enterprise`, `Cybersecurity & Firewalls`, `Cloud & SD-WAN` tab filtering + `Course_Only` exclusion | Guarantees homepage curation shows only intended tracks | **Verified** |
| **All 23 Course Slug Filters** | Exact `course_slug` matching across all 23 `/courses/<slug>/` routes | Ensures batches land on the right course page | **Verified (23/23)** |
| **Error & Retry Flow** | Simulated HTTP `500` & HTML login responses render alert card; clicking `Retry Feed` recovers cleanly | Prevents silent crashes when Google Sheets has network blips | **Verified** |
| **Responsive Layout (`390px` & `1440px`)** | `scrollWidth <= window.innerWidth` on Homepage and Course pages | Prevents horizontal scroll traps on mobile phones | **Verified (`0` overflow)** |
| **Playwright Console & Network Check** | Zero `console.error`, zero `pageerror`, zero failed requests | Catches CSP blocks, CORS errors, and broken bundles | **Verified** |
| **TypeScript (`npx tsc --noEmit`)** | Static type safety across `src/` (`tsconfig.json`) | Catches interface mismatches before runtime | **Verified (`0` errors)** |
| **Oxlint (`npm run lint`)** | React Hooks & JS/TS code quality across `297` files | Prevents stale hooks and dead imports | **Verified (`0` warnings/errors)** |
| **Production Build & SSG (`npm run build`)** | Client bundle + SSR bundle + `scripts/prerender-ssr.mjs` (`161` HTML pages) | Ensures SEO prerendering and Vercel build succeed | **Verified (`161/161` pages)** |
| **5-Minute Live Timer & Live HubSpot Submit** | Wall-clock 300s interval waiting & real CRM lead POST | Intentionally not triggered with fake leads (`api/enquiry.js` fail-closed verified separately) | **Not Tested (Code Inspected)** |

---

## 2. How to Run Each Check

```powershell
cd D:\IMEDITA_WEBSITE_REACT
npx tsc --noEmit
npm run lint
npm run build
```

For browser QA against local dev (`npm run dev`):
1. Verify `/` and `/courses/ccna-training/` load with zero Console errors.
2. Verify `#batches` matches live Google Sheets `Website_Export` rows (or empty state when `0` rows).
3. Test `390x844` mobile viewport in Chrome DevTools (`Ctrl+Shift+M`) confirming cards stack cleanly without horizontal scrolling.

---

## 3. Passing Criteria & Failure Playbook

- **Never mark passing** if `tsc` or `oxlint` reports errors, or if `scripts/prerender-ssr.mjs` outputs fewer than `161` pages.
- **If Playwright / Browser check fails:** Inspect Console first (distinguish CSP block vs CORS vs React render exception) before editing code.

