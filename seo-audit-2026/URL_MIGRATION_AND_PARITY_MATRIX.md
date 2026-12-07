# Complete URL Migration & Production Parity Matrix (`www.imedita.com` -> `D:\IMEDITA_WEBSITE_REACT`)

**Scope:** All **444** unique URLs discovered across `https://www.imedita.com/` (`440` HTTP 200, `4` HTTP 404 in baseline `scored_audit_master.json`) reconciled **100%** against the React application (`68` active React routes + `11` trainer legacy 301 maps).  
**Last Verified:** 2026-12-05

---

## 1. Executive Reconciliation Summary (`444 / 444` Live URLs Accounted For)

| URL Group | Live WP Count | React Parity Ready Now | Requires `301` Redirect (Vercel Ready or Planned) | Missing in React (Cutover Blocker — Migrate / Phased Proxy) | Retire (`410 Gone` / `301` Consolidation) |
|---|---:|---:|---:|---:|---:|
| **Homepage (`/`)** | 1 | 1 | — | — | — |
| **Course Detail Pages (`/courses/*`)** | 23 | 23 (`1:1` exact slug match) | — | — | — |
| **Geo / Bootcamp Landing Pages** | 19 | 19 (`1:1` exact slug match) | — | — | — |
| **Course Categories (`/course-category/*`)** | 10 | 9 (`1:1` exact slug match) | — | 1 (`/course-category/fortinet-certifications/`) | — |
| **Faculty / Trainers (`/trainers/*`)** | 12 | 12 (Dir + `11` profiles) | 11 (`301` already in `vercel.json`) | — | — |
| **Blog Hub & Articles (`/blog/*`)** | 42 | 1 (`/blog/aws-certification-cost/`) | — | 41 (`/blog/` + `40` articles) | — |
| **Exam Vouchers (`/voucher/*`, `/vouchers/*`)** | 31 | 0 | — | 31 | — |
| **Main, B2B, International & Legal Utility** | 22 | 3 (`/about-us/`, `/contact/`, `/success-stories/`) | — | 19 (16 core content + `/courses/`, `/sitemap/`, `/gallery/`) | — |
| **WP Hooks & Thin Archives** | 3 | 0 | — | — | 3 (`301 -> /` or `410`) |
| **WP Recurring Event Clones (`/events/*`)** | 277 | 0 | — | — | 277 (`301` to parent courses / `/contact/`) |
| **Live Production `404` URLs** | 4 | 0 | 3 (`301` already in `vercel.json`) | — | 1 (`/testimonials-sitemap.xml`) |
| **TOTAL** | **444** | **67** | **14** | **92** | **281** |

*(Note: React also exposes 1 additional canonical route directory `/trainers/` + alias routes (`/about/`, `/contact-us/`, `/courses/ccna-automation-training/`) bringing total React routes to 68+.)*

---

## 2. Exact Parity Routes (Ready Today — `67` URLs + `11` Trainer Redirects)

### 2.1 Homepage (`1`)
- `https://www.imedita.com/` -> React `/` (Canonical `https://www.imedita.com/`, `EducationalOrganization` + `WebSite` JSON-LD added in Phase 0).

### 2.2 Global Courses (`23 / 23` — 100% Exact Slug Match)
Every production `/courses/<slug>/` route maps **1:1** to `D:\IMEDITA_WEBSITE_REACT`:
`/courses/ansible-for-network-engineers/`, `/courses/ansible-network-automation-training/`, `/courses/aws-advanced-networking-specialty/`, `/courses/aws-solution-architect-associate-training/`, `/courses/ccie-security-training/`, `/courses/ccie-training/`, `/courses/ccna-automation-training/`, `/courses/ccna-training/`, `/courses/ccnp-security-training/`, `/courses/ccnp-training/`, `/courses/checkpoint-firewall-training/`, `/courses/cisco-devnet-associate-training/`, `/courses/cisco-ise-training/`, `/courses/cisco-sda-training/`, `/courses/ethical-hacking-training/`, `/courses/f5-training/`, `/courses/fortinet-firewall-training/`, `/courses/job-guaranteed-training-for-cyber-security-engineers/`, `/courses/job-guaranteed-training-for-network-engineers/`, `/courses/multi-vendor-training/`, `/courses/palo-alto-firewall-training/`, `/courses/sd-wan-training/`, `/courses/vpn-training/`.

