# I-Medita Keyword-to-URL Mapping & Intent Architecture (2026)

## 1. Taxonomy & Anti-Cannibalization Rules

Each commercial, category, geo, voucher, and informational cluster maps to **one primary canonical URL** across the **160 sitemap routes**. Grounded against actual Indian IT certification market intent (`CCNA -> CCNP/CCIE` foundational path vs. direct `SOC / Ethical Hacking / Multi-Vendor Firewall` specialization, physical hardware lab demand, and transparent certification fee/voucher search behavior).

| Intent Class | Role in Funnel | Canonical Content Pattern |
|---|---|---|
| **Navigational / Brand** | Core trust & entity verification | `/`, `/about-us/`, `/contact/`, `/trainers/`, `/success-stories/` |
| **Commercial Category** | Multi-course discovery & comparison | `/courses/`, `/course-category/<vendor>/` (10 categories) |
| **Commercial Course (Core)** | High-intent curriculum & syllabus conversion | `/courses/<course-slug>/` (23 courses) |
| **Local / Bootcamp Geo** | City/format-specific commercial landing (isolated from main nav) | `/*-training-in-<city>/` & `/*-bootcamp/` (19 pages) |
| **Transactional (Vouchers)** | Ready-to-buy certification exam voucher seekers | `/vouchers/`, `/voucher/<slug>/`, `/vouchers/ec-council/` (31 pages) |
| **Informational / AEO** | Cost guides, verification steps, interview prep, resumes | `/blog/`, `/blog/<slug>/` (41 articles) + `/interview-guides/`, `/resume-samples/` |

---

## 2. Core Site, Category & Service Pages

| Canonical URL | Intent | Primary Keyword / Theme | Secondary / Semantic Queries |
|---|---|---|---|
| `/` | Brand / Commercial | `Cisco & Cybersecurity Training Institute in Pune India` | `networking courses with physical labs`, `CCIE certified mentors`, `I-Medita Pune` |
| `/about-us/` | Navigational / E-E-A-T | `About I-Medita Learning Solutions Pune` | `I-Medita Baner datacenter lab`, `networking academy since 2014` |
| `/contact/` | Local / Action | `Contact I-Medita Pune Baner Campus` | `I-Medita phone number +91 8750004411`, `demo class Pune` |
| `/trainers/` | E-E-A-T / Trust | `I-Medita CCIE Certified Trainers & Faculty` | `Saurabh Yadav Triple CCIE`, `Surendra Singh CCIE`, `networking mentors` |
| `/success-stories/` | Social Proof | `I-Medita Student Placements & Alumni Reviews` | `networking engineer placement reviews`, `CCIE alumni stories` |
| `/courses/` | Commercial Hub | `All Networking, Cybersecurity & Cloud Courses` | `IT infrastructure courses India`, `multi-vendor firewall catalog` |
| `/corporate-training/` | B2B Commercial | `Corporate IT & Cisco Networking Training India` | `enterprise network upskilling`, `customized firewall corporate training` |
| `/hire-from-us/` | B2B / Placement | `Hire Trained Network & SOC Engineers` | `pre-trained CCNA CCNP firewall engineers placement` |
| `/industrial-visit/` | Institutional | `Engineering College Industrial Visit Pune Cisco Labs` | `networking datacenter visit Pune` |

---

## 3. Course Category Pages (10 Canonical URLs)

| Category URL | Primary Keyword Theme | Linked Child Courses |
|---|---|---|
| `/course-category/cisco-certifications/` | `Cisco Certification Training Courses India` | CCNA, CCNP Enterprise, CCNP Security, CCIE, CCIE Security, ISE, SD-WAN, SDA, VPN, CCNA Automation, DevNet |
| `/course-category/cyber-security/` | `Cyber Security & Firewall Training Courses` | Cyber Security Job Guarantee, CEH, Palo Alto, Check Point, Fortinet, Cisco Security, F5 |
| `/course-category/job-guarantee-courses/` | `Placement & Career Track Networking & Security Programs` | Network Engineer Job Guarantee, Cyber Security Job Guarantee |
| `/course-category/palo-alto-certifications/` | `Palo Alto Firewall PCNSA PCNSE Training` | Palo Alto Firewall Training, Multi-Vendor Firewall |
| `/course-category/checkpoint-certifications/` | `Check Point CCSA CCSE Firewall Courses` | Check Point Firewall Training |
| `/course-category/fortinet-certifications/` | `Fortinet FortiGate NSE4 Firewall Training` | Fortinet Firewall Training |
| `/course-category/ec-council-certifications/` | `EC-Council CEH v13 Certification Training` | Ethical Hacking (CEH) Training |
| `/course-category/f5-networks-certifications/` | `F5 BIG-IP LTM & Application Delivery Training` | F5 Load Balancer Training |
| `/course-category/network-automation-certifications/` | `Network Automation Python Ansible DevNet Courses` | Ansible for Network Engineers, Ansible Network Automation, DevNet, CCNA Automation |
| `/course-category/aws-certifications/` | `AWS Cloud & Advanced Networking Training` | AWS Solutions Architect Associate, AWS Advanced Networking Specialty |

---

