# I-Medita Website — Frontend & Backend Security Report

**Audit Date:** December 3, 2026  
**Scope:** Full static review of `d:\IMEDITA_WEBSITE_REACT` (`src/`, `index.html`, `vite.config.js`, `vercel.json`, git history `155` commits) + passive behavioral verification of `https://www.imedita.com/` and `https://imedita-website-react.vercel.app/`.

---

## 1. Frontend Source Code Audit (`d:\IMEDITA_WEBSITE_REACT`)

### 1.1 Secrets, Credentials & Environment Exposure
- **Secrets Scan (`src/`, `index.html`):** **0 findings.** No hardcoded API keys, JWTs, OAuth client secrets, AWS access keys, database URLs, or private tokens exist in source files.
- **Environment Variable Usage:** `import.meta.env` and `process.env` appear **0 times** inside `src/`. No `.env*` files exist in the workspace.
- **Git Commit History Audit (`155` commits):** Zero `.env`, `.pem`, `.pfx`, credential, or key files were ever committed (`gitEnvFiles: []`, `suspiciousCommittedFileNames` flagged only benign `src/styles/design-tokens.css`).
- **Build Artifact Exposure (`vite.config.js` & Live Vercel):**
  - Local `dist/assets/` contains **0 `.map` source-map files**.
  - Live request to `https://imedita-website-react.vercel.app/assets/index-BArrJe9b.js.map` returned **HTTP `403` (`text/plain`)** — source code is not exposed via source maps.

### 1.2 Authentication, Routing & Client Storage
- **Routing (`src/App.jsx`):** All routes are strictly public informational pages (`/`, `/courses/:courseSlug`, `/course-category/:categorySlug`, `/courses/ccna-training`, `/courses/ccna-automation-training`, `/blog/aws-certification-cost`, `/contact`, `/about-us`, `/success-stories`, `/trainers/:trainerId`). Catch-all `*` redirects to `/`. There are **no login, admin, dashboard, or privileged SPA routes**.
- **Client Storage (`localStorage`, `sessionStorage`, `document.cookie`, `indexedDB`):** **0 occurrences** across `src/`. No tokens, session identifiers, or PII are persisted in browser storage.

### 1.3 XSS Sinks & DOM Manipulation (`dangerouslySetInnerHTML`)
- **`innerHTML`, `outerHTML`, `eval()`, `new Function()`, `document.write()`:** **0 occurrences** across `src/`.
- **`dangerouslySetInnerHTML` (`10` occurrences across 6 files):**
  - `src/components/courses/CourseDetailTemplate.tsx` (lines 693, 695)
  - `src/pages/AboutPage.jsx` (line 79)
  - `src/pages/CCNAAutomationCoursePage.jsx` (line 2028)
  - `src/pages/CCNACoursePage.jsx` (lines 853, 857, 861, 865)
  - `src/pages/ContactPage.jsx` (line 86)
  - `src/pages/TrainerProfilePage.jsx` (line 167)
  - **Verification Result:** Every single occurrence is `<script type="application/ld+json">` wrapping static local schema objects serialized via `JSON.stringify(...)` — **not currently exploitable**.
  - **Defense-in-Depth Note (`IMED-SEC-014`):** `JSON.stringify` does not escape `<` as `\u003c`. If any CMS/API content is dynamically inserted into JSON-LD later, `</script>` could break out of the tag. Wrap JSON-LD serialization in a helper escaping `<` (`JSON.stringify(obj).replace(/</g, '\\u003c')`).

### 1.4 External Links, Iframes & Third-Party Origins
- **External `http://` URLs in Repo:** **0 non-local HTTP URLs** (only standard SVG/HTML XML namespace strings `http://www.w3.org/2000/svg` / `schema.org` match `http:` non-network attributes).
- **Iframes (`2` occurrences):**
  1. `src/components/contact/ContactCampusShowcase.jsx:171`: Google Maps embed (`mapsEmbedUrl` hardcoded static URL on line 30) with `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`, `allowFullScreen` — lacks `sandbox` attribute.
  2. `src/components/success-stories/VideoModal.tsx:70`: YouTube privacy-enhanced embed (`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`) from typed static catalog `src/data/videoTestimonials.ts` — missing `referrerPolicy` and conservative `sandbox`.
- **`target="_blank"` Links (`12` inspected instances):** Use `rel="noreferrer"`, which safely breaks opener/referrer on modern browsers, though adding explicit `noopener` (`rel="noopener noreferrer"`) is best practice across older browser engines.
- **External Avatar Dependency (`api.dicebear.com`):** Referenced in `index.html:13` preconnect and `src/components/blogs/DarkBlog.jsx:20,39,58` for author avatars. Self-hosting static images reduces third-party availability/telemetry dependencies.

---

## 2. Forms, APIs & Lead-Capture Architecture

