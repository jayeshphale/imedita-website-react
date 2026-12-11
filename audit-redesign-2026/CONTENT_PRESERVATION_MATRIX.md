# Content Preservation & Migration Matrix (`www.imedita.com` -> React App)

**Rule:** No original course curriculum, blog explanation, voucher detail, FAQ, table, trainer credential, or authentic image may be deleted, shortened, or fabricated.

## Stage 4 Parity Queue (22 Extracted Live WP Routes Ready for Preservation)

| Original URL | React Target Route | Extracted Live Title | Live H1 (Fix Flagged if Empty/Typo) | Paragraph Blocks Preserved | Images Found | Migration Status |
|---|---|---|---|---:|---:|---|
| https://www.imedita.com/course-category/fortinet-certifications/ | `/course-category/fortinet-certifications/` | Fortinet » | Fortinet | 71 | 3 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/ | `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/` | Buy Fortinet Exam Vouchers –Fortinet discount voucher | Buy Fortinet Exam Vouchers –Fortinet discount voucher | 121 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/courses/ | `/courses/` | All Courses | Courses | 77 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/corporate-training/ | `/corporate-training/` | Corporate Training » | **MISSING H1 ON WP — supply factual H1** | 81 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/hire-from-us/ | `/hire-from-us/` | Hire from us » | **MISSING H1 ON WP — supply factual H1** | 81 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/industrial-visit/ | `/industrial-visit/` | Industrial Visit in Pune - Cisco Networking Labs | **MISSING H1 ON WP — supply factual H1** | 75 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/privacy-policy/ | `/privacy-policy/` | Privacy Policy » | Policy Privacy | 130 | 2 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/refund-policy/ | `/refund-policy/` | Payment, Late Fees & Refund Policies : I-MEDITA | payment, Late Fees & Refund Policies | 121 | 2 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/terms-and-policies/ | `/terms-and-policies/` | Terms of Use : I-MEDITA | Terms Of Use | 117 | 2 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/payment-modes/ | `/payment-modes/` | Payment Modes » | Payment Modes | 71 | 8 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/submit-support-ticket/ | `/submit-support-ticket/` | Submit Support Ticket » | Submit Support Ticket | 71 | 3 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/visa-help-desk/ | `/visa-help-desk/` | Visa Help Desk » | Visa Help Desk | 115 | 8 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/accommodation-and-stay/ | `/accommodation-and-stay/` | Accommodation and Stay » | **MISSING H1 ON WP — supply factual H1** | 79 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/frequently-asked-questions/ | `/frequently-asked-questions/` | Frequently Asked Questions » | Frequently Asked Questions | 105 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/interview-guides/ | `/interview-guides/` | Interview Guides » | Interview Guides | 2 | 2 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/resume-samples/ | `/resume-samples/` | Resume Samples » | Resume Samples | 2 | 2 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/free-courses/ | `/free-courses/` | Free Courses » | Free Courses | 79 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/gallery/ | `/gallery/` | Gallery » | **MISSING H1 ON WP — supply factual H1** | 71 | 2 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/myfees/ | `/myfees/` | Online Payment Gateway » | Online Payment Gateway | 100 | 6 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/register-for-demo/ | `/register-for-demo/` | Register for Demo » | **MISSING H1 ON WP — supply factual H1** | 106 | 15 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/sitemap/ | `/sitemap/` | Sitemap » | **MISSING H1 ON WP — supply factual H1** | 403 | 0 | PENDING_STAGE_4 (Extracted to `scratch/missing_wp_pages_extracted.json`) |
| https://www.imedita.com/events/ | `/events/` | Events » | Events | 77 | 15 | CONSOLIDATE (`301` or Hub linked cleanly) |

## Already Preserved & Verified Content Groups (`139` Canonical React URLs in `public/sitemap.xml`)

| Group | Original Count | React Implementation | Preservation Status |
|---|---:|---|---|
| Homepage (`/`) | 1 | `src/pages/HomePage.jsx` + 12 modular homepage sections | **PRESERVED** (upgraded with `CinematicLabShowcase`, verified claims & schema) |
| Courses (`/courses/*`) | 23 | `CCNACoursePage.jsx` + `CoursePage.tsx` (`CourseDetailTemplate.tsx`) + `src/data/courses/*` (23 files) | **PRESERVED** (100% syllabus/FAQ/fees/outcomes retained; CCNA leakage fixed) |
| Course Categories (`/course-category/*`) | 9 (+1 Fortinet pending) | `CourseCategoryPage.tsx` (`CourseCategoryTemplate.tsx`) + `src/data/categories/*` (9 files) | **9 PRESERVED** (`fortinet-certifications` queued for Stage 4) |
| Geo & Bootcamp Landing Pages | 19 | `GeoLandingPage.tsx` (`GeoLandingTemplate.tsx`) + `src/data/landing-pages/*` (19 files) | **PRESERVED** (Unified Global Course UI; isolated from nav/catalog) |
| Trainers Directory & Profiles (`/trainers/*`) | 12 (1 + 11) | `TrainerProfilePage.jsx` + `src/data/trainersData.js` + `11` `301` redirects in `vercel.json` | **PRESERVED** (Verifiable CCIE certification numbers intact) |
| Blog Hub & Articles (`/blog/*`) | 42 | `BlogIndexPage.tsx` + `BlogPostPage.tsx` (`BlogPostTemplate.tsx`) + `AWSCertificationCostBlog.jsx` + `src/data/blogs/*` | **PRESERVED** (100% interview Q&As, cost tables, commands retained) |
| Exam Vouchers (`/vouchers/*`, `/voucher/*`) | 30 (+1 Fortinet voucher pending) | `VoucherPage.tsx` (`VoucherPostTemplate.tsx`) + `src/data/vouchers/*` | **30 PRESERVED** (`buy-official-fortinet-exam-vouchers-at-discounted-prices` queued for Stage 4; `"2025"` copy cleanup flagged) |
| Main Brand & Conversion Pages | 3 | `/about-us/`, `/contact/`, `/success-stories/` | **PRESERVED** (Real form validation, authentic stories) |
