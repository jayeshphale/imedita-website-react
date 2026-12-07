# Report 10: LOCATION & BOOTCAMP LANDING PAGE QUALITY AUDIT (All 19 Pages)

**Audit Date:** 2026-12-05
**Policy Basis:** Google Spam Policies (Doorway Abuse / Scaled Content Abuse), People-First Content Guidance, Honest Physical vs Online Classroom Claims (Only **Baner, Pune** has a verified physical classroom center).

## 1. Executive Summary Across All 19 Pages

- **Live WordPress vs Redesigned React:** Live `www.imedita.com` exposes all 19 pages with `~4,230–4,870` total words (heavily padded by shared theme blocks/reviews) and **ZERO `Course` or `FAQPage` JSON-LD** (`BreadcrumbList` only). In the React codebase (`GeoLandingTemplate.tsx`), all 19 pages now share the Global Course Detail Page UI, emit valid `EducationalOrganization`, `Course`, `BreadcrumbList`, and `FAQPage` JSON-LD, restrict `LocalBusiness` schema strictly to Baner Pune pages, and disclose honestly when a target city uses Live Online + 24×7 Remote Labs.
- **Standing Architectural Boundary Verified:** All 19 pages remain excluded from the React main `Courses` mega menu, course catalog grid, and 9 category listings.
- **Critical Remaining Gaps:**
  1. Live WordPress production has NOT yet deployed the React SEO/schema/honest-availability improvements (`www.imedita.com` is still serving the old WordPress versions).
  2. `city-online` pages (Delhi NCR, Bengaluru, Chennai, Hyderabad) inherently carry higher **doorway-page risk** if Google perceives city-level targeting without a physical center or distinctly localized industry/employer/peer evidence beyond delivery clarification.
  3. Two Pune pairs (`aws-training-course-pune` + `cloud-computing-courses-pune`; `cyber-security-course-pune` + `ceh-ethical-hacking-training-pune`) share overlapping commercial intent inside the same physical city.

## 2. Individual Audit of All 19 Location & Bootcamp Pages

