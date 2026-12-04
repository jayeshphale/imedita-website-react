# I-Medita Website — Executive Security Audit Report

**Assessment Date:** December 3, 2026  
**Assessment Scope:** Authorized passive/static security audit & architecture review (Audit & Reporting Phase Only — zero production or repository changes made)  
**Targets Assessed:**
- **Production Website:** `https://www.imedita.com/` (and `https://imedita.com/`)
- **React Preview Deployment:** `https://imedita-website-react.vercel.app/`
- **Local Source Repository:** `d:\IMEDITA_WEBSITE_REACT` (155 commits in git history)

**Reference Standards:** OWASP ASVS 5.0.0, OWASP Web Security Testing Guide (WSTG), OWASP Top 10 (2021), OWASP Cheat Sheet Series.

---

## 1. Executive Summary

A critical architectural finding of this assessment is that **the production domain (`www.imedita.com`) and the React preview (`imedita-website-react.vercel.app`) run completely different technology stacks**:

1. **Production (`www.imedita.com`)** runs **WordPress 7.1.5** (Astra theme + Elementor/Elementor Pro + Contact Form 7 + HubSpot `leadin` + Seraphinite Accelerator cache + 43 active REST namespaces) on an **Apache** origin fronted by **Amazon CloudFront (`BOM54-P2`)**, offloading media to AWS S3 (`imeditaoffload.s3.ap-south-1.amazonaws.com`) and CloudFront (`d3vr4wgwlsdw9o.cloudfront.net`).
2. **React Preview (`imedita-website-react.vercel.app`)** is a purely client-side **React 19.3.1 + Vite 8.3.5** Single Page Application (SPA) hosted on **Vercel**, with **no custom backend APIs, no authentication, no local/session storage of user tokens, and simulated or WhatsApp/mailto-only client forms**.

Because these two environments have very different attack surfaces, security remediation must address **both**: immediate email/DNS, WordPress exposure, and CloudFront header gaps in production, alongside response security headers, preview access/indexing controls, and dev-dependency cleanup in the Vercel React project before any future cutover or backend lead-capture launch.

### Headline Risk Summary

| Severity | Count | Key Verified Issues |
|---|---:|---|
| **Critical** | **1** | Unauthenticated WordPress REST exposure including `wp/v2/users` user enumeration (`id: 1` slug `user`, `id: 7` slug `imedita`) + 43 active REST namespaces (`mcp`, `elementor-mcp-composer/v1.0.19`, `wp-abilities/v1`, `wp-rollback/v1`, etc.) on public WordPress admin surface (`/wp-login.php` HTTP 200) (`IMED-SEC-001`) |
| **High** | **6** | (1) Broken DNS SPF (`PermError` — two conflicting `v=spf1` TXT records) + missing DMARC + unverified DKIM selectors (`IMED-SEC-002`); (2) Missing HSTS (`Strict-Transport-Security`) on `www.imedita.com` (`IMED-SEC-003`); (3) Missing CSP (`frame-ancestors`), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` on `www.imedita.com` cached routes (`IMED-SEC-004`); (4) Missing CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, and wildcard CORS on Vercel preview (`IMED-SEC-005`); (5) Non-HTTPS (`http://`) internal asset/navigation references (`30` sampled hits) on `https://www.imedita.com/` (`IMED-SEC-006`); (6) Publicly reachable, un-noindexed Vercel preview + SPA catch-all serving HTTP 200 HTML for `/robots.txt` (`IMED-SEC-007`) |
| **Medium** | **6** | Missing DNS `CAA` & DNSSEC (`DS`/`DNSKEY`) (`IMED-SEC-008`); WordPress version/server fingerprinting (`WordPress 7.1.5`, `Apache`, `/readme.html` HTTP 200, `x-seraph-accel-cache`) (`IMED-SEC-009`); `wordpress_test_cookie` missing `SameSite` (`IMED-SEC-010`); Unconfirmed CAPTCHA on WP `/contact/` HTML + React forms simulating submission (`setTimeout`) without backend persistence (`IMED-SEC-011`); Dev-only CLI dependency tree (`vercel ^65.14.0`) containing transitive advisories (`IMED-SEC-012`); React external `<iframe>` `sandbox`/`referrerPolicy` & `target="_blank"` `rel="noreferrer"` gaps (`IMED-SEC-013`) |
| **Low** | **3** | Unescaped `<` in JSON-LD `JSON.stringify` (`dangerouslySetInnerHTML`) defense-in-depth (`IMED-SEC-014`); Legacy `mail.imedita.com` / `103.211.216.201` / `webhostbox.net` SPF/origin review (`IMED-SEC-015`); Third-party `api.dicebear.com` avatar runtime dependency (`IMED-SEC-016`) |
| **Informational** | **3** | TLS 1.2/1.3 enabled + TLS 1.0/1.1 disabled cleanly on both domains; S3 root (`imeditaoffload.s3.ap-south-1.amazonaws.com`) enforces `403 AccessDenied`; Zero hardcoded secrets, zero `.env` commits across 155 git commits, and zero source maps leaked (`403` on `.js.map`) |

