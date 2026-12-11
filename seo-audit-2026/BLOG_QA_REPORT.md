# I-Medita Blog Section — Complete Automated & Visual QA Report

**QA Execution Date:** 2026-12-11  
**Test Harness:** `scratch/qa_41_blogs_all_viewports.cjs` against production `vite preview` build via Headless Chrome CDP  
**Scope:** `/blog/` Hub + All **41** Blog Routes × **14 Viewports** (`320` to `1920` px) = **574 viewport checks**, plus invalid-slug 404 test.

---

## 1. Release Gate Verification Summary

| Verification Gate | Expected | Observed Result | Status |
|---|---|---|---|
| **`oxlint` Static Analysis (19 files)** | 0 errors | `0 errors` (`29` pre-existing unused-import / effect warnings across legacy files) | PASS (0 errors) |
| **Production Build (`npm run build`)** | Clean Vite production bundle | `✓ built` cleanly (`2301 modules`) | PASS |
| **Blog Hub (`/blog/`)** | 1 H1, canonical `/blog/`, 41 guide links | `{"title":"I-Medita Technical Blog: Networking, Cybersecurity & Cloud Guides","h1Count":1,"cards":48,"canonical":"https://www.imedita.com/blog/"}` | PASS |
| **Unknown Blog Slug 404 Check** | Explicit 404 UI + `noindex, nofollow` | `{"h1":"We couldn't find that blog article","robots":"noindex, nofollow","pathname":"/blog/non-existent-slug-qa-test/"}` | PASS |
| **Single Semantic H1 Across 41 Routes** | `H1 = 1` on 41 / 41 routes | `41 / 41 H1=1` | PASS |
| **Editorial Content Retention** | `>= 100%` across all 41 routes | `0` routes below 100% | PASS |
| **Horizontal Overflow Across 574 Renders** | `scrollWidth <= innerWidth` everywhere | `viewportFailures: 0 / 41` | PASS |
| **Broken Images (`naturalWidth === 0`)** | 0 broken images | `brokenImgs total: 0` | PASS |
| **Reading Progress Bar Present** | Rendered on all 41 routes | Missing: `0 / 41` | PASS |
| **Trainer Profile & Eco Links** | Present on all 41 routes | Zero trainer links: `0`, Zero eco links: `0` | PASS |
| **Runtime JS Console Exceptions** | 0 uncaught errors | `consoleErrors: 0` | PASS |

---

## 2. Per-Article QA Matrix (All 41 Migrated Blog Routes)

