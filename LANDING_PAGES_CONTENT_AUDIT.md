# Landing Pages Content Audit & Original-vs-Testing Comparison

**Audit Basis:** Direct fetch & HTML/JSON-LD extraction of all 31 live URLs on `https://www.imedita.com/` (`scratch/geo_19_extracted.json`, `scratch/geo_19_digest.txt`, `scratch/check_claims_and_courses.cjs`).

---

## 1. Global Findings Across All 31 Pages

1. **Physical Center Fact Check:** Across every page footer and Contact page, I-Medita operates **one verified physical classroom/hardware lab center**: *3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411 045, Maharashtra, India*. **Zero physical branch addresses exist in Delhi, Gurgaon, Bengaluru, Chennai, or Hyderabad.**
   - *Action:* Non-Pune geo pages (`Delhi`, `Bangalore`, `Chennai`, `Hyderabad`) MUST position delivery honestly as **Live Online Instructor-Led Training + 24×7 Remote Hardware Lab Access** for learners in that city, with optional in-person attendance at the **Baner, Pune** flagship campus.
2. **WordPress `/new-*` Testing URL Rules:** All 12 `/new-*` pages return `HTTP 200` with `<meta name="robots" content="follow, noindex" />` and empty canonical. They use the newer WordPress layout (3,800–5,055 words, 17–18 Schema FAQs), whereas original pages (2,062–4,057 words) retain course/bootcamp specifics (exact 13-day / 15-day / 25-day bootcamp schedules, fee tables, exam voucher codes, YouTube student review IDs `UMhkDN9p1bU`, `CLy6gzqvtGk`, `lLU9TYh24sw`, `d30mj1HQ09E`, `uJrFMv1yX9A`).
3. **Copy-Paste Bugs Found on Live WordPress Pages (Fixed During React Migration):**
   - `/new-cyber-security-bootcamp/` (`#16`): Live test H1 mistakenly says `"Best Cisco CCNA Automation Training & Certification"` and meta description mentions `"Become CCNA Automation certified in just 2 months*"`. **Resolution:** Discard CCNA Automation text; extract real Cybersecurity/CEH v13 (20 Modules, 60 Hours, 13–15 Day Bootcamp, `₹47,900`–`₹64,000` historic/bootcamp context & career roles) from original + Cybersecurity test sections.
   - `/new-ccnp-training-bangalore/` (`#11`): Lower headings accidentally say `"How You'll Benefit From CCNA Automation Training"` and `"CCNA Automation Training Prerequisites"`. **Resolution:** Replace with CCNP Enterprise ENCOR + ENARSI content.
   - `/ccna-course-chennai/` & `/new-ccna-course-chennai/` (`#05`): Table heading says `"TRAINING DETAILS - CCNA TRAINING IN PUNE"`. **Resolution:** Localize accurately to Chennai online/lab training details.
   - `/ccnp-training-delhi/` & `/new-ccnp-training-delhi/` (`#12`): Live HTML title contains `"| CCNA Course in Delhi"`. **Resolution:** Use the corrected title `"Best CCNP Training in Delhi-Gurgaon | CCNP Course in Delhi"`.

---

## 2. Page-by-Page Original vs. Testing Audit

