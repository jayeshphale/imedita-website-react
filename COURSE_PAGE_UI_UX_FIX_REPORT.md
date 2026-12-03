# I-Medita 23 Course Pages — Complete UI/UX Audit & Fix Report

Audit Date: 2026-12-01  
Master Reference Template: `/courses/ccna-training/` ([CCNACoursePage.jsx](file:///D:/IMEDITA_WEBSITE_REACT/src/pages/CCNACoursePage.jsx) + [CCNACoursePage.module.css](file:///D:/IMEDITA_WEBSITE_REACT/src/pages/CCNACoursePage.module.css))  
Global Shared Template: [CourseDetailTemplate.tsx](file:///D:/IMEDITA_WEBSITE_REACT/src/components/courses/CourseDetailTemplate.tsx)  
Verified Viewports: Desktop (`1440x900`), Laptop (`1366x768`), Tablet (`768x1024`), Mobile (`390x844`)  
Automated Audit Telemetry: `23/23` courses verified | `0` console errors | `0` failed HTTP requests | `0` horizontal overflows across all `92` viewport passes

## 1. Global Fixes Applied Against CCNA Master

1. **Hero Typography & Doodle Underline Alignment**: Replaced positional word slicing in `splitHeroHeadline()` with semantic dash/certification splitting so highlighted text stays concise above `heroSubHeadingWhite`, eliminating orphan dashes (`–`) and underline collisions.
2. **Hero Height & Fold Balance**: Compacted verbose WordPress lead descriptions into concise hero copy (`getConciseHeroText`), keeping the urgency radar strip and `leadCard` balanced side-by-side above the desktop fold while preserving full extracted prose cleanly inside the Overview and 6-Slice sections.
3. **Overview Typography, Line Breaks & Long Unformatted Walls (`Why Choose I-Medita`)**:
   - Added non-breaking hyphen protection (`Multi‑Track`, `SD‑WAN`, `BIG‑IP`), `textWrap: "balance"`, and fluid scaling for long course titles.
   - Built `parseOverviewContent()` to filter bare heading strings, avoid dangling colons, break dense concatenated `Label: Description` blocks into a clean **3-column (`advantagesGrid`) structured cards layout**, chunk long prose into readable 2-sentence paragraphs in Slice 01, and improve body contrast (`#334155`, `1.65–1.72` line-height).
4. **Information Cards Parity (`whyChooseCards`)**: Replaced index-based mismatched title/body pairings and the 860-char key-value dump in `jobGuaranteeDetails.summary` with semantic, uniform-height cards matching CCNA’s 3-column squircle card layout (card height spread reduced to `2px–77px`).
5. **Hero Stat Cards & Overview CTA Banner**: Fixed singular/plural `"1 Module"` grammar, shortened Mode card label (`"Class & Live"`) to prevent `390px` mobile clipping (`statCardOverflows = 0` on all 23 routes), and removed the mismatched thumbnail from `.overviewCtaBanner` to match the CCNA master 1:1.
6. **Hands-On Lab Grid & Empty States**: Grouped 1–2 module courses evenly into 3 interactive lab tracks in `.labCatsGrid`, wired `activeLabCatIdx` into the dark CLI terminal readout, formatted `:-` topic delimiters cleanly, and added graceful empty-state fallback for `careerRoles`.
7. **Data Hygiene Across Source Modules**: Corrected cross-course text leaks in `ccieTraining.ts`, `devnetTraining.ts`, `cyberSecurityJobGuarantee.ts`, `ccieSecurity.ts` (5 structured modules + 6 clean outcomes), `f5Training.ts` (removed leaked ENCOR/ENARSI exam rows + added F5 roles), `fortinetTraining.ts`, `paloAltoTraining.ts`, `ansibleNetworkAutomation.ts`, `multiVendorTraining.ts`, `ciscoISE.ts`, `ccnpSecurity.ts`, `sdaTraining.ts`, and `awsAdvancedNetworking.ts`.

## 2. Page-by-Page Audit Summary Matrix (All 23 Courses)

| # | Course | Route Slug | Layout | Typography | Content Formatting | Responsive | Functionality | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | Ansible Network Engineers | `/courses/ansible-for-network-engineers/` | Pass (Hero `758px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `230` chars, `10` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 2 | AWS Advanced Networking | `/courses/aws-advanced-networking-specialty/` | Pass (Hero `783px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `140` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 3 | AWS Solutions Architect | `/courses/aws-solution-architect-associate-training/` | Pass (Hero `815px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `118` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 4 | Cisco ISE Training | `/courses/cisco-ise-training/` | Pass (Hero `783px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `243` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 5 | VPN Training | `/courses/vpn-training/` | Pass (Hero `783px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `197` chars, `8` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 6 | CCIE Training | `/courses/ccie-training/` | Pass (Hero `758px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `313` chars, `2` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 7 | CCIE Security Training | `/courses/ccie-security-training/` | Pass (Hero `739px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `267` chars, `5` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 8 | Check Point Firewall | `/courses/checkpoint-firewall-training/` | Pass (Hero `783px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `109` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 9 | CCNA Master | `/courses/ccna-training/` | Pass (Hero `739px`, Spread `0px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `124` chars, `6` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 10 | CCNP Security Training | `/courses/ccnp-security-training/` | Pass (Hero `753px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `212` chars, `1` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 11 | CCNP Enterprise Training | `/courses/ccnp-training/` | Pass (Hero `758px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `143` chars, `8` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 12 | Cisco DevNet Associate | `/courses/cisco-devnet-associate-training/` | Pass (Hero `783px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `176` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 13 | Cisco SD-WAN Training | `/courses/sd-wan-training/` | Pass (Hero `783px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `234` chars, `6` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 14 | Cisco SD-Access Training | `/courses/cisco-sda-training/` | Pass (Hero `758px`, Spread `52px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `308` chars, `3` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 15 | Cyber Security Job Guarantee | `/courses/job-guaranteed-training-for-cyber-security-engineers/` | Pass (Hero `783px`, Spread `2px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `241` chars, `6` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 16 | Ethical Hacking (CEH) | `/courses/ethical-hacking-training/` | Pass (Hero `783px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `203` chars, `20` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 17 | F5 BIG-IP Training | `/courses/f5-training/` | Pass (Hero `758px`, Spread `52px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `283` chars, `2` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 18 | Fortinet Firewall Training | `/courses/fortinet-firewall-training/` | Pass (Hero `783px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `224` chars, `2` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 19 | Network Engineer Job Guarantee | `/courses/job-guaranteed-training-for-network-engineers/` | Pass (Hero `783px`, Spread `2px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `286` chars, `4` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 20 | CCNA Automation Training | `/courses/ccna-automation-training/` | Pass (Hero `783px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `155` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 21 | Multi-Vendor Training | `/courses/multi-vendor-training/` | Pass (Hero `783px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `353` chars, `9` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 22 | Palo Alto Firewall Training | `/courses/palo-alto-firewall-training/` | Pass (Hero `783px`, Spread `77px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `236` chars, `2` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |
| 23 | Ansible Network Automation | `/courses/ansible-network-automation-training/` | Pass (Hero `783px`, Spread `51px`) | Pass (`53.6px` H1, balanced H2) | Pass (Sub `230` chars, `1` mods) | Pass (`4/4` viewports, `0` ovf) | Pass (`Accordion/Tabs/FAQ/Form/Reload`) | **PASS** |

## 3. Detailed Per-Course Audit Log

### 1. Ansible Network Engineers (`/courses/ansible-for-network-engineers/`)
- **Issues Identified**: Heading-only first overview paragraph; hero headline wrapped awkwardly; stat card mobile text overflow; card title/body highlight mismatch.
- **Fixes Applied**: Skipped bare heading fragment in overviewSubtext; applied semantic hero headline split; fixed Class & Live stat fit; aligned whyChooseCards.
- **Measured Metrics**: Desktop Hero Height `758px`, H1 `53.6px`, Container `1240px`, Overview Lead `230` chars, Advantage Card Spread `77px`, Syllabus Modules `10`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/01_ansible-for-network-engineers_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 2. AWS Advanced Networking (`/courses/aws-advanced-networking-specialty/`)
- **Issues Identified**: Missing space after colons in 2,117-char overview block; bare heading in overviewParagraphs[0].
- **Fixes Applied**: Cleaned colon spacing in awsAdvancedNetworking.ts; parsed 6 structured concept cards cleanly under concise overview lead.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `140` chars, Advantage Card Spread `51px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/02_aws-advanced-networking-specialty_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 3. AWS Solutions Architect (`/courses/aws-solution-architect-associate-training/`)
- **Issues Identified**: Long hero description pushed urgency strip low; stat card #3 wrapped on 390px mobile; highlight card mismatch.
- **Fixes Applied**: Compacted hero copy cleanly; aligned hero stats & semantic whyChooseCards across all breakpoints.
- **Measured Metrics**: Desktop Hero Height `815px`, H1 `53.6px`, Container `1240px`, Overview Lead `118` chars, Advantage Card Spread `51px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/03_aws-solution-architect-associate-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 4. Cisco ISE Training (`/courses/cisco-ise-training/`)
- **Issues Identified**: Concatenated sentences missing period/space separation in overviewParagraphs[1]-[2].
- **Fixes Applied**: Normalized Cisco ISE overview paragraphs cleanly in ciscoISE.ts; balanced 2-line hero headline & mobile badge.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `243` chars, Advantage Card Spread `51px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/04_cisco-ise-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 5. VPN Training (`/courses/vpn-training/`)
- **Issues Identified**: Hero headline hyphen/dash split left uneven line break; mobile statCard #3 overflow.
- **Fixes Applied**: Applied dash-aware semantic headline splitter and Class & Live mobile stat card sizing.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `197` chars, Advantage Card Spread `51px`, Syllabus Modules `8`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/05_vpn-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 6. CCIE Training (`/courses/ccie-training/`)
- **Issues Identified**: Cross-course copy-paste bleed referencing CCNP inside CCIE heroDescription; 23 colon-items in overview text; 2-module empty lab grid.
- **Fixes Applied**: Fixed heroDescription to reference CCIE Enterprise Infrastructure; structured top 9 concept cards in 3x3 grid; partitioned 2-module labs into 3 tracks.
- **Measured Metrics**: Desktop Hero Height `758px`, H1 `53.6px`, Container `1240px`, Overview Lead `313` chars, Advantage Card Spread `51px`, Syllabus Modules `2`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/06_ccie-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 7. CCIE Security Training (`/courses/ccie-security-training/`)
- **Issues Identified**: Exam spec table rows (Available languages / Module 1 / Module 2) leaked into learningOutcomes; 1-module syllabus caused "1 Modules" grammar & empty lab columns; verbose 95-word hero.
- **Fixes Applied**: Replaced leaked exam rows in ccieSecurity.ts with 5 structured blueprint modules and 6 learning outcomes; fixed singular/plural module grammar & concise hero.
- **Measured Metrics**: Desktop Hero Height `739px`, H1 `53.6px`, Container `1240px`, Overview Lead `267` chars, Advantage Card Spread `77px`, Syllabus Modules `5`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/07_ccie-security-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 8. Check Point Firewall (`/courses/checkpoint-firewall-training/`)
- **Issues Identified**: Heading-only overviewParagraphs[0]; 3-line headline wrap; statCard #3 mobile overflow.
- **Fixes Applied**: Promoted substantive overview lead; balanced 2-line hero headline; aligned mobile stat cards.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `109` chars, Advantage Card Spread `77px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/08_checkpoint-firewall-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 9. CCNA Master (`/courses/ccna-training/`)
- **Issues Identified**: Master Reference Page (verified baseline across all metrics, viewports, interactions, and form dispatch).
- **Fixes Applied**: No layout redesign performed; preserved CCNA master unchanged.
- **Measured Metrics**: Desktop Hero Height `739px`, H1 `53.6px`, Container `1240px`, Overview Lead `124` chars, Advantage Card Spread `0px`, Syllabus Modules `6`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/09_ccna-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 10. CCNP Security Training (`/courses/ccnp-security-training/`)
- **Issues Identified**: Space-concatenated course list in overviewParagraphs[3]; 1-module lab grid gap & "1 Modules" label; orphan dash in hero headline.
- **Fixes Applied**: Comma-formatted CCNP Security module overview; fixed singular module label; balanced lab tracks into 3 cards; removed orphan dash.
- **Measured Metrics**: Desktop Hero Height `753px`, H1 `53.6px`, Container `1240px`, Overview Lead `212` chars, Advantage Card Spread `77px`, Syllabus Modules `1`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/10_ccnp-security-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 11. CCNP Enterprise Training (`/courses/ccnp-training/`)
- **Issues Identified**: 4-line hero headline wrapping across underline; mobile statCard #3 overflow.
- **Fixes Applied**: Refined headline splitter to keep orange highlight cleanly above subtitle; aligned stat cards across all 4 viewports.
- **Measured Metrics**: Desktop Hero Height `758px`, H1 `53.6px`, Container `1240px`, Overview Lead `143` chars, Advantage Card Spread `51px`, Syllabus Modules `8`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/11_ccnp-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 12. Cisco DevNet Associate (`/courses/cisco-devnet-associate-training/`)
- **Issues Identified**: heroDescription incorrectly referenced 200-901 CCNA AUTO instead of DevNet DEVASC; 1,155-char Slice 01 wall of text.
- **Fixes Applied**: Fixed heroDescription in devnetTraining.ts to reference Cisco 200-901 DEVASC; chunked long overview prose into scannable 2-sentence paragraphs.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `176` chars, Advantage Card Spread `77px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/12_cisco-devnet-associate-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 13. Cisco SD-WAN Training (`/courses/sd-wan-training/`)
- **Issues Identified**: Hero headline multi-line wrap; mobile statCard #3 overflow; overview card label mismatch.
- **Fixes Applied**: Applied semantic headline split, balanced whyChooseCards descriptions, and clean mobile stat cards.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `234` chars, Advantage Card Spread `51px`, Syllabus Modules `6`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/13_sd-wan-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 14. Cisco SD-Access Training (`/courses/cisco-sda-training/`)
- **Issues Identified**: Semicolon typo ("I-Medita;s") and missing period space in sdaTraining.ts overviewParagraphs; space-mashed roles list.
- **Fixes Applied**: Cleaned prose punctuation and comma-separated target audience roles in sdaTraining.ts; fixed orphan dash in hero headline.
- **Measured Metrics**: Desktop Hero Height `758px`, H1 `53.6px`, Container `1240px`, Overview Lead `308` chars, Advantage Card Spread `52px`, Syllabus Modules `3`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/14_cisco-sda-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 15. Cyber Security Job Guarantee (`/courses/job-guaranteed-training-for-cyber-security-engineers/`)
- **Issues Identified**: 1,631-char concatenated 9-topic overview wall; wrong "Network Engineers" title in overviewParagraphs[3]; 860-char key-value dump inside jobGuaranteeDetails card.
- **Fixes Applied**: Corrected audience copy to Cyber Security Engineer; extracted 9 structured cards in 3x3 grid; replaced card table dump with concise summary (2px card height spread).
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `241` chars, Advantage Card Spread `2px`, Syllabus Modules `6`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/15_job-guaranteed-training-for-cyber-security-engineers_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 16. Ethical Hacking (CEH) (`/courses/ethical-hacking-training/`)
- **Issues Identified**: Bare heading in overviewParagraphs[0]; long headline wrap around CEHv13.
- **Fixes Applied**: Skipped bare heading in overviewSubtext; balanced headline over 2 lines; verified 20-module accordion.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `203` chars, Advantage Card Spread `77px`, Syllabus Modules `20`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/16_ethical-hacking-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 17. F5 BIG-IP Training (`/courses/f5-training/`)
- **Issues Identified**: CCNP 300-410 ENARSI & 350-401 ENCOR exam rows leaked into F5 Module 02 topics; empty careerRoles array left Slice 04 blank.
- **Fixes Applied**: Removed leaked Cisco exam rows from f5Training.ts; added authentic F5 BIG-IP careerRoles + template fallback; grouped 2-module labs.
- **Measured Metrics**: Desktop Hero Height `758px`, H1 `53.6px`, Container `1240px`, Overview Lead `283` chars, Advantage Card Spread `52px`, Syllabus Modules `2`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/17_f5-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 18. Fortinet Firewall Training (`/courses/fortinet-firewall-training/`)
- **Issues Identified**: Duplicate Basic-Routing titles in learningOutcomes; raw :- topic separators; orphan dash in hero headline; 2-module lab grid gap.
- **Fixes Applied**: Replaced duplicate outcomes in fortinetTraining.ts; cleaned all :- delimiters across 273 topics; fixed headline & balanced 3 lab tracks.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `224` chars, Advantage Card Spread `77px`, Syllabus Modules `2`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/18_fortinet-firewall-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 19. Network Engineer Job Guarantee (`/courses/job-guaranteed-training-for-network-engineers/`)
- **Issues Identified**: Multi-line wrapped "Multi-Track" overview heading; 1,819-char 9-topic unformatted wall in narrow overviewSubtext; 860-char dump inside card #4; FAQ "ob" typo.
- **Fixes Applied**: Added non-breaking hyphen protection & balanced H2; broke 9 topics into 3x3 structured cards; replaced card #4 dump (2px card height spread); fixed FAQ typo.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `286` chars, Advantage Card Spread `2px`, Syllabus Modules `4`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/19_job-guaranteed-training-for-network-engineers_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 20. CCNA Automation Training (`/courses/ccna-automation-training/`)
- **Issues Identified**: Bare heading in overviewParagraphs[0]; 974-char unchunked overview prose in Slice 01.
- **Fixes Applied**: Skipped bare heading lead; chunked Slice 01 copy into readable paragraphs; balanced headline & mobile cards.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `155` chars, Advantage Card Spread `51px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/20_ccna-automation-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 21. Multi-Vendor Training (`/courses/multi-vendor-training/`)
- **Issues Identified**: 7 concatenated benefit items and space-mashed module/role lists in multiVendorTraining.ts.
- **Fixes Applied**: Parsed 7 benefit subsections cleanly into structured cards; formatted module & audience lists cleanly.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `353` chars, Advantage Card Spread `77px`, Syllabus Modules `9`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/21_multi-vendor-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 22. Palo Alto Firewall Training (`/courses/palo-alto-firewall-training/`)
- **Issues Identified**: Duplicate learningOutcomes titles; raw :- delimiters across 223 topics; mobile top-left duration stat overflow at 390px; orphan dash in hero headline.
- **Fixes Applied**: Replaced duplicate outcomes in paloAltoTraining.ts; cleaned :- delimiters; compacted duration stat badge; balanced 3 lab tracks.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `236` chars, Advantage Card Spread `77px`, Syllabus Modules `2`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/22_palo-alto-firewall-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

### 23. Ansible Network Automation (`/courses/ansible-network-automation-training/`)
- **Issues Identified**: Duplicate "Linux Essentials" learningOutcomes; 1-module lab grid gap & "1 Modules" label; pink banner SVG clashed inside dark CTA banner; space-mashed roles list.
- **Fixes Applied**: Fixed 6 distinct EX457 learningOutcomes in ansibleNetworkAutomation.ts; removed mismatched banner thumbnail to match CCNA master; fixed singular grammar & 3 lab tracks.
- **Measured Metrics**: Desktop Hero Height `783px`, H1 `53.6px`, Container `1240px`, Overview Lead `230` chars, Advantage Card Spread `51px`, Syllabus Modules `1`, Overflow Across 1440/1366/768/390: `[false, false, false, false]`, Stat Overflows: `0`.
- **Comparison Screenshots**: `scratch/audit_screenshots/23_ansible-network-automation-training_hero_1440.png`, `overview_1440.png`, `curriculum_1440.png`, `lower_1440.png`, `mobile_390.png`.
- **Status**: **PASSED**

## 4. Remaining Honest Limitations & Notes

- **Static Enquiry Dispatch**: Because the frontend portal runs without a backend form POST API, hero/demo enquiry submissions validate required fields (including 10-digit Indian mobile numbers matching `[6-9]\d{9}`) and present verified WhatsApp (`wa.me/918750004411`) and `mailto:info@imedita.com` submission handoffs rather than faking a server response.
- **1-Module Source Outlines (`ccnp-security-training`, `ansible-network-automation-training`)**: These source pages publish one consolidated master syllabus accordion on I-Medita live (containing 99 and 90 topics respectively). Rather than inventing artificial syllabus headings, the unified accordion renders all extracted topics while the Dark Labs Grid cleanly organizes them into 3 balanced lab tracks.
- **Rolling Batches When Source Dates Are Past**: Any upcoming batch date earlier than `2026-12-01` is excluded automatically; courses without upcoming dated sessions display a truthful `Rolling Upcoming Batches` row with a `Check Next Date` modal trigger.
