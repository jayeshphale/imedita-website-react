# I-Medita Website Batch & Course Data Quality Report

**Audit Date:** 2026-12-21  
**Scope:** Full read-only source audit (`src/`) + live DOM audit (`https://imedita-website-react.vercel.app/`)

---

## Part A — Confirmed Data Quality & Architectural Problems

### 1. Stale Past Dates Actively Rendered on `/courses/ccna-training/`
- **Source:** `src/pages/CCNACoursePage.jsx` (`lines 500–528`, `2199–2232`)
- **Affected Records:** `AUD-CCNA-001` (`14th Nov 2026`), `AUD-CCNA-002` (`18th Nov 2026`), `AUD-CCNA-003` (`28th Nov 2026`)
- **Evidence:** `CCNACoursePage.jsx` has **no date-filtering check** (`START_OF_TODAY` is absent). On `2026-12-21`, live Playwright inspection confirmed all three November 2026 rows still appear in the DOM under `"Upcoming Live Batches"`, including `CourseInstance` microdata (`itemType="https://schema.org/CourseInstance"`).
- **Architectural Side-Effect:** `src/data/courses/ccnaTraining.ts` exists and defines canonical metadata for `ccna-training`, but `src/App.jsx` (`lines 115–129`) routes `/courses/ccna-training/` to `CCNACoursePage` rather than `CoursePage.tsx`. Any central update to `src/data/courses/*.ts` will **not** appear on CCNA unless `CCNACoursePage.jsx` is wired to the shared data layer.

### 2. Universal 1-Day `dateLabel` vs `isoDate` UTC Offset Bug (All 5 Course Data Files)
- **Sources:**
  - `src/data/courses/ccieTraining.ts` (`lines 399–410`)
  - `src/data/courses/f5Training.ts` (`lines 312–318`)
  - `src/data/courses/fortinetTraining.ts` (`lines 422–428`)
  - `src/data/courses/paloAltoTraining.ts` (`lines 409–415`)
  - `src/data/courses/sdwanTraining.ts` (`lines 197–208`)
- **Evidence:** Every single `CourseBatchDate` entry across all 5 files (`7/7` records) has `isoDate` set **1 day earlier** than `dateLabel` (typical symptom of serializing an IST local midnight `Date` via `.toISOString()`):
  - `"December 12, 2026"` stored as `isoDate: "2026-12-11"` (`ccieTraining`, `f5Training`, `fortinetTraining`, `sdwanTraining`)
  - `"December 21, 2026"` stored as `isoDate: "2026-12-20"` (`ccieTraining`, `sdwanTraining`)
  - `"January 11, 2027"` stored as `isoDate: "2027-01-10"` (`paloAltoTraining`)
- **Live Impact on `2026-12-21`:** Both `ccie-training` and `sd-wan-training` list `"December 21, 2026"` (`2026-12-21`), which is **today** in IST, yet `CourseDetailTemplate.tsx` (`line 630`) parses `new Date("2026-12-20") < START_OF_TODAY` and **prematurely hides both batches**, causing live Playwright checks on `ccie-training` and `sd-wan-training` to fall back to `"Rolling Upcoming Batches"`. Meanwhile, `palo-alto-firewall-training` shows `"January 11, 2027"` visibly while its filter date is `2027-01-10`.

### 3. Homepage vs Course Page Duplicate & Conflicting Records (7 Overlap Pairs)
Homepage (`src/components/batches/BatchesSection.jsx`, `lines 13–105`) lists 7 hardcoded cohorts using vague relative strings (`"Upcoming Weekly Cohort"`, `"Upcoming Monthly Intake"`), and every `"Book Seat"` button uses `<Link to={item.enrollUrl}>` sending visitors directly to a course page with conflicting or missing batch info:

