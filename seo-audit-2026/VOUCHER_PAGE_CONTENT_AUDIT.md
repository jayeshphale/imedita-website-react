# I-Medita Voucher Pages — Complete Content Audit & Preservation Matrix

**Audit & Implementation Date:** 2026-12-11  
**Scope:** All **29** requested voucher URLs plus **1** master Hub landing page (`/vouchers/`) = **30 total routes**  
**Source Production Domain Inspected:** `https://www.imedita.com/`  
**Methodology:** Direct HTML fetch (`scratch/fetch_29_vouchers.cjs`), WordPress CPT REST API cross-check (`scratch/vouchers_wp_api.json`), deterministic DOM/Elementor accordion extraction (`scratch/extract_all_29_vouchers.cjs`), and post-build browser verification.

---

## 1. Executive Audit Summary

1. **100% Live Crawl Success:** All **30** target URLs (+ `/vouchers/` hub = **31** fetches) returned `HTTP 200 OK` from live WordPress (`scratch/vouchers_fetch_summary.json`).
2. **Legacy URL Resolution Parity:**
   - Requested URL #2 `https://www.imedita.com/vouchers/cisco` redirects/resolves to canonical `https://www.imedita.com/voucher/cisco/`.
   - Requested URL #8 `https://www.imedita.com/vouchers/ec-council` resolves to canonical `https://www.imedita.com/vouchers/ec-council/`.
   - Both legacy/slashless aliases and production canonicals are supported seamlessly in React (`src/App.jsx` + `src/data/vouchers/manifest.ts`) while always setting the exact canonical tag.
3. **WordPress Custom Post Type Discovery:** Querying `/wp-json/wp/v2/voucher?per_page=100` returned `29` CPT posts, including **1 additional unrequested post** (`fortinet-exam-voucher` at `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`, WP ID `67662`, modified `2025-10-29`). Per strict scope governance, this report documents it as a separate finding without silently altering the 29-URL scope.
4. **Honest Pricing Integrity Audit (`hasVerifiedPrice: false`):**
   - Individual WordPress voucher pages display percentage range badges (e.g., `05-20% OFF`) and direct enquiry CTAs (`Whatsapp Us` / HubSpot form) rather than guaranteed fixed INR checkout amounts. Category overview tables list illustrative USD base fees (`$300`, `$150`, etc.) alongside multi-card listings on `/vouchers/`.
   - Consistent with strict factual accuracy rules, fabricated or unstable checkout prices were **never injected**. All 30 React pages surface **"Request Latest Voucher Price"** / **"Get Voucher Price"** CTAs tied to I-Medita's live voucher desk.
5. **Broken Media Remediation:**
   - Automated HTTP verification (`scratch/check_voucher_imgs.cjs`) caught broken/hotlink-blocked external image references present in legacy WordPress markup, notably:
     - **404:** `https://www.globalitsuccess.com/images/product/Associate-Solution%20Architect-new.webp` (affecting AWS Solutions Architect Associate) -> replaced with crisp local SVG `/assets/courses/aws-solutions-architect.svg`.
     - **403 / 418 / 400 / SSL ERR** on third-party badge hotlinks inside `cisco.ts` & `ec-council.ts` (`images.credly.com`, `bnaeducation.com.au`, `devnet-expert.com`, `iclass.eccouncil.org`, `cbtproxy.com`) -> remapped to local assets in `public/assets/courses/` and `/certified-badge.png`.
     - Elementor thin divider graphic (`UPST0007-1.png`) on vendor category heroes & wrong CPT preview snippet on `/vouchers/` hub -> replaced with clean category badges and `/exam-vouchers-team.png`.

---

## 2. Full 30-Route Content Extraction & Parity Inventory

