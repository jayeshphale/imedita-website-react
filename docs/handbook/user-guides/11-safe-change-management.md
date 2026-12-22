# Document 11 — Safe Change Management Procedure

**Version:** 1.0  
**Last Reviewed:** December 21, 2026

---

## Table of Contents

1. [Mandatory 10-Step Code Change Workflow](#1-mandatory-10-step-code-change-workflow)
2. [Risk Classification Matrix](#2-risk-classification-matrix)
3. [What Non-Technical Employees Must Never Attempt](#3-what-non-technical-employees-must-never-attempt)

---

## 1. Mandatory 10-Step Code Change Workflow

Before modifying any file in `D:\IMEDITA_WEBSITE_REACT`:

1. **Inspect Current Implementation:** Read the actual target file and understand how it works today.
2. **Identify Dependencies:** Search `src/` (`Select-String` / `rg`) for all components importing the file.
3. **Identify Affected Routes:** Check `src/App.jsx`, `src/routeRegistry.js`, and `public/sitemap.xml`.
4. **Create a Git Checkpoint:** Confirm clean starting state (`git status`) or create a feature branch before risky edits.
5. **Make the Smallest Required Change:** Avoid unrelated refactors or restyling working pages.
6. **Run Targeted Tests:** Verify the changed feature (e.g., `batchFeedService` unit tests or Playwright check on affected routes).
7. **Run Full Quality Gates:** Execute `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
8. **Review `git diff`:** Check every changed line to ensure zero debug logs, secrets, or unintended deletions.
9. **Verify Local Browser Behavior:** Test desktop (`1440px`) and mobile (`390px`) in Chrome via `npm run dev` / `npm run preview`.
10. **Obtain Administrator Approval Before Deployment:** Never push or run `npx --no-install vercel --prod` without explicit authorization.

---

## 2. Risk Classification Matrix

| Risk Level | Examples | Required Verification | Approval Needed |
|---|---|---|---|
| **Low Risk** | Routine Google Sheets batch updates (`Batch_Master`), editing documentation Markdown | Check `Website_Export` tab & click `Refresh Schedule` on site | Staff SOP (No deploy) |
| **Medium Risk** | Updating text copy/FAQs inside one `src/data/courses/*.ts` or CSS Module styling in one page | `tsc`, `oxlint`, visual check at `1440px` & `390px` | Developer + Peer/Admin review |
| **High Risk** | Editing `BatchSchedule.tsx`, `CourseDetailTemplate.tsx`, `GeoLandingTemplate.tsx`, `MainLayout.jsx`, `App.jsx` | Full unit + Playwright multi-route check + `npm run build` (161 SSG pages) | Senior Dev + Admin deploy approval |
| **Production-Critical** | Editing `batchFeedService.ts`, `vercel.json` CSP/redirects, `api/enquiry.js`, `entry-server.tsx`, `vite.config.js` | Full E2E suite, CORS/CSP verification, Preview deploy test BEFORE Prod | Explicit Administrator Approval |

---

## 3. What Non-Technical Employees Must Never Attempt

- Do **NOT** open or edit `.ts`, `.tsx`, `.jsx`, `.css`, `.json`, or `.mjs` files in `src/` or root configs.
- Do **NOT** rename column headers in `Website_Export!A1:W1` or delete formula columns (`C`, `AD`, `AP`) in `Batch_Master`.
- Do **NOT** publish `Batch_Master`, `Legacy_Review`, or `Dashboard` publicly (publish **only** `Website_Export`).
- Do **NOT** run `git push`, `vercel --prod`, or modify Vercel Environment Variables without technical administrator review.

