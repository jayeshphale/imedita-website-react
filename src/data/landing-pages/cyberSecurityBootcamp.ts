import { GeoLandingPageData } from '../../types/geoLanding';

export const cyberSecurityBootcamp: GeoLandingPageData = {
  id: 16,
  key: 'cyberSecurityBootcamp',
  slug: '/cyber-security-bootcamp/',
  pageType: 'bootcamp',
  courseName: 'Cyber Security & EC-Council CEH v13 Bootcamp',
  courseShortName: 'Cyber Security Bootcamp',
  categoryLabel: 'Cybersecurity Bootcamp',
  cityName: 'Pan-India Intensive',
  regionLabel: 'India (EC-Council CEH v13 Bootcamp)',
  hasLocalClassroom: true,

  seoTitle: 'Best Cyber Security Bootcamp - Learn Cyber Security | I-Medita',
  metaDescription:
    'Join I-Medita’s intensive Cyber Security Bootcamp aligned with official EC-Council CEH v13 (312-50). 20 modules, 60 hours (40% hands-on ethical hacking labs) & voucher option.',
  canonicalUrl: 'https://www.imedita.com/cyber-security-bootcamp/',
  ogTitle: 'Best Cyber Security Bootcamp - Learn Cyber Security | I-Medita',
  ogDescription:
    'Lawful, authorized CEH v13 Cyber Security Bootcamp covering reconnaissance, enumeration, system/web testing, SQLi protection, wireless security & incident response.',
  heroImage: '/assets/courses/ceh-ethical-hacking.svg',
  heroImageAlt: 'EC-Council CEH v13 Cyber Security Bootcamp at I-Medita',

  globalCourseSlug: 'ethical-hacking-training',
  globalCourseLabel: 'Certified Ethical Hacker (CEH v13)',

  eyebrow: 'EC-Council CEH v13 (312-50) Bootcamp • 20 Modules • 60 Hours',
  h1: 'Master Lawful Ethical Hacking & Cyber Defense in Our Intensive Cyber Security Bootcamp',
  heroSummary:
    'Trained by an official EC-Council Accredited Training Center (ATC), this intensive 60-hour / 20-module Cyber Security Bootcamp walks learners through footprinting, scanning, system hardening, web/SQLi mitigation, wireless defense, and official CEH v13 (312-50) exam preparation.',
  trustPoints: [
    'Aligned with Official EC-Council CEH v13 (312-50) Syllabus',
    '20 Modules • 60 Hours (~40% Authorized Hands-On Labs)',
    '24×7 Virtual Lab Environment + Exam Practice Drills',
    'Baner, Pune Classroom & Live Online Across India'
  ],
  primaryCtaLabel: 'Request Bootcamp Dates & Voucher Info',
  secondaryCtaLabel: 'Explore Full CEH v13 Course Page',
  defaultCourseOption: 'Cyber Security Bootcamp',
  defaultModeOption: 'Live Online + 24×7 Remote Lab',
  defaultLocation: 'India (Online / Pune)',

  whyHeading: 'Why Join I-Medita’s Cyber Security Bootcamp?',
  whySubheading:
    'Focused EC-Council ATC curriculum emphasizing lawful defensive methodology, authorized range labs, and CEH v13 exam readiness.',
  benefits: [
    {
      iconKey: 'cert',
      title: 'Official EC-Council CEH v13 Alignment',
      description:
        'Follows the complete 20-module EC-Council CEH v13 (312-50) framework—distinguishing ethical authorization from malicious activity.'
    },
    {
      iconKey: 'lab',
      title: '~40% Hands-On Ethical Hacking Labs',
      description:
        'Execute authorized OSINT reconnaissance, live host/port scanning, enumeration, sniffing inspection, and web vulnerability remediation in isolated labs.'
    },
    {
      iconKey: 'mentor',
      title: 'CCIE Security & CEH/CEI Instructors',
      description:
        'Guided by Baldev Singh (CCIE Sec, PCNSE) & Sudhanshu Bhat (CCIE, CEH, CEI) who bridge attack techniques with perimeter firewall defense.'
    },
    {
      iconKey: 'support',
      title: 'CEH Mock Practice & Exam Voucher Options',
      description:
        'Includes exam practice question drills, 4-hour 125-MCQ exam simulation prep, and official CEH exam voucher guidance.'
    },
    {
      iconKey: 'schedule',
      title: 'Intensive Fast-Track or Regular/Weekend Pace',
      description:
        '60 intensive hours delivered as accelerated bootcamp sprints (~13–15 days intensive or 2–3 months weekday/weekend options).'
    },
    {
      iconKey: 'career',
      title: 'Defensive & Offensive Security Readiness',
      description:
        'Builds practical fluency required by SOC Analyst, Vulnerability Assessment, and Junior Penetration Testing interviews.'
    }
  ],

  overviewHeading: 'Inside the EC-Council CEH v13 Cyber Security Bootcamp',
  overviewLead:
    'Covers all 20 official CEH modules in an action-focused format designed for recent IT graduates, network engineers, and SOC career switchers.',
  overviewParagraphs: [
    'Across 60 intensive hours (with ~40% devoted to hands-on lab execution), learners study legal/ethical governance, passive & active footprinting, Nmap/service enumeration, vulnerability analysis, privilege escalation controls, malware defense, packet sniffing countermeasures, social engineering awareness, IDS/firewall evasion theory, web/SQLi defense, wireless/IoT/OT/cloud security, and applied cryptography.',
    'All exercises run exclusively inside authorized, sandboxed lab environments strictly for lawful security testing, hardening, and incident response readiness.'
  ],
  aeoAnswers: [
    {
      question: 'Does the Cyber Security Bootcamp prepare for EC-Council CEH v13?',
      answer:
        'Yes. The 20 modules follow the official EC-Council CEH v13 (312-50) curriculum (125 MCQs, 4 hours) with exam practice questions and mock drills. Ask admissions about packages that bundle the official EC-Council exam voucher.'
    },
    {
      question: 'How long is the Cyber Security Bootcamp?',
      answer:
        'The bootcamp totals 60 instructor-led hours (~40% hands-on labs), offered in accelerated sprint (~13–15 day intensive) or 2–3 month weekday/weekend bootcamp schedules.'
    },
    {
      question: 'Is prior cybersecurity experience mandatory to join?',
      answer:
        'No prior cybersecurity job experience is mandatory. Basic familiarity with Windows/Linux operating systems and computer networking fundamentals is recommended.'
    }
  ],

  curriculumHeading: '20-Module CEH v13 Bootcamp Structure (60 Hours)',
  curriculumSubheading:
    'Authorized end-to-end coverage from OSINT footprinting to web app, wireless, cloud, and cryptography.',
  durationBadge: '60 Intensive Hours (Sprint / 2–3 Mo)',
  totalHoursLabel: '60 Hours • 40% Authorized Labs',
  examAlignment: 'EC-Council CEH v13 (312-50 • 125 MCQs / 4 Hrs)',
  modules: [
    {
      moduleCode: 'Modules 01–05',
      title: 'Ethical Governance, OSINT, Scanning & Enumeration',
      summary: 'Lawful rules of engagement, target discovery, and attack-surface mapping.',
      topics: [
        'Ethical hacking vs. malicious intent, legal standards & Cyber Kill Chain',
        'Passive & active footprinting, DNS/WHOIS OSINT & network range mapping',
        'Port/service scanning, host enumeration & vulnerability identification'
      ]
    },
    {
      moduleCode: 'Modules 06–10',
      title: 'System Security, Malware Countermeasures & Sniffing',
      summary: 'Identify host flaws, malware behaviors, and packet capture risks.',
      topics: [
        'Authentication weaknesses, privilege escalation defense & hardening',
        'Trojans, ransomware & malware behavior analysis',
        'Traffic sniffing inspection, ARP spoofing defense, DoS/DDoS & session security'
      ]
    },
    {
      moduleCode: 'Modules 11–15',
      title: 'Web Servers, OWASP Web Flaws & IDS/Firewall Defense',
      summary: 'Test web applications cleanly and reinforce perimeter inspection.',
      topics: [
        'IDS, IPS, firewall & honeypot architectures',
        'Web server misconfigurations & OWASP Top 10 security testing',
        'SQL Injection detection, parameterized defenses & API security'
      ]
    },
    {
      moduleCode: 'Modules 16–20',
      title: 'Wireless, Mobile, IoT/OT, Cloud & Cryptography',
      summary: 'Secure modern edge endpoints, industrial/cloud workloads & encryption.',
      topics: [
        'Enterprise Wi-Fi (WPA2/WPA3) auditing & mobile platform security',
        'IoT, OT & cloud security threats + defensive controls',
        'Applied symmetric/asymmetric cryptography, PKI & incident response workflows'
      ]
    }
  ],

  trainingModesHeading: 'Bootcamp Delivery Modes (Online & Pune Campus)',
  trainingModesSubheading: 'Attend remotely across India or in person at our Baner, Pune centre.',
  deliveryModes: [
    {
      modeTitle: 'Live Online Bootcamp + 24×7 Virtual Security Labs',
      badge: 'Pan-India Live Access',
      isPrimaryForPage: true,
      scheduleOptions: ['Sprint Cohort', 'Weekday / Weekend Slots'],
      description:
        'Live two-way demonstrations and 24×7 authorized virtual range access accessible nationwide with reliable internet and class recordings.',
      highlights: [
        '60 hours of guided live training (~40% authorized labs)',
        'CEH v13 mock practice questions & exam prep drills',
        'Safe sandboxed environments on your computer via internet'
      ]
    },
    {
      modeTitle: 'Baner, Pune Classroom Training',
      badge: 'EC-Council ATC • Pune',
      isPrimaryForPage: false,
      scheduleOptions: ['Pune Classroom Batches'],
      description:
        'Attend on-site at I-Medita’s Baner, Pune campus—an EC-Council Authorized Training Center (ATC).',
      highlights: [
        '3rd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045',
        'On-site firewall & security mentor consultation',
        'Mock interviews & cybersecurity placement counseling'
      ]
    }
  ],
  batchScheduleSummary:
    '60 hours total (~40% labs); available in accelerated ~13–15 day intensive or 2–3 month weekday/weekend batches.',
  feeTransparencyNote:
    'Historical bootcamp fee reference on source page: ₹47,900–₹64,000 (confirm with admissions whether official EC-Council CEH v13 exam voucher is bundled in your current cohort).',

  trainersHeading: 'CEH & Network Security Instructors',
  trainersSubheading: 'Practicing CCIE Security & EC-Council CEH/CEI certified trainers.',
  trainerIds: ['baldev-singh', 'sudhanshu-bhat', 'deep-lepcha'],

  labHeading: 'Authorized Security Lab Environment',
  labSubheading: 'Hands-on exercises performed strictly inside controlled, lawful lab topologies.',
  labFacilities: [
    '24×7 virtual lab access for authorized scanning, enumeration & hardening drills',
    'CEH practice test banks preparing candidates for 125-question / 4-hour exam stamina',
    'Mentor guidance connecting hacking vectors directly to defensive firewall/SOC rules'
  ],
  labEquipment: [
    'Authorized Kali Linux & Security Testing Range',
    'Nmap, OSINT Tooling & Wireshark Packet Captures',
    'Sandboxed Web Application & SQL Injection Labs',
    'Windows, Linux & Firewall Hardening Targets'
  ],
  labImageIndices: [3, 5, 6, 9],

  careerHeading: 'Bootcamp Prerequisites, Audience & Career Scope',
  careerIntro:
    'Prepares technical learners for entry-to-mid defensive security, SOC, and vulnerability testing careers.',
  targetAudience: [
    'Recent graduates aiming to enter cybersecurity & SOC operations',
    'Network & System Administrators pivoting into security specialization',
    'IT Support & Developers building ethical hacking & OWASP skills',
    'Engineers preparing specifically for EC-Council CEH v13 (312-50)'
  ],
  prerequisites: [
    'Basic understanding of computer networks (IP/ports) and OS (Windows/Linux)',
    'Reliable computer with internet access for 24×7 virtual labs',
    'Prior security job experience is helpful but not required'
  ],
  careerRoles: [
    'Security Operations Center (SOC) Analyst (L1/L2)',
    'Vulnerability Assessment Analyst',
    'Junior Penetration Tester / Ethical Hacker',
    'Network Security Engineer',
    'Information Security Auditor / Consultant'
  ],
  eligibilityConditions:
    'All lab tools must be practiced strictly within authorized lab environments. Official CEH v13 certification requires passing EC-Council exam 312-50 (training prepares candidates thoroughly but does not guarantee exam pass).',

  testimonialsHeading: 'Student Reviews & Outcomes',
  testimonialsSubheading: 'Verified feedback from I-Medita cybersecurity and CEH alumni.',
  reviewIds: ['rev-3', 'rev-2', 'rev-5'],
  videoIds: ['video-mansi-kawtikwar', 'video-sourav-binary-global'],

  faqHeading: 'Cyber Security Bootcamp — Frequently Asked Questions',
  faqSubheading: 'Verified answers on CEH v13 alignment, lab safety, and prerequisites.',
  faqs: [
    {
      question: 'Does this Cyber Security Bootcamp follow EC-Council CEH v13?',
      answer:
        'Yes. All 20 modules follow the official EC-Council CEH v13 (312-50) outline, covering reconnaissance, scanning, enumeration, system/web testing, wireless, cloud, and cryptography.'
    },
    {
      question: 'Is there a prerequisite before joining the bootcamp?',
      answer:
        'Candidates need only basic computer networking and Windows/Linux OS familiarity plus a laptop/PC with reliable internet—no prior security work experience is mandatory.'
    },
    {
      question: 'Are the hands-on labs conducted legally and safely?',
      answer:
        'Yes. About 40% of the 60-hour bootcamp is hands-on practice performed inside isolated, authorized lab sandboxes strictly for defensive learning and lawful vulnerability assessment.'
    },
    {
      question: 'Is the official CEH v13 exam voucher included?',
      answer:
        'Certain bootcamp packages bundle the official EC-Council exam voucher; confirm exact voucher inclusion and current pricing with admissions before enrolling.'
    },
    {
      question: 'Can I attend live online from outside Pune?',
      answer:
        'Yes. Live online cohorts stream nationwide with 24×7 virtual labs, while in-person classes run at Baner, Pune.'
    }
  ],

  finalCtaHeading: 'Get the Next Cyber Security Bootcamp Schedule',
  finalCtaDescription:
    'Confirm sprint vs. weekend batch dates, voucher pricing, and prerequisite check with admissions.',
  finalCtaPrimaryLabel: 'Request Security Bootcamp Dates'
};