| # | Route | H1 | Canonical | WP Words | React Words (%) | Tables | Brk Img | Brk TOC | Progress Bar | Trainer / Eco Links | Responsive (14 VPs) |
|---:|---|---:|---|---:|---:|---|---:|---:|---|---|---|
| 1 | `/blog/aws-certification-cost/` | 1 | PASS | 1381 | 4958 (359%) | 4/1 | 0 | 0 | YES | 4 / 3 | PASS (0/14) |
| 2 | `/blog/palo-alto-certification-cost/` | 1 | PASS | 966 | 1348 (139.5%) | 1/1 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 3 | `/blog/f5-certification-cost/` | 1 | PASS | 1150 | 1513 (131.6%) | 1/1 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 4 | `/blog/cisco-certification-cost/` | 1 | PASS | 1652 | 1796 (108.7%) | 1/1 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 5 | `/blog/ccie-lab-exam-locations-and-centers/` | 1 | PASS | 602 | 988 (164.1%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 6 | `/blog/cisco-ccnp-encor-350-401-certification/` | 1 | PASS | 1057 | 1395 (132%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 7 | `/blog/ccie-verification-tool-how-to-verify-ccie-number/` | 1 | PASS | 428 | 797 (186.2%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 8 | `/blog/top-network-security-certifications/` | 1 | PASS | 2192 | 2380 (108.6%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 9 | `/blog/ccie-lab-booking-process-step-by-step-guide/` | 1 | PASS | 1122 | 1425 (127%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 10 | `/blog/fortinet-certification-cost/` | 1 | PASS | 1277 | 1700 (133.1%) | 3/3 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 11 | `/blog/cisco-certification-verification/` | 1 | PASS | 874 | 1256 (143.7%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 12 | `/blog/cyber-security-interview-questions/` | 1 | PASS | 3045 | 3148 (103.4%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 13 | `/blog/network-engineer-interview-questions/` | 1 | PASS | 2164 | 2301 (106.3%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 14 | `/blog/ethical-hacking-interview-questions/` | 1 | PASS | 1817 | 2020 (111.2%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 15 | `/blog/top-ccnp-interview-questions-guide/` | 1 | PASS | 1480 | 1692 (114.3%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 16 | `/blog/routing-interview-questions/` | 1 | PASS | 1526 | 1697 (111.2%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 17 | `/blog/dhcp-interview-questions/` | 1 | PASS | 1218 | 1446 (118.7%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 18 | `/blog/top-ccna-interview-questions/` | 1 | PASS | 1856 | 2013 (108.5%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 19 | `/blog/vpn-interview-questions/` | 1 | PASS | 1208 | 1466 (121.4%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 20 | `/blog/checkpoint-interview-questions/` | 1 | PASS | 1802 | 1958 (108.7%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 21 | `/blog/eigrp-interview-questions/` | 1 | PASS | 997 | 1255 (125.9%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 22 | `/blog/top-bgp-interview-questions/` | 1 | PASS | 689 | 976 (141.7%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 23 | `/blog/100-top-mpls-interview-questions-and-answers/` | 1 | PASS | 1124 | 1384 (123.1%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 24 | `/blog/cisco-asa-interview-questions/` | 1 | PASS | 883 | 1170 (132.5%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 25 | `/blog/switching-interview-questions/` | 1 | PASS | 548 | 864 (157.7%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 26 | `/blog/tcp-ip-interview-questions/` | 1 | PASS | 1690 | 1917 (113.4%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 27 | `/blog/palo-alto-interview-questions/` | 1 | PASS | 2112 | 2310 (109.4%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 28 | `/blog/ccie-interview-questions/` | 1 | PASS | 1915 | 2072 (108.2%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 29 | `/blog/top-networking-scenario-based-questions/` | 1 | PASS | 2127 | 2396 (112.6%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 30 | `/blog/ospf-interview-questions/` | 1 | PASS | 841 | 1115 (132.6%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 31 | `/blog/f5-interview-questions/` | 1 | PASS | 1508 | 1764 (117%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 32 | `/blog/fortinet-interview-questions/` | 1 | PASS | 1244 | 1502 (120.7%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 33 | `/blog/top-cisco-ccna-voice-interview-questions/` | 1 | PASS | 1326 | 1637 (123.5%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 34 | `/blog/cisco-sd-wan-interview-questions/` | 1 | PASS | 1640 | 1888 (115.1%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 35 | `/blog/osi-model-interview-questions-answers/` | 1 | PASS | 1362 | 1634 (120%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 36 | `/blog/mpls-interview-questions/` | 1 | PASS | 1173 | 1435 (122.3%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 37 | `/blog/network-security-engineer-resume-samples/` | 1 | PASS | 1235 | 1533 (124.1%) | 1/1 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 38 | `/blog/ccna-resume-samples-for-network-engineers/` | 1 | PASS | 1685 | 1913 (113.5%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 39 | `/blog/top-networking-courses/` | 1 | PASS | 2092 | 2386 (114.1%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 40 | `/blog/top-networking-companies-in-india/` | 1 | PASS | 1367 | 1625 (118.9%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
| 41 | `/blog/top-10-list-of-network-simulation-tools/` | 1 | PASS | 1888 | 2137 (113.2%) | 0/0 | 0 | 0 | YES | 3 / 3 | PASS (0/14) |
