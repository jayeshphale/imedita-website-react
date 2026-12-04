# I-Medita Website — Prioritized Security Remediation Roadmap

**Status:** **AUDIT & PLANNING ONLY — NO CODE OR PRODUCTION CHANGES APPLIED YET.**  
**Approval Gate:** Awaiting owner sign-off before editing any file in `d:\IMEDITA_WEBSITE_REACT` or applying DNS / CloudFront / WordPress changes.

---

## Phase 0 — Immediate Critical Actions (Days 1–3, Zero Downtime)

1. **Fix Production WordPress User Enumeration & Plugin REST Exposure (`www.imedita.com`)**
   - Block unauthenticated `/wp-json/wp/v2/users` & `?author=` enumeration (security plugin rule, Apache `.htaccess`, or CloudFront Function/AWS WAF).
   - Audit & remove/disable unused high-surface plugins shown in `/wp-json/`: `wp-rollback`, `mcp`, `elementor-mcp-composer`, `wp-abilities`, `nps-survey`.
   - Protect `/wp-login.php` and `/wp-admin/` with IP allowlisting or AWS WAF rate-limiting + mandatory MFA on all admin accounts (`imedita`, `user`), and remove/rename generic `user` (`id: 1`) if legacy.
2. **Fix Broken SPF `PermError` & Publish Initial DMARC (`imedita.com` in AWS Route 53)**
   - Delete duplicate `v=spf1` records and publish **one merged SPF TXT record** after confirming whether `ip4:103.211.216.201` / `webhostbox.net` are still active senders alongside `spf.zoho.com`, `transmail.net`, `spf.zohomail360.com`.
   - Configure & verify DKIM TXT keys in Zoho Mail / ZeptoMail (`transmail.net`).
   - Add `_dmarc.imedita.com` TXT record starting with monitoring mode:  
     `v=DMARC1; p=none; rua=mailto:security@imedita.com; fo=1`
3. **Lock Down Vercel React Staging Preview (`imedita-website-react.vercel.app`)**
   - Turn on **Vercel Deployment Protection** in Vercel Dashboard (`Project Settings -> Deployment Protection`) so pre-production builds are not publicly scraped or submitted.

---

## Phase 1 — High-Priority Hardening (Week 1)

4. **Deploy Security Headers & HSTS on Production CloudFront (`www.imedita.com`)**
   - Attach an AWS CloudFront **Response Headers Policy** to the `www.imedita.com` distribution (ensuring cached Seraphinite Accelerator responses don't bypass headers):
     - `Strict-Transport-Security: max-age=31536000` (avoid `includeSubDomains`/`preload` until all subdomains verified)
     - `X-Frame-Options: SAMEORIGIN`
     - `X-Content-Type-Options: nosniff`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
5. **Fix Mixed-Content / Non-HTTPS `http://` Links in Production WordPress (`www.imedita.com`)**
   - Migrate `http://imedita.com/wp-content/uploads/2022/06/I-medita-Logo.svg` and remaining internal `http://imedita.com/*` links to `https://www.imedita.com/*` via Elementor URL replacement / WP-CLI search-replace, then purge Seraphinite Accelerator + CloudFront caches.
6. **Add Security Headers & `robots.txt` to React Project (`d:\IMEDITA_WEBSITE_REACT`)**
   - Update [`vercel.json`](file:///d:/IMEDITA_WEBSITE_REACT/vercel.json) with `headers` (CSP in `Report-Only` mode initially, `X-Frame-Options: DENY` or `SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `X-Robots-Tag: noindex` for preview deployments if needed).
   - Create `public/robots.txt` so `/robots.txt` stops falling back to SPA `index.html` (`200 text/html`).

---

## Phase 2 — Medium-Priority Hardening & Pre-Cutover Readiness (Weeks 2–4)

7. **WordPress Bot Protection & Surface Reduction (`www.imedita.com`)**
   - Verify & enforce **Cloudflare Turnstile** or reCAPTCHA v3 on Contact Form 7 (`/contact/`) and HubSpot/Events Manager forms.
   - Remove `<meta name="generator">` output, block `/readme.html` and `/license.txt`, suppress Apache version/Seraphinite cache debug header details, and enforce `SameSite=Lax` on WordPress auth/test cookies.
   - Verify origin EC2/hosting firewall accepts 80/443 **only from CloudFront origin prefix lists** (origin IP shielding).
   - Audit all WordPress plugin versions internally (`wp plugin list`) and patch immediately.
8. **DNS `CAA`, DNSSEC & DMARC Enforcement (`imedita.com` Route 53)**
   - Add `CAA` records (`0 issue "amazon.com"`, plus `pki.goog` / `letsencrypt.org` if Vercel cutover planned).
   - Enable DNSSEC on Route 53 & registrar DS delegation.
   - After 14–30 days of clean DMARC aggregate reports, tighten `_dmarc.imedita.com` from `p=none` → `p=quarantine` → `p=reject`.
9. **React Repo Dependency & Client Hardening (`d:\IMEDITA_WEBSITE_REACT`)**
   - Remove `vercel` CLI from `package.json` `devDependencies` (use global/npx/Git integration) to eliminate all 18 dev-tree OSV findings from lockfile scans cleanly.
   - Add `referrerPolicy="strict-origin-when-cross-origin"` and tested `sandbox` attributes to [`VideoModal.tsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/success-stories/VideoModal.tsx#L70) and [`ContactCampusShowcase.jsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/contact/ContactCampusShowcase.jsx#L171).
   - Standardize external `<a target="_blank">` links to `rel="noopener noreferrer"`.
   - Create a `safeJsonLd` serializer escaping `<` → `\u003c` across all 10 JSON-LD `<script>` tags (`CourseDetailTemplate.tsx`, `AboutPage.jsx`, `CCNACoursePage.jsx`, `CCNAAutomationCoursePage.jsx`, `ContactPage.jsx`, `TrainerProfilePage.jsx`).
   - Replace `api.dicebear.com` external avatar fetches in [`DarkBlog.jsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/blogs/DarkBlog.jsx) and [`index.html`](file:///d:/IMEDITA_WEBSITE_REACT/index.html#L13) with local/CDN assets.
10. **Implement Real, Secured Form Backend Before Launching React Site as `www.imedita.com`**
    - Replace simulated `setTimeout` lead handlers in [`ContactFormSection.jsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/contact/ContactFormSection.jsx#L127), [`DemoRequestSection.jsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/demo/DemoRequestSection.jsx#L134), [`CCNACoursePage.jsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/pages/CCNACoursePage.jsx#L771), [`CourseDetailTemplate.tsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/courses/CourseDetailTemplate.tsx#L416), and [`DemoBookingModal.jsx`](file:///d:/IMEDITA_WEBSITE_REACT/src/components/navigation/DemoBookingModal.jsx#L90) with a rate-limited serverless API (`/api/lead`) enforcing Zod server-side validation, Turnstile CAPTCHA verification, and private env-var CRM/SMTP keys.

---

## Phase 3 — Continuous Security Hygiene

- Automate weekly `npm audit` / Dependabot alerts on GitHub (`jayeshphale/imedita-website-react`).
- Run quarterly WP plugin & WordPress REST endpoint checks on `www.imedita.com` until migrated.
- Transition React `Content-Security-Policy-Report-Only` → enforced `Content-Security-Policy` after 7 days with zero false violations.
- Never apply `npm audit fix --force` blindly; review major version diffs (`React`, `Vite`) manually.