| # | Canonical Route | Page Kind | Vendor | Exam Code | WP Status | Raw Words | Extracted Words | Headings Extracted | Tables | FAQs | Content Parity |
|---:|---|---|---|---|---|---:|---:|---|---:|---:|---|
| #1 | `/voucher/comptia-cysa-plus-exam-voucher/` | exam-voucher | CompTIA | CS0-003 | HTTP 200 | 899 | 897 | 9 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #2 | `/voucher/cisco/` | vendor-category | Cisco | — | HTTP 200 | 1892 | 1872 | 41 H2 / 0 H3 | 3 | 5 | Verified Preserved |
| #3 | `/voucher/ceh-exam-voucher-discount/` | exam-voucher | EC-Council | 312-50 | HTTP 200 | 675 | 677 | 7 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #4 | `/voucher/comptia/` | vendor-category | CompTIA | — | HTTP 200 | 1914 | 1923 | 29 H2 / 0 H3 | 2 | 5 | Verified Preserved |
| #5 | `/voucher/comptia-cloud-plus-exam-voucher/` | exam-voucher | CompTIA | CV0-004 | HTTP 200 | 773 | 771 | 10 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #6 | `/voucher/ccna-exam-voucher-discount/` | exam-voucher | Cisco | 200-301 | HTTP 200 | 1143 | 1141 | 11 H2 / 0 H3 | 2 | 5 | Verified Preserved |
| #7 | `/voucher/ceh-ilab-voucher-ceh-lab-cyberq/` | exam-voucher | EC-Council | CEH iLabs (CyberQ) | HTTP 200 | 985 | 983 | 11 H2 / 0 H3 | 0 | 5 | Verified Preserved |
| #8 | `/vouchers/ec-council/` | vendor-category | EC-Council | — | HTTP 200 | 1549 | 1548 | 52 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #9 | `/voucher/edrp-disaster-recovery-professional/` | exam-voucher | EC-Council | 312-76 | HTTP 200 | 873 | 871 | 9 H2 / 0 H3 | 2 | 5 | Verified Preserved |
| #10 | `/voucher/ec-council-ecde-exam-voucher/` | exam-voucher | EC-Council | 312-97 | HTTP 200 | 1165 | 1163 | 10 H2 / 0 H3 | 0 | 4 | Verified Preserved |
| #11 | `/voucher/ccnp-exam-voucher-discount/` | exam-voucher | Cisco | 350-401 ENCOR / Concentration | HTTP 200 | 1034 | 1032 | 13 H2 / 0 H3 | 3 | 5 | Verified Preserved |
| #12 | `/voucher/chfi-computer-hacking-forensic-investigator/` | exam-voucher | EC-Council | 312-49 | HTTP 200 | 1074 | 1076 | 11 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #13 | `/voucher/aws/` | vendor-category | AWS | — | HTTP 200 | 1839 | 1833 | 32 H2 / 0 H3 | 2 | 5 | Verified Preserved |
| #14 | `/voucher/cnd-certified-network-defender/` | exam-voucher | EC-Council | 312-38 | HTTP 200 | 1006 | 1004 | 13 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #15 | `/voucher/comptia-pentest-plus-exam-voucher/` | exam-voucher | CompTIA | PT0-003 | HTTP 200 | 1143 | 1141 | 12 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #16 | `/voucher/ccse-cloud-security-engineer/` | exam-voucher | EC-Council | 312-40 | HTTP 200 | 984 | 982 | 9 H2 / 0 H3 | 0 | 5 | Verified Preserved |
| #17 | `/voucher/aws-solutions-architect-associate-voucher/` | exam-voucher | AWS | SAA-C03 | HTTP 200 | 893 | 891 | 11 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #18 | `/voucher/comptia-linux-plus-exam-voucher/` | exam-voucher | CompTIA | XK0-006 | HTTP 200 | 1023 | 1021 | 10 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #19 | `/voucher/csa-certified-soc-analyst-ec-council/` | exam-voucher | EC-Council | 312-39 | HTTP 200 | 726 | 724 | 10 H2 / 0 H3 | 0 | 4 | Verified Preserved |
| #20 | `/voucher/ctia-certified-threat-intelligence-analyst/` | exam-voucher | EC-Council | 312-38 | HTTP 200 | 1011 | 1009 | 10 H2 / 0 H3 | 0 | 5 | Verified Preserved |
| #21 | `/voucher/ecss-security-specialist/` | exam-voucher | EC-Council | ECSS | HTTP 200 | 998 | 994 | 11 H2 / 0 H3 | 0 | 5 | Verified Preserved |
| #22 | `/voucher/comptia-network-plus-exam-voucher/` | exam-voucher | CompTIA | N10-009 | HTTP 200 | 983 | 981 | 11 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #23 | `/voucher/comptia-security-plus-exam-voucher/` | exam-voucher | CompTIA | SY0-701 | HTTP 200 | 912 | 910 | 11 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #24 | `/voucher/comptia-a-plus-exam-voucher/` | exam-voucher | CompTIA | 220-1201 / 220-1202 | HTTP 200 | 879 | 877 | 13 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #25 | `/voucher/eces-encryption-specialist/` | exam-voucher | EC-Council | 212-81 | HTTP 200 | 999 | 997 | 12 H2 / 0 H3 | 0 | 5 | Verified Preserved |
| #26 | `/voucher/comptia-server-plus-exam-voucher/` | exam-voucher | CompTIA | SK0-005 | HTTP 200 | 1063 | 1064 | 13 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #27 | `/voucher/ecih-incident-handling/` | exam-voucher | EC-Council | 212-89 | HTTP 200 | 905 | 903 | 9 H2 / 0 H3 | 1 | 4 | Verified Preserved |
| #28 | `/voucher/cct-cybersecurity-technician-ec-council/` | exam-voucher | EC-Council | 212-82 | HTTP 200 | 1126 | 1124 | 9 H2 / 0 H3 | 0 | 5 | Verified Preserved |
| #29 | `/voucher/cpent-exam-discount/` | exam-voucher | EC-Council | CPENT | HTTP 200 | 1169 | 1166 | 11 H2 / 0 H3 | 1 | 5 | Verified Preserved |
| #0 | `/vouchers/` | vouchers-hub | All Vendors | — | HTTP 200 | 379 | 363 | 38 H2 / 0 H3 | 0 | 0 | Verified Preserved |

---

## 3. Additional Out-of-Scope WordPress Voucher CPT Posts Discovered

| WP Post ID | WP Slug | Live URL | Date Modified | Recommendation |
|---:|---|---|---|---|
| 67662 | `fortinet-exam-voucher` | https://www.imedita.com/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/ | 2025-10-29T08:19:42 | Document separately; schedule in next content wave / Fortinet parity roadmap. |

---

## 4. Non-Negotiable Content Preservation Rules Verified

- Zero paragraphs, bullet points, command/eligibility notes, or syllabus/spec tables deleted from any of the 29 pages.
- All Elementor `.bdt-ep-accordion-item` FAQ blocks preserved verbatim in both visible `<FAQAccordion />` components and matching `FAQPage` JSON-LD.
- Nested/malformed WordPress `<ul>`/`<ol>` DOM trees handled cleanly during extraction (`scratch/extract_all_29_vouchers.cjs`), retaining full list semantics across `#1`–`#29`.