### 2.1 React Frontend Forms (`d:\IMEDITA_WEBSITE_REACT`)
Static inspection verified **0 backend network calls (`fetch`, `XMLHttpRequest`, `axios`, `sendBeacon`)** across the entire `src/` directory. All 5 forms run purely in client memory:

| Component & Line | Validation & Attributes | Submission Behavior Observed in Source | Security / Integrity Assessment |
|---|---|---|---|
| `ContactFormSection.jsx` (lines 70–136, 215) | Custom `validate()` (name `>=2`, regex email, 7–14 digits phone, msg `>=5`), `<form noValidate>` | `setTimeout(..., 700)` sets `isSubmitted = true` and displays `"Inquiry Sent Successfully!"` locally — **no API request, email, or WhatsApp dispatch** | **High Operational Risk / Architectural Gap** if deployed to prod as-is: student inquiries appear sent but are lost on page reload |
| `DemoRequestSection.jsx` (lines 58–145, 304) | Custom `validate()` (name, email, 7–14 digits phone, country/city, inquiry `>=10`), `<form noValidate>` | `setTimeout(..., 750)` sets `isSubmitted = true` locally — **no backend transmission** | Same: simulated UI only |
| `CCNACoursePage.jsx` (lines 767–779, 1115) | Checks `name.trim()` & `phone.trim()` only (relies on native HTML constraint validation for email), no `noValidate` | `setTimeout(..., 600)` sets `heroSubmitted = true` and renders `"Demo Session Reserved!"` — **no backend transmission** | Same + minimal phone/email validation on submit handler |
| `CourseDetailTemplate.tsx` (lines 416–436, 678–687, 881) | Strict client check (`name>=2`, email regex, Indian mobile `/^[6-9]\d{9}$/`), `<form noValidate>` | `setTimeout(..., 400)` shows success state with user-triggered **"Send via WhatsApp"** (`https://wa.me/918750004411?text=...`) & **"Send via Email"** (`mailto:info@imedita.com?...`) using `encodeURIComponent` | Safe URL encoding (`encodeURIComponent` prevents parameter injection); still lacks backend CRM persistence |
| `DemoBookingModal.jsx` (lines 90–120, 276) | Checks `cleanName >= 2` and `cleanDigits >= 7`, `<form noValidate>` | Immediately sets `submitted = true` with `https://wa.me/918750004411?text=...` constructed via `encodeURIComponent` | Safe URL encoding; no server persistence or CAPTCHA |

### 2.2 Required Controls Before React Lead Backend Goes Live
Because no backend API exists yet on Vercel, **no API endpoints, rate limits, auth/CSRF, SQLi, or server-side validation controls are implemented yet**. Before deploying live lead capture (`/api/contact`, `/api/demo`, etc.) on Vercel Serverless Functions:
1. Validate & sanitize every input server-side (`zod` strict length/type checks; reject unexpected fields).
2. Add **Cloudflare Turnstile** (or reCAPTCHA v3) token verification server-side + IP rate limiting (Vercel WAF / Upstash Redis) to prevent CRM/email spam flooding.
3. Keep all CRM/SMTP/WhatsApp Cloud API credentials strictly in Vercel server environment variables (never `VITE_*` prefixed!).
4. Log submission metadata securely without printing full student PII into verbose public logs.

---

## 3. Production Backend & Storage Observations (`www.imedita.com` & AWS S3)

- **No In-Repo Backend / Database:** Neither Express/Fastify, Next.js API routes, Firebase, nor Supabase exists in `d:\IMEDITA_WEBSITE_REACT`.
- **Production WordPress Backend (`www.imedita.com`):**
  - Passive HTTP checks confirmed **43 public WordPress REST API namespaces** at `/wp-json/`, including `wp/v2/users` returning HTTP `200` with user slugs `imedita` (`id: 7`) and `user` (`id: 1`), and `/wp-login.php` returning HTTP `200`.
  - Passive inspection of `https://www.imedita.com/contact/` detected **Contact Form 7 (`wpcf7`)** and **HubSpot (`leadin`)** without visible CAPTCHA keywords in the initial static HTML slice (`35 KB`).
  - `xmlrpc.php` properly returned **`403 Forbidden`** (mitigating classic WP XML-RPC brute force & pingback SSRF).
- **AWS S3 Media Storage (`imeditaoffload.s3.ap-south-1.amazonaws.com`):**
  - Single passive `GET https://imeditaoffload.s3.ap-south-1.amazonaws.com/` returned **HTTP `403` (`AccessDenied`, `isListBucketXml: false`)** — unauthenticated S3 directory listing (`ListBucket`) is **properly disabled**.
  - Individual public media assets load cleanly over HTTPS directly or via CloudFront (`d3vr4wgwlsdw9o.cloudfront.net`).
