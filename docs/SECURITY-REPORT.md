# I-Medita Security & Reliability Assessment (`/docs/SECURITY-REPORT.md`)

**Date:** 2026-12-14  
**Scope:** Client bundle (`src/`), Serverless API (`api/enquiry.js`), Deployment headers (`vercel.json`), NPM dependencies (`package.json` / `package-lock.json`).

---

## 1. Dependency Vulnerability Audit (`npm audit`)

| Scope | Package Count | Critical | High | Moderate | Low | Notes |
|---|---:|---:|---:|---:|---:|---|
| **Production Runtime (`npm audit --omit=dev`)** | `12` | `0` | `0` | `0` | `0` | Clean — zero known runtime vulnerabilities in deployed frontend or serverless function dependencies (`react`, `react-router-dom`, `lenis`, `lucide-react`). |
| **Development Tooling (`npm audit` full tree)** | `489` | `2` (`cross-spawn`, `tar` transitive) | `23` | `14` | `0` | All `39` advisories sit strictly inside the optional `vercel` CLI devDependency (`vercel ^65.14.0`) and its sub-builders (`@vercel/cli-support`, `@vercel/fun`, `@vercel/container`), never bundled into browser assets (`dist/`) or Serverless Functions (`api/enquiry.js`). |

---

## 2. HTTP Security Headers (`vercel.json`)

Preserved all existing security controls and hardened response headers globally across `source: "/(.*)"`:

- `X-Content-Type-Options: nosniff` (existing — preserved)
- `X-Frame-Options: SAMEORIGIN` (existing — preserved)
- `Referrer-Policy: strict-origin-when-cross-origin` (existing — preserved)
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` (existing — preserved)
- `Cross-Origin-Opener-Policy: same-origin-allow-popups` (existing — preserved)
- **Added `Strict-Transport-Security`:** `max-age=63072000; includeSubDomains; preload`
- **Added `Content-Security-Policy`:** Restricts `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'self'`, `form-action 'self'`, explicitly whitelists Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`), verified CDN images (`imeditaoffload.s3.ap-south-1.amazonaws.com`, `d3vr4wgwlsdw9o.cloudfront.net`, `img.youtube.com`, `i.ytimg.com`), and YouTube/Google Maps iframes (`www.youtube.com`, `www.youtube-nocookie.com`, `www.google.com`, `maps.google.com`).
- Preview deployments (`*.vercel.app`) retain `X-Robots-Tag: noindex, nofollow`.

---

## 3. Input Validation & API Boundary (`api/enquiry.js`)

Verified directly inside `api/enquiry.js`:
- **Method Restriction:** Strictly `POST` only (returns `405 Allow: POST` otherwise).
- **Rate Limiting:** In-memory sliding bucket capped at `8` requests per `60_000 ms` per client IP (`x-forwarded-for` / `remoteAddress`), pruning map if `size > 500`.
- **Honeypot Anti-Spam:** Silently ignores/drops automated bot submissions tripping `companyTrap`.
- **Input Sanitization & Caps:** Strips ASCII control characters cleanly (refactored `sanitizeText` to character-code filtering — removing ESLint `no-control-regex` warning while preserving identical filtering), enforces strict length limits (`MAX_LEN`), validates email & 7–15 digit phone format.
- **Fail-Closed CRM Integration:** Returns HTTP `503` (`CRM_NOT_CONFIGURED`) if HubSpot/Webhook secrets are absent in server env vars; UI falls back gracefully to pre-filled WhatsApp / Email enquiry dispatch (`DemoBookingModal.jsx`, `DemoRequestSection.jsx`, `CourseDetailTemplate.tsx`, `GeoLandingTemplate.tsx`, `VoucherPostTemplate.tsx`) — zero secrets exposed in client bundle.
- **Fetch Timeout Guard:** Server-side outbound CRM POST enforces a `10s` timeout via `AbortController` so hung upstreams cannot exhaust function concurrency.

---

## 4. Recommended Future Action (Requires Approval)
- Review updating `vercel` devDependency (`npm update vercel --save-dev` or replacing local global CLI usage) only after verifying local deployment workflow compatibility, since it carries transitive build-time advisories (`39` dev-only findings).
