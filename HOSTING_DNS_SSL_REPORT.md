# I-Medita Website — Hosting, DNS, SSL/TLS & Headers Report

**Audit Date:** December 3, 2026  
**Domains Audited:** `www.imedita.com`, `imedita.com`, and `imedita-website-react.vercel.app`  
**Method:** Non-destructive Node TLS handshakes, HTTP/HTTPS header inspections, DNS & Cloudflare DNS-over-HTTPS queries (`scratch/security_net_audit.json`, `scratch/security_extra_audit.json`).

---

## 1. SSL / TLS & Redirect Posture

### 1.1 Certificate Verification

| Property | `www.imedita.com` / `imedita.com` | `imedita-website-react.vercel.app` |
|---|---|---|
| **Certificate Valid / Trusted** | **PASS** (`authorized: true`) | **PASS** (`authorized: true`) |
| **Subject CN** | `imedita.com` | `*.vercel.app` |
| **SANs** | `DNS:imedita.com, DNS:www.imedita.com` | `DNS:*.vercel.app` |
| **Issuer** | `Amazon RSA 2048 M04` (ACM managed renewal) | `Google Trust Services` (`WR1`) |
| **Validity Period** | `Oct 10 2026` → `Apr 25 2027` GMT | `Oct 31 2026` → `Jan 29 2027` GMT |
| **SHA-256 Fingerprint** | `1D:80:09:D3:AD:A1:1B:25:84:8B:DF:67:EE:E7:57:20:31:9C:38:D2:86:6E:6A:FF:E8:6F:3A:66:4A:4F:17:A9` | `B7:80:BC:CE:A3:10:43:38:B0:F1:DF:B6:18:D1:61:31:04:D8:0C:3B:A1:27:E1:9D:C9:30:7F:2C:9C:56:DF:C4` |

### 1.2 Protocol Versions & Ciphers

| Protocol Probe | `www.imedita.com` | `imedita-website-react.vercel.app` | Result |
|---|---|---|---|
| **TLS 1.0** | Rejected (`no protocols available`) | Rejected (`no protocols available`) | **PASS** |
| **TLS 1.1** | Rejected (`no protocols available`) | Rejected (`no protocols available`) | **PASS** |
| **TLS 1.2** | Supported (`ECDHE-RSA-AES128-GCM-SHA256`) | Supported (`ECDHE-RSA-AES128-GCM-SHA256`) | **PASS** |
| **TLS 1.3** | Supported (`TLS_AES_128_GCM_SHA256`) | Supported (`TLS_AES_128_GCM_SHA256`) | **PASS** |

### 1.3 HTTP → HTTPS & Canonical Host Redirects

| Request URL | Status | `Location` Header | Assessment |
|---|---:|---|---|
| `http://imedita.com/` | `301` | `https://imedita.com/` | Redirects to HTTPS, then second hop `301` → `https://www.imedita.com/` (2 hops) |
| `http://www.imedita.com/` | `301` | `https://www.imedita.com/` | **PASS** (1 hop) |
| `https://imedita.com/` | `301` | `https://www.imedita.com/` | Canonical apex → `www` enforced |
| `http://imedita-website-react.vercel.app/` | `308` | `https://imedita-website-react.vercel.app/` | **PASS** |

### 1.4 Mixed Content / Non-HTTPS References
- `https://www.imedita.com/` HTML contained **`30` `http://` matches**, including **`http://imedita.com/wp-content/uploads/2022/06/I-medita-Logo.svg`** (mixed content risk) and internal `http://imedita.com/...` anchors (`/about-us/`, `/privacy-policy/`, `/payment-modes/`, `/contact/`, `/corporate-training/`, etc.).
- `d:\IMEDITA_WEBSITE_REACT` repo contained **0 non-local `http://` asset/link URLs**.

---

## 2. HTTP Security Headers Comparison

| Header | `www.imedita.com` (Public Routes `/`, `/success-stories/`, `/courses/ccna-training/`) | `www.imedita.com/wp-login.php` | `imedita-website-react.vercel.app` | Target Standard (ASVS V14.4) |
|---|---|---|---|---|
| **Strict-Transport-Security** | **MISSING** | **MISSING** | `max-age=63072000; includeSubDomains; preload` | Present (`max-age>=31536000`) |
| **Content-Security-Policy** | **MISSING** | `frame-ancestors 'self';` | **MISSING** | Present (no `unsafe-eval`, explicit origins) |
| **X-Frame-Options** | **MISSING** | `SAMEORIGIN` | **MISSING** | `SAMEORIGIN` or `DENY` + CSP `frame-ancestors` |
| **X-Content-Type-Options** | **MISSING** | **MISSING** (Note: present on `/wp-json/wp/v2/users`) | **MISSING** | `nosniff` |
| **Referrer-Policy** | **MISSING** | `strict-origin-when-cross-origin` | **MISSING** | `strict-origin-when-cross-origin` |
| **Permissions-Policy** | **MISSING** | **MISSING** | **MISSING** | Restrict unused `camera=(), microphone=(), geolocation=()` |
| **Cross-Origin-Opener-Policy** | **MISSING** | **MISSING** | **MISSING** | `same-origin` (if no popup OAuth breaks) |
| **Access-Control-Allow-Origin** | Not sent (HTML) | Not sent | **`*`** (Permissive wildcard) | Omit or restrict for non-public endpoints |
| **Server / Fingerprint Headers** | `server: Apache`, `x-seraph-accel-cache: 2.30...` | `server: Apache`, `set-cookie` missing `SameSite` | `server: Vercel` | Minimize banner/plugin version disclosure |

