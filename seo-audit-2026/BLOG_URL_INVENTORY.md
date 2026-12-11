# I-Medita Blog URL Inventory & Migration Registry

**Verification Date:** 2026-12-11  
**Source Production Verification:** WordPress REST API (`https://www.imedita.com/wp-json/wp/v2/posts?per_page=100`) returned **41 live published posts**, matching 100% of the scoped 41-URL blog inventory (plus `/blog/` React index hub = **42 total React blog routes**).  
**Sitemap Coverage:** All **42** canonical URLs (`/blog/` + 41 articles) are registered in `public/sitemap.xml`.  
**Legacy Alias Parity:** `/aws-certification-cost/` and `/aws-certification-cost` redirect via `<Navigate to="/blog/aws-certification-cost" replace />`. Unknown slugs under `/blog/:blogSlug` render an explicit `noindex, nofollow` 404 state rather than soft-redirecting to `/`.

---

## Complete URL Mapping Table (41 Articles + Blog Hub)

| # | Original WordPress URL | React Route | Archetype | Category | WP Post ID | Published | Modified | Migration Status |
|---:|---|---|---|---|---:|---|---|---|
| 0 | https://www.imedita.com/blog/ | `/blog/` | hub-index | Knowledge Hub | — | — | 2026-12-11 | Engineered & Verified |
| 1 | https://www.imedita.com/blog/aws-certification-cost/ | `/blog/aws-certification-cost/` | cost-guide | Certification Costs | 49635 | 2024-03-13 | 2025-10-07 | Migrated & Verified |
| 2 | https://www.imedita.com/blog/palo-alto-certification-cost/ | `/blog/palo-alto-certification-cost/` | cost-guide | Certification Costs | 49594 | 2024-03-12 | 2025-10-07 | Migrated & Verified |
| 3 | https://www.imedita.com/blog/f5-certification-cost/ | `/blog/f5-certification-cost/` | cost-guide | Certification Costs | 49565 | 2024-03-11 | 2025-10-07 | Migrated & Verified |
| 4 | https://www.imedita.com/blog/cisco-certification-cost/ | `/blog/cisco-certification-cost/` | cost-guide | Certification Costs | 49548 | 2024-03-11 | 2025-10-07 | Migrated & Verified |
| 5 | https://www.imedita.com/blog/ccie-lab-exam-locations-and-centers/ | `/blog/ccie-lab-exam-locations-and-centers/` | tech-guide | Certification & Lab Guides | 49534 | 2024-03-09 | 2025-10-07 | Migrated & Verified |
| 6 | https://www.imedita.com/blog/cisco-ccnp-encor-350-401-certification/ | `/blog/cisco-ccnp-encor-350-401-certification/` | tech-guide | Certification & Lab Guides | 49523 | 2024-03-09 | 2025-10-07 | Migrated & Verified |
| 7 | https://www.imedita.com/blog/ccie-verification-tool-how-to-verify-ccie-number/ | `/blog/ccie-verification-tool-how-to-verify-ccie-number/` | tech-guide | Certification & Lab Guides | 42573 | 2024-02-14 | 2025-10-07 | Migrated & Verified |
| 8 | https://www.imedita.com/blog/top-network-security-certifications/ | `/blog/top-network-security-certifications/` | listicle-tool | Career & Tools | 42006 | 2024-01-23 | 2025-10-07 | Migrated & Verified |
| 9 | https://www.imedita.com/blog/ccie-lab-booking-process-step-by-step-guide/ | `/blog/ccie-lab-booking-process-step-by-step-guide/` | tech-guide | Certification & Lab Guides | 40670 | 2024-01-03 | 2025-10-07 | Migrated & Verified |
| 10 | https://www.imedita.com/blog/fortinet-certification-cost/ | `/blog/fortinet-certification-cost/` | cost-guide | Certification Costs | 38873 | 2023-12-22 | 2025-10-07 | Migrated & Verified |
| 11 | https://www.imedita.com/blog/cisco-certification-verification/ | `/blog/cisco-certification-verification/` | tech-guide | Certification & Lab Guides | 38959 | 2023-12-22 | 2025-10-07 | Migrated & Verified |
| 12 | https://www.imedita.com/blog/cyber-security-interview-questions/ | `/blog/cyber-security-interview-questions/` | interview-qa | Interview Questions | 40626 | 2024-01-03 | 2025-10-07 | Migrated & Verified |
| 13 | https://www.imedita.com/blog/network-engineer-interview-questions/ | `/blog/network-engineer-interview-questions/` | interview-qa | Interview Questions | 40540 | 2024-01-03 | 2025-10-07 | Migrated & Verified |
| 14 | https://www.imedita.com/blog/ethical-hacking-interview-questions/ | `/blog/ethical-hacking-interview-questions/` | interview-qa | Interview Questions | 39667 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 15 | https://www.imedita.com/blog/top-ccnp-interview-questions-guide/ | `/blog/top-ccnp-interview-questions-guide/` | interview-qa | Interview Questions | 39661 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 16 | https://www.imedita.com/blog/routing-interview-questions/ | `/blog/routing-interview-questions/` | interview-qa | Interview Questions | 39652 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 17 | https://www.imedita.com/blog/dhcp-interview-questions/ | `/blog/dhcp-interview-questions/` | interview-qa | Interview Questions | 39643 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 18 | https://www.imedita.com/blog/top-ccna-interview-questions/ | `/blog/top-ccna-interview-questions/` | interview-qa | Interview Questions | 39634 | 2023-12-24 | 2026-01-09 | Migrated & Verified |
| 19 | https://www.imedita.com/blog/vpn-interview-questions/ | `/blog/vpn-interview-questions/` | interview-qa | Interview Questions | 39618 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 20 | https://www.imedita.com/blog/checkpoint-interview-questions/ | `/blog/checkpoint-interview-questions/` | interview-qa | Interview Questions | 39606 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 21 | https://www.imedita.com/blog/eigrp-interview-questions/ | `/blog/eigrp-interview-questions/` | interview-qa | Interview Questions | 39594 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 22 | https://www.imedita.com/blog/top-bgp-interview-questions/ | `/blog/top-bgp-interview-questions/` | interview-qa | Interview Questions | 39589 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 23 | https://www.imedita.com/blog/100-top-mpls-interview-questions-and-answers/ | `/blog/100-top-mpls-interview-questions-and-answers/` | interview-qa | Interview Questions | 39580 | 2023-12-24 | 2025-10-07 | Migrated & Verified |
| 24 | https://www.imedita.com/blog/cisco-asa-interview-questions/ | `/blog/cisco-asa-interview-questions/` | interview-qa | Interview Questions | 39570 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 25 | https://www.imedita.com/blog/switching-interview-questions/ | `/blog/switching-interview-questions/` | interview-qa | Interview Questions | 39558 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 26 | https://www.imedita.com/blog/tcp-ip-interview-questions/ | `/blog/tcp-ip-interview-questions/` | interview-qa | Interview Questions | 39549 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 27 | https://www.imedita.com/blog/palo-alto-interview-questions/ | `/blog/palo-alto-interview-questions/` | interview-qa | Interview Questions | 39540 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 28 | https://www.imedita.com/blog/ccie-interview-questions/ | `/blog/ccie-interview-questions/` | interview-qa | Interview Questions | 39527 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 29 | https://www.imedita.com/blog/top-networking-scenario-based-questions/ | `/blog/top-networking-scenario-based-questions/` | interview-qa | Interview Questions | 39517 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 30 | https://www.imedita.com/blog/ospf-interview-questions/ | `/blog/ospf-interview-questions/` | interview-qa | Interview Questions | 39497 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 31 | https://www.imedita.com/blog/f5-interview-questions/ | `/blog/f5-interview-questions/` | interview-qa | Interview Questions | 39490 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 32 | https://www.imedita.com/blog/fortinet-interview-questions/ | `/blog/fortinet-interview-questions/` | interview-qa | Interview Questions | 39065 | 2023-12-23 | 2025-10-07 | Migrated & Verified |
| 33 | https://www.imedita.com/blog/top-cisco-ccna-voice-interview-questions/ | `/blog/top-cisco-ccna-voice-interview-questions/` | interview-qa | Interview Questions | 38981 | 2023-12-22 | 2025-10-07 | Migrated & Verified |
| 34 | https://www.imedita.com/blog/cisco-sd-wan-interview-questions/ | `/blog/cisco-sd-wan-interview-questions/` | interview-qa | Interview Questions | 38901 | 2023-12-22 | 2025-10-07 | Migrated & Verified |
| 35 | https://www.imedita.com/blog/osi-model-interview-questions-answers/ | `/blog/osi-model-interview-questions-answers/` | interview-qa | Interview Questions | 38269 | 2023-12-20 | 2025-10-07 | Migrated & Verified |
| 36 | https://www.imedita.com/blog/mpls-interview-questions/ | `/blog/mpls-interview-questions/` | interview-qa | Interview Questions | 37727 | 2023-12-16 | 2025-10-07 | Migrated & Verified |
| 37 | https://www.imedita.com/blog/network-security-engineer-resume-samples/ | `/blog/network-security-engineer-resume-samples/` | resume-sample | Resume Samples | 40517 | 2024-01-02 | 2025-10-07 | Migrated & Verified |
| 38 | https://www.imedita.com/blog/ccna-resume-samples-for-network-engineers/ | `/blog/ccna-resume-samples-for-network-engineers/` | resume-sample | Resume Samples | 38257 | 2023-12-20 | 2025-10-07 | Migrated & Verified |
| 39 | https://www.imedita.com/blog/top-networking-courses/ | `/blog/top-networking-courses/` | listicle-tool | Career & Tools | 38278 | 2023-12-20 | 2025-10-07 | Migrated & Verified |
| 40 | https://www.imedita.com/blog/top-networking-companies-in-india/ | `/blog/top-networking-companies-in-india/` | listicle-tool | Career & Tools | 38246 | 2023-12-20 | 2025-10-07 | Migrated & Verified |
| 41 | https://www.imedita.com/blog/top-10-list-of-network-simulation-tools/ | `/blog/top-10-list-of-network-simulation-tools/` | listicle-tool | Career & Tools | 38239 | 2023-12-20 | 2025-10-07 | Migrated & Verified |
