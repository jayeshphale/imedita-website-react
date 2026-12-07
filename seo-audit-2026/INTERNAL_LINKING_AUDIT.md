# Report 11: INTERNAL LINKING & SITE ARCHITECTURE AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Internal link graphs across Home, Navbar Mega Menu, Footer (`footerData.js`), Category pages, Course pages, Location landing pages, Trainers, Blogs, and Exam Vouchers.

---

## 1. Site Hierarchy Assessment

Intended topical hub-and-spoke flow:
- **Tier 1:** `/` (Homepage)
- **Tier 2:** `9` (React) / `10` (WP) `/course-category/...` Vendor Hubs + Core Service Hubs (`/vouchers/`, `/corporate-training/`, `/blog/`, `/trainers/`, `/success-stories/`)
- **Tier 3:** `23` Global `/courses/...` Money Pages
- **Tier 4:** Supporting Spokes — `41` Blog Articles, `29` Voucher Pages, `11` Trainer Profiles, `19` Standalone Geo/Bootcamp Pages (kept outside main Courses mega menu!)

---

## 2. Critical Internal Linking Defects Found

1. **Broken Footer Links in `src/data/footerData.js` (HTTP 404):**
   - `footerData.js` lines `41–42` link to `https://www.imedita.com/courses/cisco-asa-firewall-training/` and `https://www.imedita.com/courses/cisco-firepower-training/`, **both of which return HTTP `404` on live production AND do not exist in React**.
2. **Hardcoded External & Non-www `https://imedita.com/` Links in React (`footerData.js` & `blogsData.js`):**
   - React footer still uses hardcoded `https://imedita.com/...` (non-www!) URLs for **all** `trendingCourses`, `securityLinks`, `jobGuaranteeLinks`, `interviewGuides`, `enterpriseLinks`, and `freeResources` even though `/courses/...` already exists as native React routes! This forces full page reloads, leaves React router context, and adds a `301` redirect hop on non-www links!
3. **Orphaned & Disconnected Content Hubs on Migration:**
   - All `11` individual trainer pages (`/trainers/<id>/`) are omitted from React's `public/sitemap.xml` (`sitemap.xml` stops at `57` URLs), and many WP blog posts lack bidirectional links to their corresponding category/course hubs.
   - `vouchersMenuData.js` points to `#cisco-vouchers`, `#ceh-voucher` dead hash fragments instead of live `/voucher/...` URLs.
4. **Top Categories (`HomePage`) & Category URL Parity:**
   - React `Fortinet` category is missing (`/course-category/fortinet-certifications/`), forcing Fortinet interest solely to the individual course page instead of matching WordPress's 10-category hierarchy.
5. **Location Page Contextual Link Boundary Check (`PASSED — Protect It`):**
   - React keeps all 19 geo pages cleanly excluded from `MainNavbar` and main course catalogs while providing structured internal links from `/contact/` (`RegionalLandingLinks.tsx`) and bidirectional links from each Geo page back to its global `/courses/<slug>/` parent. Preserve this exact isolation!

---

## 3. Exact Actionable Internal Link Additions Table

| Source Page | Exact Anchor Text | Destination Page | SEO & UX Rationale |
|---|---|---|---|
| `src/data/footerData.js` (`securityLinks`, `trendingCourses`, `jobGuaranteeLinks`) | Native internal React routes (`/courses/ccna-training/`, etc.) replacing `https://imedita.com/...`; replace broken `cisco-asa-firewall-training` with `Cisco CCNP Security (SAAS / Firepower)` & `Multi-Vendor Firewall` | `/courses/ccnp-security-training/`, `/courses/multi-vendor-training/` | Eliminates 2 live `404`s and ~20 unnecessary external/non-www `301` hops in sitewide footer |
| `/courses/aws-solution-architect-associate-training/` | `AWS Global Certification Exam Cost Breakdown (India)` | `/blog/aws-certification-cost/` | Connects commercial course intent with high-depth informational cost guide |
| `/blog/aws-certification-cost/` | `AWS Solutions Architect Associate (SAA-C03) Training` & `AWS Training in Pune` | `/courses/aws-solution-architect-associate-training/`, `/aws-training-course-pune/` | Funnels top-of-funnel cost searchers cleanly to course & local cohorts |
| `/courses/ethical-hacking-training/` & `/ceh-ethical-hacking-training-pune/` | `Discounted EC-Council CEH v13 Exam Voucher` | `/vouchers/ec-council/` (once migrated/live) | Captures transactional exam voucher demand from syllabus readers |
| `/courses/ccna-training/`, `/courses/ccnp-training/`, `/courses/ccie-training/` | `CCNA Exam Voucher Discount`, `How to Verify I-Medita CCIE Mentor Numbers` | `/voucher/ccna-exam-voucher-discount/`, `/blog/ccie-verification-tool-how-to-verify-ccie-number/` | Strengthens buyer trust & voucher monetization |
| `/courses/ccna-training/` & `CCNACoursePage.jsx` | `View all 200+ CCNA Interview Questions` | `/blog/top-ccna-interview-questions/` | Strengthens topical cluster authority around Cisco CCNA |
| `/courses/palo-alto-firewall-training/` | `Palo Alto PCNSA & PCNSE Exam Cost Guide` & `Palo Alto Interview Q&A` | `/blog/palo-alto-certification-cost/`, `/blog/palo-alto-interview-questions/` | Interlinks commercial course, exam cost, and interview cluster |
| `public/sitemap.xml` + `/trainers/` | Individual mentor profile links (`Saurabh Yadav`, `Praveen Mishra`, etc.) | `/trainers/<canonical-slug>/` | Ensures all 11 faculty E-E-A-T hubs remain crawlable |

---

## 4. Mandatory Findings

**Finding ID:** LINK-001  
**Affected URL:** `src/data/footerData.js` (sitewide React footer on all `68` routes)  
**Category:** Internal Linking  
**Severity:** Critical  
**Evidence:** Lines `9–64` of `footerData.js` hardcode `https://imedita.com/...` URLs (triggering non-www -> www 301s and full SPA reload breaks) AND link directly to `/courses/cisco-asa-firewall-training/` and `/courses/cisco-firepower-training/`, which both return **HTTP `404`** on live production.  
**Why it matters:** Sitewide footer links leak equity on every single page load and send users to dead 404 pages.  
**Recommended fix:** Replace `https://imedita.com/` with root-relative React Router paths (`/courses/.../`) for all migrated routes, and remove/redirect the 2 deleted ASA/FTD slugs cleanly.  
**Implementation priority:** P0  
**Validation:** Automated link checker reports `0` 404s and `0` unnecessary 301 redirects from React footer.

**Finding ID:** LINK-002  
**Affected URL:** `src/data/vouchersMenuData.js` & WordPress `/voucher/*` (`29` pages)  
**Category:** Internal Linking  
**Severity:** High  
**Evidence:** React main navigation dropdown (`Vouchers`) renders `vouchersMenuData.js` entries whose `link` values are inert `#...` hashes (`#cisco-vouchers`, `#ceh-voucher`, `#security-voucher`), leaving all 29 revenue-generating voucher URLs orphaned during React migration.  
**Why it matters:** Drops an active transactional funnel (~29 indexed URLs) from navbar discovery.  
**Recommended fix:** Route navbar Voucher dropdown links directly to live `/vouchers/` hubs and corresponding `/voucher/.../` detail pages once implemented in React.  
**Implementation priority:** P1  
**Validation:** Clicking any dropdown item in `Vouchers` navigates to a valid `200 OK` route.
