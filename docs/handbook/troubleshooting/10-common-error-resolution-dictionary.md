# Document 10 — Common Error Resolution Dictionary

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Safety Notice:** Never delete source folders (`src/`) or run destructive Git commands (`git reset --hard`, `git push --force`) as a first-line troubleshooting step.

---

| Error Example | Meaning & Cause | Step-by-Step Fix | Verify Resolution |
|---|---|---|---|
| `npm ERR! EPERM: operation not permitted` | Another Node/Vite process is locking files in `node_modules/` on Windows. | Stop running Vite (`Ctrl+C`), close extra terminals, re-run `npm ci`. | `npm ci` finishes with exit code `0`. |
| `node: command not found` / Wrong Node version | Node.js not installed or old version incompatible with Vite 8 (`vite` `8.3.5`). | Install LTS Node.js (`v20+` / `v24`), reopen PowerShell, check `node -v`. | `node -v` prints valid version. |
| `Cannot find module 'papaparse'` / `Failed to resolve import` | `node_modules` incomplete or wrong relative import path. | Run `npm ci` cleanly; verify exact relative path & filename casing. | `npx tsc --noEmit` exits `0`. |
| `TS2307 / TS2339: Property '...' does not exist on type 'LiveBatchRecord'` | TypeScript type error after editing `batchFeedService.ts` or component props. | Align component prop names with exported interfaces in `src/services/batchFeedService.ts` or `src/types/*.ts`. | `npx tsc --noEmit` exits `0`. |
| `react(set-state-in-effect)` (`oxlint`) | Calling `setState` synchronously inside `useEffect`. | Use `useSyncExternalStore` or initialize state cleanly instead of cascading `setState` in effects. | `npm run lint` shows `0 warnings and 0 errors`. |
| `Something went wrong loading this page` (`AppErrorBoundary`) | Runtime JS exception inside a route component. | Open DevTools Console (`F12`), read stack trace, fix offending component/null check. | Reload route cleanly with zero console errors. |
| `Error: Pristine <div id="root"></div> placeholder missing` (`prerender-ssr.mjs`) | `index.html` modified or `vite build` did not run before `prerender`. | Restore `<div id="root"></div>` in `index.html` and run full `npm run build`. | `SSG_SSR_COMPLETE: 161 pages emitted`. |
| `ReferenceError: window is not defined` during `npm run build` | Browser-only global (`window`/`document`) called outside `useEffect` or `typeof window !== 'undefined'` guard during SSR. | Wrap browser checks in `if (typeof window === 'undefined') return ...;` or move into `useEffect`. | `npm run build` completes all 161 routes. |
| `Batch feed URL returned an HTML document instead of CSV data` | URL points to SharePoint/Google login page or `/edit` URL instead of CSV export. | Verify `VITE_BATCH_FEED_URL` uses Google Sheets `gviz/tq?tqx=out:csv&sheet=Website_Export` or published `/pub?...output=csv`. | Open URL in Incognito: downloads raw CSV. |
| `Batch CSV feed is missing required Website_Export headers` | Sheet tab headers (`A1:W1`) were renamed or wrong tab GID selected. | Restore exact `Website_Export!A1:W1` headers (`batch_id`, `course_slug`, etc.). | `#batches` loads without error banner. |
| `blocked by CORS policy: No 'Access-Control-Allow-Origin'` | Google Sheet is set to Restricted OR `/pub?output=csv` wasn't published to web. | Enable "Anyone with link can view" (for `gviz`) or File → Share → Publish to web (`Website_Export` → CSV). | Incognito browser `fetch()` returns HTTP `200`. |
| `Refused to connect ... violates Content Security Policy directive: "connect-src..."` | `vercel.json` CSP `connect-src` does not allow CSV domain. | Ensure `https://docs.google.com https://*.googleusercontent.com` are inside `vercel.json` `connect-src` and deploy with approval. | DevTools Console shows 0 CSP errors. |
| `Your Vercel CLI version is outdated. This endpoint requires version 47.2.2 or later` | Calling old global `vercel` (`44.x`) instead of repo-pinned CLI (`65.14.0`). | Use `npx --no-install vercel --prod --yes` inside `D:\IMEDITA_WEBSITE_REACT` (only when deploy is approved). | CLI runs `Vercel CLI 65.14.0`. |
| `CONFLICT (content): Merge conflict in ...` (`git`) | Remote `main` has commits not in local branch. | Inspect conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) in editor, keep intended code, run `tsc` + `lint` + `build` before committing merge. **Never** force-push `main`. | Clean `git status` and green `npm run build`. |

