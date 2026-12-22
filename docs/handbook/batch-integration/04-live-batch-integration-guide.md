# Document 4 — Live Batch Integration Guide

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Source Files:** `src/services/batchFeedService.ts`, `src/components/batches/BatchSchedule.tsx`, `src/components/batches/BatchSchedule.module.css`, `src/components/batches/BatchesSection.jsx`, `src/components/courses/CourseDetailTemplate.tsx`, `src/pages/CCNACoursePage.jsx`, `vercel.json`

---

## Table of Contents

1. [End-to-End Batch Data Flow](#1-end-to-end-batch-data-flow)
2. [Google Sheets `Website_Export` 23-Column Contract](#2-google-sheets-website_export-23-column-contract)
3. [Deep Dive: `batchFeedService.ts`](#3-deep-dive-batchfeedservicets)
4. [Deep Dive: `BatchSchedule.tsx` & `BatchSchedule.module.css`](#4-deep-dive-batchscheduletsx--css)
5. [Page Consumers (`BatchesSection.jsx`, `CourseDetailTemplate.tsx`, `CCNACoursePage.jsx`)](#5-page-consumers)
6. [Vercel CSP & CORS Configuration](#6-vercel-csp--cors-configuration)
7. [Real Operational Workbook Issues Discovered](#7-real-operational-workbook-issues-discovered)

---

## 1. End-to-End Batch Data Flow

![Live Batch Integration Data Flow](../assets/diagrams/02-batch-data-flow.png)

**Zero-Redeploy Publishing Principle:** Everyday schedule updates happen strictly inside Google Sheets (`Batch_Master` → `Website_Export`). The React application loads `Website_Export` as live CSV directly in the visitor's browser, filters and sorts rows deterministically, and refreshes automatically every **5 minutes**.

---

## 2. Google Sheets `Website_Export` 23-Column Contract

The React frontend strictly validates and consumes ONLY the **23 public columns** defined in `Website_Export!A1:W1`. Internal columns from `Batch_Master` (`X` onward: `max_seats_internal`, `enrolled_count_internal`, `classroom_or_meeting_ref_internal`, `internal_owner`, `internal_notes`) are **never** requested or stored in frontend state.

| # | Column Header | Required? | Accepted Format / Allowed Values | Frontend Behavior |
|---:|---|---|---|---|
| 1 | `batch_id` | **Yes** | Unique string (e.g., `IMP-008`) | Used as React key & deduplication key (duplicates dropped) |
| 2 | `course_slug` | **Yes** | Must match one of 23 `VALID_COURSE_SLUGS` | Primary join key for Course pages (`Courses_Master!B2:B24`) |
| 3 | `course_name` | **Yes*** | Canonical name (or `batch_title` fallback) | Shown as clickable link on Homepage |
| 4 | `batch_title` | **Yes*** | Display title (e.g., `CCNA 200-301 (Regular)`) | Primary title on Course pages, secondary subtitle on Homepage |
| 5 | `start_date` | **Yes** | `YYYY-MM-DD` or `dd-mmm-yyyy` (`16-Jan-2027`) | Must be valid calendar date `>= today` in **IST (`Asia/Kolkata`)** |
| 6 | `start_date_label` | Optional | Friendly label (auto-formatted if blank) | Rendered in Start Date column |
| 7 | `start_time_start` | Optional | `HH:mm` / `HH:mm:ss` / `10:00 AM` | Formatted cleanly (`10:00 AM – 01:00 PM`) |
| 8 | `start_time_end` | Optional | `HH:mm` / `HH:mm:ss` / `01:00 PM` | Paired with `start_time_start` |
| 9 | `time_zone` | Optional | `Asia/Kolkata`, `UTC`, `EST`, `GST` | `Asia/Kolkata` displays as `IST` |
| 10 | `days` | Optional | `Sat - Sun`, `Mon - Thu`, `Regular`, `Weekends` | Schedule column (`Flexible Schedule` if blank) |
| 11 | `delivery_mode` | Optional | Classroom / Live Online / Hybrid / Fast Track | Styled blue (Classroom/Hybrid) or green (Online) pill |
| 12 | `lab_environment` | Optional | Rack / pod lab description | Subtitle under delivery mode pill |
| 13 | `duration` | Optional | `80 Hours (2-3 Months)` | Sub-label under batch/date |
| 14 | `trainer_name` | Optional | Mentor display name | Shown as `Mentor: <name>` if present |
| 15 | `lifecycle_status` | **Yes** | Must be `Upcoming` (`Started`, `Completed`, `Cancelled` excluded) | Gatekeeper matching `Batch_Master!AP2` |
| 16 | `availability_status` | **Yes** | `Admissions Open`, `Seats Available`, `Filling Fast`, `Few Seats Left`, `Sold Out`, `Full` | **Preserves `Full` & `Sold Out`** with red badge + waitlist enquiry CTA |
| 17 | `visibility` | **Yes** | `Public`, `Homepage_Only`, `Course_Only` (`Draft`/`Hidden` excluded) | Routes row to Homepage, Course page, or both |
| 18 | `show_on_homepage` | Conditional | `TRUE` / `FALSE` | Must be `TRUE` (with `Public` or `Homepage_Only`) to appear on `/` |
| 19 | `homepage_category_tab` | Conditional | `enterprise`, `security`, `cloud` | Powers Homepage category filter tabs |
| 20 | `enquiry_url` | Optional | Safe `https://` or `/...` route | Fallback navigation if `onOpenDemo` omitted |
| 21 | `registration_url` | Optional | Safe `https://` link | Shows `Register Now` button on open batches |
| 22 | `seat_information` | Optional | `6 Seats Left`, `Waitlist Only` | Shown beneath status badge if distinct |
| 23 | `display_order` | Optional | Positive integer (`1`, `2`, `3`...) | Primary sort ascending (`9999` default), then `start_date` |

---

## 3. Deep Dive: `batchFeedService.ts`

1. **Feed URL Resolution (`getConfiguredBatchFeedUrl()`):** Reads `import.meta.env.VITE_BATCH_FEED_URL`. If unset, falls back to `DEFAULT_BATCH_FEED_URL` (`https://docs.google.com/spreadsheets/d/1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ/gviz/tq?tqx=out:csv&sheet=Website_Export`).
2. **CSV Parsing & Header Verification:** Uses `Papa.parse(csvText, { header: true, skipEmptyLines: 'greedy' })`. Explicitly rejects empty responses, `<!doctype html>` login pages, or CSVs missing `batch_id` + `course_slug`.
3. **Date & Timezone Safety:** `getTodayIsoInIST()` uses `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' })` so date cutoff never drifts for overseas visitors. `normalizeCalendarDateToIso()` validates leap years and rejects invalid dates (`2027-02-30`, `"Upcoming Weekly Cohort"`).
4. **URL Security:** `sanitizePublicUrl()` blocks `javascript:` or `data:` payloads in `enquiry_url` and `registration_url`.
5. **Central Store, Deduplication & 5-Minute Refresh:** Module singleton (`useSyncExternalStore`) shares one active `fetch()` across mounted components (`inFlightRequest` deduping), caches results for `5 * 60 * 1000` ms (`BATCH_FEED_REFRESH_INTERVAL_MS`), schedules `window.setInterval` refresh every 5 minutes while subscribed, and checks staleness on browser tab refocus (`visibilitychange`). During SSR (`typeof window === 'undefined'`), returns `SERVER_SNAPSHOT` (`status: 'loading'`) without making network calls.

---

## 4. Deep Dive: `BatchSchedule.tsx` & CSS

- **Homepage Mode (`variant="homepage"`):** Renders `All Upcoming Batches`, `Cisco & Enterprise`, `Cybersecurity & Firewalls`, and `Cloud & SD-WAN` filter tabs (empty category tabs automatically hide). Clicking the Course Name navigates to `/courses/<course_slug>/`; clicking **Book Seat** calls `onOpenDemo` (scrolling to `#request-demo` on Homepage).
- **Course Mode (`variant="course"`):** Calls `filterBatchesByCourseSlug(batches, courseSlug)`. Clicking **Book Seat** opens `DemoBookingModal` pre-filled with `<Course Name> - <Start Date>`.
- **Four UI States:**
  1. **Loading:** Accessible skeleton placeholder (`role="status"`).
  2. **Populated Desktop (`> 960px`) & Mobile (`<= 960px`):** Semantic `<table>` on desktop switches to clean 2-column/1-column stacked cards (`BatchSchedule.module.css`) on tablet/mobile — eliminating horizontal scroll overflow at `390px`.
  3. **Empty (`0` matching rows):** Exact message `"Upcoming batch dates will be announced soon."` + enquiry CTA.
  4. **Error:** Honest alert card (`role="alert"`) + **Retry Feed** button + enquiry CTA (never shows fabricated fallback rows).
- **`Sold Out` / `Full` Handling:** Renders red pill (`● Sold Out` / `● Full`), hides external `registration_url` links, and changes button label to `"Enquire Next Date"`.

### Live Visual States

![Homepage Live Populated Preview](../assets/screenshots/03-homepage-batches-populated.png)  
*Figure 1: Populated Homepage table view with track tabs and Sold Out preservation (preview fixture).*

![Mobile 390px Batch Cards](../assets/screenshots/04-homepage-batches-mobile-390.png)  
*Figure 2: Responsive stacked cards at 390px mobile width with zero horizontal overflow.*

---

## 5. Page Consumers

- **Homepage & AWS Blog (`src/components/batches/BatchesSection.jsx`):** Wraps `<BatchSchedule variant="homepage" sectionId="batches" onOpenDemo={onOpenDemo} />`, preserving legacy named exports (`BatchesSection` & `UpcomingBatchesSection`) used by `HomePage.jsx` and `AWSCertificationCostBlog.jsx`.
- **22 Global Course Pages (`src/components/courses/CourseDetailTemplate.tsx`):** Replaced hardcoded `START_OF_TODAY` / `validBatches` and synthetic `"Rolling Upcoming Batches"` table in `#batches` with `<BatchSchedule variant="course" courseSlug={course.slug} ... />`.
- **Custom CCNA Page (`src/pages/CCNACoursePage.jsx`):** Removed stale November 2026 hardcoded array (`b-1`..`b-3`) and integrated `<BatchSchedule variant="course" courseSlug="ccna-training" ... />`.

---

## 6. Vercel CSP & CORS Configuration

In [`vercel.json`](file:///d:/IMEDITA_WEBSITE_REACT/vercel.json), `Content-Security-Policy` sets `connect-src` to:
```text
connect-src 'self' https://docs.google.com https://*.googleusercontent.com https://www.google-analytics.com https://region1.google-analytics.com
```
Google Sheets URLs (`gviz/tq?tqx=out:csv` and `/pub?output=csv` redirects via `googleusercontent.com`) are blocked by browsers unless `vercel.json` permits both `docs.google.com` and `*.googleusercontent.com` in `connect-src`.

---

## 7. Real Operational Workbook Issues Discovered

During live inspection of Google Sheet `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ`, two administrative workbook blockers (outside React code) currently prevent the 42 `Upcoming` + `Public` `IMP-*` rows in `Batch_Master` from populating `Website_Export`:

1. **`Batch_Master!AP2:AP1000` Rejects `WARNING` Status:** Rows without `enquiry_url` (`T`) trigger `data_quality = WARNING` (`0` errors, `1` warning), and `AP` currently requires `AD2="VALID"` instead of `OR(AD2="VALID", AD2="WARNING")`.
2. **`Website_Export!A2` Frozen Formula (`__xludf.DUMMYFUNCTION`):** Currently wrapped in `=IFERROR(__xludf.DUMMYFUNCTION(...), "")` from Excel `.xlsx` import, so Google Sheets freezes output to `""` until replaced natively with `=IFERROR(SORT(FILTER(Batch_Master!A2:W1000, Batch_Master!AP2:AP1000=TRUE), 23, TRUE, 5, TRUE), "")`. Additionally, `show_on_homepage` (`R`) is `FALSE` on all `IMP-*` rows.