### /ccie-training-bangalore/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **80/100** | Words: `3634` | Title (51c): `Best CCIE Training in Bangalore - CCIE in Bangalore` | Desc (150c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (62c): `Best CCIE Training in Bangalore - CCIE in Bangalore \| I-Medita` | Desc (170c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Desc Alert:** Meta description is 170 chars (> 160c SERP cut-off).
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /cloud-computing-courses-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **91/100** | Words: `4415` | Title (59c): `Best Cloud Computing Classes in Pune \| Cloud Course in Pune` | Desc (151c) | Schemas: `BreadcrumbList, LocalBusiness, Course, FAQPage`
- **React Preview Score:** **86/100** | Title (70c): `Best Cloud Course in Pune - Cloud Computing Classes in Pune \| I-Medita` | Desc (154c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **React Title Alert:** Title is 70 chars (> 60c SERP cut-off); trim by 10 chars.
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /ccnp-training-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **95/100** | Words: `5343` | Title (51c): `Best CCNP Training in Pune – CCNP institute in Pune` | Desc (146c) | Schemas: `BreadcrumbList, Organization, LocalBusiness, Course, FAQPage, ItemList`
- **React Preview Score:** **88/100** | Title (59c): `Best CCNP Training in Pune - CCNP Course in Pune \| I-Medita` | Desc (155c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /ccie-training-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **91/100** | Words: `5049` | Title (50c): `Best CCIE Training in Pune- CCIE Training in India` | Desc (150c) | Schemas: `BreadcrumbList, LocalBusiness, Course, FAQPage, ItemList, Person`
- **React Preview Score:** **88/100** | Title (62c): `Best CCIE Training in Pune - CCIE Training in India \| I-Medita` | Desc (164c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /cyber-security-course-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **96/100** | Words: `5903` | Title (59c): `Best Cyber Security Course in Pune - Cyber Security Classes` | Desc (155c) | Schemas: `BreadcrumbList, EducationalOrganization, Course, FAQPage`
- **React Preview Score:** **86/100** | Title (70c): `Best Cyber Security Course in Pune - Cyber Security Classes \| I-Medita` | Desc (159c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **React Title Alert:** Title is 70 chars (> 60c SERP cut-off); trim by 10 chars.
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /ceh-ethical-hacking-training-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **94/100** | Words: `5694` | Title (53c): `CEH Training in Pune \| Ethical Hacking Course in Pune` | Desc (158c) | Schemas: `BreadcrumbList, Organization, WebSite, Course, FAQPage`
- **React Preview Score:** **84/100** | Title (74c): `CEH Training in Pune \| Ethical Hacking Course \| Hacking Classes \| I-Medita` | Desc (169c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **React Title Alert:** Title is 74 chars (> 60c SERP cut-off); trim by 14 chars.
- **React Desc Alert:** Meta description is 169 chars (> 160c SERP cut-off).
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /ccna-training-course-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **92/100** | Words: `4525` | Title (56c): `CCNA Training in Pune \| Cisco CCNA Course with Placement` | Desc (155c) | Schemas: `BreadcrumbList, LocalBusiness, Course, FAQPage, ItemList`
- **React Preview Score:** **88/100** | Title (62c): `Best CCNA Training in Pune - CCNA Institute in Pune \| I-Medita` | Desc (141c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /aws-training-course-pune/
- **Classification:** Physical Pune Campus (Baner) | **Doorway Risk:** **Low–Medium**
- **Live WP Score:** **95/100** | Words: `4307` | Title (44c): `Best AWS Training in Pune - AWS Classes Pune` | Desc (156c) | Schemas: `BreadcrumbList, Organization, LocalBusiness, Course, AggregateRating, Review, FAQPage`
- **React Preview Score:** **88/100** | Title (53c): `AWS Training in Pune - AWS Classes in Pune \| I-Medita` | Desc (150c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage, LocalBusiness`
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Backed by real physical campus at Baner Road, Pune (`LocalBusiness` verified). Maintain sharp differentiation between Pune AWS SAA vs Multi-Cloud, and Pune CEH v13 vs Cyber Defense, adding Pune local batch timetable cues and Baner lab photos.

### /cyber-security-bootcamp/
- **Classification:** Intensive Pan-India Bootcamp | **Doorway Risk:** **Low**
- **Live WP Score:** **81/100** | Words: `2873` | Title (53c): `Best Cyber Security Bootcamp - Learn Cyber Security »` | Desc (156c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (62c): `Best Cyber Security Bootcamp - Learn Cyber Security \| I-Medita` | Desc (175c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Desc Alert:** Meta description is 175 chars (> 160c SERP cut-off).
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Targets distinct intensive/fast-track format intent (e.g., 30-day CCNP Bootcamp, 60-hr CEH sprint, CCIE lab speed prep) rather than mere city-name swapping. Clarify bootcamp sprint dates vs standard cohorts cleanly.

### /ccie-training-delhi/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **81/100** | Words: `3383` | Title (42c): `Best CCIE Classes in Delhi - CCIE in Delhi` | Desc (153c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **88/100** | Title (53c): `Best CCIE Classes in Delhi - CCIE in Delhi \| I-Medita` | Desc (164c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /ccie-bootcamp/
- **Classification:** Intensive Pan-India Bootcamp | **Doorway Risk:** **Low**
- **Live WP Score:** **80/100** | Words: `3889` | Title (46c): `Cisco CCIE Enterprise Bootcamp - CCIE Bootcamp` | Desc (128c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (57c): `Cisco CCIE Enterprise Bootcamp - CCIE Bootcamp \| I-Medita` | Desc (177c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Desc Alert:** Meta description is 177 chars (> 160c SERP cut-off).
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Targets distinct intensive/fast-track format intent (e.g., 30-day CCNP Bootcamp, 60-hr CEH sprint, CCIE lab speed prep) rather than mere city-name swapping. Clarify bootcamp sprint dates vs standard cohorts cleanly.

### /ccnp-bootcamp/
- **Classification:** Intensive Pan-India Bootcamp | **Doorway Risk:** **Low**
- **Live WP Score:** **81/100** | Words: `3358` | Title (59c): `Cisco CCNP Bootcamp- Cisco Certified Network Professional »` | Desc (157c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (69c): `Cisco CCNP Bootcamp - Cisco Certified Network Professional \| I-Medita` | Desc (161c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 69 chars (> 60c SERP cut-off); trim by 9 chars.
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Targets distinct intensive/fast-track format intent (e.g., 30-day CCNP Bootcamp, 60-hr CEH sprint, CCIE lab speed prep) rather than mere city-name swapping. Clarify bootcamp sprint dates vs standard cohorts cleanly.

### /ccnp-training-delhi/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **80/100** | Words: `3373` | Title (60c): `Best CCNP Training in Delhi-Gurgaon \| CCNA Course in Delhi »` | Desc (157c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (69c): `Best CCNP Training in Delhi-Gurgaon \| CCNP Course in Delhi \| I-Medita` | Desc (145c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 69 chars (> 60c SERP cut-off); trim by 9 chars.
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /ccnp-training-bangalore/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **80/100** | Words: `3512` | Title (60c): `Best CCNP Training in Bangalore - CCNP Course in Bangalore »` | Desc (153c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (69c): `Best CCNP Training in Bangalore - CCNP Course in Bangalore \| I-Medita` | Desc (161c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 69 chars (> 60c SERP cut-off); trim by 9 chars.
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /ccna-bootcamp/
- **Classification:** Intensive Pan-India Bootcamp | **Doorway Risk:** **Low**
- **Live WP Score:** **80/100** | Words: `3878` | Title (43c): `Cisco CCNA Bootcamp - CCNA 200-301 Bootcamp` | Desc (132c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (54c): `Cisco CCNA Bootcamp - CCNA 200-301 Bootcamp \| I-Medita` | Desc (168c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Desc Alert:** Meta description is 168 chars (> 160c SERP cut-off).
- **Recommended Action:** **KEEP AND IMPROVE**
- **Evidence & Rationale:** Targets distinct intensive/fast-track format intent (e.g., 30-day CCNP Bootcamp, 60-hr CEH sprint, CCIE lab speed prep) rather than mere city-name swapping. Clarify bootcamp sprint dates vs standard cohorts cleanly.

### /ccna-training-hyderabad/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **80/100** | Words: `4334` | Title (60c): `Best CCNA Training in Hyderabad - CCNA Course in Hyderabad »` | Desc (144c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (69c): `Best CCNA Training in Hyderabad - CCNA Course in Hyderabad \| I-Medita` | Desc (152c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 69 chars (> 60c SERP cut-off); trim by 9 chars.
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /ccna-training-delhi/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **80/100** | Words: `4868` | Title (52c): `Best CCNA Training in Delhi - CCNA Course in Gurgaon` | Desc (145c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (63c): `Best CCNA Training in Delhi - CCNA Course in Gurgaon \| I-Medita` | Desc (155c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 63 chars (> 60c SERP cut-off); trim by 3 chars.
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /ccna-training-bangalore/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **78/100** | Words: `4332` | Title (63c): `Best CCNA Training in Bangalore - CCNA Institute in Bangalore »` | Desc (157c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **86/100** | Title (72c): `Best CCNA Training in Bangalore - CCNA Institute in Bangalore \| I-Medita` | Desc (148c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 72 chars (> 60c SERP cut-off); trim by 12 chars.
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.

### /ccna-course-chennai/
- **Classification:** City-Specific Live Online Guide | **Doorway Risk:** **Medium–High (City-without-branch risk)**
- **Live WP Score:** **77/100** | Words: `4234` | Title (53c): `Best CCNA Course in Chennai - CCNA Classes in Chennai` | Desc (274c) | Schemas: `BreadcrumbList`
- **React Preview Score:** **84/100** | Title (64c): `Best CCNA Course in Chennai - CCNA Classes in Chennai \| I-Medita` | Desc (172c) | Schemas: `EducationalOrganization, Course, BreadcrumbList, FAQPage`
- **React Title Alert:** Title is 64 chars (> 60c SERP cut-off); trim by 4 chars.
- **React Desc Alert:** Meta description is 172 chars (> 160c SERP cut-off).
- **Live WP Defect:** Meta description is 274 chars (excessive truncation in SERPs).
- **Recommended Action:** **REWRITE WITH GENUINE LOCAL VALUE**
- **Evidence & Rationale:** I-Medita has NO physical branch in this city; page promotes Live Online + 24×7 Remote Labs. To avoid Google doorway classification, deepen genuinely region-specific content: regional IT employer stacks, local Pearson VUE exam center guidance, time-zone/commute benefit vs Pune travel, and alumni stories specifically from that city/state.
