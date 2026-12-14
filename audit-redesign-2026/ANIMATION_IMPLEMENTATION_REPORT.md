# Animation & Scroll Choreography Report

**Primary Skill Applied:** `lets-scroll` (`scrollScrubMath.ts`) + `SmoothScroll.jsx` (`lenis`)  
**Accessibility Gate:** `@media (prefers-reduced-motion: reduce)` verified in headless Edge

---

## 1. Scroll-Driven Engine Architecture

### A. Deterministic Scroll Scrub Math (`src/utils/scrollScrubMath.ts`)
Derived from `lets-scroll` scrub primitives (`scrub-engine.js`), providing pure side-effect-free timeline math:
- `clamp(value, min, max)` and `smoothstep(x)` for clean crossfade curves across stacked canvas layers.
- `lingerEase(x, linger)` monotone cubic remap slowing playback gracefully near mid-scene copy peaks while guaranteeing boundary frames `f(0)=0` and `f(1)=1`.
- `computeScrubTimeline(trackProgress, segments, fadeWidth)` mapping scroll track progress (`0..1`) onto weighted scene frames (`activeIndex`, `localProgress`, `easedTarget`, `opacity`, `isNearActive`).

### B. SSR-Safe Lab Showcase (`src/components/labs/CinematicLabShowcase.tsx`)
- Powers the 2-chapter sticky hardware lab showcase (`Data Center Core` + `Physical Cisco Rack Lab`).
- Resolved an SSR/mobile hydration mismatch by moving `useMobilePoster` detection into `useState(false)` + `useEffect` rather than branching during initial render.
- Serves optimized mobile media variants (`stillMobile`, `clipMobile`) cleanly below desktop breakpoints.

### C. Global Smooth Scroll Coordinator (`src/components/common/SmoothScroll.jsx`)
- Initializes `Lenis` (`duration: 1.2`, `smooth: true`, `smoothTouch: false` to protect native touch momentum on phones/tablets) and exposes `window.__lenis` (`src/vite-env.d.ts` typed cleanly).
- Coordinates in-page hash anchors (`#why-choose-us`, `#request-demo`, `#batches`, `#courses`, `#reviews`) with sticky header offset (`-80px` / `-70px`).
- **Reduced Motion Safeguard:** Listens to `window.matchMedia('(prefers-reduced-motion: reduce)')` on mount and via `change` listener; automatically skips `Lenis` RAF creation or tears down any active RAF + `lenis.destroy()` immediately when reduced motion is enabled. Verified live in Edge CDP with `prefers-reduced-motion: reduce` (`mqMatches: true`, `h1Visible: true`).