### 2.3 Standalone Geo & Bootcamp Landing Pages (`19 / 19` — 100% Exact Slug Match; Excluded from Main Nav)
`/aws-training-course-pune/`, `/ccie-bootcamp/`, `/ccie-training-bangalore/`, `/ccie-training-delhi/`, `/ccie-training-pune/`, `/ccna-bootcamp/`, `/ccna-course-chennai/`, `/ccna-training-bangalore/`, `/ccna-training-course-pune/`, `/ccna-training-delhi/`, `/ccna-training-hyderabad/`, `/ccnp-bootcamp/`, `/ccnp-training-bangalore/`, `/ccnp-training-delhi/`, `/ccnp-training-pune/`, `/ceh-ethical-hacking-training-pune/`, `/cloud-computing-courses-pune/`, `/cyber-security-bootcamp/`, `/cyber-security-course-pune/`.

### 2.4 Course Category Hubs (`9 / 10` Parity; `1` Missing)

| WordPress URL | Status | React Destination | Action / Note |
|---|---|---|---|
| `/course-category/aws-certifications/` | Matched | `/course-category/aws-certifications/` | 1:1 parity |
| `/course-category/checkpoint-certifications/` | Matched | `/course-category/checkpoint-certifications/` | 1:1 parity |
| `/course-category/cisco-certifications/` | Matched | `/course-category/cisco-certifications/` | 1:1 parity |
| `/course-category/cyber-security/` | Matched | `/course-category/cyber-security/` | 1:1 parity |
| `/course-category/ec-council-certifications/` | Matched | `/course-category/ec-council-certifications/` | 1:1 parity |
| `/course-category/f5-networks-certifications/` | Matched | `/course-category/f5-networks-certifications/` | 1:1 parity |
| `/course-category/job-guarantee-courses/` | Matched | `/course-category/job-guarantee-courses/` | 1:1 parity |
| `/course-category/network-automation-certifications/` | Matched | `/course-category/network-automation-certifications/` | 1:1 parity |
| `/course-category/palo-alto-certifications/` | Matched | `/course-category/palo-alto-certifications/` | 1:1 parity |
| **`/course-category/fortinet-certifications/`** | **MISSING IN REACT** | Create category page **OR** `301 -> /courses/fortinet-firewall-training/` | **Cutover Blocker (`P1`):** Add `fortinet.ts` to `src/data/categories/` prior to DNS cutover. |

### 2.5 Trainers Directory & 11 Individual Profiles (`12 / 12` — `301` Rules Live in `vercel.json`)

| Live WordPress URL | React Canonical Route | HTTP Redirect Configured in `vercel.json` |
|---|---|---|
| `/trainers/` | `/trainers/` | Self-canonical |
| `/trainers/saurabh-yadav-triple-ccie-46962/` | `/trainers/saurabh-yadav/` | `301 permanent` |
| `/trainers/praveen-kumar-triple-ccie-43614-devnet/` | `/trainers/praveen-mishra/` | `301 permanent` |
| `/trainers/baldev-singh-ccie-security-37094/` | `/trainers/baldev-singh/` | `301 permanent` |
| `/trainers/sudhanshu-bhat-cisco-ccie-41212/` | `/trainers/sudhanshu-bhat/` | `301 permanent` |
| `/trainers/surendra-singh-ccie-ei-60346/` | `/trainers/surendra-singh/` | `301 permanent` |
| `/trainers/shubhm-singh/` | `/trainers/shubham-singh/` | `301 permanent` (fixes WP typo `shubhm`) |
| `/trainers/vikas-nichal-ccna-ccnp-encor-enarsi/` | `/trainers/vikas-nichal/` | `301 permanent` |
| `/trainers/deep-lepcha-ccna-ccnp-ceh-ansible/` | `/trainers/deep-lepcha/` | `301 permanent` |
| `/trainers/rahul-kamble-aws-azure-gcp-cloud-security/` | `/trainers/rahul-kamble/` | `301 permanent` |
| `/trainers/sugandh-kansalccsi-33871-ccna-mcsa-mcse-rhcsa/` | `/trainers/sugandh-kansal/` | `301 permanent` |
| `/trainers/shweta-goswami-soft-skills-and-behavioral/` | `/trainers/shweta-goswami/` | `301 permanent` |

