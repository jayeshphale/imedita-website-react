# Remaining Issues, External Dependencies & Next Actions

**Repository State (December 14, 2026):** All repository-scoped build, TypeScript (`TSC_EXIT: 0`), `oxlint` (`0` errors), Hallmark `sloplint` (`0 FAIL, 0 WARN`), SSG (`160 / 160` + `404.html`), and headless Edge QA (`90 / 90` checks + `503` form/modal fallback tests) checks passed cleanly. Items below are either external infrastructure dependencies (`BLOCKED` locally) or non-blocking P2/P3 improvements.

---

## 1. External Infrastructure & Deployment Dependencies (`BLOCKED` Without Account Access)

1. **CRM Backend Environment Variables (`api/enquiry.js`):**
   - `enquiryClient.ts`, `InfoPageTemplate.tsx`, and `DemoBookingModal.jsx` cleanly fail closed into actionable WhatsApp/Email cards whenever `/api/enquiry` returns HTTP `503`. Live CRM persistence requires `HUBSPOT_ACCESS_TOKEN` or `ENQUIRY_WEBHOOK_URL` configured in the Vercel dashboard.
2. **Vercel Staging Build Verification:**
   - Verified locally via `npm run build` (`161` SSG pages emitted cleanly in `157.48s` on Windows). Verify Vercel cloud build timeout margin and `X-Robots-Tag: noindex, nofollow` preview headers on a `.vercel.app` preview deployment before any production cutover.
3. **Production Domain & WordPress Protection (`www.imedita.com`):**
   - Intentionally untouched per safety rules. DNS, CloudFront, WordPress theme/database, and Search Console updates remain strictly gated on explicit owner sign-off.

---

## 2. Non-Blocking P2/P3 Observations

1. **Strict Brand Logo Button Selector Notice in Edge QA:**
   - `fast_qa_check.mjs`'s simple `textContent` scan flagged `<a class="main-nav-brand"><img alt="I-MEDITA - Training | Development | Placement"></a>` only because the script checked `.textContent` instead of child `img[alt]`; visually and semantically the logo link includes valid image `alt` text (`Footer.jsx` also carries explicit `aria-label="I-Medita Home"`).
2. **`prefers-reduced-motion` Coverage on Hero Orbit Ring (`hero.css`):**
   - Headless Edge reduced-motion check confirmed `mqMatches: true`, `scrollBehavior: "auto"`, `h1Visible: true`, and Lenis teardown (`SmoothScroll.jsx`), while `.hero-orbit-outer` still reported `animationDuration: "60s"` cleanly suppressible in `src/styles/hero.css` in a follow-up P3 pass.
3. **`oxlint` Pre-Existing Warnings (`85` warnings, `0` errors):**
   - Legacy unused Lucide icon imports and React lint hints remain non-blocking across untouched files.
4. **Course Data Chunk Granularity (`data-courses-DGirSjYe.js`: `398.21 kB` raw):**
   - Already excluded from `/` entry (`index-mn63O_ng.js`: `259.86 kB` raw / `67.27 kB` gzip) and lazy-loaded only on course/catalog routes; optional future per-slug code splitting (`P3`) can trim individual course downloads further.
5. **Local Dev Server Notice:**
   - Keep `npx vite --host --port 5173 --strictPort` running locally and pre-warmed whenever previewing `http://localhost:5173/` cleanly, avoiding parallel `vite build` contention during first dependency optimization.
