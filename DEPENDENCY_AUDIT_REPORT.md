# Dependency & Supply Chain Security Report (`DEPENDENCY_AUDIT_REPORT.md`)

**Target Manifests:** `package.json`, `package-lock.json`  
**Audit Date:** December 29, 2026  
**Scanners Used (Read-Only):** `npm audit --omit=dev`, `npm audit --json`, `npm outdated --json`  
**Modifications Made:** **0** (No packages installed, upgraded, or removed)

---

## 1. Summary Inventory (`npm audit`)

| Dependency Scope | Total Packages | Critical | High | Moderate | Low | Runtime Exposure on Vercel CDN? |
|---|---:|---:|---:|---:|---:|---|
| **Production Runtime (`npm audit --omit=dev`)** | `15` | **`0`** | **`0`** | **`0`** | **`0`** | **CLEAN (`0` CVEs in visitor JS or `/api/enquiry`)** |
| **Development & CLI Tree (`npm audit` full)** | `488` dev + `15` prod (`502` total) | `3` | `23` | `15` | `0` | Dev/CI workstation tooling only (`41` advisories total) |

---

## 2. Production Dependencies Verified Clean (`package.json`)

All `8` direct production dependencies (+ `7` transitive prod deps) report **0 known vulnerabilities**:

| Package | Installed | Latest (`npm outdated`) | Purpose | Risk Status |
|---|---|---|---|---|
| `react` | `19.3.1` | Up to date | Core UI runtime | Clean (`0` CVEs) |
| `react-dom` | `19.3.1` | Up to date | DOM & SSR hydration | Clean (`0` CVEs) |
| `react-router-dom` | `7.18.5` | `7.18.8` | Routing & SSG `StaticRouter` | Clean (`0` CVEs, patch behind) |
| `papaparse` | `5.7.2` | Up to date | CSV parser (`batchFeedService.ts`) | Clean (`0` CVEs) |
| `gsap` | `3.15.1` | Up to date | Motion choreography | Clean (`0` CVEs) |
| `lenis` | `1.3.27` | `1.3.32` | Desktop smooth scrolling | Clean (`0` CVEs, patch behind) |
| `lucide-react` | `1.63.0` | `1.96.0` | SVG icon components | Clean (`0` CVEs, minor behind) |
| `three` | `0.187.0` | `0.188.0` | Interactive hero visuals | Clean (`0` CVEs, minor behind) |

---

## 3. Vulnerable Dev & Build Dependencies Identified

### A. Direct Vulnerability — `vite 8.3.5` (Critical Dev-Server Advisory)
- **Advisory:** `GHSA-p4f5-76q4-ffq7` — *"Vite: Network-exposed development server permits remote code execution"* (`CWE-116`, affected `>=8.3.0 <8.3.7`)
- **Direct Dependency:** `"vite": "^8.3.5"` (`8.4.6` available)
- **Practical Risk:** Affects local `npm run dev` if bound to external interfaces (`vite --host`) on untrusted networks; does **not** affect static HTML/JS emitted into `dist/`.
- **Action:** Patch to `vite ^8.4.6` (with `@vitejs/plugin-react` `6.4.0`) and test `npm run build` (`161` SSG pages).

### B. Direct CLI DevDependency — `vercel 65.14.0` (Pulls 40 Transitive Dev Advisories)
- **Root Cause:** `vercel` CLI packages bundle local dev-runtime emulation frameworks (`@vercel/backends`, `@vercel/blob`, `@vercel/cervel`, `@vercel/cli-support`, `@vercel/container`, `@vercel/fun`, `@vercel/node`, `@vercel/sandbox`, etc.).
- **Critical & High Transitive Advisories Inside `vercel` Tree:**
  - **`cross-spawn` (Critical / High):** `GHSA-ghv9-86vm-4v8m`, `GHSA-m6qr-m48x-3xhh`, `GHSA-w3gc-668g-rf8f` (`CWE-78`, `CWE-88` Windows batch command/argument injection)
  - **`tar` (Critical / High):** `GHSA-23hp-3jrh-7fpw`, `GHSA-ffhw-4r4q-5cwv`, `GHSA-7c32-79xj-j3jp`, `GHSA-9239-v992-p74f` (`CWE-22`, `CWE-400`, `CWE-770`, `CWE-835` inside `@vercel/fun` & `@vercel/container`)
  - **`path-to-regexp` (High)**, **`undici` (High)**, **`ws` (High)**, **`zod` (High)**, **`js-yaml` (High)**, **`minimatch` (High)**, **`smol-toml` (High)**, **`ajv` / `glob` / `semver` (Moderate)**
- **Practical Risk:** Executed only during manual developer `npx vercel` CLI commands (`dev`/`deploy`), never imported by `src/`, `api/enquiry.js`, or `scripts/prerender-ssr.mjs`. Note from `README.md` that Vercel's deploy API rejects older CLI `44.x`, so upgrading or invoking a patched CLI (`69.x`+) requires compatibility validation before merge.

---

## 4. Supply Chain Hygiene Checks

- **Lockfile Integrity:** `package-lock.json` is committed and tracked cleanly; `npm ci` installs deterministic SHA-pinned hashes.
- **Registry Credentials:** Checked repo root and config — zero `.npmrc` tokens or private registry credentials exist.
- **Outdated Tooling Note:** `oxlint 1.90.0` (`1.99.0` latest) and `sharp 0.35.5` (`0.35.6` latest) have non-security minor updates available.
- **Do-Not-Break-Prod Rule:** Never run `npm audit fix --force` blindly (`vercel` `65 -> 69` is a major semver bump that could alter Vercel CLI flags/auth behavior). Test upgrades explicitly via `tsc`, `oxlint`, `npm run build`, and `npx --no-install vercel --version`.
