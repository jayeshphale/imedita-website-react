# Blog 14-Viewport Responsive & Functional QA Report

**Audit Date:** December 7, 2026  
**Viewports Tested Per Page (14):** `320x568`, `360x800`, `375x812`, `390x844`, `414x896`, `430x932`, `768x1024`, `820x1180`, `1024x768`, `1280x720`, `1366x768`, `1440x900`, `1600x900`, `1920x1080`

---

## 1. Automated Execution Summary

- **Blog Hub (`/blog/`):** Title=`I-Medita Technical Blog: Networking, Cybersecurity & Cloud Guides`, H1 Count=`1`, Canonical=`https://www.imedita.com/blog/`
- **Invalid Blog Route (`/blog/non-existent-slug-qa-test/`):** Rendered explicit 404 heading `We couldn't find that blog article` with robots meta `noindex, nofollow` (no fake redirect to `/`).
- **Total Live Viewport Layout Checks Executed:** `574` (`41` article routes × `14` viewports)
- **Routes with Horizontal Overflow (`scrollWidth > innerWidth`):** **0 / 41**
- **Runtime JavaScript / Uncaught Console Exceptions:** **0**

---

## 2. Per-Page Responsive Overflow & Anchor Check

| # | Slug | Viewports Tested | Overflow Failures | Status |
| :---: | :--- | :---: | :---: | :---: |
| 1 | `aws-certification-cost` | 14 / 14 | 0 | PASS (0px overflow) |
| 2 | `palo-alto-certification-cost` | 14 / 14 | 0 | PASS (0px overflow) |
| 3 | `f5-certification-cost` | 14 / 14 | 0 | PASS (0px overflow) |
| 4 | `cisco-certification-cost` | 14 / 14 | 0 | PASS (0px overflow) |
| 5 | `ccie-lab-exam-locations-and-centers` | 14 / 14 | 0 | PASS (0px overflow) |
| 6 | `cisco-ccnp-encor-350-401-certification` | 14 / 14 | 0 | PASS (0px overflow) |
| 7 | `ccie-verification-tool-how-to-verify-ccie-number` | 14 / 14 | 0 | PASS (0px overflow) |
| 8 | `top-network-security-certifications` | 14 / 14 | 0 | PASS (0px overflow) |
| 9 | `ccie-lab-booking-process-step-by-step-guide` | 14 / 14 | 0 | PASS (0px overflow) |
| 10 | `fortinet-certification-cost` | 14 / 14 | 0 | PASS (0px overflow) |
| 11 | `cisco-certification-verification` | 14 / 14 | 0 | PASS (0px overflow) |
| 12 | `cyber-security-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 13 | `network-engineer-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 14 | `ethical-hacking-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 15 | `top-ccnp-interview-questions-guide` | 14 / 14 | 0 | PASS (0px overflow) |
| 16 | `routing-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 17 | `dhcp-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 18 | `top-ccna-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 19 | `vpn-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 20 | `checkpoint-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 21 | `eigrp-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 22 | `top-bgp-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 23 | `100-top-mpls-interview-questions-and-answers` | 14 / 14 | 0 | PASS (0px overflow) |
| 24 | `cisco-asa-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 25 | `switching-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 26 | `tcp-ip-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 27 | `palo-alto-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 28 | `ccie-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 29 | `top-networking-scenario-based-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 30 | `ospf-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 31 | `f5-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 32 | `fortinet-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 33 | `top-cisco-ccna-voice-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 34 | `cisco-sd-wan-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 35 | `osi-model-interview-questions-answers` | 14 / 14 | 0 | PASS (0px overflow) |
| 36 | `mpls-interview-questions` | 14 / 14 | 0 | PASS (0px overflow) |
| 37 | `network-security-engineer-resume-samples` | 14 / 14 | 0 | PASS (0px overflow) |
| 38 | `ccna-resume-samples-for-network-engineers` | 14 / 14 | 0 | PASS (0px overflow) |
| 39 | `top-networking-courses` | 14 / 14 | 0 | PASS (0px overflow) |
| 40 | `top-networking-companies-in-india` | 14 / 14 | 0 | PASS (0px overflow) |
| 41 | `top-10-list-of-network-simulation-tools` | 14 / 14 | 0 | PASS (0px overflow) |