> **Important Scope Note:** Server-internal WordPress files (`wp-config.php`, database permissions, OS patch levels, WP plugin exact version numbers hidden inside PHP, Vercel dashboard environment variables/IAM, AWS Route 53/CloudFront/S3 IAM policies, and live backend/SMTP logs) were **not accessible** in this external/repo audit and are explicitly marked `NOT TESTED` in [SECURITY_CHECKLIST.md](file:///d:/IMEDITA_WEBSITE_REACT/SECURITY_CHECKLIST.md).

---

## 2. Discovered Website Architecture Map

```text
                        +---------------------------------------+
                        |       Visitors & Search Crawlers      |
                        +-------------------+-------------------+
                                            |
              +-----------------------------+-----------------------------+
              | (Production Traffic)                                      | (Preview Traffic)
              v                                                           v
+----------------------------------------+             +----------------------------------------+
|  DNS: AWS Route 53 (4 ns-*.awsdns-*)   |             |  Vercel Edge Network                   |
|  imedita.com / www.imedita.com         |             |  imedita-website-react.vercel.app      |
|  A -> 18.239.111.{15,30,95,115}        |             |  A -> 64.29.17.3 / 216.198.79.3        |
|  MX -> mail.imedita.com                |             |  Google Trust Services (*.vercel.app)  |
|  TXT -> 2x v=spf1 (PermError!),        |             +-------------------+--------------------+
|         No DMARC, No CAA, No DNSSEC    |                                 |
+-------------------+--------------------+                                 v
                    |                                  +----------------------------------------+
                    v                                  |  Static Vite + React 19.3.1 SPA        |
+----------------------------------------+             |  vercel.json: /(.*) -> /index.html     |
|  Amazon CloudFront (BOM54-P2 Edge)     |             |  (No backend APIs, no auth, no DB,     |
|  ACM Cert (imedita.com, www)           |             |   forms use local state / wa.me /      |
+-------------------+--------------------+             |   mailto only; dist .map returns 403)  |
                    |                                  +-------------------+--------------------+
                    v                                                      | (Static media fetches)
+----------------------------------------+                                 v
|  Apache Origin + WordPress 7.1.5       |             +----------------------------------------+
|  - Seraphinite Accelerator 2.30 cache  |             |  Third-Party / Media Origins           |
|  - Astra + Elementor / Pro + Addons    +------------>|  - imeditaoffload.s3.ap-south-1...    |
|  - Contact Form 7 + HubSpot (leadin)   |  WP Offload |  - d3vr4wgwlsdw9o.cloudfront.net      |
|  - 43 REST namespaces (mcp, wp/v2...)  |   Media     |  - i.ytimg.com / youtube-nocookie.com  |
|  - /wp-login.php (200), /xmlrpc (403)  |             |  - fonts.googleapis.com / gstatic.com  |
+----------------------------------------+             |  - api.dicebear.com / google.com/maps  |
                                                       +----------------------------------------+
```

---

## 3. OWASP Top 10 & ASVS 5.0.0 Mapping Overview

| OWASP Category | Relevant Findings in I-Medita Audit | Status |
|---|---|---|
| **A01:2021 Broken Access Control** | `GET /wp-json/wp/v2/users` exposes admin/author usernames publicly; `mcp` / `wp-abilities` / `wp-rollback` REST surfaces exposed without confirmed edge WAF restriction; S3 bucket listing blocked (`403 AccessDenied`); Vercel source maps blocked (`403`) | **Partial Fail** |
| **A02:2021 Cryptographic Failures** | Valid TLS 1.2 & TLS 1.3 with TLS 1.0/1.1 disabled; **missing HSTS on `www.imedita.com`**; `http://` links in production HTML; DNS email authentication broken (`PermError` SPF, missing DMARC/DKIM) | **Fail (Transport/Email)** |
| **A03:2021 Injection** | Zero React XSS sinks outside static JSON-LD (`JSON.stringify`), zero `eval`/`innerHTML`/`fetch` in React SPA; WordPress PHP backend / CF7 / Elementor inputs require authenticated server-side verification | **React Pass / WP Review** |
| **A05:2021 Security Misconfiguration** | Missing CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` on both cached prod pages & Vercel preview; exposed `/readme.html`, WordPress version meta, `Access-Control-Allow-Origin: *` on Vercel; duplicate SPF TXT record | **Fail** |
| **A06:2021 Vulnerable & Outdated Components** | Production React `dependencies` (`react`, `react-router-dom`, `lenis`, `lucide-react`) had **0** OSV matches; `vercel` CLI devDependency tree contains **18** OSV-flagged package versions (`cross-spawn`, `tar`, `undici`, `js-yaml`, `minimatch`, etc.); WordPress plugin exact versions unexposed externally | **Dev Medium / WP Review** |
| **A07:2021 Identification & Authentication Failures** | React SPA has no auth; WordPress `/wp-login.php` is publicly reachable (`200`) with enumerated usernames (`imedita`, `user`) and `wordpress_test_cookie` lacking `SameSite` | **WP Fail** |
| **A08:2021 Software & Data Integrity Failures** | Zero CDN JS dependencies on React (`bundle` self-hosted + Google Fonts CSS only); React forms currently lack real backend submission/signing; WordPress `wp-rollback` REST endpoint visible | **Needs Review** |
| **A09:2021 Security Logging & Monitoring** | Client SPA has zero client telemetry/CSP reporting (`report-to`/`CSP-Report-Only`); production SIEM/WAF logging internal & not externally testable | **Needs Hardening** |

---

## 4. Deliverables Index

1. [SECURITY_AUDIT_REPORT.md](file:///d:/IMEDITA_WEBSITE_REACT/SECURITY_AUDIT_REPORT.md) — Executive summary, architecture map, OWASP mapping.
2. [SECURITY_VULNERABILITY_REGISTER.md](file:///d:/IMEDITA_WEBSITE_REACT/SECURITY_VULNERABILITY_REGISTER.md) — Formal finding register (`IMED-SEC-001` through `IMED-SEC-016`) with verified evidence and remediation steps.
3. [DEPENDENCY_SECURITY_REPORT.md](file:///d:/IMEDITA_WEBSITE_REACT/DEPENDENCY_SECURITY_REPORT.md) — Full npm `package-lock.json` (`476` packages, `18` OSV matches traced to `vercel` devDependency + triage of OSV noise) & WordPress passive component inventory.
4. [FRONTEND_BACKEND_SECURITY_REPORT.md](file:///d:/IMEDITA_WEBSITE_REACT/FRONTEND_BACKEND_SECURITY_REPORT.md) — React source audit, forms architecture (`ContactFormSection`, `DemoRequestSection`, `DemoBookingModal`, `CourseDetailTemplate`, `CCNACoursePage`), JSON-LD, iframes, S3/CloudFront, and production WordPress surface.
5. [HOSTING_DNS_SSL_REPORT.md](file:///d:/IMEDITA_WEBSITE_REACT/HOSTING_DNS_SSL_REPORT.md) — Certificate chains, TLS 1.0–1.3 probes, HTTP->HTTPS redirects, header audits per URL, Route 53 DNS/SPF/DMARC/DKIM/CAA/DNSSEC results, and verified compatible CSP policy.
6. [SECURITY_REMEDIATION_ROADMAP.md](file:///d:/IMEDITA_WEBSITE_REACT/SECURITY_REMEDIATION_ROADMAP.md) — Phased P0/P1/P2/P3 remediation plan with exact config targets (awaiting approval before editing).
7. [SECURITY_CHECKLIST.md](file:///d:/IMEDITA_WEBSITE_REACT/SECURITY_CHECKLIST.md) — Evidence-backed OWASP ASVS / WSTG verification matrix (`PASS`, `FAIL`, `NEEDS REVIEW`, `NOT APPLICABLE`, `NOT TESTED`).
