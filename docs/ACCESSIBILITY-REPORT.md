# I-Medita WCAG 2.2 AA Accessibility Remediation Report (`/docs/ACCESSIBILITY-REPORT.md`)

**Date:** 2026-12-14  
**Standard Targeted:** WCAG 2.2 Level AA  

---

## 1. Landmarks & Document Structure Fixes

- **Sole Primary `<main>` Landmark Enforced:** Resolved WCAG 1.3.1 / 2.4.1 landmark violation caused by nested `<main>` tags inside `MainLayout.jsx`.
  - Audited and converted inner wrapper elements from `<main>` -> semantic `<div>` (or `role="region"` where interactive live regions apply) across:
    - `src/pages/AboutPage.jsx`
    - `src/pages/BlogIndexPage.tsx`
    - `src/pages/AWSCertificationCostBlog.jsx`
    - `src/pages/CCNACoursePage.jsx`
    - `src/pages/TrainerProfilePage.jsx`
    - `src/components/courses/CourseDetailTemplate.tsx`
    - `src/components/landing-pages/GeoLandingTemplate.tsx`
    - `src/components/blog-system/BlogPostTemplate.tsx`
    - `src/components/info-pages/InfoPageTemplate.tsx`
    - `src/components/faq/CCNAFaqSection.jsx` (`role="region" aria-label="Selected FAQ answer" aria-live="polite"`)
- **Added Skip-to-Content Keyboard Navigation (`src/components/layout/MainLayout.jsx`, `src/styles/global.css`):**
  - Added `<a href="#main-viewport-content" className="skip-to-content">Skip to main content</a>` as first focusable element inside `.app-root` paired with `tabIndex={-1}` on `<main id="main-viewport-content">`.
- **Smooth Anchor Clearance:** Set `scroll-padding-top: 84px` on `html` in `global.css` so sticky navigation never obscures scrolled anchor headings or focused elements.

---

## 2. Color Contrast & Token Improvements

- **WhatsApp Action Badges (`navbar.css`, `VoucherPostTemplate.tsx`):**
  - Upgraded `.top-nav-mobile-wa-btn` background from `#25D366` (`1.94:1` failure against `#FFFFFF` text) -> `#047857` (`5.48:1` AA pass against `#FFFFFF`).
  - Upgraded mobile sticky WhatsApp button in `VoucherPostTemplate.tsx` from `#16a34a` (`3.30:1`) -> `#047857` (`5.48:1`).
- **Muted Text & Subtle Link Tokens (`design-tokens.css`):**
  - Strengthened `--color-text-muted` (`#64748b` -> `#475569`, giving `7.5:1` contrast against `#ffffff`), `--color-text-body` (`#475569` -> `#334155`), and `--color-brand-emerald` (`#059669` -> `#047857`).
- **Removed Low-Contrast Gradient-Clipped Text (`global.css` + 16 CSS modules):**
  - Eliminated `-webkit-text-fill-color: transparent` across 25 rules, restoring crisp solid token colors across light and dark surfaces.

---

## 3. Keyboard Navigation, Focus Visibility & Reduced Motion

- **Dropdown Menus (`MainNavbar.jsx`):**
  - Added `aria-label="Primary navigation"` to `<nav>`.
  - Added `aria-expanded` & `aria-haspopup="true"` on Live Training, Vouchers, and International triggers.
  - Added global `Escape` key handler to close any open mega menu or mobile drawer cleanly.
- **Top Strip Focus Rings (`navbar.css`):** Added explicit white focus rings (`2px solid #FFFFFF`) on `.top-nav-contact-link`, `.top-social-btn`, and `.top-nav-mobile-wa-btn` against `#0B63E5` blue background.
- **Strict Reduced Motion Compliance (`hero.css`, `useCountUp.js`, `RevealOnScroll.jsx`, `SmoothScroll.jsx`):**
  - Fixed `hero.css` `@media (prefers-reduced-motion: reduce)` gap so `.hero-radial-glow`, `.hero-orbit-inner`, `.hero-orbit-outer`, `.hero-content-col`, `.ambientCircle`, and curve animations stop cleanly (`animation: none !important`).
  - Refactored `useCountUp.js` and `RevealOnScroll.jsx` to initialize state immediately at final target/visible value when reduced motion is enabled — zero layout delay and zero synchronous `setState` effect cascades.

---

## 4. Verification Status

Runtime verification across 6 viewports (`1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`), zero nested `<main>` assertions, keyboard Tab/Escape traversal, and automated axe/DOM checks are recorded in `/docs/TESTING-REPORT.md`.
