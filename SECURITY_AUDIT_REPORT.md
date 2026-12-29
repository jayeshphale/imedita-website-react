# Complete Website Security Audit Report (`SECURITY_AUDIT_REPORT.md`)

**Assessment Mode:** Zero-Trust Application, API, Cloud & Google Sheets Security Audit  
**Target Codebase:** `D:\IMEDITA_WEBSITE_REACT`  
**Live Preview Audited (Non-Destructive):** `https://imedita-website-react.vercel.app/`  
**Audit Date:** December 29, 2026  
**Code Changes Made:** **None** (Read-only inspection and non-destructive verification only)

---

## 1. Executive Summary & Posture

| Metric | Result |
|---|---:|
| **Production Runtime CVEs (`npm audit --omit=dev`, 15 packages)** | **0** |
| **Critical Application Runtime Vulnerabilities** | **0** *(3 Critical CVEs exist strictly in dev/build dependencies — see `SEC-002` & `DEPENDENCY_AUDIT_REPORT.md`)* |
| **High Vulnerabilities** | **2** (`SEC-001`, `SEC-002`) |
| **Medium Vulnerabilities** | **5** (`SEC-003`, `SEC-004`, `SEC-005`, `SEC-006`, `SEC-007`) |
| **Low Vulnerabilities** | **3** (`SEC-008`, `SEC-009`, `SEC-010`) |
| **Informational Findings** | **2** (`SEC-011`, `SEC-012`) |
| **Total Actionable Findings (`SEC-001`–`SEC-010`)** | **10** (`12` total items incl. informational) |

**Overall Verdict:** The frontend/SSR architecture eliminates classic database, session/JWT, and file-upload attack classes (none exist in the project), and core runtime security controls (`safeJsonLd`, `Cache-Control: no-store`, HSTS, honeypot, SSR escaping, fail-closed CRM fallback) are properly implemented. However, **two High-risk issues** (`Batch_Master` whole-workbook `gviz` exposure leaking internal operational columns, and `vite 8.3.5` + build-tool CVEs) plus **five Medium-risk hardening gaps** (`'unsafe-inline'` in CSP, `/api/enquiry` `text/plain` CSRF/Origin gap, spoofable `X-Forwarded-For` + `sourceUrl` phishing reflection, unallowlisted external `registrationUrl` targets, and client-side Google Sheets ID scraping) must be remediated before full production reliance.

---

## 2. Vulnerability Register Summary

| ID | Vulnerability | Severity | File | Status |
|---|---|---|---|---|
| `SEC-001` | Whole-Workbook Link Sharing Exposes Internal `Batch_Master` Sheet (`42` Cols) via `gviz/tq` | **HIGH** | `src/services/batchFeedService.ts:4-5` | Open |
| `SEC-002` | `vite 8.3.5` Dev Server RCE Advisory (`GHSA-p4f5-76q4-ffq7`) & Dev-Tree CVEs | **HIGH** | `package.json` / `package-lock.json` | Open |
| `SEC-003` | Content Security Policy Permits `script-src 'self' 'unsafe-inline'` | **MEDIUM** | `vercel.json:29` | Open |
| `SEC-004` | `/api/enquiry` Accepts Arbitrary `text/plain` Strings Without `Content-Type` / `Origin` Checks | **MEDIUM** | `api/enquiry.js:61-101` | Open |
| `SEC-005` | Spoofable IP Rate Limiter, Global `>500` Bucket Flush & Unconstrained `sourceUrl` Reflection | **MEDIUM** | `api/enquiry.js:22-39`, `122-186` | Open |
| `SEC-006` | Unallowlisted External Domains & Cleartext `http:` Permitted in Sheet URLs (`sanitizePublicUrl`) | **MEDIUM** | `src/services/batchFeedService.ts:219-231` | Open |
| `SEC-007` | Hardcoded Google Spreadsheet ID in Built Client JS (`VITE_*`) Enabling Tab/Quota Abuse | **MEDIUM** | `src/services/batchFeedService.ts:4-5` | Open |
| `SEC-008` | Regex Anchor Transform in `BlogRichText` (`dangerouslySetInnerHTML`) & Unsandboxed Blog `<iframe>` | **LOW** | `src/components/blog-system/BlogRichText.tsx:31-83` | Open |
| `SEC-009` | Non-Durable In-Memory Serverless Rate Limit, Optional Email & No Edge WAF/CAPTCHA | **LOW** | `api/enquiry.js:22-39`, `146` | Open |
| `SEC-010` | `31` Debug Scripts (`scratch/*.cjs`) Tracked in Git Despite `.gitignore` | **LOW** | `.gitignore:14`, `scratch/*.cjs` | Open |
| `SEC-011` | Static CDN `access-control-allow-origin: *` & `.env.example` Public Feed Reference | **INFO** | `vercel.json`, `.env.example:22` | Verified |
| `SEC-012` | Absent Authentication, Admin Panel, Database & File Upload Surfaces (`N/A`) | **INFO** | Codebase-wide (`src/`, `api/`) | Verified |

