# Google Sheets Integration Security Report (`GOOGLE_SHEETS_SECURITY_REPORT.md`)

**Target Workbook ID:** `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ`  
**Frontend Service:** `src/services/batchFeedService.ts`  
**Consumer Component:** `src/components/batches/BatchSchedule.tsx`  
**Audit Date:** December 29, 2026  
**Testing Method:** Full source flow tracing + read-only `tq=limit%200` CSV header checks (zero sheet data written, modified, or dumped).

---

## 1. End-to-End Google Sheets Data Flow

1. Staff maintains schedule data in **`Batch_Master`** (internal operations sheet).
2. Formula logic copies approved public rows into **`Website_Export`** (`23` sanitized public columns `A1:W1`).
3. Vite bakes `VITE_BATCH_FEED_URL` (or `DEFAULT_BATCH_FEED_URL` in `batchFeedService.ts:4-5`) directly into the browser bundle (`dist/assets/index-*.js`).
4. Visitor browsers fetch `https://docs.google.com/spreadsheets/d/1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ/gviz/tq?tqx=out:csv&sheet=Website_Export` via `cors` GET every 5 minutes (`300,000 ms`).
5. `parseAndFilterBatchesCsv()` parses CSV with PapaParse, validates headers/slugs/statuses/IST dates, strips `javascript:`/`data:` URLs, deduplicates `batch_id`, and passes JSX-escaped strings into `BatchSchedule.tsx`.

---

## 2. 20-Point Security Checklist Verification Matrix

| # | Audit Check | Status | Verified Evidence & Findings |
|---:|---|---|---|
| 1 | Exposed Google API keys (`AIza...`) | **PASS** | Static scan of `src/`, `api/`, `public/`, `dist/` returned `0` Google API keys. |
| 2 | Exposed OAuth client secrets | **PASS** | Zero OAuth client IDs or client secrets exist in repo or build artifacts. |
| 3 | Service account credentials / JSON keys | **PASS** | Zero `-----BEGIN` private keys or service-account JSON credentials exist. |
| 4 | Private keys in frontend code | **PASS** | Confirmed absent across `src/`, `.env.example`, and `dist/`. |
| 5 | Exposed Google Apps Script endpoints | **N/A** | Integration uses Google Visualization CSV endpoint (`gviz/tq`), not Apps Script. |
| 6 | Unauthorized spreadsheet access | **FAILED (`SEC-001`)** | Anonymous `GET .../gviz/tq?tqx=out:csv&sheet=Batch_Master&tq=limit%200` returned **`HTTP 200`** with **`42` columns** — proving internal tabs are readable publicly. |
| 7 | Publicly accessible Google Sheets | **FAILED (`SEC-001`)** | Entire workbook relies on *"Anyone with the link can view"*, exposing internal sheets beyond `Website_Export`, while `/pub?output=csv` returns `HTTP 401`. |
| 8 | Excessive spreadsheet permissions | **PARTIAL / NOT FULLY VERIFIED** | Public anonymous read access is overly broad (`Batch_Master`, `Batch_Manager`, default sheet all returned `HTTP 200` on `limit 0`); exact Google Workspace **Editor** ACL list requires Owner audit. |
| 9 | Missing authentication on admin sheet | **FAILED (`SEC-001`)** | Only public `Website_Export` should be readable anonymously; internal `Batch_Master` currently requires no Google login to view via `gviz/tq`. |
| 10 | Missing authorization | **FAILED (`SEC-001`)** | No sheet-level access isolation between public export tab and internal planning tabs inside the same workbook. |
| 11 | Unauthorized read/write operations | **PARTIAL (Read: FAILED / Write: NOT TESTED)** | Anonymous read confirmed across `4` tabs via `limit 0`; write access was **not** probed (prohibited by read-only rules) — Owner must verify share setting is `Viewer` only, never `Editor`, for *"Anyone with the link"*. |
| 12 | Spreadsheet ID exposure risks | **MEDIUM (`SEC-007`)** | Spreadsheet ID is visible in compiled browser JS (`dist/assets/index-CI_s8-Fo.js`) and `.env.example:22`, enabling attackers to address any tab inside the workbook directly. |
| 13 | API quota abuse | **MEDIUM (`SEC-007`)** | Every visitor browser hits `docs.google.com` directly without an intermediate CDN/Vercel edge cache (`s-maxage`), allowing traffic spikes or scripts to trigger Google rate throttling (`429`). |
| 14 | Rate limiting weaknesses | **MEDIUM** | No edge caching proxy controls request rate toward Google Sheets; client enforces 5-minute in-memory poll per tab only (`BATCH_FEED_REFRESH_INTERVAL_MS`). |
| 15 | Improper input validation | **LOW / GOOD** | `parseAndFilterBatchesCsv()` strictly validates required headers, 23 `VALID_COURSE_SLUGS`, allowlisted statuses, IST calendar leap-year dates, positive integer `display_order`, and deduplicates `batch_id` — rejecting malformed/HTML responses. |
| 16 | Formula injection in Google Sheets | **N/A / ADMIN RISK** | Website only **reads** CSV from Sheets (never writes user form data into Google Sheets). Form submissions go strictly to `/api/enquiry` (HubSpot/Webhook). |
| 17 | CSV / formula injection (`=`, `+`, `@` payloads) | **PASS (Frontend Safe)** | `BatchSchedule.tsx` renders all strings inside escaped React JSX nodes (`{batch.courseName}`), never evaluating formulas or re-exporting downloaded `.csv` files. |
| 18 | Unauthorized data modification | **NOT TESTED (Verified Code Read-Only)** | Frontend performs strictly read-only `GET` (`fetchBatchFeed`); confirm in Google Sheets Sharing dialog that public link role is **Viewer** (not Commenter/Editor). |
| 19 | Sensitive info exposure via API responses | **FAILED (`SEC-001`)** | `Website_Export` exposes `23` safe public columns (`200`), **but** `Batch_Master` (`42` columns) returns `200` on the same workbook URL, exposing internal operational columns if queried directly. |
| 20 | CORS misconfiguration | **INFO / FUNCTIONAL** | Verified `docs.google.com` allows cross-origin `gviz` CSV consumption for `Website_Export`, and `vercel.json` `connect-src` restricts browser fetches strictly to `'self'`, `https://docs.google.com`, `https://*.googleusercontent.com`, and GA. However, `sanitizePublicUrl` (`SEC-006`) permits any `http:`/`https:` link written into `registration_url` / `enquiry_url`. |