---

## 3. DNS & Email Authentication Audit (`imedita.com`)

Authoritative NS: AWS Route 53 (`ns-91.awsdns-11.com`, `ns-647.awsdns-16.net`, `ns-1714.awsdns-22.co.uk`, `ns-1531.awsdns-63.org`).

| Record / Check | Observed Value | Status / Risk |
|---|---|---|
| **Apex `A`** | `18.239.111.{15, 30, 95, 115}` (Amazon CloudFront) | **OK** |
| **`www` `A`** | `18.239.111.{15, 30, 95, 115}` (CloudFront) | **OK** |
| **`AAAA` (IPv6)** | `ENODATA` | Informational (IPv4-only) |
| **`MX`** | Priority `0` → `mail.imedita.com` | **Review**: Ensure `mail.imedita.com` isn't co-located with hidden web origin IP |
| **SPF (`TXT` on `imedita.com`)** | **TWO `v=spf1` records present:**<br>1. `v=spf1 +a +mx +ip4:103.211.216.201 include:webhostbox.net ~all`<br>2. `v=spf1 include:spf.zoho.com include:transmail.net include:spf.zohomail360.com ~all` | **FAIL (CRITICAL DNS BUG)**: Per RFC 7208, multiple `v=spf1` records cause automatic **`SPF PermError`** |
| **DMARC (`_dmarc.imedita.com`)** | `ENOTFOUND` / `NXDOMAIN` (Cloudflare DoH `Status: 3`) | **FAIL (HIGH)**: Zero spoofing policy or reporting |
| **DKIM (Checked Selectors)** | `zoho._domainkey`, `default._domainkey`, `google._domainkey` all `NXDOMAIN` | **FAIL / NEEDS REVIEW**: Verify active DKIM selector in Zoho / ZeptoMail & Route 53 |
| **`CAA` (`imedita.com`)** | `ENODATA` (Empty answer) | **FAIL (MEDIUM)**: Any public CA can issue certificates for `imedita.com` |
| **DNSSEC (`DS` / `DNSKEY`)** | Empty `Answer` (`AD: false`) | **FAIL (MEDIUM)**: DNS responses unsigned against cache poisoning |
| **Vercel DNS (`imedita-website-react.vercel.app`)** | `A -> 64.29.17.3, 216.198.79.3` (`*.vercel.app`) | Managed by Vercel Edge |

---

## 4. Exact Verified CSP Proposal for React App (`imedita-website-react.vercel.app`)

Every external hostname used across `d:\IMEDITA_WEBSITE_REACT\src` and `index.html` was inventoried (`scratch/security_extra_audit.json`). Note: `api.dicebear.com` is included **only** if still referenced; once replaced locally, drop it from `img-src`.

**Deploy as `Content-Security-Policy-Report-Only` first**, monitor browser console / report collector across all routes (`/`, `/contact`, `/success-stories`, `/courses/*`, `/blog/*`), then switch to enforcing `Content-Security-Policy`:

```text
default-src 'self';
base-uri 'self';
object-src 'none';
frame-ancestors 'self';
form-action 'self' https://wa.me https://api.whatsapp.com mailto:;
script-src 'self';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com data:;
img-src 'self' data: https://imeditaoffload.s3.ap-south-1.amazonaws.com https://d3vr4wgwlsdw9o.cloudfront.net https://i.ytimg.com https://www.imedita.com https://api.dicebear.com;
frame-src 'self' https://www.youtube-nocookie.com https://www.google.com;
connect-src 'self';
upgrade-insecure-requests;
```

> **Note on `style-src 'unsafe-inline'`:** Retained temporarily only because React inline `style={{ ... }}` attributes are used in several JSX templates (e.g., `CourseDetailTemplate.tsx`, `App.jsx` `PageFallback`); removing inline `style` props enables dropping `'unsafe-inline'` later. Meanwhile, `script-src 'self'` contains **zero `'unsafe-inline'` and zero `'unsafe-eval'`**, providing strong XSS mitigation.

---

## 5. Hosting & Environment Isolation Observations

1. **Vercel Preview Exposure (`imedita-website-react.vercel.app`):** Currently public to anonymous visitors and crawlers (`/robots.txt` falls back to HTTP 200 HTML). Should enable **Vercel Deployment Protection** + `X-Robots-Tag: noindex, nofollow` until ready for production cutover.
2. **HSTS Preload Caution:** `vercel.app` carries Vercel's edge `includeSubDomains; preload`, whereas **`www.imedita.com` currently has NO HSTS**. Do **not** add `includeSubDomains` or `preload` to `imedita.com` until every subdomain (`mail.imedita.com`, staging hosts, etc.) is verified HTTPS-capable and permanent.
3. **Origin IP Shielding (`www.imedita.com`):** Confirm AWS EC2/hosting security group restricts HTTP/HTTPS (`80`/`443`) to AWS CloudFront origin prefix lists so attackers cannot hit the Apache origin IP directly (`103.211.216.201` or similar) to bypass CloudFront/WAF.
