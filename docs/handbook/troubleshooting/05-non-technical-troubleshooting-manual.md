# Document 5 — Non-Technical Website Troubleshooting Manual

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Audience Legend:**  
- 🟢 **Non-Technical Operations Staff** (Safe without touching code)  
- 🟡 **Technical Administrator** (Google Sheets formulas, Vercel settings, DNS/Env vars)  
- 🔴 **Developer Required** (React, TypeScript, Vite, CSS, or Git changes)

---

## Table of Contents

1. [Decision Tree Diagram](#1-decision-tree-diagram)
2. [Batch & Schedule Issues (Most Common)](#2-batch--schedule-issues)
3. [Website & Page Display Issues](#3-website--page-display-issues)
4. [Forms, Modals & CTAs](#4-forms-modals--ctas)
5. [Developer Build & Tooling Checks](#5-developer-build--tooling-checks)

---

## 1. Decision Tree Diagram

![Troubleshooting Decision Tree](../assets/diagrams/05-troubleshooting-tree.png)

---

## 2. Batch & Schedule Issues

### Issue 2.1 — Batch Information Not Appearing ("Upcoming batch dates will be announced soon.")
- **What User Sees:** Clean box saying `"Upcoming batch dates will be announced soon."` with an **Enquire for Next Batch** button and `Last checked ...`.
- **Most Likely Causes:**
  1. `Website_Export` tab in Google Sheets has `0` exported rows (`Batch_Master!AP` is `FALSE`).
  2. `lifecycle_status` is not `Upcoming`, `visibility` is `Draft`/`Hidden`, `date_verification_status` is not `CONFIRMED`, or `start_date` is blank/past.
  3. Rows have `data_quality = WARNING` (e.g., blank `enquiry_url`) while `Batch_Master!AP` requires `VALID`.
  4. `Website_Export!A2` formula in Google Sheets is frozen with `__xludf.DUMMYFUNCTION`.
  5. On Homepage (`/`), `show_on_homepage` is `FALSE` or `homepage_category_tab` is blank.
- **How to Check & Fix:**
  - 🟢 **Staff:** Open Google Sheets → check **`Website_Export`** tab. If rows appear there, check `show_on_homepage = TRUE` (for Homepage) and exact `course_slug` (for Course pages). On the website, click **Refresh Schedule** (bottom-right of `#batches`).
  - 🟡 **Admin:** If `Batch_Master` has `Upcoming` + `Public` rows but `Website_Export` is empty, verify `Batch_Master!AP` allows `OR(AD2="VALID", AD2="WARNING")` (or fill `enquiry_url`) and ensure `Website_Export!A2` uses native `=IFERROR(SORT(FILTER(...)), "")` without `__xludf.DUMMYFUNCTION`.
- **Verify Success:** `Website_Export` shows rows 2+, and clicking **Refresh Schedule** on https://imedita-website-react.vercel.app/ displays the table.
- **When Developer Help Is Needed:** 🔴 Only if `Website_Export` has valid rows, Browser DevTools shows `HTTP 200`, and rows still do not appear.

### Issue 2.2 — Old Batch Information Appearing
- **What User Sees:** Outdated date, wrong timing, or wrong trainer shown on the site.
- **Likely Cause:** Browser tab has cached data from < 5 minutes ago, OR Google Sheets still holds the old row with `Upcoming` + `Public`.
- **Resolution:**
  - 🟢 **Staff:** Update/hide the row in `Batch_Master` (`visibility = Hidden` or `lifecycle_status = Cancelled`/`Completed`). Wait 5 minutes or click **Refresh Schedule**.

### Issue 2.3 — CSV Feed Not Loading / Network Failure ("Live batch schedule is temporarily unavailable")
- **What User Sees:** Red/neutral alert card with **Retry Feed** and **Request Batch Dates**.
- **Likely Causes:** Google Sheets sharing reverted to Restricted, `Publish to web` unconfigured on `/pub?output=csv`, Google outage, or Vercel CSP (`connect-src`) blocking `docs.google.com`.
- **How to Check & Fix:**
  - 🟢 **Staff:** Click **Retry Feed** and check internet connectivity.
  - 🟡 **Admin:** Open `VITE_BATCH_FEED_URL` in an Incognito browser window. It must download/display raw CSV (`batch_id,course_slug,...`) without asking to sign into Google.
  - 🔴 **Developer:** Open Browser DevTools (`F12`) → Console. If `Refused to connect ... Content Security Policy`, update `vercel.json` `connect-src` and redeploy after approval.

![Error State Preview](../assets/screenshots/07-batches-error-retry.png)

### Issue 2.4 — Google Sheets CORS Error / Vercel CSP Error / Invalid CSV
- **What User Sees:** Same unavailable error banner; Console mentions `CORS` or `HTML document instead of CSV` or `missing required Website_Export headers`.
- **Likely Causes:** Someone pasted a SharePoint/Google `/edit` link instead of CSV export URL into `VITE_BATCH_FEED_URL`, or selected "Web page" instead of CSV in Google Sheets.
- **Fix:**
  - 🟡 **Admin:** Ensure `VITE_BATCH_FEED_URL` ends with `/gviz/tq?tqx=out:csv&sheet=Website_Export` (with "Anyone with link can view") OR `/pub?gid=<Website_Export_GID>&single=true&output=csv`. Never edit `Website_Export!A1:W1` column headers.

### Issue 2.5 — Incorrect `course_slug`, Incorrect Date Format, Duplicate Batches, Incorrect Visibility
- **Symptoms:** Row appears in `Website_Export` but is skipped on the website.
- **Fixes (🟢 Staff / 🟡 Admin in Google Sheets `Batch_Master`):**
  - **Incorrect slug:** Choose `course_slug` strictly from the Column B dropdown (`Courses_Master!B2:B24`). Never invent slugs.
  - **Incorrect date:** Enter valid calendar date (`YYYY-MM-DD` or `dd-mmm-yyyy`) today or later in **IST** (`Asia/Kolkata`).
  - **Duplicate `batch_id`:** `batchFeedService.ts` intentionally drops duplicate `batch_id` values (`seenIds`). Give every row a unique `batch_id` (e.g., `IMP-090`).
  - **Visibility mismatch:** `Course_Only` hides a row from Homepage even if `show_on_homepage = TRUE`; `Homepage_Only` hides it from Course pages. Use `Public` to show on both.

---

## 3. Website & Page Display Issues

### Issue 3.1 — Website Not Opening or Blank Page
- **What User Sees:** White screen or Vercel error page (`5xx` / DNS issue).
- **Safe Check (🟢 Staff):** Test in Incognito (`Ctrl+Shift+N`) and check https://www.vercel-status.com/.
- **Developer/Admin Check (🟡/🔴):** Check Vercel Dashboard Deployments. If a recent deploy broke rendering (`AppErrorBoundary` fallback `"Something went wrong loading this page"`), run **Vercel Instant Rollback** to the last healthy deployment.

### Issue 3.2 — 404 Page ("Page Not Found")
- **What User Sees:** `NotFoundPage.jsx` screen.
- **Cause:** Misspelled URL or unmapped legacy route.
- **Fix:**
  - 🟢 **Staff:** Verify exact URL against `public/sitemap.xml` / Document 3 Routing Reference.
  - 🔴 **Developer:** Register route in `src/App.jsx`, `src/routeRegistry.js`, `public/sitemap.xml`, and `vercel.json` redirects if migrating an old link.

### Issue 3.3 — Mobile Layout Overflow (`390px`), CSS Layout Problems, Broken Images, Missing Fonts
- **Check (🔴 Developer):** Open DevTools Device Toolbar (`390x844`), inspect `document.documentElement.scrollWidth > window.innerWidth`, check Network tab for `404` `.webp`/`.svg` assets under `public/assets/` or blocked font requests (`fonts.googleapis.com` / `fonts.gstatic.com` in `vercel.json`).

---

## 4. Forms, Modals & CTAs

### Issue 4.1 — Registration Button Not Working
- **Cause:** `registration_url` in `Website_Export` was malformed (must start with `https://`, `http://`, or `/`; `javascript:` is blocked) OR batch status is `Full` / `Sold Out` (which intentionally swaps **Register Now** to **Enquire Next Date**).
- **Fix (🟢 Staff):** Fix URL in `Batch_Master` column `U` or leave blank to use **Book Seat**.

### Issue 4.2 — Enquiry Modal Not Opening / Leads Not Saved
- **Cause:** Clicking **Book Seat** on Homepage (`HomePage.jsx`) intentionally **scrolls** smoothly to `#request-demo` rather than opening a popup (`MainLayout.jsx`), whereas clicking **Book Seat** on Course pages opens `DemoBookingModal.jsx`. If `/api/enquiry` returns `503` (when HubSpot env vars aren't configured), the modal displays WhatsApp/Email fallback buttons (`enquiryClient.ts`).
- **Fix (🟡 Admin):** Verify `HUBSPOT_PORTAL_ID` and `HUBSPOT_FORM_GUID` (or `ENQUIRY_WEBHOOK_URL`) in Vercel Project Environment Variables.

---

## 5. Developer Build & Tooling Checks

- **JavaScript Console Errors / TypeScript Errors / Build Failure / `npm` Errors:** Never delete project source files or reset Git history as a first step. Follow Document 6 (Maintenance Guide) and Document 10 (Error Dictionary) to diagnose with `npx tsc --noEmit`, `npm run lint`, and `npm run build`.

