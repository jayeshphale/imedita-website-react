# Document 6 — Developer Maintenance Guide

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Target Environment:** Windows 10 / 11 (PowerShell), Node.js, React `19.3.1`, Vite `8.3.5`, TypeScript

---

## Table of Contents

1. [Opening the Project & Installing Dependencies](#1-opening-the-project--installing-dependencies)
2. [Verified `package.json` Terminal Commands](#2-verified-packagejson-terminal-commands)
3. [Inspecting the Website Locally](#3-inspecting-the-website-locally)
4. [Modifying Components & CSS Safely](#4-modifying-components--css-safely)
5. [Adding a Page or Modifying Routing](#5-adding-a-page-or-modifying-routing)
6. [Verification, Lint & Build Troubleshooting](#6-verification-lint--build-troubleshooting)

---

## 1. Opening the Project & Installing Dependencies

Open PowerShell in `D:\IMEDITA_WEBSITE_REACT`:

```powershell
cd D:\IMEDITA_WEBSITE_REACT
npm ci
```
- **What `npm ci` does:** Cleanly installs exact locked package versions from `package-lock.json` into `node_modules/` without altering `package.json`. (Use `npm install <pkg>` only when intentionally adding a new package.)
- **Common Error:** `EPERM` or file lock on Windows if `npm run dev` is currently locking `node_modules`. Stop running dev servers first (`Ctrl+C`), then retry `npm ci`.

---

## 2. Verified `package.json` Terminal Commands

Every command below is verified directly against [`package.json`](file:///d:/IMEDITA_WEBSITE_REACT/package.json):

| Command | Purpose | Expected Output | Common Errors & Recovery |
|---|---|---|---|
| `npm run dev` | Starts Vite local dev server with hot reload (`vite`) | `VITE v8.3.5 ready` on `http://localhost:5173/` | Port busy: pass `-- --port 5174` or stop older Node process. |
| `npx tsc --noEmit` | Runs TypeScript static type checking across `src/` (`tsconfig.json`) | Exits with code `0` and zero diagnostic output | Type mismatch in `.ts`/`.tsx`: inspect file/line printed and fix field types. |
| `npm run lint` | Runs `oxlint` across all project files (`.oxlintrc.json`) | `Found 0 warnings and 0 errors.` | Unused import or React hook rule warning: fix cleanly before commit. |
| `npm run build` | Full 3-step production build: client bundle (`vite build`), SSR bundle (`vite build --ssr src/entry-server.tsx --outDir dist-ssr`), and 161-page SSG HTML generation (`node scripts/prerender-ssr.mjs`) | `SSG_SSR_COMPLETE: 161 pages emitted cleanly into dist/` | Missing `<div id="root"></div>`, SSR `window` access without `typeof window !== 'undefined'`, or broken import. |
| `npm run prerender` | Re-runs SSR + `prerender-ssr.mjs` (requires `dist/index.html` from `vite build` first) | Emits 161 pages into `dist/` | Run `npm run build` if `dist/index.html` is missing. |
| `npm run preview` | Serves built production `dist/` locally (`vite preview`) | Serves static SSG files locally (usually port `4173`) | Run `npm run build` first if `dist/` is stale or missing. |

---

## 3. Inspecting the Website Locally

1. Run `npm run dev` in `D:\IMEDITA_WEBSITE_REACT`.
2. Open `http://localhost:5173/` in Chrome.
3. Press `F12` (DevTools) → **Network** tab → filter `gviz` or `csv` to watch `batchFeedService.ts` fetch `Website_Export` (`HTTP 200`, `text/csv`).
4. Toggle DevTools Device Toolbar (`Ctrl+Shift+M`) and test **390px** (`iPhone 12/14`), **768px**, and **1440px** desktop widths.

---

## 4. Modifying Components & CSS Safely

- **Preserve Design Tokens:** Use variables from `src/styles/design-tokens.css` (`--color-brand-blue`, `--color-text-heading`, `--color-border-subtle`) instead of inventing random colors.
- **Keep CSS Scoped:** Component styles live in `*.module.css` (`BatchSchedule.module.css`). Never leak broad rules like `table { ... }` into `global.css`.
- **Preserve Sticky Navigation IDs:** Both `HomePage.jsx` and Course templates link directly to `#batches`. Always keep `id="batches"` on `<BatchSchedule />`.
- **SSR Compatibility Rule:** Because `scripts/prerender-ssr.mjs` executes components inside Node.js (`entry-server.tsx`), never call `window.*`, `document.*`, `fetch()`, or `setInterval` directly during module initialization or render without guarding with `typeof window !== 'undefined'` or placing it inside `useEffect` / `subscribe`.

---

## 5. Adding a Page or Modifying Routing

1. **Course Pages:** Add/update `src/data/courses/<slug>.ts` → register in `src/data/courses/index.ts` → add slug to `VALID_COURSE_SLUGS` in `src/services/batchFeedService.ts` → add `<loc>` in `public/sitemap.xml`.
2. **Info/Geo Pages:** Register path in `src/App.jsx` (both with and without trailing `/`), `src/routeRegistry.js`, `src/entry-server.tsx` (`resolveRouteSpec` SEO head/JSON-LD), and `public/sitemap.xml`.
3. **Verify SSG Count:** Run `npm run build` and verify the console finishes with `SSG_SSR_COMPLETE: <expected count> pages emitted cleanly into dist/`.

---

## 6. Verification, Lint & Build Troubleshooting

Always run checks in order before requesting deployment:

```powershell
npx tsc --noEmit
npm run lint
npm run build
```

If a check fails:
1. Read the exact filename and line number in terminal output.
2. Fix the root cause (do **not** disable ESLint/Oxlint rules or add `@ts-ignore` to hide bugs).
3. Re-run all three commands + Playwright browser checks on `npm run dev` / `npm run preview`.