| Homepage Ref ID | Course Slug | Homepage Shows (`BatchesSection.jsx`) | Destination Course Page Renders (`2026-12-21`) | Conflict Summary |
|---|---|---|---|---|
| `AUD-HP-001` | `ccna-training` | `Upcoming Weekly Cohort` \| `Weekend (Sat - Sun)` \| `10:00 AM - 01:00 PM IST` \| `Filling Fast` | 3 **past** Nov 2026 rows (`14th/18th/28th Nov 2026`), `10:00 AM – 02:00 PM`, `8 Weeks` / `6 Weeks`, `4 Seats Left` / `Admissions Open` | Timing mismatch (`01:00 PM` vs `02:00 PM`), relative vs expired dates, status mismatch |
| `AUD-HP-002` | `ccnp-training` | `Upcoming Weekly Cohort` \| `Weekday (Mon - Thu)` \| `08:00 PM - 10:00 PM IST` \| `Seats Available` | `"Rolling Upcoming Batches"` fallback (`Weekday & Weekend`, no timing, `Inquire Now`) | Homepage promises concrete Mon-Thu 8-10 PM cohort; destination has `0` concrete batches |
| `AUD-HP-003` | `palo-alto-firewall-training` | `Upcoming Weekly Cohort` \| `Weekend (Sat - Sun)` \| `02:00 PM - 05:00 PM IST` \| `Filling Fast` | `"January 11, 2027"` \| `Upcoming Batch` \| `Online / Classroom (Baner, Pune)` \| `Open` (no timing) | Homepage omits Jan 11 2027 date & marks `Filling Fast`; course page omits timing & marks `Open` |
| `AUD-HP-004` | `checkpoint-firewall-training` | `Upcoming Weekly Cohort` \| `Weekday (Mon - Thu)` \| `07:00 PM - 09:00 PM IST` \| `Seats Available` | `"Rolling Upcoming Batches"` fallback (`0` source batches) | Homepage timing/day cadence absent on destination page |
| `AUD-HP-005` | `job-guaranteed-training-for-network-engineers` | `Upcoming Monthly Intake` \| `Daily Intensive` \| `10:30 AM - 04:30 PM IST` \| `Filling Fast` | `"Rolling Upcoming Batches"` fallback (`0` source batches) | Homepage daily timing/status absent on destination page |
| `AUD-HP-006` | `sd-wan-training` | `Upcoming Weekly Cohort` \| `Weekend (Sat - Sun)` \| `06:00 PM - 09:00 PM IST` \| `Seats Available` | `"Rolling Upcoming Batches"` fallback (`2` source batches expired `< 2026-12-21`) | Homepage promises weekend 6-9 PM cohort; source had Dec 12 & Dec 21 2026 (now hidden) |
| `AUD-HP-007` | `aws-solution-architect-associate-training` | `Upcoming Weekly Cohort` \| `Weekday (Tue - Fri)` \| `08:30 PM - 10:30 PM IST` \| `Seats Available` | `"Rolling Upcoming Batches"` fallback (`0` source batches) | Homepage Tue-Fri 8:30-10:30 PM schedule absent on destination page |

### 4. Dead Code & Dropped Fields in Components
- **Dead `onOpenDemo` Handler in `BatchesSection.jsx` (`lines 191–209`, `261–279`):** `HomePage.jsx` passes `onOpenDemo={(course) => handleOpenDemo(course)}`, but `BatchesSection.jsx` only calls `onOpenDemo` when `item.enrollUrl.startsWith('#')`. Because all 7 rows define `/courses/.../` URLs, `onOpenDemo` is never triggered from Homepage batch `"Book Seat"` CTAs.
- **Ignored `timing` Field in `CourseDetailTemplate.tsx` (`lines 1893–1919`):** `src/types/course.ts` (`CourseBatchDate`) declares `timing?: string`, yet `CourseDetailTemplate.tsx` renders columns `Schedule`, `Batch Type`, `Training Mode`, `Duration`, `Status`, `Action`—completely omitting timing and trainer columns even if populated in data files.
- **Missing Duration & Trainer Fields:**
  - `duration`: Missing on all `7` Homepage rows (`BatchesSection.jsx`).
  - `trainer_name`: Missing on **100%** of batch records (`76/76` rows across Homepage, CCNA override, Course `.ts` files, fallbacks, and Geo pages).
  - `batch_id`: Missing on all `7` Course `.ts` records; Homepage uses UI slugs (`batch-ccna-weekend`) and CCNA uses synthetic counter IDs (`b-1`, `b-2`, `b-3`).
  - `time_zone`: Missing (`UNKNOWN`) on all `3` `CCNACoursePage.jsx` rows and all `7` Course `.ts` records (explicitly `"IST"` only on the `7` Homepage rows).

### 5. Cross-Page Duration & Version Discrepancies
- **CCNA Duration Drift:**
  - `src/data/courses/ccnaTraining.ts`: `80 Hours (2-3 Months)`
  - `src/pages/CCNACoursePage.jsx`: `8 Weeks` (Weekend `b-1`, `b-3`) / `6 Weeks` (Weekday `b-2`) and `CourseInstance` JSON-LD `P8W` / `P6W`
  - `src/data/landing-pages/ccnaPune.ts`: `2–3 Months (90 Days)` vs `80+ Hours` in `ccnaBangalore.ts`
