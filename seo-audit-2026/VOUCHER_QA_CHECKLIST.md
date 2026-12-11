# I-Medita Voucher Pages — Automated & Visual QA Verification Checklist

**QA Execution Date:** 2026-12-11  
**Test Harness:** `scratch/qa_29_vouchers_all_viewports.cjs` (Production build via `vite preview` + Headless Google Chrome DevTools Protocol across **30 canonical routes × 8 viewports = 240 viewport renders**, plus 404, alias, CRM form, and screenshot checks)  
**Viewports Tested (px width):** `320`, `375`, `390`, `414`, `768`, `820`, `1024`, `1440`

---

## 1. Aggregate Pass/Fail Gate Summary

| Verification Gate | Expected | Observed Result | Status |
|---|---|---|---|
| **`oxlint` Static Analysis (8 modified files)** | 0 errors, 0 warnings | `0 warnings and 0 errors` | PASS |
| **Production Build (`npm run build`)** | Clean bundle emission | `✓ built cleanly (2299 modules)` | PASS |
| **30-Route Canonical Tag Uniqueness** | Exact match to production `www.imedita.com` canonical | `canonicalFails: 0 / 30` | PASS |
| **30-Route H1 Integrity** | Exactly 1 H1 per route | `30 / 30 H1=1` | PASS |
| **Desktop & Tablet Side-by-Side Hero (`768px` & `1024px`)** | Form rendered beside text row | `tabletHeroFails: 0 / 30` | PASS |
| **Horizontal Overflow Across 240 Viewport Checks** | `scrollWidth <= innerWidth` everywhere | `overflowFails: 0 / 240` | PASS |
| **Broken Image Detection (`naturalWidth === 0`)** | 0 broken `<img>` elements | `brokenImgs total: 0` | PASS |
| **Runtime JS Exceptions (`Runtime.exceptionThrown`)** | 0 uncaught browser exceptions | `consoleErrors: 0` | PASS |
| **Unknown Voucher Slug 404 Behavior** | Dedicated UI + `noindex, nofollow` | `{"h1":"We couldn't find that certification voucher page","robots":"noindex, nofollow"}` | PASS |
| **Legacy URL Alias (`/vouchers/cisco`)** | Loads Cisco category & resolves canonical `/voucher/cisco/` | `{"h1":"Buy Cisco Certification Voucher – Cisco Exam Discount Vouchers","canonical":"https://www.imedita.com/voucher/cisco/"}` | PASS |
| **CRM Fail-Closed Honest Enquiry Submission** | Shows honest fallback without fake saved confirmation | Observed `Automated CRM backend is not connected in this preview environment...` | PASS |

---

## 2. Per-Route Verification Matrix (All 30 Voucher Routes)

