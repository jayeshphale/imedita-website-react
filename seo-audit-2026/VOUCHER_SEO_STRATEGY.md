# I-Medita Voucher Pages — Technical & On-Page SEO Strategy

**Date:** 2026-12-11  
**Production Domain Target:** `https://www.imedita.com`  
**Indexation Status (React Repository):** All **30** voucher routes implemented cleanly with dynamic `<title>`, unique `meta[name="description"]`, exact production `link[rel="canonical"]`, Open Graph, Twitter Card tags, and `public/sitemap.xml` entries.

---

## 1. Site Architecture & Navigation Separation (Strict Governance)

- **Intentional Isolation from Training Catalog:**
  - All **29** exam voucher pages + `/vouchers/` hub live strictly under `/vouchers/` and `/voucher/:voucherSlug/` / `/vouchers/:voucherSlug/`.
  - None of the voucher routes are mixed into the main **Courses** mega menu (`LiveTrainingMegaMenu`), `/courses/` catalog, or course category grids—preventing commercial intent cannibalisation between *"CCNA Training Course"* (`/courses/ccna-training/`) and *"Buy CCNA Exam Voucher"* (`/voucher/ccna-exam-voucher-discount/`).
- **Hub-and-Spoke Internal Link Graph:**
  - **Tier 1 (Hub):** `/vouchers/` links to all 4 vendor hubs + filterable 25-exam catalog grid.
  - **Tier 2 (Vendor Categories):** `/voucher/cisco/`, `/voucher/comptia/`, `/vouchers/ec-council/`, `/voucher/aws/` link down to every exam track under that vendor.
  - **Tier 3 (Exam Pages):** All 25 individual exam pages link upward to their parent vendor category & `/vouchers/`, horizontally to peer vendor vouchers, and cross-link contextually to matching I-Medita training courses & `/blog/*-certification-cost/` guides.
- **Footer & Mega Menu URL Normalization:**
  - `src/data/vouchersMenuData.js`, `src/components/navigation/VouchersMegaMenu.jsx`, `src/components/navigation/MainNavbar.jsx`, and `src/data/footerData.js` were refactored to emit clean internal React Router `<Link>` paths instead of dead `#hash` fragments or full-page external domain reloads.

---

## 2. Canonicalization & Legacy Alias Rules

| Variant / Legacy Input | Canonical Resolved in Head | Rationale |
|---|---|---|
| `/vouchers/cisco` / `/vouchers/cisco/` | `https://www.imedita.com/voucher/cisco/` | Matches live WordPress 301 destination without duplicate indexation. |
| `/voucher/ec-council` / `/vouchers/ec-council` | `https://www.imedita.com/vouchers/ec-council/` | Preserves live WordPress canonical on EC-Council category. |
| `/voucher/aws`, `/voucher/comptia` (no slash) | Trailing-slash canonical `https://www.imedita.com/voucher/<slug>/` | Eliminates trailing-slash duplicate split signals. |
| Unknown slug `/voucher/<invalid>/` | `noindex, nofollow` + dedicated 404 UI | Prevents soft-404 index bloat in SPA fallback mode. |

---

## 3. Page-by-Page Keyword & Metadata Mapping (All 30 Routes)

