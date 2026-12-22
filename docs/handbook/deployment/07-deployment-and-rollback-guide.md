# Document 7 — Deployment and Rollback Guide

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Git Remote:** `https://github.com/jayeshphale/imedita-website-react.git` (`main`)  
**Vercel Project:** `imedita-website-react` (`https://imedita-website-react.vercel.app/`)

---

## Table of Contents

1. [Two Types of Updates (Do You Even Need a Deployment?)](#1-two-types-of-updates)
2. [Deployment Pipeline Diagram](#2-deployment-pipeline-diagram)
3. [Git Workflow (Commit & Push — Requires Approval)](#3-git-workflow)
4. [Vercel Preview vs Production Deployment](#4-vercel-preview-vs-production-deployment)
5. [Post-Deployment Verification Checklist](#5-post-deployment-verification-checklist)
6. [Emergency Rollback Procedure](#6-emergency-rollback-procedure)

---

## 1. Two Types of Updates

| Change Type | Examples | Requires Build / Deploy? | Who Handles It? |
|---|---|---|---|
| **Batch & Schedule Data Updates** | Adding dates, changing timings, marking `Sold Out`, hiding/cancelling a batch in Google Sheets | **NO — 0 deploys required** | Operations Staff / Technical Admin |
| **Website Code, Route, or Security Updates** | Editing React components, `vercel.json` CSP headers, CSS, SEO meta, or adding a new course page | **YES** (`npm run build` + Git + Vercel deploy) | Developer + Admin Approval |

---

## 2. Deployment Pipeline Diagram

![I-Medita Deployment & Rollback Flow](../assets/diagrams/04-deployment-pipeline.png)

---

## 3. Git Workflow

> **Administrator Approval Gate:** Never run `git push` or `vercel --prod` automatically during routine inspection or documentation tasks. Always obtain explicit administrator/owner approval first.

1. Inspect changes cleanly before committing:
   ```powershell
   cd D:\IMEDITA_WEBSITE_REACT
   git status --short
   git diff --stat
   ```
   Confirm **zero `.env*` secrets or temporary `scratch/` files** are staged.
2. Stage and commit using Conventional Commits:
   ```powershell
   git add <verified files>
   git commit -m "feat(scope): clear description of change"
   ```
3. *(After approval)* Push to GitHub `main`:
   ```powershell
   git push origin main
   ```

---

## 4. Vercel Preview vs Production Deployment

> **Windows CLI Note:** Global `vercel` `44.x` fails uploads on newer Vercel API endpoints. Always invoke the project-pinned CLI via `npx --no-install vercel` (uses `vercel` `65.14.0` from `package.json`).

### Step A — Create a Safe Preview Deployment (Does Not Affect Live Users)
```powershell
npx --no-install vercel
```
Inspect the generated `*.vercel.app` preview URL in Chrome across Homepage (`/`), `/courses/ccna-training/`, DevTools Console, and Network tabs.

### Step B — Promote to Production *(Administrator Approval Required)*
```powershell
npx --no-install vercel --prod --yes
```
Verify Vercel reports `readyState: READY` and aliases `https://imedita-website-react.vercel.app`.

---

## 5. Post-Deployment Verification Checklist

Immediately after a production deployment:
1. Open `https://imedita-website-react.vercel.app/` in an Incognito browser window.
2. Open DevTools (`F12`) → **Network** & **Console**:
   - Confirm HTTP `200` on `/` and `/courses/ccna-training/`.
   - Inspect response header `Content-Security-Policy`: confirm `https://docs.google.com` is present under `connect-src`.
   - Confirm `gviz/tq?tqx=out:csv&sheet=Website_Export` (or `VITE_BATCH_FEED_URL`) returns `HTTP 200` (`text/csv`) with **0 CORS/CSP console errors**.
3. Test mobile responsiveness at `390px`.

---

## 6. Emergency Rollback Procedure

If a production deployment introduces a visual regression, JavaScript crash, or CSP block:

### Option A — Vercel Dashboard Instant Rollback *(Recommended — Sub-10 Seconds)*
1. Log into Vercel → project **`imedita-website-react`** → **Deployments**.
2. Locate the previous known-good production deployment (marked `Production` in history).
3. Click the **`...` menu → Instant Rollback** (or **Promote to Production**).
4. Live traffic at `https://imedita-website-react.vercel.app/` switches back immediately with zero rebuild wait.

### Option B — CLI Promotion / Safe Git Revert *(Developer + Admin)*
- Re-alias a prior deployment URL via Vercel CLI (`npx --no-install vercel promote <previous-deployment-url>`), **OR** revert cleanly in Git without rewriting history:
  ```powershell
  git revert <bad-commit-sha>
  git push origin main
  npx --no-install vercel --prod --yes
  ```
- **Never** run `git reset --hard` or `git push --force` on `main`.