---

## 3. Specific Evidence Captured (`LIMIT 0` Non-Destructive Check)

| Endpoint Checked | HTTP Status | Content-Type | Column Count Observed | Risk Assessment |
|---|---:|---|---:|---|
| `.../gviz/tq?tqx=out:csv&sheet=Website_Export&tq=limit%200` | `200` | `text/csv` | `23` | Expected public schema (`A1:W1`) |
| `.../gviz/tq?tqx=out:csv&sheet=Batch_Master&tq=limit%200` | `200` | `text/csv` | **`42`** | **HIGH (`SEC-001`): Exposes internal cols beyond public 23** |
| `.../gviz/tq?tqx=out:csv&sheet=Batch_Manager&tq=limit%200` | `200` | `text/csv` | `4` | Confirms multi-tab workbook enumeration |
| `.../pub?output=csv` | `401` | `text/html` | `0` | Publish-to-Web disabled; site relies on whole-file Link Sharing |

---

## 4. Recommended Google Sheets Hardening Architecture

1. **Immediate (No Code Change Needed First, or 1-Env Update):**
   - Create a dedicated **Public Export Google Sheet** containing **ONLY** the `23`-column `Website_Export` tab (populated via `IMPORTRANGE` or Apps Script sync from the private `Batch_Master` workbook).
   - Switch the internal `Batch_Master` workbook sharing back to **Restricted (Private — Specific Team Emails Only with 2FA)**.
   - Enable `File → Share → Publish to web → Website_Export → CSV` on the isolated 23-column sheet and set its URL in Vercel `VITE_BATCH_FEED_URL`.
2. **Code Hardening (`SEC-006` + `SEC-007`):**
   - Restrict `sanitizePublicUrl()` in `src/services/batchFeedService.ts` to allowlist only verified `https:` registration/enquiry domains (`www.imedita.com`, `imedita.com`, `pages.razorpay.com`, `razorpay.com`, `wa.me`) plus relative routes.
   - Optionally move CSV fetching into a Vercel Edge/Serverless endpoint (`/api/batches`) with `Cache-Control: s-maxage=300, stale-while-revalidate=60` so `docs.google.com` quota is shielded and the Spreadsheet ID never ships to client browsers.
