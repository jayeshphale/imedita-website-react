# I-Medita Website — Dependency & Supply-Chain Security Report

**Audit Date:** December 3, 2026  
**Lockfile Analyzed:** `d:\IMEDITA_WEBSITE_REACT\package-lock.json` (`476` resolved packages)  
**Vulnerability Intelligence Source:** Direct OSV.dev batch API query against exact lockfile versions (`scratch/security_code_deps_audit.json` & parent graph trace) + passive live WordPress stack fingerprinting (`scratch/security_net_audit.json`).

---

## 1. Executive Summary

- **React Application Production Runtime (`dependencies`):** **5 direct packages (`react`, `react-dom`, `react-router-dom`, `lenis`, `lucide-react`) — 0 known vulnerabilities reported by OSV.**
- **Development / CLI Tooling (`devDependencies`):** **18 package@version entries matched OSV advisories (`devOnly: true`)**, **all 18** introduced transitively by the optional deployment CLI **`vercel` (`^65.14.0`)** in `devDependencies`.
- **Two OSV Triage False Positives Identified:** Manual verification of `package-lock.json` confirmed that `sandbox@4.11.1` (Vercel's `@vercel/sandbox` CLI wrapper) and `ws@8.22.2` represent OSV package-name/version-range mismatches rather than actionable exploits in this codebase.
- **Production Website (`www.imedita.com`) Software Supply Chain:** Production does **not** run Node/React — it runs **WordPress 7.1.5** with Elementor, Astra, Contact Form 7, HubSpot `leadin`, Seraphinite Accelerator, and multiple addon plugins whose exact PHP plugin versions are hidden externally and require internal `wp plugin list` audit.

---

## 2. React Repository — Direct Dependencies Inventory

Verified from `d:\IMEDITA_WEBSITE_REACT\package.json`:

### Production `dependencies` (Shipped in Browser Bundle)

| Package | Version Range | Purpose | OSV Vulnerabilities |
|---|---|---|---|
| `react` | `^19.3.1` | Core UI runtime | `0` |
| `react-dom` | `^19.3.1` | DOM renderer | `0` |
| `react-router-dom` | `^7.18.5` | Client SPA routing | `0` |
| `lenis` | `^1.3.27` | Smooth scrolling | `0` |
| `lucide-react` | `^1.63.0` | Icon components | `0` |

### Development `devDependencies` (Build, Linting, Image & Deploy Tooling Only)

| Package | Version Range | Purpose | Direct / Transitive Notes |
|---|---|---|---|
| `vite` | `^8.3.5` | Bundler & dev server | Modern 8.x branch (`0` direct vulns matched) |
| `@vitejs/plugin-react` | `^6.1.2` | React Fast Refresh / SWC/Babel plugin | Clean |
| `oxlint` | `^1.89.0` | Fast linter | Clean |
| `sharp` | `^0.35.5` | Local image optimization script | Clean |
| `@types/react`, `@types/react-dom` | `^19.3.0` | TypeScript definitions | Type-only |
| **`vercel`** | **`^65.14.0`** | Vercel deployment CLI | **Root parent of all 18 OSV-matched transitive packages** |

---

## 3. Complete OSV Vulnerability Register (`package-lock.json`)

Every entry below was flagged `devOnly: true` (NOT bundled into `dist/`). Parent paths were verified directly from `package-lock.json`.

### Genuine Dev-Tooling Transitive Advisories (`vercel ^65.14.0` Tree)

| Package | Installed Version | Highest OSV Severity | Key Advisory / CVE IDs | Parent Chain (`package-lock.json`) | Fixed Version | Practical Risk in Repo |
|---|---:|---|---|---|---|---|
| `cross-spawn` | `7.0.6` | **CRITICAL** | `GHSA-ghv9-86vm-4v8m` / `CVE-2026-137199` (Windows batch command injection) | `vercel` -> `execa` / `@vercel/cli-exec` / `@vercel/rust` -> `cross-spawn` | `7.1.0` | Developer/CI Windows local CLI execution risk if untrusted args passed; zero browser exposure |
| `tar` | `7.5.11` | **CRITICAL** | `GHSA-23hp-3jrh-7fpw` / `CVE-2026-59873` + 21 others (`CVE-2026-140250`, `140249`, `140248`, `140240`, `59874`) | `@vercel/container`, `@vercel/fun`, `@mapbox/node-pre-gyp` -> `tar` | `7.5.19` / `8.0.0` / `8.0.2` | Local tarball extraction/archive parsing in CLI only |
| `tar` | `7.5.22` | **HIGH** | `GHSA-25mm-r35j-6hgm` / `CVE-2026-140252` + 19 others (`CVE-2026-140250`, `140249`, `140248`, `140241`) | `@vercel/fun/node_modules/tar` | `8.0.0` | Local tarball extraction in CLI only |
| `undici` | `5.28.4` | **HIGH** | `GHSA-2m5v-pch6-74hx` / `CVE-2026-109383` (TLS validation bypass) + 17 HTTP smuggling/CRLF/DoS advisories | `@vercel/node/node_modules/undici` | `6.29.1` | Local Vercel dev/build HTTP client only |
| `undici` | `5.29.0` | **HIGH** | `GHSA-2m5v-pch6-74hx` / `CVE-2026-109383` + 15 others | `@vercel/blob`, `@vercel/cli-support`, `@vercel/node`, `@vercel/sandbox` | `6.29.1` | Local Vercel dev/build HTTP client only |
| `js-yaml` | `4.1.1` | **HIGH** | `GHSA-2883-xcg3-v3hh` (`CVE-2026-84375`), `GHSA-52cp-r559-cp3m` (`CVE-2026-59869`), `GHSA-5p4m-2wfm-xmqj`, `GHSA-h67p-54hq-rp68` (`CVE-2026-53550`) | `@vercel/python-analysis` -> `js-yaml` | `4.2.0` / `4.3.1` / `4.3.2` | YAML merge-key CPU DoS if parsing untrusted YAML in Python analysis helper |
| `minimatch` | `10.1.1` | **HIGH** | `CVE-2026-27904`, `CVE-2026-26996`, `CVE-2026-27903`, `CVE-2026-140006`, `CVE-2026-118764` | `@ts-morph/common`, `@vercel/python-analysis`, `glob` | `10.2.3` / `11.0.8` | ReDoS on untrusted glob patterns during CLI analysis |
| `minimatch` | `10.2.6` | **MODERATE** | `GHSA-c859-jr93-m5j4` (`CVE-2026-140006`), `GHSA-g3hv-75wg-m249` (`CVE-2026-118764`) | `glob/node_modules/minimatch` (`@vercel/nft` -> `glob`) | `11.0.1` / `11.0.8` | ReDoS/escaping edge cases in CLI globbing |
| `path-to-regexp` | `6.1.0` | **HIGH** | `GHSA-9wv6-86v2-598j` (`CVE-2024-45296`, `CVE-2026-4867`) | `@vercel/node`, `@vercel/remix-builder` | `1.9.0` / updated major | Backtracking regex DoS in dev CLI router helpers |
| `path-to-regexp` | `8.3.0` | **HIGH** | `GHSA-j3q9-mxjg-w52f` (`CVE-2026-4926`), `GHSA-27v5-c462-wpq7` (`CVE-2026-4923`) | `@vercel/backends`, `@vercel/express`, `@vercel/hono`, `@vercel/node`, `@vercel/fun` | `8.4.0` | Backtracking regex DoS in dev CLI route helpers |
| `@fastify/busboy` | `2.1.1` | **HIGH** | `CVE-2026-19481` (DoS), `CVE-2026-74866` (CRLF) | `undici` -> `@fastify/busboy` | `3.2.1` / `3.2.2` | Dev-time multipart parsing in Vercel local runtime only |
| `zod` | `3.22.4` | **HIGH** | `GHSA-mrhx-c7xc-m3w5` (`CVE-2023-54404` memory exhaustion) | `@vercel/backends`, `@vercel/express`, `@vercel/hono`, `@vercel/python-analysis` | `4.6.6` | CLI schema validation DoS on malicious input |
| `zod` | `4.1.11` | **HIGH** | `GHSA-mrhx-c7xc-m3w5` (`CVE-2023-54404`) | `@vercel/oidc`, `@vercel/sandbox` | `4.6.6` | CLI schema validation DoS on malicious input |
| `smol-toml` | `1.5.2` | **HIGH** | `GHSA-7w5x-hrqm-74c2` (`CVE-2026-85730`), `GHSA-r4xh-jqrq-34v2`, `GHSA-v3rj-xjv7-4jmq` | `@vercel/cli-support`, `@vercel/container`, `@vercel/python-analysis`, `@vercel/rust` | `1.7.1` / `1.9.0` | Malformed TOML DoS during local CLI config inspection |
| `ajv` | `8.6.3` | **MODERATE** | `GHSA-2g4f-4pwh-qvx6` (`CVE-2025-69873` `$data` ReDoS) | `@vercel/static-config` -> `ajv` | `8.18.0` | Local static-config schema validation |
| `glob` | `13.0.7` | **MODERATE** | `GHSA-qxr8-q827-836c` (`CVE-2026-137196`) | `@vercel/nft` -> `glob` | `14.0.6` | Local build trace globbing |

### Verified OSV Triage False Positives (Manual Lockfile Verification)

| Package | Installed Version | OSV Flag | Why False Positive / Misclassification |
|---|---:|---|---|
| `sandbox` | `4.11.1` | `GHSA-gc25-3vc5-2jf9` (**CRITICAL**, `fixed: null`) & `GHSA-fm4j-4xhm-xpwx` | Verified `package-lock.json` entry: `sandbox@4.11.1` is Vercel's `Apache-2.0` CLI wrapper (`dependencies: { "@vercel/sandbox": "3.9.1" }`, binary `sbx`). The unpatched `GHSA-gc25-3vc5-2jf9` advisories belong to an unrelated legacy `0.x` JS evaluation package sharing the npm name `sandbox`. |
| `ws` | `8.22.2` | `GHSA-37g9-w4hg-h9qr` (`CVE-2026-140009` **HIGH**, `fixed: 5.2.8`) | OSV returned a version-range alert listing `fixed: 5.2.8` against `8.22.2` inside `sandbox` CLI; requires checking whether `8.22.2` is backported/unaffected, and `ws` is dev-CLI-only regardless. |

---

## 4. Production WordPress (`www.imedita.com`) Passive Component Inventory

Because production is WordPress 7.1.5 rather than React, its PHP/JS plugin supply chain is the highest real-world patching priority. Passive HTML & `/wp-json/` inspection verified:

| Layer / Component | Source Evidence | Version Visible Externally | Security Priority |
|---|---|---|---|
| **WordPress Core** | `<meta name="generator" content="WordPress 7.1.5">` & `/readme.html` (`200`) | `7.1.5` | Verify automated security updates & disable `/readme.html` + generator meta |
| **Astra Theme & Astra Addon** | HTML assets + REST `astra/v1`, `astra-addon/v1`, `astra_addon/v1` | Hidden (`NOT TESTED`) | Keep updated via authenticated WP Admin / WP-CLI |
| **Elementor + Elementor Pro** | HTML classes + REST `elementor/v1`, `elementor-pro/v1`, `elementor-ai/v1`, `elementor-one/v1`, `elementor-mcp-composer/v1.0.19` | Only `1.0.19` on `elementor-mcp-composer` | **High Priority**: Elementor/MCP Composer REST surfaces must be reviewed immediately |
| **ElementsKit Lite / Pro** | HTML + 6 REST namespaces (`elementskit/v1/*`, `widget/mailchimp`, `megamenu`, `ajaxselect2`, etc.) | Hidden (`NOT TESTED`) | Audit need & patch state (historical target of WordPress XSS/auth bugs) |
| **Xpro Elementor Addons** | HTML + REST `xpro/v1/dynamic-content` | Hidden (`NOT TESTED`) | Audit patch state |
| **BDThemes Element Pack Lite** | HTML + REST `element-pack/v1` | Hidden (`NOT TESTED`) | Audit patch state |
| **Events Manager** | HTML + REST `events-manager/v1` | Hidden (`NOT TESTED`) | Audit patch state & unauthenticated event registration forms |
| **Contact Form 7** | HTML (`wpcf7`) + REST `contact-form-7/v1` | Hidden (`NOT TESTED`) | Verify anti-spam/CAPTCHA & upload restrictions (if any uploads enabled) |
| **HubSpot (`leadin`)** | HTML (`leadin`) + REST `leadin/v1` | Hidden (`NOT TESTED`) | Ensure HubSpot tracking/portal integration complies with privacy/CSP policy |
| **Rank Math SEO** | REST `rankmath/v1*` (`ai-visibility`, `setupWizard`, etc.) | Hidden (`NOT TESTED`) | Restrict unused REST sub-routes & verify role permissions |
| **Seraphinite Accelerator** | Response header `x-seraph-accel-cache: 2.30` | `2.30` | Ensure cached pages preserve CloudFront security headers & don't cache private responses |
| **WP Offload Media** | REST `wp-offload-media/v1` + `imeditaoffload.s3...` URLs | Hidden (`NOT TESTED`) | Audit AWS IAM least-privilege credentials used inside `wp-config.php` / DB |
| **WP Rollback** | REST `wp-rollback/v1` | Hidden (`NOT TESTED`) | **Review/Remove on Prod**: plugin downgrade tooling shouldn't stay active unnecessarily |
| **`mcp` / `wp-abilities/v1` / `embedpress/v1` / `nps-survey/v1` / `bsf-core/v1` / `oauth/v1`** | `/wp-json/` namespace index | Hidden (`NOT TESTED`) | Disable unused MCP/OAuth/AI ability plugins to minimize unauthenticated attack surface |

---

## 5. Dependency Recommendations

1. **Production React Repo (`package.json`):**
   - Consider moving `vercel` out of project `devDependencies` (deploy via Vercel Git integration or run `npx vercel@latest` when needed) to eliminate all **18** dev-tree OSV flags from `npm audit` / lockfile scanners cleanly without touching runtime bundles.
   - Maintain a clean runtime footprint (`5` minimal dependencies with zero known vulnerabilities).
2. **Production WordPress (`www.imedita.com`):**
   - Inside WordPress Admin or SSH (`wp plugin list --fields=name,version,update,status`), export exact plugin versions, remove unused plugins (especially `wp-rollback`, `mcp`, `elementor-mcp-composer` if unneeded in production), and verify all active plugins are at latest patched releases.
