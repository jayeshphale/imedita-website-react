# Complete Inventory & Baseline Audit of All 41 I-Medita Blog Pages

**Capture Source:** Live `https://www.imedita.com/blog/<slug>/` HTML (`41/41 HTTP 200 OK`) + WordPress REST API (`/wp-json/wp/v2/posts`)  
**Audit Date:** December 7, 2026

---

## 1. Executive Baseline Summary

- **Total In-Scope Blog Pages Audited:** `41 / 41` (plus new React `/blog/` hub page added alongside).
- **Total Pure Editorial Words (excluding shared Astra/Elementor sidebar & footer carousels):** **58,263 words**.
- **Total Extracted Visuals (Hero + Inline Editorial CloudFront/S3 Images via data-lzl-src & src):** **58 images**.
- **Total Inline Data Tables:** **8 tables**.
- **WordPress Baseline Technical Findings:**
  1. **Universal Sidebar & Carousel Noise in WP DOM:** Every Elementor post mixed shared `"Popular Courses"` (`bdt-review-card-carousel`), HubSpot demo forms, and `"You Might Also Like"` carousels inside `wp-post`, inflating naive word counts while hiding the real editorial boundary inside Widget `[2]` (`text-editor.default`).
  2. **Missing H1 on WP Live Page (`#15 top-ccnp-interview-questions-guide`):** The live WordPress heading widget used `<h2>` (`h1WP = 0`), leaving the page with zero semantic `<h1>`.
  3. **Missing JSON-LD & Date Meta Tags:** WordPress output only `BreadcrumbList` schema (`0` `BlogPosting` / `Article` schemas and `0` exposed `<meta property="article:published_time">`), even though the WordPress REST API holds genuine creation and modified timestamps (`2024–2025`).
  4. **Lazy-Load Image Masking (`data-lzl-src`):** All inline diagrams and screenshots (e.g., AWS tiers diagram, CCIE lab booking screenshots, resume preview) used `data:image/svg+xml` placeholders with true URLs in `data-lzl-src` + `<noscript>`.
  5. **Outdated Vendor Certification Pricing / Retired Exams:** Palo Alto retired `PCNSA` (Aug 2024) and `PCNSE` (Jul 2025), F5 retired `Exam 101` (May 2025) for modular `F5CAB1–5`, and Fortinet updated `FCP`/`FCSS` fees on Nov 2, 2026 (`$210` / `$420 USD`).
  6. **Sibling Topic Overlap (`#23` vs `#36` MPLS):** Both `100-top-mpls-interview-questions-and-answers` (`1,124` words, `<br>`-separated rapid revision list) and `mpls-interview-questions` (`1,173` words, conceptual L2/L3VPN Q&As) target MPLS interview queries without cross-linking or distinct differentiation.

---

## 2. Page-by-Page WordPress Baseline Inventory (All 41 URLs)

