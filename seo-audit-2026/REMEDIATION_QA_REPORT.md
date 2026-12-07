# Remediation Verification & Automated QA Report

**Project:** `D:\IMEDITA_WEBSITE_REACT`  
**Verification Run Timestamp:** 2026-12-05 (Executed **after** the final repository edit on the compiled `dist/` bundle via `vite preview`)  
**Tools Executed:** `oxlint`, `vite build`, Node `validate_links.cjs`, Node `api/enquiry.js` handler check, and Headless Chrome DevTools (`qa_remediation_full.cjs`).

---

## 1. Build, Lint & Static Checks

| Check | Command / Script | Result After Final Edit |
|---|---|---|
| **Linter (`src/` + `api/`)** | `npx oxlint src api` | **PASS (Exit `0`)** — `0` errors across `220` files (`189` pre-existing warnings). *(Note: unscoped `npm run lint` scans untracked Chrome extension files in `scratch/chrome_*` outside source directories.)* |
| **Production Build** | `npm run build` (`vite build`) | **PASS (Exit `0`)** — `2,212` modules transformed in `17.49s`; clean CSS/JS emission into `dist/`. Main entry chunk `dist/assets/index-Cr8FowvA.js` (`722.55 kB` / `193.22 kB` gzip — target optimization plan documented in `SSR_SSG_AND_404_ARCHITECTURE_PLAN.md`). |
| **SPA Head & Query Edge Check** | `node scratch\qa_edge_checks.cjs` | **PASS (Exit `0`)** — Verified `titles === 1`, `canonicals.length === 1`, and `descs.length === 1` across `7` sequential SPA transitions & query/no-slash variants (`/?` / `?utm_source=test&evil=1` stripped); `0` console errors; `0` failed local network requests; Vercel host regex matched `*.vercel.app` (`true`) and excluded `www.imedita.com` / `imedita.com` (`false`). |
| **Link & Sitemap Validator** | `node scratch\validate_links.cjs` | **PASS** — `0` issues across `footerData.js`, `Footer.jsx`, `vouchersMenuData.js`, `internationalMenuData.js`, `editorialJournalData.js`, and `public/sitemap.xml` (`68` `<loc>` URLs validated cleanly against `23` courses, `9` categories, `11` trainers, `19` geo pages, and static pages). `vercel.json` parsed validly (`3` header blocks, `17` `301` redirect rules). |
| **Static Assets (`robots.txt` & `sitemap.xml`)** | `vite preview` HTTP check | **`/robots.txt`:** `HTTP 200`, `Content-Type: text/plain` (`User-agent: *`). **`/sitemap.xml`:** `HTTP 200`, `68` `<loc>` entries. |

---

## 2. Headless Chrome Full Route Crawl (`68 / 68` Canonical Routes)

Evaluated all **68** active React routes at desktop `1440×900` against rendered production `dist/`:

| Verification Metric | Scope | Measured Result |
|---|---|---|
| **Routes Audited** | Home (`1`), Main (`4`), Blog (`1`), Categories (`9`), Courses (`23`), Geo/Bootcamp (`19`), Trainers (`11`) | **`68 / 68` rendered with `0` runtime exceptions** |
| **Self-Referencing Canonicals** | All `68` routes (`link[rel="canonical"]`) | **`68 / 68` present & normalized (`https://www.imedita.com/.../`)** (`canonicalMissing: []`) |
| **Single Semantic `<h1>`** | All `68` routes | **`68 / 68` have `h1Count === 1`** (`h1Failures: []`) |
| **JSON-LD Validity** | All `<script type="application/ld+json">` tags | **`0` JSON parse errors** (`schemaErrors: []`). Homepage emits `["EducationalOrganization", "WebSite"]`; Courses, Categories, Geo, About, Contact, and Trainers emit `BreadcrumbList`. *(Pre-existing `/success-stories/` and `/blog/aws-certification-cost/` were unmodified and do not emit `BreadcrumbList`.)* |
| **Topic Isolation (No CCNA Leakage)** | All `22` non-CCNA course pages (`CourseDetailTemplate.tsx`) | **`0 / 22` leaked CCNA benchmark/salary text** (`2611XM`, `Latest Cisco CCNA 200-301`, `₹2.5 – 4.5` all absent: `nonCcnaLeaks: []`) |
| **Accessible Visible Image `alt`** | Visible content `<img>` across all `68` routes | **`0` missing `alt` attributes** (`missingAltRoutes: []`) |
| **Legacy Trainer Slug Normalization** | Direct SPA navigation to `/trainers/saurabh-yadav-triple-ccie-46962/` | Redirected cleanly to `/trainers/saurabh-yadav/` with canonical `https://www.imedita.com/trainers/saurabh-yadav/` |

---

## 3. Automated 11-Viewport Responsive Sweep (`121` Layout Checks)

Tested **`11` representative routes** (`/`, `/about-us/`, `/contact/`, `/success-stories/`, `/trainers/`, `/trainers/saurabh-yadav/`, `/blog/aws-certification-cost/`, `/course-category/aws-certifications/`, `/courses/ccna-training/`, `/courses/aws-solution-architect-associate-training/`, `/aws-training-course-pune/`) across **ALL `11` required viewport widths**:
`320px, 375px, 390px, 414px, 768px, 820px, 1024px, 1280px, 1366px, 1440px, 1920px`

- **Total Viewport × Route Checks:** **`121 / 121` (`11 × 11`)**
- **Horizontal Overflow (`scrollWidth > innerWidth`):** **`0` overflows (`viewportOverflows: []`)**
- **Responsive Hero Layout (`heroLeft` / `heroRight`):** **`0` violations (`heroLayoutViolations: []`)** — cleanly stacked below `768px` (`320, 375, 390, 414`) and side-by-side at `>= 768px` (`768, 820, 1024, 1280, 1366, 1440, 1920`).

---

## 4. Interactive Enquiry Form & API Fail-Closed Tests

1. **Direct Serverless Handler Unit Checks (`api/enquiry.js`, env vars unset):**
   - `GET /api/enquiry` -> `HTTP 405 Method Not Allowed`
   - `POST /api/enquiry` invalid payload (`name: 'A'`, `phone: '123'`) -> `HTTP 400 Validation Error`
   - `POST /api/enquiry` >8 requests / 60s from same IP -> **`HTTP 429 RATE_LIMITED`**
   - `POST /api/enquiry` valid payload without CRM env vars -> **`HTTP 503` `{ ok: false, persisted: false, code: "CRM_NOT_CONFIGURED" }`** (never fakes `200`).
2. **Real DOM Form Submission Checks (`vite preview`, Headless Chrome):**
   Tested across `/courses/ccna-training/`, `/courses/aws-solution-architect-associate-training/`, `/aws-training-course-pune/`, and `/contact/`:
   - `"Demo Session Reserved"` shown: **`false` across all tested forms**
   - `"Inquiry Sent Successfully"` shown without backend: **`false` across all tested forms**
   - Honest `"CRM Not Connected — Send Manually"` notice rendered: **`true` across all `4` tested forms**
   - Pre-filled WhatsApp (`https://wa.me/...`) and Email (`mailto:info@imedita.com...`) dispatch links rendered: **`true` across all `4` tested forms**