## 4. Course Detail Pages (23 Canonical URLs — Anti-Cannibalization Split)

To avoid internal keyword overlap between **core course pages**, **geo landing pages**, and **blog articles**:
- **Core `/courses/<slug>/`** targets nationwide/online + technical curriculum intent (e.g., `Cisco CCNA 200-301 Course & Lab Training`, `CCNP Enterprise ENCOR ENARSI Training`, `Palo Alto PCNSA/PCNSE Firewall Course`).
- **Regional `/*-training-in-pune/` & Geo Landings (19 pages)** specifically target city/local or intensive bootcamp intent (e.g., `CCNA Training in Pune`, `CCIE Training in Bangalore (Live Online)`, `30-Day CCNP Bootcamp`).
- **Blogs (`/blog/*`)** exclusively target informational/evaluation intent (`CCNA Interview Questions`, `Cisco Certification Cost in India`, `CCIE Verification Tool`).

| Cluster | Canonical Course URL | Primary Target Intent |
|---|---|---|
| Cisco Routing & Switching | `/courses/ccna-training/` | `Cisco CCNA 200-301 Course & Certification Training` |
| Cisco Enterprise Pro | `/courses/ccnp-training/` | `Cisco CCNP Enterprise (ENCOR 350-401 & ENARSI) Training` |
| Cisco Enterprise Expert | `/courses/ccie-training/` | `CCIE Enterprise Infrastructure Lab Training` |
| Cisco Security Pro | `/courses/ccnp-security-training/` | `CCNP Security (SCOR & Firewall/ISE) Training` |
| Cisco Security Expert | `/courses/ccie-security-training/` | `CCIE Security Lab Training with Physical Racks` |
| Cisco Access & Policy | `/courses/cisco-ise-training/` | `Cisco ISE Training & NAC Implementation` |
| Cisco Next-Gen Fabrics | `/courses/sd-wan-training/`, `/courses/cisco-sda-training/` | `Cisco SD-WAN (Viptela) Training`, `Cisco SD-Access (SDA) Training` |
| VPN & Encryption | `/courses/vpn-training/` | `Enterprise IPSec & SSL VPN Training` |
| Firewalls & ADC | `/courses/palo-alto-training/`, `/courses/checkpoint-firewall-training/`, `/courses/fortinet-firewall-training/`, `/courses/f5-training/`, `/courses/multi-vendor-training/` | Single-vendor (`PCNSA/PCNSE`, `CCSA/CCSE`, `FortiGate NSE`, `F5 LTM`) vs `Multi-Vendor Firewall Training` |
| Offensive Security | `/courses/ethical-hacking-training/` | `Certified Ethical Hacker (CEH) Training` |
| Career Intensive | `/courses/network-engineers-job-guarantee-course/`, `/courses/job-guaranteed-training-for-cyber-security-engineers/` | `Job-Oriented Network Engineer Track` vs `Cyber Security Engineer Track` |
| Network Automation | `/courses/ansible-for-network-engineers/`, `/courses/ansible-network-automation-training/`, `/courses/ccna-automation-training/`, `/courses/cisco-devnet-associate-training/` | Split cleanly by foundation (`CCNA Automation`), API (`DevNet`), and `Ansible` practitioner/master tracks |
| Cloud Networking | `/courses/aws-solution-architect-associate-training/`, `/courses/aws-advanced-networking-specialty/` | `AWS Solutions Architect (SAA-C03)` vs `AWS Advanced Networking (ANS-C01)` |

---

## 5. Vouchers (31 URLs) & Blog Editorial Clusters (41 URLs)

- **Vouchers (`/vouchers/`, `/voucher/<slug>/`, `/vouchers/ec-council/`):** Capture transactional *"buy <exam> voucher India discount"* queries across Cisco (`CCNA`, `CCNP`), CompTIA (`A+`, `Network+`, `Security+`, `CySA+`, `PenTest+`, `Cloud+`, `Linux+`, `Server+`), EC-Council (`CEH`, `iLab`, `CND`, `CSA`, `CHFI`, `CPENT`, `CTIA`, `ECDE`, `ECES`, `ECIH`, `ECSS`, `EDRP`, `CCSE`, `CCT`), AWS (`SAA-C03`), and Fortinet (`NSE`).
- **Blog Guides (41 URLs):**
  - *Cost Guides (5):* AWS, Cisco, F5, Fortinet, Palo Alto certification cost in India (with INR/USD + GST calculators/breakdowns).
  - *Technical & Lab Guides (5):* CCIE lab booking, CCIE lab exam centers, CCIE verification tool, Cisco cert verification, CCNP ENCOR 350-401 guide.
  - *Interview Question Banks (25):* High-search-volume protocol/vendor Q&As (CCNA, CCNP, CCIE, BGP, OSPF, EIGRP, MPLS, DHCP, TCP/IP, OSI, Routing, Switching, VPN, ASA, Check Point, Palo Alto, Fortinet, F5, SD-WAN, Voice, Ethical Hacking, Cyber Security, Network Engineer, Scenario-based).
  - *Resume & Career Listicles (6):* CCNA resumes, Network Security resumes, Top 10 simulation tools, Top networking courses, Top networking companies in India, Top network security certifications.