### Pages Where Source == Testing URL (7 Pune Pages)
These 7 pages already live on the modern WordPress template (`words: 4,307–5,903`, `canonical` = self, `index, follow`, `3–10` Schema FAQs):
- **#01 `/aws-training-course-pune/`:** `4,307` words, `8` FAQs, `9 Modules / 60+ Hrs`, AWS SAA-C03 aligned, Pune classroom + live online. *Gap:* No fixed batch fee number displayed (uses `"Discuss fee"` / `"Your course fee includes..."`); YouTube videos absent on page (`yt: []`) -> reuse verified cloud/AWS testimonials & Pune alumni stories rather than fabricating videos.
- **#04 `/ccie-training-pune/`:** `5,049` words, `4–5` FAQs, `10 Modules / 300+ Hrs` (6–8 months), ENCOR 350-401 + CCIE EI v1.1 Lab exam prep (30 mock lab prep sessions noted on CCIE tracks). *Gap:* Keep fee transparent ("Contact admissions for current batch fee & No-Cost EMI options" or verified schedule).
- **#09 `/ccna-training-course-pune/`:** `4,525` words, `3` FAQs, `9 Modules / 80+ Hrs` (2–3 months), notes typical Pune CCNA fee range (`₹12,000–₹20,000` general reference on page) + Pearson VUE 200-301 `$300 + taxes` exam cost.
- **#13 `/ccnp-training-pune/`:** `5,343` words, `4–5` FAQs, `9 Modules / 120+ Hrs` (3–4 months), ENCOR 350-401 + ENARSI 300-410, Pune Baner center + online.
- **#15 `/cloud-computing-courses-pune/`:** `4,415` words, `4–7` FAQs, `12 Modules / 60+ Hrs`, multi-cloud & AWS-SAA foundational track in Pune (`90 Days / 2–3 Months`). Must stay distinct from `#01 AWS Pune` by highlighting cloud fundamentals, virtualization, storage, networking & multi-cloud concepts alongside AWS.
- **#17 `/cyber-security-course-pune/`:** `5,903` words, `4–10` FAQs, `20 Modules / 80+ Hrs`, highlights EC-Council Accredited Training Center (ATC) status, SOC + defensive + ethical hacking foundations, non-IT fresher guidance.
- **#18 `/ceh-ethical-hacking-training-pune/`:** `5,694` words, `4–5` FAQs, `20 Modules / 80+ Hrs`, targets Hinjewadi & Kothrud commuters + EC-Council CEH v13 (312-50) exam format (125 MCQs / 4 hours) & practical penetration testing tools.

### Pages Where Original != `/new-*` Testing URL (12 City & Bootcamp Pages)