| # | Slug | Group | WP Title | Pure Words | H2 / H3 | Lists (`li`) | Tables | Body Imgs | WP H1? | WP Modified |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | `aws-certification-cost` | `cost-guide` | Your Guide to AWS Certification Cost - AWS Certification Price | 1,381 | 0 / 11 | 15 (84) | 1 | 2 | Yes | 2025-10-07 |
| 2 | `palo-alto-certification-cost` | `cost-guide` | Palo Alto Certification Cost : A Comprehensive Guide | 966 | 6 / 0 | 3 (19) | 1 | 1 | Yes | 2025-10-07 |
| 3 | `f5-certification-cost` | `cost-guide` | F5 Certification Cost Revealed: A Comprehensive Guide | 1,150 | 8 / 1 | 4 (26) | 1 | 1 | Yes | 2025-10-07 |
| 4 | `cisco-certification-cost` | `cost-guide` | Cisco Certification Cost: A Comprehensive Guide | 1,652 | 10 / 0 | 6 (26) | 1 | 1 | Yes | 2025-10-07 |
| 5 | `ccie-lab-exam-locations-and-centers` | `tech-guide` | Discover CCIE Lab Exam Locations and Centers | 602 | 1 / 9 | 7 (23) | 0 | 1 | Yes | 2025-10-07 |
| 6 | `cisco-ccnp-encor-350-401-certification` | `tech-guide` | What is Cisco CCNP ENCOR 350 401 Certification | 1,057 | 9 / 16 | 4 (43) | 0 | 0 | Yes | 2025-10-07 |
| 7 | `ccie-verification-tool-how-to-verify-ccie-number` | `tech-guide` | CCIE Verification Tool >> How to Verify Your CCIE Number | 428 | 4 / 0 | 1 (8) | 0 | 4 | Yes | 2025-10-07 |
| 8 | `top-network-security-certifications` | `listicle-tool` | 13 Top Network Security Certifications | 2,192 | 5 / 0 | 14 (96) | 0 | 0 | Yes | 2025-10-07 |
| 9 | `ccie-lab-booking-process-step-by-step-guide` | `tech-guide` | Cisco CCIE Lab Booking Process- Step by Step CCIE Booking | 1,122 | 8 / 7 | 7 (37) | 0 | 6 | Yes | 2025-10-07 |
| 10 | `fortinet-certification-cost` | `cost-guide` | Fortinet Certification Cost \| Fortinet Certifications | 1,277 | 9 / 5 | 2 (9) | 3 | 0 | Yes | 2025-10-07 |
| 11 | `cisco-certification-verification` | `tech-guide` | Cisco Certification Verification Process Steps | 874 | 9 / 22 | 0 (0) | 0 | 0 | Yes | 2025-10-07 |
| 12 | `cyber-security-interview-questions` | `interview-qa` | Top 200+ Cyber Security Interview Questions & Answers | 3,045 | 5 / 49 | 46 (260) | 0 | 0 | Yes | 2025-10-07 |
| 13 | `network-engineer-interview-questions` | `interview-qa` | Top 200+ Network Engineer Interview Questions & Answers | 2,164 | 4 / 0 | 20 (214) | 0 | 0 | Yes | 2025-10-07 |
| 14 | `ethical-hacking-interview-questions` | `interview-qa` | 150+ Top Ethical Hacking Interview Questions | 1,817 | 7 / 0 | 1 (150) | 0 | 0 | Yes | 2025-10-07 |
| 15 | `top-ccnp-interview-questions-guide` | `interview-qa` | 150+ Top CCNP Interview Questions for Network Engineers | 1,480 | 5 / 0 | 1 (150) | 0 | 0 | **No (H2)** | 2025-10-07 |
| 16 | `routing-interview-questions` | `interview-qa` | 150+ Top Routing Interview Questions for Network Engineers | 1,526 | 5 / 49 | 49 (151) | 0 | 0 | Yes | 2025-10-07 |
| 17 | `dhcp-interview-questions` | `interview-qa` | 150+ Top DHCP Interview Questions and Answers | 1,218 | 3 / 0 | 1 (150) | 0 | 0 | Yes | 2025-10-07 |
| 18 | `top-ccna-interview-questions` | `interview-qa` | 200+ Top CCNA Interview Questions for Network Engineers | 1,856 | 8 / 5 | 1 (200) | 0 | 0 | Yes | 2026-01-09 |
| 19 | `vpn-interview-questions` | `interview-qa` | 150+ Top VPN Interview Questions for Network Engineers | 1,208 | 5 / 2 | 1 (97) | 0 | 0 | Yes | 2025-10-07 |
| 20 | `checkpoint-interview-questions` | `interview-qa` | 150+ Top Checkpoint Interview Questions | 1,802 | 5 / 49 | 49 (150) | 0 | 0 | Yes | 2025-10-07 |
| 21 | `eigrp-interview-questions` | `interview-qa` | 150+ Top EIGRP Interview Questions and Answers | 997 | 8 / 0 | 4 (100) | 0 | 0 | Yes | 2025-10-07 |
| 22 | `top-bgp-interview-questions` | `interview-qa` | 150+ Top BGP Interview Questions & Answers | 689 | 5 / 14 | 15 (50) | 0 | 0 | Yes | 2025-10-07 |
| 23 | `100-top-mpls-interview-questions-and-answers` | `interview-qa` | 100+ Top MPLS Interview Questions and Answers » | 1,124 | 0 / 0 | 0 (0) | 0 | 0 | Yes | 2025-10-07 |
| 24 | `cisco-asa-interview-questions` | `interview-qa` | 100+ Top Cisco ASA Interview Questions - FTD Questions | 883 | 6 / 4 | 5 (68) | 0 | 0 | Yes | 2025-10-07 |
| 25 | `switching-interview-questions` | `interview-qa` | 100+ Top Switching Interview Questions | 548 | 1 / 9 | 9 (50) | 0 | 0 | Yes | 2025-10-07 |
| 26 | `tcp-ip-interview-questions` | `interview-qa` | 100+ Top TCP IP Interview Questions | 1,690 | 10 / 0 | 2 (124) | 0 | 0 | Yes | 2025-10-07 |
| 27 | `palo-alto-interview-questions` | `interview-qa` | 150+ Top Palo Alto Firewall Interview Questions | 2,112 | 5 / 3 | 1 (150) | 0 | 0 | Yes | 2025-10-07 |
| 28 | `ccie-interview-questions` | `interview-qa` | 200+ Top CCIE Interview Questions | 1,915 | 5 / 0 | 1 (200) | 0 | 0 | Yes | 2025-10-07 |
| 29 | `top-networking-scenario-based-questions` | `interview-qa` | Top 100 Networking Scenario Based Questions | 2,127 | 4 / 0 | 2 (104) | 0 | 0 | Yes | 2025-10-07 |
| 30 | `ospf-interview-questions` | `interview-qa` | 100+ Top OSPF Interview Questions & Answers | 841 | 4 / 0 | 1 (100) | 0 | 0 | Yes | 2025-10-07 |
| 31 | `f5-interview-questions` | `interview-qa` | 100+ F5 Interview Questions \| F5 Load Balancer Questions | 1,508 | 2 / 0 | 2 (105) | 0 | 0 | Yes | 2025-10-07 |
| 32 | `fortinet-interview-questions` | `interview-qa` | 100+ Top Fortinet Interview Questions | 1,244 | 2 / 0 | 2 (105) | 0 | 0 | Yes | 2025-10-07 |
| 33 | `top-cisco-ccna-voice-interview-questions` | `interview-qa` | Top 50+ Cisco Voice Interview Questions | 1,326 | 9 / 0 | 2 (55) | 0 | 0 | Yes | 2025-10-07 |
| 34 | `cisco-sd-wan-interview-questions` | `interview-qa` | Top 50+ Cisco SD-WAN Interview Questions and Answers | 1,640 | 12 / 0 | 8 (61) | 0 | 0 | Yes | 2025-10-07 |
| 35 | `osi-model-interview-questions-answers` | `interview-qa` | Unlock Success: Top 50 OSI Model Interview Questions | 1,362 | 7 / 11 | 5 (85) | 0 | 0 | Yes | 2025-10-07 |
| 36 | `mpls-interview-questions` | `interview-qa` | 100+ Top MPLS Interview Questions and Answers | 1,173 | 6 / 0 | 1 (100) | 0 | 0 | Yes | 2025-10-07 |
| 37 | `network-security-engineer-resume-samples` | `resume-sample` | Top 5 Network Security Engineer Resume Samples | 1,235 | 5 / 0 | 8 (65) | 1 | 1 | Yes | 2025-10-07 |
| 38 | `ccna-resume-samples-for-network-engineers` | `resume-sample` | CCNA Resume Samples - Top 5 Perfect CCNA Resumes | 1,685 | 6 / 1 | 4 (96) | 0 | 0 | Yes | 2025-10-07 |
| 39 | `top-networking-courses` | `listicle-tool` | 10 Top Networking Courses -Take Your Career to Next Level | 2,092 | 19 / 0 | 2 (24) | 0 | 0 | Yes | 2025-10-07 |
| 40 | `top-networking-companies-in-india` | `listicle-tool` | Top Networking Companies in India | 1,367 | 16 / 20 | 2 (39) | 0 | 0 | Yes | 2025-10-07 |
| 41 | `top-10-list-of-network-simulation-tools` | `listicle-tool` | Top 10 Most Popular Network Simulation Tools | 1,888 | 10 / 41 | 3 (70) | 0 | 0 | Yes | 2025-10-07 |

---

*Machine-readable inventory exported alongside in `seo-audit-2026/BLOG_INVENTORY_AND_BASELINE.json`.*