- **CCNP Duration Drift:**
  - `src/data/courses/ccnpEnterprise.ts`: `120+ Hours (3-4 Months)` (matched in `ccnpPune.ts`)
  - `src/data/landing-pages/ccnpBangalore.ts` & `ccnpDelhi.ts`: `3–4 Months (130–150+ Hours)` (`batchScheduleSummary`: `150+ hours`)
- **Ethical Hacking Version Drift (`src/data/courses/ethicalHacking.ts`):**
  - `shortTitle` states `"Certified Ethical Hacker (CEH v13)"`, while `<title>` / `title` (`Ethical Hacking Course | Certified Ethical Hacker | CEHv12`) still references `CEHv12`.

---

## Part B — Potential & Structural Issues (For Cleanup / Roadmap)

1. **Timezone-Sensitive `START_OF_TODAY` Evaluation (`CourseDetailTemplate.tsx`, lines 70–74, 628–633):**
   - `new Date(b.isoDate)` parses `"YYYY-MM-DD"` as **UTC 00:00:00**, whereas `START_OF_TODAY` is initialized at **browser local midnight** (`setHours(0, 0, 0, 0)`). For visitors in timezones ahead of UTC (like IST `UTC+05:30`), `new Date("2026-12-21")` equals `2026-12-21 05:30 IST`, whereas in negative UTC offsets (US timezones), `new Date("2026-12-21")` evaluates to `2026-12-20 16:00–19:00` local time, causing date filtering to behave inconsistently by visitor timezone. String/IST-anchored comparison (`YYYY-MM-DD >= todayIST`) is recommended.
2. **Missing `CourseInstance` Structured Data on 22 Template Courses (`CourseDetailTemplate.tsx`):**
   - `CCNACoursePage.jsx` emits `hasCourseInstance` inside `Course` JSON-LD plus `CourseInstance` microdata per row (`b-1..b-3`), whereas `CourseDetailTemplate.tsx` emits `Course` JSON-LD without `hasCourseInstance`, even when valid future cohorts exist (`palo-alto-firewall-training`).
3. **Hardcoded 12-Item Course List in `DemoBookingModal.jsx` (`lines 22–35`):**
   - Only 12 labels are curated in `DEFAULT_COURSES`, and those labels do not match `Course.shortTitle` strings cleanly (e.g., `'Cisco CCNA (200-301) & Enterprise Security'` vs `ccnaTraining.ts` `'CCNA Training'`), causing `preselectedCourse` values passed by templates (`"CCNP Enterprise Training - Rolling..."`, `"Palo Alto Firewall (PCNSA / PCNSE) - January 11, 2027"`) to be prepended dynamically as ad-hoc dropdown entries rather than selecting canonical courses.
4. **Legacy Course & Event Aliases (`src/App.jsx` & `vercel.json`):**
   - Multiple legacy WordPress aliases exist (`/courses/ccna-course`, `/courses/ccna`, `/ccna-training`, `/courses/cisco-ccna-automation-training`, `/courses/ccna-automation`, `/ccna-automation-training`, `/courses/cisco-ccnp-security-training`, `/courses/cisco-asa-firewall-training/`, `/courses/cisco-firepower-training/`, `/events/`, `/all-events-page/`). All redirect or alias cleanly to canonical slugs, meaning Excel `Website_Export` only needs canonical slugs (`23` courses + `19` geo slugs).
5. **18 of 23 Course Files Have Zero Scheduled Batches:**
   - Only `5` `.ts` files define `upcomingBatches` (`7` items total, `6` already expired). Without an editorial workflow fed by `Website_Export`, `95.7%` (`21/22`) of template course pages permanently fall back to `"Rolling Upcoming Batches"`.
6. **Table Responsiveness Uses Horizontal Scroll (`CCNACoursePage.module.css`, lines 4433–4449):**
   - `.batchesTableWrapper` enforces `overflow-x: auto` with `.batchesTable { min-width: 680px }` on mobile rather than stacked cards like Homepage `BatchesSection` (`< 1100px` card layout), so `360px`/`390px` visitors must scroll horizontally inside the table container to reach `"Book Seat"` (though page-level document overflow remained `false` in Playwright tests).
