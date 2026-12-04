# I-Medita Website — OWASP ASVS / WSTG Security Verification Checklist

**Legend:**
- `PASS` — Directly observed & verified conforming.
- `FAIL` — Directly observed non-conformity / vulnerability.
- `NEEDS REVIEW` — Partial evidence observed; requires live browser/admin confirmation.
- `NOT APPLICABLE` — Control does not apply to current architecture (e.g., no React auth/DB).
- `NOT TESTED` — Out of scope or unreachable externally (requires origin SSH, WP Admin, AWS/Vercel console access).

---

## 1. Architecture, Threat Surface & Environment Separation

| Check | React Preview (`imedita-website-react.vercel.app` / Repo) | Production (`www.imedita.com`) | Notes / Evidence |
|---|---|---|---|
| Architecture & stack separation verified | `PASS` | `PASS` | Prod = WordPress 7.1.5 + CloudFront + Apache; Preview = Vite + React 19.3.1 SPA on Vercel |
| Staging/preview access protection & `noindex` | `FAIL` | `NOT APPLICABLE` | Vercel preview is public, lacks `X-Robots-Tag: noindex`, `/robots.txt` returns HTML `200` |
| Production origin IP shielded behind CDN | `PASS` (Vercel Edge) | `NEEDS REVIEW` | Route 53 A records point to CloudFront, but legacy SPF IP `103.211.216.201` / `mail.imedita.com` warrants firewall check |

## 2. Transport Security, SSL/TLS & Redirects

| Check | React Preview | Production (`www.imedita.com`) | Notes / Evidence |
|---|---|---|---|
| Trusted certificate & SAN match | `PASS` | `PASS` | ACM RSA 2048 (`imedita.com, www.imedita.com`, exp Apr 25 2027); GTS (`*.vercel.app`, exp Jan 29 2027) |
| TLS 1.2 & TLS 1.3 enabled | `PASS` | `PASS` | Both negotiated TLS 1.3 (`TLS_AES_128_GCM_SHA256`) and TLS 1.2 (`ECDHE-RSA-AES128-GCM-SHA256`) |
| Deprecated TLS 1.0 / 1.1 disabled | `PASS` | `PASS` | Rejected cleanly during TLS handshake tests |
| HTTP → HTTPS automatic redirect | `PASS` (`308`) | `PASS` (`301`) | Confirmed on `http://imedita.com`, `http://www.imedita.com`, `http://...vercel.app` |
| Canonical host redirect (`apex` → `www`) | `NOT APPLICABLE` | `PASS` (`301`) | `https://imedita.com/` → `https://www.imedita.com/` |
| HSTS header (`Strict-Transport-Security`) | `PASS` | `FAIL` | Present on Vercel (`63072000; includeSubDomains; preload`); missing on CloudFront `www.imedita.com` |
| Mixed content / no `http://` links in HTTPS pages | `PASS` | `FAIL` | `0` non-local `http://` URLs in React `src/`; `30` hits (`http://imedita.com/wp-content/...logo.svg`, etc.) on `www.imedita.com` |

## 3. HTTP Security Headers & Cookies

| Check | React Preview | Production (`www.imedita.com`) | Notes / Evidence |
|---|---|---|---|
| `Content-Security-Policy` (incl. `frame-ancestors`) | `FAIL` | `FAIL` | Missing on Vercel & public cached WP pages (`/wp-login.php` sends `frame-ancestors 'self'` only) |
| `X-Frame-Options` | `FAIL` | `FAIL` (public) | Missing on Vercel & public WP pages (`SAMEORIGIN` present only on `/wp-login.php`) |
| `X-Content-Type-Options: nosniff` | `FAIL` | `FAIL` (public) | Missing on Vercel & public WP HTML pages (present on `/wp-json/wp/v2/users`) |
| `Referrer-Policy` | `FAIL` | `FAIL` (public) | Missing on Vercel & public WP HTML pages (`strict-origin-when-cross-origin` on `/wp-login.php` only) |
| `Permissions-Policy` | `FAIL` | `FAIL` | Absent across all audited routes on both domains |
| Permissive CORS (`Access-Control-Allow-Origin: *`) | `NEEDS REVIEW` | `PASS` | Vercel HTML sends `*` (harmless for static public assets, restrict before dynamic APIs) |
| Cookie flags (`Secure`, `HttpOnly`, `SameSite`) | `NOT APPLICABLE` | `FAIL` (`SameSite`) | React sets 0 cookies; `wp-login.php` sets `wordpress_test_cookie` with `secure; HttpOnly` but **no `SameSite`** |
| Authenticated session cookies (`wordpress_logged_in_*`) | `NOT APPLICABLE` | `NOT TESTED` | Requires authenticated WordPress session |

