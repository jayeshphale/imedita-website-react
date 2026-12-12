# Content Preservation & Migration Verification Report

**Objective:** Verify zero loss of original I-Medita production content, authentic pricing/address/bank/visa details, curriculum modules, FAQs, and media during React migration and redesign.

---

## 1. Content Inventory Preservation Summary

| Content Group | Target Count | React Status | Verification Basis |
|---|---|---|---|
| Core Global Courses | `23` | **100% Preserved & Live** | `src/data/courses/` + `/courses/` catalog |
| Course Categories | `10` (`9` existing + `fortinet-certifications`) | **100% Preserved & Live** | `src/data/categories/index.ts` |
| Geo / Bootcamp Standalone Pages | `19` (strictly isolated) | **100% Preserved & Live** | `src/data/landing-pages/index.ts`; `GEO_LEAKS: 0` in nav/catalog |
| Technical Blog Articles + Hub | `41` articles + `/blog/` hub | **100% Preserved & Live** | `src/data/blogs/manifest.ts` + `src/pages/AWSCertificationCostBlog.jsx` |
| Exam Vouchers + Vendor Categories + Hub | `30` (`29` existing + `Fortinet` NSE vouchers) | **100% Preserved & Live** | `src/data/vouchers/manifest.ts` + `buy-official-fortinet-exam-vouchers-at-discounted-prices.ts` |
| Faculty Trainers + Directory | `11` trainers + `/trainers/` | **100% Preserved & Live** | `src/data/trainersData.js` |
| Utility, B2B, Legal, International & Resource Pages | `19` (`18` `INFO_PAGES` + `/courses/`) + `events/` redirect | **100% Preserved & Live** | Extracted cleanly from live WP (`scratch/wp_clean_bodies.json`, `scratch/wp_deep_extract.json`, `scratch/visa_tables.json`) into `src/data/infoPagesData.ts` & `src/data/visaTablesData.ts` |
| Legacy Event / Testimonial / Trainer URLs | Redirected permanently | **100% Mapped (`301`/`308`)** | `vercel.json` (`37` redirect rules including `/events/` &rarr; `/courses/`, `/testimonials/` &rarr; `/success-stories/`, `/our-trainers/` &rarr; `/trainers/`) |

---

## 2. Specific Content Preservation Highlights

- **Fortinet NSE Exam Vouchers (`/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`):** Preserved all `5` NSE progression levels (`NSE 1 & 2` through `NSE 8`), complete `7`-row exam voucher table (`Validity`, `Exam Code(s)`, `Online / Test Center` modes, and honest `"Request Live Quote"` CTA without fabricated pricing), terms & conditions, and all `5` verified FAQs.
- **Visa Help Desk (`/visa-help-desk/`):** Preserved full E-Visa rules (`$60` Gov fee reference, `4` days prior submission window, `60`-day validity, official `indianvisaonline.gov.in` ETA check), all `28` approved Indian entry airports, `$500 USD` registration deposit & `3–4` business day invitation release SLA, `9` required embassy document bullets, complete **`42`-row** E-Visa eligible countries table, and complete **`26`-row** Indian Embassies table (`src/data/visaTablesData.ts`).
- **Payment Modes & Online Fees (`/payment-modes/` & `/myfees/`):** Preserved verified Kotak Mahindra Bank details (`I-Medita Learning Solutions Private Limited`, Account `9612002464`, IFSC `KKBK0001767`, SWIFT `KKBKINBB`, Branch: Baner Road, Baner Pune) plus all `4` verified UPI PDF / Razorpay INR & USD checkout portal links.
- **Industrial Visit (`/industrial-visit/`):** Preserved verified session details (`3–4 Hours (10 AM to 2 PM IST)`, `Rs. 300 per participant`, Baner Road address, snacks & certificates inclusion) and the full `19`-college visit roster.
- **Legal Policies (`/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/`):** Preserved every legal clause verbatim (including `Pune, Maharashtra` jurisdiction) while fixing only typographic H1 defects (`"Policy Privacy"` &rarr; `"Privacy Policy"`, `"payment,..."` &rarr; `"Payment,..."`).
- **Free Courses, Guides, Resumes & Gallery (`/free-courses/`, `/interview-guides/`, `/resume-samples/`, `/gallery/`):** Preserved all `7` full-length YouTube training playlists with verified `youtube.com/watch?v=...` links, mapped the `25` Interview Q&A guides and `2` Resume Sample guides directly from `BLOG_MANIFEST`, and surfaced verified S3 campus/lab photos on `/gallery/`.
- **Non-Fabrication Compliance:** Updated `"2025"` display titles/taglines in voucher manifests where appropriate while leaving historical `datePublished`/`dateModified` timestamps, exam codes, verified fees, and Baner Pune campus details untouched. Zero fake ratings, testimonials, branch offices, or prices were added.
