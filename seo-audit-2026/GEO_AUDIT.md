# Report 7: GENERATIVE ENGINE OPTIMIZATION (GEO) AUDIT

**Audit Date:** 2026-12-05  
**Scope:** Entity clarity, brand consistency, authoritative evidence, offline/online distinction, machine-readable entity graphs, and live AI Search visibility testing across core commercial queries.

---

## 1. Live AI / Web-Grounded Discovery Sample Tests (2026-12-05)

| Platform | Query Tested (Country: IN) | Date | I-Medita Appears? | Competing Sources Cited | Missing / Misrepresented Information |
|---|---|---|---|---|---|
| Google Search Grounding (AI Synthesis) | `CCNA training in Pune best institute 2026` | 2026-12-05 | **Yes (#4 listed)** — Cited accurately for massive Cisco labs, CCIE trainers, core CCNA/CCNP | NITS Global, WebAsha, SevenMentor, Network Kings, Besant | Placement statistics / Alumni outcome breakdown lacks standardized third-party proof citation |
| Google Search Grounding (AI Synthesis) | `multi vendor firewall training Palo Alto Check Point Fortinet India` | 2026-12-05 | **Yes** — Cited from `imedita.com` for Multi-Vendor Training (Palo Alto, FortiGate, F5) | Networkers Home, Networkers Champ, Network Bulls, JNtech, Network Kings | Misrepresented as **"Delhi NCR / Pune"** in AI summary! (I-Medita only has a physical campus in **Baner, Pune**) |
| Google Search Grounding (AI Synthesis) | `CCIE Enterprise Infrastructure training India institute` | 2026-12-05 | **No** (Absent from top summary & 7 citations) | Networkers Home, Network Bulls, Octa Networks, Networkers Guru, RST Forum, PyNet Labs | I-Medita's 300+ hr CCIE EI v1.1 + SD-WAN/SDA lab pod architecture and Triple CCIE #46962/#43614 mentors were not surfaced |
| Google Search Grounding (AI Synthesis) | `AWS training in Pune solutions architect institute` | 2026-12-05 | **No** (Absent from all 9 citations) | ExcelR, Besant, NITS Global, Radical, Fusion Software, Infibee, Aspire | Homepage WP `"CCNA R&S"` meta description reinforces single-vendor Cisco framing to entity extractors |
| Google Search Grounding (AI Synthesis) | `CEH v13 ethical hacking training course Pune India` | 2026-12-05 | **No** (Absent from all 8 citations) | NITS Global, WebAsha, InfosecTrain, Zybeak, Radical, SevenMentor | I-Medita's official EC-Council ATC status, 20-module CEH v13 labs, and discount vouchers invisible in synthesis |
| Google Search Grounding (AI Synthesis) | `"I-Medita" reviews CCNA CCNP CCIE India` | 2026-12-05 | **Yes (Mixed Sentiment)** | Justdial, Shiksha, Quora, UrbanPro, YouTube, imeditareviews.com, imedita.com | Praised heavily for real hardware + 24/7 labs + CCIE instructors; **criticized on Quora/reviews** regarding "Job Guarantee" criteria & scheduling expectations |

---

## 2. Brand & Entity Consistency Audit

1. **CRITICAL ENTITY CORRUPTION FINDING:** Live AI synthesis for Multi-Vendor Firewall training stated **`"I-MEDITA (Delhi NCR / Pune)"`**! Why? Historically aggressive city pages without crystal-clear entity disclaimers led LLMs to hallucinate a physical Delhi NCR center. Look how React `GeoLandingTemplate.tsx` corrects this by omitting `LocalBusiness` on non-Pune pages and explicitly distinguishing Baner, Pune vs Live Online — **but `www.imedita.com` live WordPress has NOT shipped this protection yet**.
2. **Homepage Entity Signal Confusion:** WordPress Homepage `<meta name="description" content="CCNA R&S">` (`8` characters) + missing `<h1>` prevents knowledge graphs from associating `I-Medita` with Cloud (`AWS`), Cyber Security (`CEH v13`), and Multi-Vendor Security (`Palo Alto / Fortinet / Check Point`).
3. **Inconsistent Metric Claims Across Pages & Files:**
   - Homepage/Courses cite **`11,210+` students** (`4.9/5`), **Google Reviews widget** cites **`2,000+` verified reviews (`4.8/5`)**, Success Stories hero/data was updated to **`685+` verified placements / 45 curated profiles**, while FAQ/About copy varies. LLMs penalize entity trust when competing numeric figures conflict without labeled scope (*"11,210+ total learners trained since 2014"* vs *"2,000+ Google Reviews"* vs *"685+ verified documented placements"*).
4. **Disconnected Schema Entity Graph on React:** React Home (`/`) emits **`[]` (zero schema)**, React `CourseDetailTemplate` emits `Course + FAQPage` (missing `EducationalOrganization` `@id` link & `BreadcrumbList`), and React Trainers emit `Person` without `sameAs` links to verified Cisco/LinkedIn/Acclaim verification profiles or `worksFor` `@id` linking to the Organization.

---

## 3. Mandatory Findings

**Finding ID:** GEO-001  
**Affected URL:** `https://www.imedita.com/` (Live WP) & `https://imedita-website-react.vercel.app/` (React)  
**Category:** GEO / Brand Entity  
**Severity:** Critical  
**Evidence:** Live WP Homepage `<meta description>` = `"CCNA R&S"` (`h1Count = 0`); React Homepage emits `schemas: []` (`0` JSON-LD blocks). In 2026-12-05 grounding tests, I-Medita was **absent** on AWS Pune, CEH v13 Pune, and CCIE EI India syntheses.  
**Why it matters:** Generative engines anchor entity capabilities primarily on the root domain homepage entity graph and H1/meta summary.  
**Recommended fix:** Immediately deploy comprehensive root `@graph` JSON-LD (`EducationalOrganization` with `knowsAbout`: `["Cisco CCNA","CCNP Enterprise","CCIE Enterprise Infrastructure","AWS Solutions Architect","CEH v13 Ethical Hacking","Palo Alto Firewall","Check Point Firewall","Fortinet NSE","F5 BIG-IP"]`, `sameAs`, canonical NAP Baner Pune address, `+91-8750004411`) plus multi-domain H1 & meta description on live `www.imedita.com/`.  
**Implementation priority:** P0  
**Validation:** Inspect root DOM JSON-LD `@graph` and re-run entity extraction checks post-launch.

**Finding ID:** GEO-002  
**Affected URL:** `https://www.imedita.com/courses/multi-vendor-training/` + Delhi/Bangalore/Chennai/Hyderabad location pages  
**Category:** GEO / Location Accuracy  
**Severity:** High  
**Evidence:** Search grounding (`2026-12-05`) misattributed `"I-MEDITA (Delhi NCR / Pune)"` as a Delhi NCR physical presence. Live WP location pages lack uniform, machine-readable `EducationalOrganization` vs `CourseInstance` (`OnlineEventAttendanceMode` vs `OfflineEventAttendanceMode`) separation.  
**Why it matters:** Misrepresenting branch locations triggers user distrust and doorway-page risk under Google Search spam & helpfulness classifiers.  
**Recommended fix:** On all non-Pune city pages and core courses on `www.imedita.com`, add explicit `hasCourseInstance` with `courseMode: "Online"` / `eventAttendanceMode: "OnlineEventAttendanceMode"` for national batches, reserving `OfflineEventAttendanceMode` + `PostalAddress` strictly for Baner, Pune.  
**Implementation priority:** P1  
**Validation:** Schema validator confirms non-Pune pages never attach Delhi/Bangalore `PostalAddress`.

**Finding ID:** GEO-003  
**Affected URL:** Sitewide review & placement claims (`Homepage`, `SuccessStoriesHero`, `CourseDetailTemplate`, `GoogleReviews`)  
**Category:** GEO / Fact Consistency  
**Severity:** Medium  
**Evidence:** Observed disparate statistics without unified scope labels (`11,210+` students, `4.9/5` in Course schema vs `4.8/5` from `2,000+` Google Reviews in `GoogleReviews.jsx` vs `685+` documented placement stories). Public Quora sentiment (`2026-12-05` search) scrutinizes `"100% Job Guarantee"` terms.  
**Why it matters:** LLMs cross-reference brand claims against Quora/Justdial/Google Reviews; unexplained variance lowers entity confidence.  
**Recommended fix:** Standardize metric footnotes everywhere (`11,210+ learners trained since 2014 | 4.8/5 rating on Google (2,000+ reviews) | 685+ verified placement records`) and ensure every `Job Guarantee` mention links visibly to explicit eligibility & attendance rules (matching `terms` in `cyberSecurityJobGuarantee.ts` and `networkEngineerJobGuarantee.ts`).  
**Implementation priority:** P2  
**Validation:** Audit sitewide metric mentions for consistent qualifiers and active terms links.

**Finding ID:** GEO-004  
**Affected URL:** `https://www.imedita.com/blog/*` (`41` articles) & `/trainers/*` (`11` profiles)  
**Category:** GEO / Authorship & Citations  
**Severity:** High  
**Evidence:** None of the 41 WP blog articles emit `Article`/`BlogPosting` + `Person` author schema linking back to I-Medita's 11 CCIE faculty profiles, and WP trainer profiles break `<h1>` (`"Trainer -"`).  
**Why it matters:** Linking educational tutorials directly to credentialed CCIE authors (`Person` `@id` -> `EducationalOrganization` `@id`) is one of the strongest signals for AI engines evaluating source expertise.  
**Recommended fix:** Assign verified CCIE reviewers/authors on top 41 blogs (`reviewedBy` / `author` -> `/trainers/<slug>/`), fix trainer profile canonicals + H1s, and build cross-linked `@id` schemas.  
**Implementation priority:** P1  
**Validation:** Verify unified `@id` reference between `BlogPosting.author` and `Person` schema.
