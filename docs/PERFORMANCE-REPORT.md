# Performance Report (`docs/PERFORMANCE-REPORT.md`)

## 1. Asset & Media Optimization
- Removed **14** redundant large `.png` source images from `public/assets/`, saving **7,626,298 bytes (7.63 MB)** in static payload overhead while switching hero badges and voucher visuals to compressed `.webp` assets (`exam-vouchers-team.webp` at `29.08 kB`, `certified-badge.webp` at `146.5 kB`, trainer portraits at `41.93 kB–57.05 kB`).
- Switched header/footer logos to local static `imedita-logo.png` (`3.88 kB`) and `i-medita-logo-white.png` (`33.06 kB`) with explicit dimensions, eliminating broken external S3 dependencies in layout landmarks.
- Unified course catalog thumbnails to crisp 16:9 SVG blueprint diagrams (`3–6 kB` each) instead of oversized raster PNGs.

## 2. Code Splitting, SSR Hydration & Route Preloading
- Implemented route-aware client chunk preloading via `src/routeRegistry.js` (`preloadRouteForPath`) before initial `createRoot().render()` in `src/main.jsx`, including asynchronous `BlogPostPage` article payloads and `VoucherPage` payloads.
- Eliminated the SSR-to-client `<PageFallback />` flash across all 160 canonical routes: Playwright verified `h1: 1` immediately upon initial load on every route without breaking Vite chunk splitting (`CoursePage`, `CourseCategoryPage`, `GeoLandingPage`, `BlogPostPage`, `VoucherPage`, `InfoPage`, etc. remain separate lazy chunks).
- Fixed `.revealSection` and `.staggerCard` in `src/components/categories/CategoryPage.module.css` so primary category headings and course cards never stall at `opacity: 0` before IntersectionObserver triggers.

## 3. Production Build Footprint (`vite build`)
Observed client bundle outputs from final `npm run build` run:
- `dist/index.html`: `2.49 kB` (gzip `1.07 kB`)
- Core shared stylesheet `dist/assets/index-*.css`: `160.68 kB` (gzip `30.59 kB`)
- Total client + SSR build + 161-route SSG prerender time: `59.72s` (`48.49s` SSR emit earlier baseline, `3.98s` SSR bundle compile).

## 4. Measured Local Loopback Load Timings (Chromium Headless, 1440×900)
Captured during final `pw_all_routes.mjs` execution against `http://127.0.0.1:4178` (`dist/` static build):

| Route | DOMContentLoaded (ms) | Full Load (ms) | First Contentful Paint (ms) |
|---|---:|---:|---:|
| `/` (Homepage) | 1,198 | 3,911 | 1,252 |
| `/courses/ccna-training/` | 588 | 622 | 376 |
| `/blog/` | 346 | 359 | 344 |
| `/frequently-asked-questions/` | 281 | 332 | 256 |

> **Scope Note:** Timings above were measured against the local Node HTTP static server (`127.0.0.1:4178`) over headless Chromium rather than a remote CDN/Lighthouse production run. Production Core Web Vitals (`LCP`, `INP`, `CLS` from real user Chrome UX Report / PageSpeed Insights) must be verified after deployment to Vercel/production CDN.
