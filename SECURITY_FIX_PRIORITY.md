# Security Fix Priority & Remediation Plan (`SECURITY_FIX_PRIORITY.md`)

**Target Project:** `D:\IMEDITA_WEBSITE_REACT`  
**Status:** Audit Complete — **Awaiting Explicit Owner Approval Before Modifying Files or Sheet Settings**

---

## Top 10 Recommended Security Fixes (Prioritized)

| Priority | Vuln ID | Risk Level | Target Location | What Must Change & Why |
|---:|---|---|---|---|
| **1** | `SEC-001` | **HIGH** | Google Sheet `1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ` | Move internal `Batch_Master` / `Batch_Manager` / `Dashboard` tabs into a **Private/Restricted** workbook and expose **only** the 23 public columns via an isolated `Website_Export` Published-to-Web CSV sheet (or cached `/api/batches` serverless proxy). Currently `gviz/tq?sheet=Batch_Master` returns `HTTP 200` with `42` columns publicly. |
| **2** | `SEC-002` | **HIGH** | `package.json`, `package-lock.json` | Upgrade `vite` from `8.3.5` to patched `^8.4.6` (with `@vitejs/plugin-react` `^6.4.0`) to resolve Critical dev-server RCE advisory `GHSA-p4f5-76q4-ffq7`, and ensure `vite` is never launched with `--host` on untrusted networks. |
| **3** | `SEC-004` | **MEDIUM** | `api/enquiry.js:61-101` | Enforce `Content-Type: application/json` (return HTTP `415` on `text/plain`/non-JSON) and verify `Origin` against allowed production domains (return HTTP `403` otherwise) to block cross-origin simple-request CSRF submissions. |
| **4** | `SEC-005` | **MEDIUM** | `api/enquiry.js:22-39, 122, 185` | Prefer Vercel platform IP headers (`x-real-ip` / `x-vercel-forwarded-for`) over spoofable leftmost `x-forwarded-for`, evict only expired keys instead of wiping all rate-limit buckets at `>500`, and sanitize `sourceUrl` (`pageUri`) strictly to `www.imedita.com` / `imedita-website-react.vercel.app` origins. |
| **5** | `SEC-006` | **MEDIUM** | `src/services/batchFeedService.ts:219-231` & `BatchSchedule.tsx:139` | Harden `sanitizePublicUrl()` to require `https:` + strict domain allowlist (`www.imedita.com`, `imedita.com`, `pages.razorpay.com`, `razorpay.com`, `wa.me`) plus relative routes so tampered sheet links cannot phish students; handle external `fallbackHref` via `<a href>` instead of `<Link>`. |
| **6** | `SEC-003` | **MEDIUM** | `vercel.json:29` | Remove `'unsafe-inline'` from `Content-Security-Policy` `script-src` (`script-src 'self'`) after confirming zero script violations on Vercel Preview, restoring strong CSP protection against future XSS. |
| **7** | `SEC-007` | **MEDIUM** | `src/services/batchFeedService.ts` + `/api/batches` (optional proxy) | Eliminate direct client-browser Google Spreadsheet ID embedding by serving cached `Website_Export` CSV via a small Vercel Serverless Function (`/api/batches` with `s-maxage=300`), preventing tab enumeration and shielding Google quota limits. |
| **8** | `SEC-002` | **HIGH (Dev CLI)** | `package.json` (`vercel` `65.14.0` -> `^69.x`) | Evaluate upgrading `vercel` devDependency cleanly (or installing global CLI outside app lockfile) to eliminate transitive Critical/High CVEs in `cross-spawn`, `tar`, `path-to-regexp`, and `undici`. Test `npx --no-install vercel --version` cleanly before deploying. |
| **9** | `SEC-008` | **LOW** | `src/components/blog-system/BlogRichText.tsx` & `BlogBlockRenderer.tsx` | Add strict allowlist sanitization (or `DOMPurify`) before `dangerouslySetInnerHTML`, and add `sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"` + `referrerPolicy="strict-origin-when-cross-origin"` to blog `embed` iframes. |
| **10** | `SEC-009`, `SEC-010` | **LOW** | `api/enquiry.js`, Vercel WAF, `scratch/*.cjs` | Add Vercel Firewall edge rate limiting / Turnstile CAPTCHA if bot traffic grows; require email where expected; remove `31` tracked debug files via `git rm -r --cached scratch/`. |

---

## Safe Implementation Phases (Post-Approval)

### Phase A — Non-Breaking Code Fixes (Zero UI/Route Regressions)
1. Harden `api/enquiry.js` (`Content-Type`, `Origin`, IP lookup, expired-only bucket pruning, `sourceUrl` allowlist).
2. Harden `src/services/batchFeedService.ts` & `BatchSchedule.tsx` (`https:` + domain allowlist in `sanitizePublicUrl`).
3. Harden `BlogRichText.tsx` & `BlogBlockRenderer.tsx` (`sandbox` + HTML allowlist guard).
4. Tighten `vercel.json` CSP (`script-src 'self'`) and patch `vite` (`^8.4.6`).
5. Run full `tsc`, `oxlint`, unit tests, `npm run build` (`161` SSG pages), and Playwright E2E regression tests.

### Phase B — Google Sheets Infrastructure Separation (Owner Action + Vercel Env Update)
1. Create an isolated public 23-column `Website_Export` Google Sheet (or keep private + wire `/api/batches` with service account credentials).
2. Set the master `Batch_Master` workbook sharing back to **Restricted (Private)**.
3. Verify `https://.../gviz/tq?sheet=Batch_Master` no longer returns `HTTP 200` anonymously.