---

## 3. Cutover Blockers — Content Currently Missing in React (`92` Active WP URLs)

**DO NOT redirect these URLs to `/`.** Either build native React routes before DNS switch OR keep WordPress mounted behind reverse proxy rules during staged cutover.

### 3.1 Main, B2B, Policy & International Service Pages (`19` Unmigrated + `3` Matched)

| WordPress URL | React Status | Recommended Cutover Action | Priority |
|---|---|---|---|
| `/about-us/`, `/contact/`, `/success-stories/` | Matched in React | Maintain canonical parity | Done |
| `/courses/` | Missing in React (`MainNavbar` uses dropdown) | Create `/courses/` index catalog page (`CourseCategoryTemplate` grid of 23 main courses — excluding 19 geo pages) | **P1** |
| `/corporate-training/`, `/hire-from-us/`, `/industrial-visit/` | Missing in React (`Footer` points externally today) | Migrate B2B / Enterprise React pages with dedicated lead capture & H1s | **P1** |
| `/privacy-policy/`, `/refund-policy/`, `/terms-and-policies/` | Missing in React | Migrate clean legal routes in React (fixing WP H1 typos `"Policy Privacy"` & lowercase `"payment..."`) | **P1** |
| `/payment-modes/`, `/submit-support-ticket/` | Missing in React | Migrate payment options & support ticket desk routes | **P1** |
| `/visa-help-desk/`, `/accommodation-and-stay/`, `/frequently-asked-questions/` | Missing in React | Migrate International Students & FAQ hub (linking directly from `InternationalMegaMenu`) | **P1** |
| `/interview-guides/`, `/resume-samples/`, `/free-courses/` | Missing in React | Migrate Free Resources hubs (`Free Resources` footer block currently points externally to WP) | **P1** |
| `/gallery/` | Missing in React (`Navbar` links `/#campus`) | Create `/gallery/` or `301 -> /#campus` cleanly | **P2** |
| `/myfees/` | Missing in React | Build `/myfees/` fee guide / transparent calculator OR `301 -> /payment-modes/` | **P2** |
| `/register-for-demo/` | Missing in React | Migrate dedicated landing page `/register-for-demo/` OR `301 -> /contact/` | **P2** |
| `/sitemap/` | Missing in React | Create HTML sitemap `/sitemap/` listing courses/categories/trainers (excluding/isolating geo nav rules cleanly) | **P3** |

### 3.2 Blog Hub & Articles (`42` Live URLs -> `1` Migrated, `41` Missing)

- **Migrated in React Today (`1`):** `/blog/aws-certification-cost/`
- **Missing Hub (`1`):** `/blog/` (`BlogIndexPage` needed)
- **Missing High-Value Editorial & Interview Articles (`40`):**
  - **Certification Cost & Guides (7):** `/blog/cisco-certification-cost/`, `/blog/f5-certification-cost/`, `/blog/fortinet-certification-cost/`, `/blog/palo-alto-certification-cost/`, `/blog/ccie-lab-booking-process-step-by-step-guide/`, `/blog/ccie-lab-exam-locations-and-centers/`, `/blog/cisco-ccnp-encor-350-401-certification/`
  - **Trust / Verification / Career Lists (6):** `/blog/ccie-verification-tool-how-to-verify-ccie-number/`, `/blog/cisco-certification-verification/`, `/blog/ccna-resume-samples-for-network-engineers/`, `/blog/network-security-engineer-resume-samples/`, `/blog/top-networking-companies-in-india/`, `/blog/top-networking-courses/`, `/blog/top-10-list-of-network-simulation-tools/`, `/blog/top-network-security-certifications/`
  - **High-Traffic Technical Interview Guides (25):** `/blog/top-ccna-interview-questions/`, `/blog/top-ccnp-interview-questions-guide/`, `/blog/ccie-interview-questions/`, `/blog/cisco-sd-wan-interview-questions/`, `/blog/palo-alto-interview-questions/`, `/blog/fortinet-interview-questions/`, `/blog/checkpoint-interview-questions/`, `/blog/cisco-asa-interview-questions/`, `/blog/f5-interview-questions/`, `/blog/ethical-hacking-interview-questions/`, `/blog/cyber-security-interview-questions/`, `/blog/network-engineer-interview-questions/`, `/blog/ospf-interview-questions/`, `/blog/top-bgp-interview-questions/`, `/blog/eigrp-interview-questions/`, `/blog/mpls-interview-questions/`, `/blog/100-top-mpls-interview-questions-and-answers/`, `/blog/osi-model-interview-questions-answers/`, `/blog/tcp-ip-interview-questions/`, `/blog/switching-interview-questions/`, `/blog/routing-interview-questions/`, `/blog/dhcp-interview-questions/`, `/blog/vpn-interview-questions/`, `/blog/top-cisco-ccna-voice-interview-questions/`, `/blog/top-networking-scenario-based-questions/`