| # | Canonical Route | H1 Count | Canonical | WP Raw Words | Rendered Page Words | Tables | FAQs | Broken Imgs | Broken TOC | Tablet Split Hero | Responsive (8 Viewports) |
|---:|---|---:|---|---:|---:|---|---:|---:|---:|---|---|
| #1 | `/voucher/comptia-cysa-plus-exam-voucher/` | 1 | PASS | 899 | 1624 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #2 | `/voucher/cisco/` | 1 | PASS | 1892 | 2413 | 3/3 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #3 | `/voucher/ceh-exam-voucher-discount/` | 1 | PASS | 675 | 1379 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #4 | `/voucher/comptia/` | 1 | PASS | 1914 | 2617 | 2/2 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #5 | `/voucher/comptia-cloud-plus-exam-voucher/` | 1 | PASS | 773 | 1521 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #6 | `/voucher/ccna-exam-voucher-discount/` | 1 | PASS | 1143 | 1714 | 2/2 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #7 | `/voucher/ceh-ilab-voucher-ceh-lab-cyberq/` | 1 | PASS | 985 | 1652 | 0/0 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #8 | `/vouchers/ec-council/` | 1 | PASS | 1549 | 2371 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #9 | `/voucher/edrp-disaster-recovery-professional/` | 1 | PASS | 873 | 1548 | 2/2 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #10 | `/voucher/ec-council-ecde-exam-voucher/` | 1 | PASS | 1165 | 1867 | 0/0 | 4 | 0 | 0 | PASS | PASS (0/8) |
| #11 | `/voucher/ccnp-exam-voucher-discount/` | 1 | PASS | 1034 | 1624 | 3/3 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #12 | `/voucher/chfi-computer-hacking-forensic-investigator/` | 1 | PASS | 1074 | 1822 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #13 | `/voucher/aws/` | 1 | PASS | 1839 | 2488 | 2/2 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #14 | `/voucher/cnd-certified-network-defender/` | 1 | PASS | 1006 | 1627 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #15 | `/voucher/comptia-pentest-plus-exam-voucher/` | 1 | PASS | 1143 | 1839 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #16 | `/voucher/ccse-cloud-security-engineer/` | 1 | PASS | 984 | 1655 | 0/0 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #17 | `/voucher/aws-solutions-architect-associate-voucher/` | 1 | PASS | 893 | 1478 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #18 | `/voucher/comptia-linux-plus-exam-voucher/` | 1 | PASS | 1023 | 1698 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #19 | `/voucher/csa-certified-soc-analyst-ec-council/` | 1 | PASS | 726 | 1456 | 0/0 | 4 | 0 | 0 | PASS | PASS (0/8) |
| #20 | `/voucher/ctia-certified-threat-intelligence-analyst/` | 1 | PASS | 1011 | 1709 | 0/0 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #21 | `/voucher/ecss-security-specialist/` | 1 | PASS | 998 | 1630 | 0/0 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #22 | `/voucher/comptia-network-plus-exam-voucher/` | 1 | PASS | 983 | 1690 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #23 | `/voucher/comptia-security-plus-exam-voucher/` | 1 | PASS | 912 | 1585 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #24 | `/voucher/comptia-a-plus-exam-voucher/` | 1 | PASS | 879 | 1591 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #25 | `/voucher/eces-encryption-specialist/` | 1 | PASS | 999 | 1670 | 0/0 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #26 | `/voucher/comptia-server-plus-exam-voucher/` | 1 | PASS | 1063 | 1719 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #27 | `/voucher/ecih-incident-handling/` | 1 | PASS | 905 | 1585 | 1/1 | 4 | 0 | 0 | PASS | PASS (0/8) |
| #28 | `/voucher/cct-cybersecurity-technician-ec-council/` | 1 | PASS | 1126 | 1797 | 0/0 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #29 | `/voucher/cpent-exam-discount/` | 1 | PASS | 1169 | 1834 | 1/1 | 5 | 0 | 0 | PASS | PASS (0/8) |
| #0 | `/vouchers/` | 1 | PASS | 379 | 1735 | 0/0 | 0 | 0 | 0 | PASS | PASS (0/8) |

---

## 3. Visual Screenshot Inspection Summary

Screenshots captured across desktop (`1440px`), tablet (`768px`), and mobile (`390px`) for representative hub, category, and high-traffic exam pages (`voucher_qa_vouchers_*`, `voucher_qa_voucher__cisco_*`, `voucher_qa_vouchers__ec-council_*`, `voucher_qa_voucher__ccna-exam-voucher-discount_*`, `voucher_qa_voucher__comptia-security-plus-exam-voucher_*`, `voucher_qa_voucher__aws-solutions-architect-associate-voucher_*`):

- **Desktop (`1440×900`):** Full I-Medita blue top utility bar + white nav + dark `#061733` blueprint hero with crisp high-contrast form card on the right, clean overview snapshot cards, readable 68ch typography column paired with sticky ToC aside, and full footer.
- **Tablet (`768×1024`):** Hero text + highlights + CTAs remain side-by-side beside the right-hand enquiry form without wrapping prematurely below hero text; `CourseStickyNav` sits cleanly below the hero.
- **Mobile (`390×844` / `320×640`):** Stacks cleanly (H1 -> tagline -> highlights -> CTAs -> badge card -> form), fixed dual-action bottom CTA bar (`Get Voucher Price` + `WhatsApp Us`), `0px` horizontal overflow.