| # | Canonical Path | Primary Keyword Target | Search Intent | Title Len | Meta Desc Len | Parent Hub |
|---:|---|---|---|---:|---:|---|
| #1 | `/voucher/comptia-cysa-plus-exam-voucher/` | `CompTIA CySA+ Exam Voucher CS0-003` | Transactional / Commercial Investigation | 71 chars | 157 chars | `/voucher/comptia/` |
| #2 | `/voucher/cisco/` | `Cisco Certification Vouchers` | Commercial Navigation | 62 chars | 141 chars | `/voucher/cisco/` |
| #3 | `/voucher/ceh-exam-voucher-discount/` | `CEH Exam Voucher 312-50` | Transactional / Commercial Investigation | 76 chars | 153 chars | `/vouchers/ec-council/` |
| #4 | `/voucher/comptia/` | `CompTIA Exam Vouchers` | Commercial Navigation | 52 chars | 143 chars | `/voucher/comptia/` |
| #5 | `/voucher/comptia-cloud-plus-exam-voucher/` | `CompTIA Cloud+ Exam Voucher CV0-004` | Transactional / Commercial Investigation | 66 chars | 136 chars | `/voucher/comptia/` |
| #6 | `/voucher/ccna-exam-voucher-discount/` | `Cisco CCNA Exam Voucher 200-301` | Transactional / Commercial Investigation | 62 chars | 148 chars | `/voucher/cisco/` |
| #7 | `/voucher/ceh-ilab-voucher-ceh-lab-cyberq/` | `CEH iLab Voucher CEH iLabs (CyberQ)` | Transactional / Commercial Investigation | 57 chars | 132 chars | `/vouchers/ec-council/` |
| #8 | `/vouchers/ec-council/` | `EC-Council Vouchers` | Commercial Navigation | 21 chars | 142 chars | `/vouchers/ec-council/` |
| #9 | `/voucher/edrp-disaster-recovery-professional/` | `EDRP Exam Voucher 312-76` | Transactional / Commercial Investigation | 70 chars | 141 chars | `/vouchers/ec-council/` |
| #10 | `/voucher/ec-council-ecde-exam-voucher/` | `ECDE Exam Voucher 312-97` | Transactional / Commercial Investigation | 49 chars | 152 chars | `/vouchers/ec-council/` |
| #11 | `/voucher/ccnp-exam-voucher-discount/` | `Cisco CCNP Exam Voucher 350-401 ENCOR / Concentration` | Transactional / Commercial Investigation | 74 chars | 152 chars | `/voucher/cisco/` |
| #12 | `/voucher/chfi-computer-hacking-forensic-investigator/` | `CHFI Exam Voucher 312-49` | Transactional / Commercial Investigation | 71 chars | 153 chars | `/vouchers/ec-council/` |
| #13 | `/voucher/aws/` | `AWS Certification Vouchers` | Commercial Navigation | 56 chars | 145 chars | `/voucher/aws/` |
| #14 | `/voucher/cnd-certified-network-defender/` | `CND Exam Voucher 312-38` | Transactional / Commercial Investigation | 49 chars | 143 chars | `/vouchers/ec-council/` |
| #15 | `/voucher/comptia-pentest-plus-exam-voucher/` | `CompTIA PenTest+ Exam Voucher PT0-003` | Transactional / Commercial Investigation | 64 chars | 139 chars | `/voucher/comptia/` |
| #16 | `/voucher/ccse-cloud-security-engineer/` | `EC-Council CCSE Exam Voucher 312-40` | Transactional / Commercial Investigation | 53 chars | 157 chars | `/vouchers/ec-council/` |
| #17 | `/voucher/aws-solutions-architect-associate-voucher/` | `AWS Solutions Architect Associate Voucher SAA-C03` | Transactional / Commercial Investigation | 68 chars | 152 chars | `/voucher/aws/` |
| #18 | `/voucher/comptia-linux-plus-exam-voucher/` | `CompTIA Linux+ Exam Voucher XK0-006` | Transactional / Commercial Investigation | 59 chars | 143 chars | `/voucher/comptia/` |
| #19 | `/voucher/csa-certified-soc-analyst-ec-council/` | `CSA Exam Voucher 312-39` | Transactional / Commercial Investigation | 59 chars | 137 chars | `/vouchers/ec-council/` |
| #20 | `/voucher/ctia-certified-threat-intelligence-analyst/` | `CTIA Exam Voucher 312-38` | Transactional / Commercial Investigation | 61 chars | 135 chars | `/vouchers/ec-council/` |
| #21 | `/voucher/ecss-security-specialist/` | `ECSS Exam Voucher ECSS` | Transactional / Commercial Investigation | 54 chars | 148 chars | `/vouchers/ec-council/` |
| #22 | `/voucher/comptia-network-plus-exam-voucher/` | `CompTIA Network+ Voucher N10-009` | Transactional / Commercial Investigation | 64 chars | 145 chars | `/voucher/comptia/` |
| #23 | `/voucher/comptia-security-plus-exam-voucher/` | `CompTIA Security+ Voucher SY0-701` | Transactional / Commercial Investigation | 64 chars | 127 chars | `/voucher/comptia/` |
| #24 | `/voucher/comptia-a-plus-exam-voucher/` | `CompTIA A+ Exam Voucher 220-1201 / 220-1202` | Transactional / Commercial Investigation | 37 chars | 123 chars | `/voucher/comptia/` |
| #25 | `/voucher/eces-encryption-specialist/` | `ECES Exam Voucher 212-81` | Transactional / Commercial Investigation | 62 chars | 149 chars | `/vouchers/ec-council/` |
| #26 | `/voucher/comptia-server-plus-exam-voucher/` | `CompTIA Server+ Exam Voucher SK0-005` | Transactional / Commercial Investigation | 68 chars | 149 chars | `/voucher/comptia/` |
| #27 | `/voucher/ecih-incident-handling/` | `ECIH Exam Voucher 212-89` | Transactional / Commercial Investigation | 56 chars | 156 chars | `/vouchers/ec-council/` |
| #28 | `/voucher/cct-cybersecurity-technician-ec-council/` | `EC-Council CCT Exam Voucher 212-82` | Transactional / Commercial Investigation | 54 chars | 145 chars | `/vouchers/ec-council/` |
| #29 | `/voucher/cpent-exam-discount/` | `CPENT Exam Voucher CPENT` | Transactional / Commercial Investigation | 67 chars | 152 chars | `/vouchers/ec-council/` |
| #0 | `/vouchers/` | `Exam Vouchers Hub` | Commercial Navigation | 10 chars | 161 chars | `/vouchers/` |

---

## 4. Technical Pre-Rendering Readiness Note (Production Blocker Reference)

- Currently the React app runs Client-Side Rendering (CSR) via Vite + Vercel SPA fallback. Raw initial HTTP responses return `dist/index.html` shell until React hydrates `document.title`, canonical, and JSON-LD in `VoucherPostTemplate.tsx`.
- Before cutting production DNS over from WordPress to React, execute the SSG pre-rendering & true HTTP 404 plan documented in `seo-audit-2026/SSR_SSG_AND_404_ARCHITECTURE_PLAN.md` so search crawlers and AI bots receive pre-rendered HTML H1s, tables, FAQs, and HTTP 404 status codes directly in initial responses.