- **Action:** Do NOT drop these articles during migration. Render via MDX/JSON CMS in React OR proxy `/blog/` -> WP origin while migrating batches.

### 3.3 Exam Voucher Funnel (`31` Live URLs -> `0` Migrated Today)

- **Main Hub & Brand Category Hubs (5):** `/vouchers/`, `/vouchers/ec-council/`, `/voucher/cisco/`, `/voucher/comptia/`, `/voucher/aws/`
- **Individual Transactional Voucher Pages (26):** `/voucher/ccna-exam-voucher-discount/`, `/voucher/ccnp-exam-voucher-discount/`, `/voucher/aws-solutions-architect-associate-voucher/`, `/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/`, `14` EC-Council vouchers (`ceh-exam-voucher-discount`, `cpent-exam-discount`, `chfi-computer-hacking-forensic-investigator`, `cnd-certified-network-defender`, `edrp-disaster-recovery-professional`, `ecih-incident-handling`, `ctia-certified-threat-intelligence-analyst`, `csa-certified-soc-analyst-ec-council`, `eces-encryption-specialist`, `ccse-cloud-security-engineer`, `cct-cybersecurity-technician-ec-council`, `ec-council-ecde-exam-voucher`, `ceh-ilab-voucher-ceh-lab-cyberq`, `ecss-security-specialist`), and `8` CompTIA vouchers (`comptia-a-plus-exam-voucher`, `comptia-security-plus-exam-voucher`, `comptia-network-plus-exam-voucher`, `comptia-cysa-plus-exam-voucher`, `comptia-cloud-plus-exam-voucher`, `comptia-pentest-plus-exam-voucher`, `comptia-server-plus-exam-voucher`, `comptia-linux-plus-exam-voucher`).
- **Action:** Build reusable `VoucherDetailTemplate.tsx` + `VoucherHubTemplate.tsx` (updating stale `2025` labels to `2026` and adding `Product`/`Offer`/`FAQPage` JSON-LD) prior to DNS cutover.

---

## 4. Retire, Consolidate & Broken URL Remediation (`284` URLs)

| URL Pattern / Cluster | Count | Current WP Status | Recommended Target / Rule | Status in Repo |
|---|---:|---|---|---|
| `/courses/cisco-asa-firewall-training/` | 1 | `404` | `301 -> /courses/ccnp-security-training/` | `301` added to `vercel.json`; dead footer link fixed |
| `/courses/cisco-firepower-training/` | 1 | `404` | `301 -> /courses/ccnp-security-training/` | `301` added to `vercel.json`; dead footer link fixed |
| `/testimonials/` | 1 | `404` | `301 -> /success-stories/` | `301` added to `vercel.json` |
| `/testimonials-sitemap.xml` | 1 | `404` | Remove reference in WP `sitemap_index.xml` / serve `410` | WP admin action required (`NEEDS HUMAN APPROVAL`) |
| `/events/`, `/all-events-page/`, `275` `/events/<batch>/` clones | 277 | `200` (bloat) | `301` topic-matched regexes -> parent `/courses/<slug>/` (e.g. `/events/palo-alto-firewall-:n* -> /courses/palo-alto-firewall-training/`); `410`/`noindex` expired archives | Documented for migration `vercel.json` + immediate WP Yoast `noindex` |
| `/astra-advanced-hook/404-page/` | 1 | `200` | `410 Gone` (internal theme artifact) | Block in `robots.txt` / exclude from WP sitemap |
| `/author/imedita/`, `/uncategorized/` | 2 | `200` | `noindex` -> `301` `/blog/` after attribution fix | Author attribution + `noindex` required |