| # | Original URL | Orig Words / Details | Testing (`/new-*`) Words / Updates | Content Decision & Gaps Flagged |
|---:|---|---|---|---|
| 02 | `/ccie-training-delhi/` | `2,572` words; shows `₹1,20,000` / EMI (`myfees`) & `300 Hrs / 8 Months`, `10` YT IDs | `4,221` words; modern structure, `6 Modules / 300+ Hrs`, `18` FAQs, generic H1 missing "Delhi" | Merge modern overview/curriculum & FAQs with Delhi NCR online delivery clarity (`no physical Delhi center`) + real H1 targeting Delhi/NCR. |
| 03 | `/ccie-training-bangalore/` | `2,823` words; `300 Hrs`, `₹1,20,000` fee refs, Pearson VUE details, `10` YT IDs | `4,285` words; Bengaluru 130+ job listings context, `9 Modules / 300+ Hrs`, `18` FAQs | Use Bengaluru-tailored testing H1 & job context, clarifying Live Online + 24×7 remote racks (optional Pune campus). |
| 05 | `/ccna-course-chennai/` | `3,423` words; `80–90 Hrs`, `$300` exam details, broken Pune heading bug | `4,468` words; `9 Modules / 80 Hrs`, `18` FAQs, H1 missing "Chennai" | Restore Chennai H1 intent (`Best CCNA Course in Chennai - CCNA Classes in Chennai`), fix Pune copy-paste table bug, highlight Chennai Live Online. |
| 06 | `/ccna-training-bangalore/` | `3,521` words; `80–90 Hrs`, `10` YT IDs | `4,671` words; `9 Modules / 80 Hrs`, `18` FAQs, explicit `"live online CCNA training ... from Bangalore"` | Adopt improved live-online Bengaluru wording from `/new-` page + clean 80–90 Hr scope. |
| 07 | `/ccna-training-delhi/` | `4,057` words; `80–90 Hrs`, payment modes & `$300` exam details | `4,705` words; Delhi NCR & Gurgaon learners copy, `18` FAQs | Clarify Delhi/Gurgaon delivery as Live Online + 24×7 remote labs (fix ambiguity in `"attend classroom at center"` by explicitly naming Pune campus). |
| 08 | `/ccna-training-hyderabad/` | `3,523` words; `80–90 Hrs`, `$300` exam details, `10` YT IDs | `4,579` words; `9 Modules / 80+ Hrs`, `18` FAQs | Localize to Hyderabad enterprise IT/NOC ecosystem via Live Online + 24×7 remote racks. |
| 10 | `/ccna-bootcamp/` | `3,067` words; mentions `13 days` / `15 days` intensive vs `80 Hrs`, trainer bios, `₹16,900` card | `4,609` words; `9 Modules / 80 Hrs`, bootcamp FAQs | Emphasize **intensive fast-track daily lab immersion** (full-day bootcamp schedule vs 2–3 month regular track) so it never cannibalizes `/courses/ccna-training/`. |
| 11 | `/ccnp-training-bangalore/` | `2,701` words; `150+ Hrs (3–4 Months)`, `₹49,900` / `₹39,900` cards | `3,803` words; `9 Modules / 150+ Hrs`, `17` FAQs *(has CCNA Automation bug in H2)* | Take clean ENCOR + ENARSI curriculum & Bengaluru context; discard CCNA Automation copy-paste bug. |
| 12 | `/ccnp-training-delhi/` | `2,562` words; `150+ Hrs`, typo `"CCNA Course in Delhi"` in H1/title | `4,248` words; `"Delhi–Gurgaon & Certification"`, `17` FAQs | Fix `"CCNA"` typo to `"CCNP Course in Delhi"`, emphasize Delhi-NCR enterprise routing/SD-WAN careers + Live Online. |
| 14 | `/ccnp-bootcamp/` | `2,547` words; **`25 days` (`5 days`/wk, `130 Hrs`)** intensive bootcamp format | `4,240` words; **`30-Day Bootcamp`, `9 Modules`, ENCOR + ENARSI**, `18` FAQs | Highlight intensive 25–30 day bootcamp pacing for working engineers needing rapid lab readiness. |
| 16 | `/cyber-security-bootcamp/` | `2,062` words; **`13–15 days` (`60 Hrs`)**, CEH exam details, job roles | `4,745` words; **BROKEN CCNA Automation H1 & meta desc**, but lower body has `20 Modules • 60 Hours • CEH v13` + `18` Cyber Security FAQs | Combine real Cybersecurity Bootcamp H1 (`Learn Cyber Security`) with 60-Hr intensive CEH/defensive security curriculum; strictly fix broken `/new-` H1/meta. |
| 19 | `/ccie-bootcamp/` | `3,078` words; **`15 days` intensive (`8 hrs`/day)** CCIE EI v1.1 Lab (Design 3h + DOO 5h) | `5,055` words; `9 Modules / 300+ Hrs`, `18` FAQs | Clearly distinguish **15-Day Intensive Mock-Lab Bootcamp (for CCIE exam candidates who already know ENCOR/routing)** from full 6–8 month CCIE EI training (`#04` / `/courses/ccie-training/`). |

---

## 3. Flagged Thin-Content / Doorway Mitigation Risks

Per Phase 6 spam-prevention requirements, the following groups require strict differentiation in `src/data/landing-pages/`:
1. **Four Non-Pune CCNA City Pages (`#05 Chennai`, `#06 Bangalore`, `#07 Delhi`, `#08 Hyderabad`):** Never duplicate identical copy with swapped city names. Each file must customize its local enterprise demand context (e.g., Gurgaon/Noida MSP & telecom NOCs vs. Bengaluru R&D/cloud campuses vs. Hyderabad HITEC City security/enterprise ops vs. Chennai automotive/BFSI infra teams), unique city-specific FAQs addressing remote lab setup & batch IST timings, and explicit transparency that physical classrooms are in Pune only.
2. **AWS Pune (`#01`) vs. Cloud Computing Pune (`#15`):** Differentiate by positioning `#01` strictly on AWS Solutions Architect – Associate (`SAA-C03`) vs. `#15` on multi-platform cloud computing foundations for beginners/graduates in Pune.
3. **Cyber Security Pune (`#17`) vs. CEH Pune (`#18`):** Differentiate `#17` as multi-domain cybersecurity + job-oriented security foundations vs. `#18` as exam-specific EC-Council CEH v13 (`312-50`) ethical hacking tools & methodology.