---

## 3. Detailed Security Findings

### `SEC-001` — Whole-Workbook Link Sharing Exposes Internal `Batch_Master` Columns (`42` Cols) via `gviz/tq`
- **Severity:** **HIGH** *(OWASP A01:2025 Broken Access Control / Excessive Data Exposure)*
- **Exact File & Lines:** `src/services/batchFeedService.ts` (`lines 4–5`, `121–131`), `.env.example` (`line 22`)
- **Description:** The frontend fetches live batches from `https://docs.google.com/spreadsheets/d/1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ/gviz/tq?tqx=out:csv&sheet=Website_Export`. Because `gviz/tq` requires whole-spreadsheet *"Anyone with the link can view"* access (while `pub?output=csv` returns `HTTP 401`), **any** tab inside the same spreadsheet ID can be queried anonymously by changing `&sheet=`.
- **Verified Evidence:** Non-destructive `LIMIT 0` HTTP header test confirmed:
  - `gviz/tq?tqx=out:csv&sheet=Website_Export&tq=limit%200` → `HTTP 200`, `23` columns
  - `gviz/tq?tqx=out:csv&sheet=Batch_Master&tq=limit%200` → `HTTP 200`, **`42` columns** (exposing internal workbook columns documented in `README.md` / `Website_Export` design specs such as seat capacities, enrollment counts, classroom/meeting references, owners, and internal notes)
  - `/pub?output=csv` → `HTTP 401` (Publish-to-Web not enabled)
- **Exploitation:** An attacker extracts the Spreadsheet ID from `dist/assets/index-*.js` (`batchFeedService.ts`) and requests `?tqx=out:csv&sheet=Batch_Master` directly in `curl`/browser to dump all draft, cancelled, completed, private, and internal operational records.
- **Business Impact:** Leakage of internal business metrics, unreleased pricing/batch drafts, coordinator owner names, private Zoom/meeting references, and enrollment headcounts.
- **Why Insecure:** Client-side filtering of `Website_Export` cannot restrict access when the underlying Google Workbook grants anonymous `Viewer` access to all tabs.
- **Recommended Solution & Implementation:** Restrict `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ` to **Private / Team-Only** access, and either:
  1. Split `Website_Export` (23 public columns only, via `IMPORTRANGE` or sync script) into a **separate** public-read spreadsheet published via `Publish to Web` (`Website_Export` only), **OR**
  2. Proxy live batches through a minimal Vercel Serverless Function (`/api/batches`) reading via private Google Service Account / Google Apps Script token and caching (`s-maxage=300`), keeping Spreadsheet IDs out of client bundles.
- **Fix Priority:** **Priority 1 (Immediate)**

---