## 4. DNS & Email Authentication (`imedita.com`)

| Check | Status | Notes / Evidence |
|---|---|---|
| Single valid SPF `v=spf1` TXT record | `FAIL` | **Two conflicting `v=spf1` records** cause RFC 7208 `SPF PermError` |
| DMARC policy (`_dmarc.imedita.com`) | `FAIL` | `ENOTFOUND` / `NXDOMAIN` |
| DKIM selectors configured | `FAIL` / `NEEDS REVIEW` | `zoho._domainkey`, `default._domainkey`, `google._domainkey` returned `NXDOMAIN`; confirm active selector |
| CAA certificate issuance restriction | `FAIL` | `ENODATA` |
| DNSSEC signed zone (`DS` / `DNSKEY`) | `FAIL` | No `DS` or `DNSKEY` records published |

## 5. Application Code, Secrets, Forms & Access Control

| Check | React Preview / Repo | Production (`www.imedita.com`) | Notes / Evidence |
|---|---|---|---|
| No secrets / `.env` committed in source or git history | `PASS` | `NOT TESTED` (`wp-config.php`) | `0` secrets across `src/` & `155` git commits |
| Source maps protected in production build | `PASS` | `NOT APPLICABLE` | `dist/` has 0 `.map` files; Vercel `.js.map` returns HTTP `403` |
| No unsafe HTML/JS sinks (`eval`, `innerHTML`, unvalidated URLs) | `PASS` (with `LOW` JSON-LD hardening note) | `NOT TESTED` (PHP themes/plugins) | All 10 `dangerouslySetInnerHTML` are static JSON-LD objects; escape `<` recommended |
| Iframe hardening (`sandbox`, `referrerPolicy`) | `FAIL` (`MEDIUM`) | `NOT TESTED` | `ContactCampusShowcase.jsx` & `VideoModal.tsx` omit `sandbox` |
| External `target="_blank"` tabnabbing defense | `NEEDS REVIEW` | `NOT TESTED` | 12 links use `rel="noreferrer"`; recommend explicit `rel="noopener noreferrer"` |
| Real server-side form validation, persistence & anti-bot CAPTCHA | `FAIL` (simulated/client-only) | `NEEDS REVIEW` (no CAPTCHA seen in initial `/contact/` HTML) | React forms currently run `setTimeout` or `wa.me`/`mailto` only; WP `wpcf7` & `leadin` need CAPTCHA/rate-limit verification |
| User enumeration disabled | `NOT APPLICABLE` | `FAIL` (**CRITICAL**) | `GET /wp-json/wp/v2/users` exposes `imedita` and `user` publicly (`200 OK`) |
| XML-RPC disabled | `NOT APPLICABLE` | `PASS` | `GET /xmlrpc.php` returns `403 Forbidden` |
| Admin login protected (IP/WAF/MFA) & minimal REST surface | `NOT APPLICABLE` | `FAIL` | `/wp-login.php` is `200 OK`; 43 REST namespaces incl. `mcp`, `wp-rollback`, `elementor-mcp-composer` exposed |
| File upload restrictions & malware scanning | `NOT APPLICABLE` (no upload UI) | `NOT TESTED` | Verify server-side upload/CF7 rules inside WP Admin |
| S3 bucket public directory listing disabled | `PASS` (`403 AccessDenied`) | `PASS` (`403 AccessDenied`) | Root GET on `imeditaoffload.s3.ap-south-1.amazonaws.com` denies `ListBucket` |

## 6. Dependencies & Supply Chain

| Check | React Repo (`package-lock.json`) | Production (`www.imedita.com`) | Notes / Evidence |
|---|---|---|---|
| Runtime browser dependencies clean (`dependencies`) | `PASS` (`0` OSV matches) | `NOT TESTED` | `react`, `react-dom`, `react-router-dom`, `lenis`, `lucide-react` clean |
| Dev dependencies clean (`devDependencies`) | `FAIL` (`18` entries in `vercel` CLI tree, incl. 2 false positives) | `NOT APPLICABLE` | All traced to `vercel ^65.14.0` dev tooling; none shipped in browser `dist/` |
| Server/WordPress core & plugins patched & audited | `NOT APPLICABLE` | `NEEDS REVIEW` / `NOT TESTED` | WordPress `7.1.5` exposed; plugin versions require internal WP-CLI/Admin audit |
| Host OS patches, DB permissions, IAM policies, server/WAF logs | `NOT TESTED` | `NOT TESTED` | Out of reach of passive external & repo audit |
