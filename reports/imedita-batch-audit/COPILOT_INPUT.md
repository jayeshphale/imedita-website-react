# Microsoft Excel Copilot Input Brief — I-Medita Batch Management Workbook

**Generated From Audit Date:** 2026-12-21  
**Target Website:** `D:\IMEDITA_WEBSITE_REACT` (`https://imedita-website-react.vercel.app/`)  
**Objective:** Use this verified specification in **Microsoft Excel Copilot** to build a centralized **I-Medita Batch Management Workbook** with validated master data, conflict-free schedule tracking, and a clean **`Website_Export`** sheet that uses exact React slugs (`course_slug`) to power the Homepage, all 23 Global Course Pages, and optional dated cohorts on the 19 Geo/Bootcamp Pages.

---

## 1. Exact Verified React Course Inventory & Slugs (Primary Join Keys)

Do **not** modify `course_slug` values; React routing (`src/App.jsx`) and `public/sitemap.xml` match on these exact strings.

### A. 23 Canonical Global Course Pages (`/courses/<course_slug>/`)

| # | Canonical `course_name` (`shortTitle`) | Exact React `course_slug` | Course URL | Category | Canonical Duration | Active Batch Count (`2026-12-21`) | Expired / Past Count | Current Live Behavior |
|---:|---|---|---|---|---|---:|---:|---|
| 1 | `CCNA Training` | `ccna-training` | `/courses/ccna-training/` | Cisco Networking | `80 Hours (2-3 Months)` (`8 Weeks`/`6 Weeks` on custom JSX) | 0 | **3 (rendered live!)** | `CCNACoursePage.jsx` renders 3 expired Nov 2026 batches |
| 2 | `Ansible for Network Engineers` | `ansible-for-network-engineers` | `/courses/ansible-for-network-engineers/` | Network Automation | `45-60 Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 3 | `AWS Advanced Networking Specialty` | `aws-advanced-networking-specialty` | `/courses/aws-advanced-networking-specialty/` | Cloud Computing | `60+ Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 4 | `AWS Solutions Architect – Associate` | `aws-solution-architect-associate-training` | `/courses/aws-solution-architect-associate-training/` | Cloud Computing | `60-80 Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 5 | `Cisco ISE Training (300-715 SISE)` | `cisco-ise-training` | `/courses/cisco-ise-training/` | Cisco Security | `45-60 Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 6 | `Cisco VPN Training (300-730 SVPN)` | `vpn-training` | `/courses/vpn-training/` | Cisco Security | `45 Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 7 | `CCIE Enterprise Infrastructure` | `ccie-training` | `/courses/ccie-training/` | Advanced Enterprise Networking | `8-10 Months` | 0 | 2 (hidden) | `Rolling Upcoming Batches` fallback |
| 8 | `CCIE Security Training` | `ccie-security-training` | `/courses/ccie-security-training/` | Cisco Security | `6-8 Months` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 9 | `Check Point Firewall (CCSA / CCSE)` | `checkpoint-firewall-training` | `/courses/checkpoint-firewall-training/` | Firewall Technologies | `50-60 Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 10 | `CCNP Security Training` | `ccnp-security-training` | `/courses/ccnp-security-training/` | Cisco Security | `3-4 Months` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 11 | `CCNP Enterprise Training` | `ccnp-training` | `/courses/ccnp-training/` | Cisco Networking | `120+ Hours (3-4 Months)` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 12 | `Cisco DevNet Associate Training` | `cisco-devnet-associate-training` | `/courses/cisco-devnet-associate-training/` | Network Automation | `60-80 Hours (2-3 Months)` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 13 | `Cisco SD-WAN Training (ENSDWI)` | `sd-wan-training` | `/courses/sd-wan-training/` | Advanced Enterprise Networking | `45-60 Hours` | 0 | 2 (hidden) | `Rolling Upcoming Batches` fallback |
| 14 | `Cisco SD-Access (SDA) Training` | `cisco-sda-training` | `/courses/cisco-sda-training/` | Advanced Enterprise Networking | `40+ Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 15 | `Cyber Security Engineer Job Guarantee` | `job-guaranteed-training-for-cyber-security-engineers` | `/courses/job-guaranteed-training-for-cyber-security-engineers/` | Job Guarantee Programs | `08-10 Months (6 Hrs/Day)` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 16 | `Certified Ethical Hacker (CEH v13)` | `ethical-hacking-training` | `/courses/ethical-hacking-training/` | Cybersecurity | `2-3 Months` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 17 | `F5 BIG-IP LTM & DNS Training` | `f5-training` | `/courses/f5-training/` | Advanced Enterprise Networking | `45-60 Hours` | 0 | 1 (hidden) | `Rolling Upcoming Batches` fallback |
| 18 | `Fortinet FortiGate Firewall Training` | `fortinet-firewall-training` | `/courses/fortinet-firewall-training/` | Firewall Technologies | `45-60 Hours` | 0 | 1 (hidden) | `Rolling Upcoming Batches` fallback |
| 19 | `Multi-Track Job Guarantee Network Engineer` | `job-guaranteed-training-for-network-engineers` | `/courses/job-guaranteed-training-for-network-engineers/` | Job Guarantee Programs | `08-10 Months (6 Hrs/Day)` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 20 | `CCNA Automation Training (200-901)` | `ccna-automation-training` | `/courses/ccna-automation-training/` | Network Automation | `60-80 Hours (2-3 Months)` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 21 | `Network Security Multi-Vendor Training` | `multi-vendor-training` | `/courses/multi-vendor-training/` | Firewall Technologies | `5-6 Months` | 0 | 0 | `Rolling Upcoming Batches` fallback |
| 22 | `Palo Alto Firewall (PCNSA / PCNSE)` | `palo-alto-firewall-training` | `/courses/palo-alto-firewall-training/` | Firewall Technologies | `40 Hours (2-3 Months)` | **1** | 0 | Renders `January 11, 2027` (`isoDate: 2027-01-10`) |
| 23 | `Red Hat Ansible Network Automation` | `ansible-network-automation-training` | `/courses/ansible-network-automation-training/` | Network Automation | `40-50 Hours` | 0 | 0 | `Rolling Upcoming Batches` fallback |

### B. 19 Geographic & Bootcamp Landing Pages (`/<course_slug>/`)
All 19 currently render delivery-mode tables (`2` modes each, `0` calendar batch dates). Map them in Excel by their exact root slug (e.g., if `Website_Export` supports city/bootcamp overrides, match on `course_slug`):
1. `aws-training-course-pune` (`/aws-training-course-pune/`) — Pune
2. `ccie-training-delhi` (`/ccie-training-delhi/`) — Delhi NCR
3. `ccie-training-bangalore` (`/ccie-training-bangalore/`) — Bengaluru
4. `ccie-training-pune` (`/ccie-training-pune/`) — Pune
5. `ccna-course-chennai` (`/ccna-course-chennai/`) — Chennai
6. `ccna-training-bangalore` (`/ccna-training-bangalore/`) — Bengaluru
7. `ccna-training-delhi` (`/ccna-training-delhi/`) — Delhi NCR / Gurgaon
8. `ccna-training-hyderabad` (`/ccna-training-hyderabad/`) — Hyderabad
9. `ccna-training-course-pune` (`/ccna-training-course-pune/`) — Pune
10. `ccna-bootcamp` (`/ccna-bootcamp/`) — Pan-India Intensive
11. `ccnp-training-bangalore` (`/ccnp-training-bangalore/`) — Bengaluru
12. `ccnp-training-delhi` (`/ccnp-training-delhi/`) — Delhi NCR / Gurgaon
13. `ccnp-training-pune` (`/ccnp-training-pune/`) — Pune
14. `ccnp-bootcamp` (`/ccnp-bootcamp/`) — Pan-India Intensive
15. `cloud-computing-courses-pune` (`/cloud-computing-courses-pune/`) — Pune
16. `cyber-security-bootcamp` (`/cyber-security-bootcamp/`) — Pan-India Intensive
17. `cyber-security-course-pune` (`/cyber-security-course-pune/`) — Pune
18. `ceh-ethical-hacking-training-pune` (`/ceh-ethical-hacking-training-pune/`) — Pune
19. `ccie-bootcamp` (`/ccie-bootcamp/`) — Pan-India Intensive

*(Note: Legacy redirects such as `/courses/ccna-course/`, `/courses/cisco-ccnp-security-training/`, `/courses/cisco-asa-firewall-training/`, and `/courses/cisco-firepower-training/` redirect to the canonical slugs above and must NOT be used as separate keys in Excel.)*

---

## 2. Exact Existing Explicit Batch Records (Baseline Seed + Cleanup Status)

Full 76-row machine-readable dataset (including 21 rolling fallbacks and 38 geo delivery modes) is in [`existing-batches.csv`](file:///d:/IMEDITA_WEBSITE_REACT/reports/imedita-batch-audit/existing-batches.csv). Below are all **17 explicit/curated records**:

| Audit Ref ID | Source Page & Component | `course_slug` | Raw Start Date | Normalized `start_date` | Days & Timing | Mode | Duration | Status / Availability | Action Recommended in Workbook |
|---|---|---|---|---|---|---|---|---|---|
| `AUD-HP-001` | `/` (`BatchesSection.jsx`) | `ccna-training` | `Upcoming Weekly Cohort` | `UNAVAILABLE` | `Weekend (Sat - Sun)` \| `10:00 AM - 01:00 PM IST` | `Live Online + Classroom Labs` | `NOT PROVIDED` | `Filling Fast` | **Replace** via `show_on_homepage=TRUE` on verified `ccna-training` batch |
| `AUD-HP-002` | `/` (`BatchesSection.jsx`) | `ccnp-training` | `Upcoming Weekly Cohort` | `UNAVAILABLE` | `Weekday (Mon - Thu)` \| `08:00 PM - 10:00 PM IST` | `Live Interactive Online` | `NOT PROVIDED` | `Seats Available` | **Replace** with dated CCNP cohort (`show_on_homepage=TRUE`) |
| `AUD-HP-003` | `/` (`BatchesSection.jsx`) | `palo-alto-firewall-training` | `Upcoming Weekly Cohort` | `UNAVAILABLE` | `Weekend (Sat - Sun)` \| `02:00 PM - 05:00 PM IST` | `Dedicated PA-400 Labs` | `NOT PROVIDED` | `Filling Fast` | **Merge/Align** with `AUD-CRS-005` (`2027-01-11` once confirmed) |
| `AUD-HP-004` | `/` (`BatchesSection.jsx`) | `checkpoint-firewall-training` | `Upcoming Weekly Cohort` | `UNAVAILABLE` | `Weekday (Mon - Thu)` \| `07:00 PM - 09:00 PM IST` | `ClusterXL Appliance Labs` | `NOT PROVIDED` | `Seats Available` | **Replace** with dated Check Point cohort |
| `AUD-HP-005` | `/` (`BatchesSection.jsx`) | `job-guaranteed-training-for-network-engineers` | `Upcoming Monthly Intake` | `UNAVAILABLE` | `Daily Intensive` \| `10:30 AM - 04:30 PM IST` | `Pune Campus / Hybrid` | `NOT PROVIDED` | `Filling Fast` | **Replace** with dated Monthly Intake record |
| `AUD-HP-006` | `/` (`BatchesSection.jsx`) | `sd-wan-training` | `Upcoming Weekly Cohort` | `UNAVAILABLE` | `Weekend (Sat - Sun)` \| `06:00 PM - 09:00 PM IST` | `vManage Controller Labs` | `NOT PROVIDED` | `Seats Available` | **Replace** with dated SD-WAN cohort |
| `AUD-HP-007` | `/` (`BatchesSection.jsx`) | `aws-solution-architect-associate-training` | `Upcoming Weekly Cohort` | `UNAVAILABLE` | `Weekday (Tue - Fri)` \| `08:30 PM - 10:30 PM IST` | `Enterprise VPC Cloud Pods` | `NOT PROVIDED` | `Seats Available` | **Replace** with dated AWS cohort |
| `AUD-CCNA-001` | `/courses/ccna-training/` (`CCNACoursePage.jsx`) | `ccna-training` | `14th Nov 2026` | `2026-11-14` | `Sat & Sun` \| `10:00 AM – 02:00 PM` (`UNKNOWN` TZ) | `Classroom & Online Live` | `8 Weeks` | `4 Seats Left` | **Archive / Mark Expired** (past as of `2026-12-21`) |
| `AUD-CCNA-002` | `/courses/ccna-training/` (`CCNACoursePage.jsx`) | `ccna-training` | `18th Nov 2026` | `2026-11-18` | `Mon to Thu` \| `08:00 PM – 10:00 PM` (`UNKNOWN` TZ) | `Online Live Interactive` | `6 Weeks` | `Filling Fast` | **Archive / Mark Expired** |
| `AUD-CCNA-003` | `/courses/ccna-training/` (`CCNACoursePage.jsx`) | `ccna-training` | `28th Nov 2026` | `2026-11-28` | `Sat & Sun` \| `02:30 PM – 06:30 PM` (`UNKNOWN` TZ) | `Classroom (Pune Campus)` | `8 Weeks` | `Admissions Open` | **Archive / Mark Expired** |
| `AUD-CRS-001` | `/courses/ccie-training/` (`ccieTraining.ts`) | `ccie-training` | `December 12, 2026` | `2026-12-11` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `8-10 Months` | `Expired / Unrendered` | **Archive / Replace** with new CCIE dates |
| `AUD-CRS-002` | `/courses/ccie-training/` (`ccieTraining.ts`) | `ccie-training` | `December 21, 2026` | `2026-12-20` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `8-10 Months` | `Expired / Unrendered` | **Archive / Fix 1-day UTC offset bug** |
| `AUD-CRS-003` | `/courses/f5-training/` (`f5Training.ts`) | `f5-training` | `December 12, 2026` | `2026-12-11` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `45-60 Hours` | `Expired / Unrendered` | **Archive / Add new F5 dates** |
| `AUD-CRS-004` | `/courses/fortinet-firewall-training/` (`fortinetTraining.ts`) | `fortinet-firewall-training` | `December 12, 2026` | `2026-12-11` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `45-60 Hours` | `Expired / Unrendered` | **Archive / Add new Fortinet dates** |
| `AUD-CRS-005` | `/courses/palo-alto-firewall-training/` (`paloAltoTraining.ts`) | `palo-alto-firewall-training` | `January 11, 2027` | `2027-01-10` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `40 Hours (2-3 Months)` | `Open` *(Active)* | **Promote to Canonical** after confirming whether date is `2027-01-10` or `2027-01-11` & adding timing |
| `AUD-CRS-006` | `/courses/sd-wan-training/` (`sdwanTraining.ts`) | `sd-wan-training` | `December 12, 2026` | `2026-12-11` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `45-60 Hours` | `Expired / Unrendered` | **Archive / Add new SD-WAN dates** |
| `AUD-CRS-007` | `/courses/sd-wan-training/` (`sdwanTraining.ts`) | `sd-wan-training` | `December 21, 2026` | `2026-12-20` *(bug)* | `NOT PROVIDED` | `Online / Classroom (Baner, Pune)` | `45-60 Hours` | `Expired / Unrendered` | **Archive / Fix 1-day UTC offset bug** |

---

## 3. Recommended Excel Batch Management Workbook Structure

Instruct Microsoft Excel Copilot to build **6 structured Excel Tables** (`Ctrl+T`):

1. **`Courses_Master`** — Holds the 23 Global Courses + 19 Geo Landing Pages (`course_slug` as unique key, `course_name`, `route_type`, `category`, `canonical_duration`, `default_enquiry_url`, `homepage_tab_eligible`).
2. **`Batch_Master`** — Operational single source of truth where coordinators enter/update batches (contains both public columns and internal-only operational columns like `max_seats`, `enrolled_count`, `internal_owner`, `internal_notes`, `last_verified_date`).
3. **`Validation_Lists`** — Dropdown validation lookups for `status`, `days`, `mode`, `time_zone`, `visibility`, and `homepage_category_tab` (matching `recommended-batch-schema.json`).
4. **`Homepage_Curation_View`** — Formula/FILTER view showing only rows where `Publish_Flag = TRUE`, `show_on_homepage = TRUE`, and `start_date >= TODAY()` sorted by `display_order` (ensures Homepage never drifts from Course pages).
5. **`Coverage_Gap_Monitor`** — Formula view (`COUNTIFS` against `Courses_Master`) flagging every course slug with `0` active upcoming batches (currently **22 of 23** global courses!).
6. **`Website_Export`** — **Exact public export table** containing zero internal notes, zero expired batches, and 100% schema-compliant public columns ready for JSON/CSV export into React.

---

## 4. Exact Recommended Columns for Excel `Batch_Master` & `Website_Export`

### A. Internal Operational Columns (`Batch_Master` Only — Excluded from `Website_Export`)
- `internal_owner` (Operations coordinator name)
- `last_verified_date` (`YYYY-MM-DD`)
- `max_seats` (Integer, optional)
- `enrolled_count` (Integer, optional)
- `classroom_or_meeting_ref` (Baner Room / Zoom ID — never publish publicly)
- `internal_notes` (Coordinator comments — never publish publicly)
- `publish_override` (`AUTO`, `FORCE_HIDE`, `ARCHIVED`)
- `is_active_formula` (Excel formula: `=AND([@[start_date]]>=TODAY(), [@[visibility]]<>"Hidden", [@[visibility]]<>"Archived", [@[status]]<>"Cancelled", [@[status]]<>"Completed", [@[publish_override]]="AUTO")`)

### B. Exact `Website_Export` Columns (Public Frontend Contract)
Create `Website_Export` via dynamic Excel `FILTER` pulling only rows from `Batch_Master` where `is_active_formula = TRUE`:

| Column Order | Column Name | Required for Publish | Format / Allowed Values | React Target Usage |
|---:|---|---|---|---|
| 1 | `batch_id` | YES | `IMD-<SHORT>-YYYYMM-NN` (e.g., `IMD-PA-202701-01`) | Stable React `key` & anchor/audit tracking |
| 2 | `course_name` | YES | Lookup from `Courses_Master` (`shortTitle`) | Homepage table & `CourseInstance.name` |
| 3 | `course_slug` | YES | Exact React slug (`ccna-training`, etc.) | Primary join key in `CoursePage` / `GeoLandingPage` |
| 4 | `batch_title` | YES | Descriptive title (`CCNA 200-301 Weekend Morning Cohort`) | Structured data & modal context |
| 5 | `start_date` | YES | `YYYY-MM-DD` (single canonical IST date; derive display text from this to prevent off-by-1 bugs) | `START_OF_TODAY` filter + chronological sort |
| 6 | `start_date_label` | YES (Formula) | `=TEXT([@[start_date]],"mmmm d, yyyy")` | Visible schedule cell (`January 11, 2027`) |
| 7 | `start_time` | YES | `HH:MM AM - HH:MM PM` (e.g., `10:00 AM - 01:00 PM`) | Homepage `Timing` & Course page `Timings` column |
| 8 | `time_zone` | YES | `IST` (default) / `UTC` / `EST` / `GST` | Clarifies time across domestic & international batches |
| 9 | `days` | YES | `Mon - Thu (Weekday)` \| `Mon - Fri (Weekday)` \| `Tue - Fri (Weekday)` \| `Sat - Sun (Weekend)` \| `Daily Intensive (Bootcamp)` \| `1-on-1 Custom` | `Batch Type` / `Schedule` column |
| 10 | `mode` | YES | `Live Interactive Online` \| `Classroom (Baner, Pune)` \| `Classroom & Live Online (Hybrid)` \| `1-on-1 Fast-Track` | `Training Mode` badge (`batchBadgeLive` vs `batchBadgeClassroom`) |
| 11 | `duration` | YES | Canonical string from `Courses_Master` (`80 Hours (2-3 Months)`) | Duration sub-label / column |
| 12 | `trainer_name` | NO | Verified trainer name or blank (`null`) — never fabricate | Optional faculty badge |
| 13 | `status` | YES | `Admissions Open` \| `Seats Available` \| `Filling Fast` \| `Few Seats Left` \| `Sold Out` \| `Batch Started` | Status pill & color dot (`filling` vs `available`) |
| 14 | `seat_information` | NO | Optional short verified text (`4 Seats Left`) or blank | Optional urgency sub-text |
| 15 | `visibility` | YES | `Public` \| `Homepage_Only` \| `Course_Only` | Controls surface visibility |
| 16 | `show_on_homepage` | YES | `TRUE` / `FALSE` | Drives Homepage `BatchesSection` cleanly |
| 17 | `homepage_category_tab` | CONDITIONAL | `enterprise` \| `security` \| `cloud` (required if `show_on_homepage=TRUE`) | Homepage filter tabs |
| 18 | `enquiry_url` | YES | Canonical course URL (`/courses/<slug>/`) or `#demo` | `"Book Seat"` / `onOpenDemo` target |
| 19 | `registration_url` | NO | Optional direct checkout/portal URL or blank | Future direct payment CTA |
| 20 | `display_order` | YES | Integer `1, 2, 3...` | Deterministic row order inside table |
| 21 | `additional_public_info` | NO | Optional verified note (`Includes 24x7 Remote Rack Access`) | Extra badge / tooltip |

---

## 5. Exact Copilot Prompt Starter (Copy-Paste Ready for Excel Copilot)

> "Create a structured Batch Management Workbook using the 42 verified `course_slug` values and schemas defined in `COPILOT_INPUT.md`. Set up `Courses_Master`, `Batch_Master` (with internal operational columns cleanly separated from public website fields), `Validation_Lists`, `Homepage_Curation_View`, `Coverage_Gap_Monitor`, and `Website_Export`. Seed `Batch_Master` with the 17 extracted records from `existing-batches.csv`, mark `AUD-CCNA-001..003` and `AUD-CRS-001..004, 006..007` as `ARCHIVED` (expired before `2026-12-21`), flag `AUD-HP-001..007` as placeholder cohorts needing real `start_date` values, and ensure `Website_Export` only outputs active future records (`start_date >= TODAY()` and `publish_override = AUTO`) with derived `start_date_label` formatted from `start_date` so `dateLabel` and `isoDate` can never go out of sync."