### `SEC-002` — Network-Exposed Vite Dev Server RCE (`vite 8.3.5`) & Dev-Tree CVEs
- **Severity:** **HIGH** *(OWASP A06 / Software Supply Chain Failures; Workstation/CI risk)*
- **Exact File & Lines:** `package.json` (`"vite": "^8.3.5"`, `"vercel": "^65.14.0"`), `package-lock.json`
- **Description:** Direct devDependency `vite 8.3.5` matches Critical advisory `GHSA-p4f5-76q4-ffq7` (`>=8.3.0 <8.3.7`, CWE-116). Additionally, `vercel 65.14.0` introduces transitive CVEs (`cross-spawn` Critical `GHSA-ghv9-86vm-4v8m`, `tar` Critical `GHSA-23hp-3jrh-7fpw` + High path smuggling/OOM CVEs, `path-to-regexp`, `undici`, `ws`, `zod`, `js-yaml`, `minimatch`).
- **Evidence:** `npm audit --omit=dev` = **`0` vulnerabilities**; full `npm audit --json` = `41` dev-tree vulnerabilities (`3` critical, `23` high, `15` moderate). `npm outdated --json` confirms `vite 8.4.6` and `vercel 69.10.0` are available.
- **Exploitation:** If a developer runs `vite --host` on a shared Wi-Fi or corporate LAN, adjacent attackers can exploit `GHSA-p4f5-76q4-ffq7` against the dev server for Remote Code Execution on Windows. Production static files in `dist/` are unaffected.
- **Recommended Solution:** Upgrade `vite` to patched `^8.4.6`, audit/upgrade `vercel` CLI devDependency, avoid `--host` on untrusted networks, and re-run `npm audit` + full build verification.
- **Fix Priority:** **Priority 1 (High)**

---

### `SEC-003` — Content Security Policy Allows `script-src 'self' 'unsafe-inline'`
- **Severity:** **MEDIUM** *(OWASP A05:2025 Security Misconfiguration / ASVS 5.0 Defense-in-Depth)*
- **Exact File & Lines:** `vercel.json` (`line 29`)
- **Description:** Live `HEAD https://imedita-website-react.vercel.app/` confirms `Content-Security-Policy` sets `script-src 'self' 'unsafe-inline'`.
- **Evidence:** `index.html` loads `/src/main.jsx` as an external module, and all `<script type="application/ld+json">` tags are non-executable JSON data blocks not governed by `script-src`.
- **Exploitation:** If any future React change or injected dependency creates a DOM XSS vector, `'unsafe-inline'` disables CSP protection against arbitrary `<script>` or inline event handler execution.
- **Recommended Solution:** Remove `'unsafe-inline'` from `script-src` (`script-src 'self'`) in `vercel.json`, verify zero CSP violations across all routes on Vercel Preview, and retain non-executable JSON-LD tags safely via `safeJsonLd`.
- **Fix Priority:** **Priority 2**

---

### `SEC-004` — `/api/enquiry` Accepts `text/plain` Strings Without `Content-Type` or `Origin` Validation (CSRF Bypass)
- **Severity:** **MEDIUM** *(OWASP A01 / A05 Cross-Site Request Forgery)*
- **Exact File & Lines:** `api/enquiry.js` (`lines 61–101`)
- **Description:** `handler(req, res)` parses string payloads via `JSON.parse(body)` (`line 93`) without checking `Content-Type: application/json` or `Origin`/`Referer` allowlists.
- **Evidence:** Direct inspection of `api/enquiry.js:90-101`.
- **Exploitation:** Any malicious website can issue a CORS `"simple request"` (`fetch('/api/enquiry', { method: 'POST', mode: 'no-cors', body: JSON.stringify({...}) })` with `text/plain` default content type) from any victim visitor's browser, bypassing preflight checks and generating forged HubSpot/webhook leads.
- **Recommended Solution:**
  ```js
  const contentType = (req.headers['content-type'] || '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    return res.status(415).json({ ok: false, persisted: false, code: 'UNSUPPORTED_MEDIA_TYPE', error: 'Content-Type must be application/json.' });
  }
  const allowedOrigins = new Set(['https://www.imedita.com', 'https://imedita.com', 'https://imedita-website-react.vercel.app']);
  const origin = req.headers.origin;
  if (origin && !allowedOrigins.has(origin) && !/^http:\/\/localhost:\d+$/.test(origin)) {
    return res.status(403).json({ ok: false, persisted: false, code: 'FORBIDDEN_ORIGIN', error: 'Origin not allowed.' });
  }
  ```
- **Fix Priority:** **Priority 2**

---

### `SEC-005` — Spoofable `X-Forwarded-For` Rate Limiter, Global Bucket Flush & Arbitrary `sourceUrl` Reflection
- **Severity:** **MEDIUM** *(OWASP API4 / A04 Insecure Design & Phishing Telemetry Injection)*
- **Exact File & Lines:** `api/enquiry.js` (`lines 22–39`, `122`, `184–186`, `222`)
- **Description:**
  1. `isRateLimited` trusts the leftmost `x-forwarded-for` client header (`line 27`), which callers can forge.
  2. `if (ipBuckets.size > 500) ipBuckets.clear()` (`line 32`) resets rate limits for **all** IPs simultaneously when 500 keys accumulate.
  3. `sourceUrl` (`line 122`) accepts any string up to 500 characters and forwards it verbatim into HubSpot `context.pageUri` (`line 185`) and webhook JSON (`line 222`).
- **Exploitation:** Bots send rotating `X-Forwarded-For` headers to bypass the 8 req/min throttle (or trigger global map reset), polluting HubSpot with clickable phishing links inside `context.pageUri` viewed by admissions staff.
- **Recommended Solution:** Prefer `req.headers['x-real-ip']` / `req.headers['x-vercel-forwarded-for']`, prune only expired buckets (`now > entry.resetAt`), enforce strict `sourceUrl` host allowlisting (`www.imedita.com` / `imedita-website-react.vercel.app`), and pair with Vercel WAF rate-limit rules.
- **Fix Priority:** **Priority 2**

---

### `SEC-006` — Unallowlisted External Domains & Cleartext `http:` in Batch URL Sanitizer (`sanitizePublicUrl`)
- **Severity:** **MEDIUM** *(OWASP A01 / Open Redirect & Supply-Chain Phishing)*
- **Exact File & Lines:** `src/services/batchFeedService.ts` (`lines 219–231`), `src/components/batches/BatchSchedule.tsx` (`lines 111–143`)
- **Description:** `sanitizePublicUrl` rejects `javascript:`/`data:`, but accepts **any** external `http:` or `https:` URL in Google Sheets `registration_url` / `enquiry_url`. Additionally, when `onOpenDemo` is omitted, `BatchSchedule.tsx:139` passes `batch.enquiryUrl` into React Router `<Link to={fallbackHref}>` (designed for internal paths).
- **Exploitation:** If a Google Sheet editor account is compromised, modifying `registration_url` redirects prospective students clicking **Register Now** on `/` or course pages to an attacker checkout page.
- **Recommended Solution:** Restrict `sanitizePublicUrl` to `https:`-only host allowlists (`www.imedita.com`, `imedita.com`, `pages.razorpay.com`, `razorpay.com`, `wa.me`) plus relative `/...` paths, and use `<a href>` when `fallbackHref` starts with `https://`.
- **Fix Priority:** **Priority 2**

---

### `SEC-007` — Google Spreadsheet ID & Direct `gviz` Endpoint Hardcoded in Public Client Bundle
- **Severity:** **MEDIUM** *(OWASP A05 / API Quota & Automation Exposure)*
- **Exact File & Lines:** `src/services/batchFeedService.ts` (`lines 4–5`, `121–131`), verified in built `dist/assets/index-CI_s8-Fo.js`
- **Description:** Both `DEFAULT_BATCH_FEED_URL` and `.env.example` `VITE_BATCH_FEED_URL` expose `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ` directly inside compiled client JS bundles (`VITE_*` variables are inline-replaced at build time).
- **Exploitation:** Enables external bots to enumerate workbook tabs (`SEC-001`) or hammer the Google endpoint without passing through site caching.
- **Recommended Solution:** Move batch feed retrieval behind a cached Vercel Serverless proxy or isolated public export sheet with zero sensitive workbook tabs (`SEC-001`).
- **Fix Priority:** **Priority 2**

---

### `SEC-008` — Regex HTML Link Rewriter in `BlogRichText` (`dangerouslySetInnerHTML`) & Unsandboxed Blog `<iframe>`
- **Severity:** **LOW** *(Mitigated currently because inputs are static repository TS files)*
- **Exact File & Lines:** `src/components/blog-system/BlogRichText.tsx` (`lines 31–83`), `src/components/blog-system/BlogBlockRenderer.tsx` (`lines 224–231`)
- **Description:** `transformInlineHtml` uses regex (`/<a\s+href="([^"]*)"([^>]*)>/gi`) without stripping `javascript:` URIs or HTML event attributes before `dangerouslySetInnerHTML`; `BlogBlockRenderer.tsx:224` renders `embed` `<iframe>` without `sandbox` or `referrerPolicy`.
- **Recommended Solution:** Add allowlist HTML sanitization (or `DOMPurify`) before `dangerouslySetInnerHTML` and add `sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"` + `referrerPolicy="strict-origin-when-cross-origin"` matching `VideoModal.tsx`.
- **Fix Priority:** **Priority 3**

---

### `SEC-009` — Non-Durable Serverless Rate Limiter, Optional Email Validation & No CAPTCHA/WAF Gate
- **Severity:** **LOW**
- **Exact File & Lines:** `api/enquiry.js` (`lines 22–39`, `146`)
- **Description:** Serverless cold starts isolate `ipBuckets` per lambda instance (non-durable under concurrency), `email` is only validated if non-empty (`if (email && !isValidEmail(email))`), and only a client-supplied honeypot field (`companyTrap`) slows bots.
- **Recommended Solution:** Add Cloudflare Turnstile / Vercel Bot Protection + Vercel Edge Rate Limiting if HubSpot traffic increases; require email format when `formType` mandates it (support/contact/corporate).
- **Fix Priority:** **Priority 3**

---

### `SEC-010` — `31` Scratch/Test Scripts Tracked in Git Repository
- **Severity:** **LOW / Hygiene**
- **Exact File & Lines:** `.gitignore` (`line 14`), `scratch/*.cjs` (`31` files verified via `git ls-files`)
- **Evidence:** Secret scan of all `31` scripts found **0** credentials or tokens; files contain local Puppeteer/CDP test helpers referencing `http://localhost:5173/`.
- **Recommended Solution:** Run `git rm -r --cached scratch/` so `.gitignore` enforces clean workspace separation.
- **Fix Priority:** **Priority 4**

---

### `SEC-011` & `SEC-012` — Informational Verification Notes
- **`SEC-011` (`INFO`):** Live `HEAD https://imedita-website-react.vercel.app/` confirms static assets emit `access-control-allow-origin: *` (expected for public static web assets) alongside HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, and `X-Robots-Tag: noindex, nofollow`. `/api/enquiry` correctly returns `Cache-Control: no-store` and `405` on `GET`.
- **`SEC-012` (`INFO`):** Verified **NO** authentication system, JWT handling, `localStorage`/`sessionStorage` secrets, SQL/NoSQL/Supabase databases, admin routes, source maps (`dist/assets/*.map` = `0`), or `type="file"` upload handlers exist anywhere in `src/`, `api/`, or `dist/`. (`Access Control` gap applies strictly to the Google Sheet `Batch_Master` sharing control in `SEC-001`.)

---

## 4. Areas Audited vs Areas Unable to Verify

- **Verified (`VERIFIED`):** Full `src/`, `api/enquiry.js`, `vercel.json`, `vite.config.js`, `index.html`, `package.json`, `package-lock.json`, `dist/` bundle inspection, `npm audit`, `npm outdated`, live Vercel HTTP headers & `GET /api/enquiry` `405` behavior, live non-destructive `gviz/tq ... LIMIT 0` header inspection of Google Sheet tabs.
- **Not Verified (`NOT TESTED` / Requires Owner Access):**
  1. Actual HubSpot/Webhook secrets configured inside Vercel Project Settings & live CRM lead write acceptance (`avoided fake lead creation`).
  2. Google Workspace Editor ACL list, revision history access, and 2FA enforcement on Google Sheet `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ`.
  3. Volumetric DDoS stress testing (explicitly prohibited by non-destructive rules).
