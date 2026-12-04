import { GeoLandingPageData } from '../../types/geoLanding';

export const cyberSecurityPune: GeoLandingPageData = {
  id: 17,
  key: 'cyberSecurityPune',
  slug: '/cyber-security-course-pune/',
  pageType: 'city-pune',
  courseName: 'Cyber Security Training Course in Pune',
  courseShortName: 'Cyber Security Course',
  categoryLabel: 'Cybersecurity',
  cityName: 'Pune',
  regionLabel: 'Pune, Maharashtra, India',
  hasLocalClassroom: true,

  seoTitle: 'Best Cyber Security Course in Pune - Cyber Security Classes | I-Medita',
  metaDescription:
    'Join Cyber Security Course in Pune at an EC-Council Accredited Training Center. 20 modules, 80+ hours of SOC defense, ethical hacking labs & placement support.',
  canonicalUrl: 'https://www.imedita.com/cyber-security-course-pune/',
  ogTitle: 'Best Cyber Security Course in Pune - Cyber Security Classes | I-Medita',
  ogDescription:
    'Classroom & online Cyber Security classes in Baner, Pune covering reconnaissance, vulnerability scanning, web/network defense, SOC skills & EC-Council CEH prep.',
  heroImage: '/assets/courses/job-guaranteed-cyber.svg',
  heroImageAlt: 'Cyber Security Course and Ethical Hacking Labs in Pune',

  globalCourseSlug: 'job-guaranteed-training-for-cyber-security-engineers',
  globalCourseLabel: 'Cyber Security Engineering Track',

  eyebrow: 'EC-Council Accredited Training Center (ATC) • Pune Classroom & Online',
  h1: 'Build Practical Defense & Ethical Hacking Skills with Our Cyber Security Course in Pune',
  heroSummary:
    'Train at an authorized EC-Council Accredited Training Center (ATC) in Baner, Pune or live online. Master threat intelligence, OSINT reconnaissance, vulnerability scanning, Active Directory defense, web application security, and SOC workflows across 20 modules and 80+ hours.',
  trustPoints: [
    'EC-Council Accredited Training Center (ATC)',
    '20 Modules • 80+ Hours Practical Security Labs',
    'Classroom at Baner, Pune & Live Online Options',
    'Suitable for IT Graduates, SysAdmins & Career Switchers'
  ],
  primaryCtaLabel: 'Book Free Cyber Security Demo',
  secondaryCtaLabel: 'Explore Career Cyber Security Track',
  defaultCourseOption: 'Cyber Security Training',
  defaultModeOption: 'Classroom (Baner, Pune)',
  defaultLocation: 'Pune, Maharashtra',

  whyHeading: 'Why Learn Cyber Security at I-Medita in Pune?',
  whySubheading:
    'Authorized EC-Council courseware combined with practical firewall, Linux, and network defense expertise.',
  benefits: [
    {
      iconKey: 'cert',
      title: 'Official EC-Council ATC Curriculum',
      description:
        'Learn inside an EC-Council Accredited Training Center following CEH, MITRE ATT&CK, and Cyber Kill Chain security methodologies.'
    },
    {
      iconKey: 'lab',
      title: 'Hands-On Attack & Defense Labs',
      description:
        'Execute real OSINT footprinting, host/port enumeration, password auditing, SQL/web vulnerability testing, and defensive packet analysis.'
    },
    {
      iconKey: 'mentor',
      title: 'CCIE Security & CEH/CEI Instructors',
      description:
        'Mentored by security architects holding CCIE Security, Certified Ethical Hacker (CEH), Certified Instructor (CEI), and Palo Alto PCNSE credentials.'
    },
    {
      iconKey: 'schedule',
      title: 'Weekend & Regular Pune Batches',
      description:
        'Regular ~2-month batches and fast-track options at Baner Road, Pune plus interactive live online classes.'
    },
    {
      iconKey: 'support',
      title: 'Beginner & Non-IT Foundation Support',
      description:
        'Foundational networking, TCP/IP, Linux, and Windows concepts are bridged cleanly so non-IT learners aren’t left behind.'
    },
    {
      iconKey: 'career',
      title: 'SOC & Security Interview Preparation',
      description:
        'Mock interviews, compliance overview (PCI DSS, GDPR, HIPAA, ISO), and resume guidance targeting Pune SOC and infosec hiring teams.'
    }
  ],

  overviewHeading: 'Cyber Security Classes in Pune — What Sets This Track Apart',
  overviewLead:
    'A comprehensive 20-module cybersecurity foundation blending defensive security operations (SOC awareness, compliance, network hardening) with ethical hacking methodology.',
  overviewParagraphs: [
    'Unlike purely exam-cramming CEH prep, our Cyber Security Course in Pune builds well-rounded security analysts who understand how attackers think across OSINT reconnaissance, vulnerability enumeration, Active Directory privilege escalation, web apps, wireless networks, and cloud assets—and how enterprise teams detect and harden against them.',
    'Because I-Medita also trains network security engineers on Palo Alto, Check Point, and Cisco firewalls at its Baner, Pune campus, students gain deeper insight into packet behavior, TCP/IP defense boundaries, and SOC triage workflows required by Pune’s BFSI, consulting, and software enterprises.'
  ],
  aeoAnswers: [
    {
      question: 'Is this cyber security course in Pune suitable for beginners or non-IT graduates?',
      answer:
        'Yes. Foundation concepts covering networking fundamentals, Linux/Windows OS basics, and core security terminology are introduced at the start of the course.'
    },
    {
      question: 'How long is the Cyber Security Course in Pune?',
      answer:
        'The curriculum spans 20 modules and 80+ training hours—typically completed in ~2 months in regular weekday batches, with fast-track and weekend options available.'
    },
    {
      question: 'What is the difference between this page and the Job Guaranteed Cyber Security track?',
      answer:
        'This Cyber Security Course in Pune is a focused 80+ hour core/CEH-aligned program (~2 months), whereas our full Multi-Track Job Guarantee Program runs 8–10 months covering multi-vendor firewalls, routing, and formal placement guarantee terms.'
    }
  ],

  curriculumHeading: '20-Module Cyber Security Curriculum Scope (80+ Hours)',
  curriculumSubheading:
    'Covers offensive reconnaissance, system/web testing, wireless/cloud security, and compliance standards.',
  durationBadge: '~2 Months (Weekday / Fast-Track)',
  totalHoursLabel: '80+ Practical Hours • 20 Modules',
  examAlignment: 'EC-Council CEH (312-50) & Industry Security Standards',
  modules: [
    {
      moduleCode: 'Modules 01–05',
      title: 'InfoSec Foundations, Kill Chain & OSINT Reconnaissance',
      summary: 'Master threat frameworks, compliance regulations, footprinting, and attack-surface discovery.',
      topics: [
        'Ethical hacking principles, Cyber Kill Chain & MITRE ATT&CK framework',
        'Risk management & compliance awareness (PCI DSS, HIPAA, SOX, GDPR)',
        'OSINT reconnaissance, Google Hacking, WHOIS, DNS & network scanning'
      ]
    },
    {
      moduleCode: 'Modules 06–10',
      title: 'Enumeration, System Security & Malware Analysis',
      summary: 'Identify host vulnerabilities, Active Directory exposure, and malware execution behavior.',
      topics: [
        'Host discovery, port/service enumeration & vulnerability scanning',
        'Password auditing, privilege escalation & Active Directory security concepts',
        'Malware families, trojans, sniffing, social engineering defense & session hijacking'
      ]
    },
    {
      moduleCode: 'Modules 11–15',
      title: 'Web Applications, SQL Injection & Network Defense',
      summary: 'Test web servers/APIs for OWASP-style flaws and harden firewall/IDS perimeters.',
      topics: [
        'DoS/DDoS concepts, IDS/IPS, firewalls & honeypot evasion fundamentals',
        'Web server hardening, OWASP Top 10 vectors, SQL injection & session security',
        'Packet inspection & defensive countermeasures'
      ]
    },
    {
      moduleCode: 'Modules 16–20',
      title: 'Wireless, Mobile, IoT, Cloud Security & Cryptography',
      summary: 'Secure modern hybrid infrastructure and understand applied encryption.',
      topics: [
        'Wireless encryption protocols, enterprise Wi-Fi defense & rogue AP risks',
        'Mobile platform risks, IoT attack surfaces & cloud security basics',
        'PKI, symmetric/asymmetric cryptography & incident response workflows'
      ]
    }
  ],

  trainingModesHeading: 'Cyber Security Classes in Pune — Classroom & Live Online',
  trainingModesSubheading:
    'Flexible attendance at Baner, Pune or interactive remote sessions with guided security labs.',
  deliveryModes: [
    {
      modeTitle: 'Pune Classroom Training (Baner Campus)',
      badge: 'EC-Council ATC • Pune',
      isPrimaryForPage: true,
      scheduleOptions: ['Regular (~2 Months)', 'Weekend & Fast-Track'],
      description:
        'Learn inside our Baner Road, Pune campus with physical lab infrastructure, live demonstrations, and face-to-face mentor doubt resolution.',
      highlights: [
        'Baner Road, Pune – 411045 training centre & security lab access',
        'Official EC-Council Authorized Training Center course alignment',
        'Mock interviews, resume guidance & placement assistance'
      ]
    },
    {
      modeTitle: 'Live Online Cyber Security Training',
      badge: 'Live Virtual Labs',
      isPrimaryForPage: false,
      scheduleOptions: ['Weekday Slots', 'Weekend Slots'],
      description:
        'Join live online from Pune or across India with hands-on virtual security labs, guided demos, and complete LMS session recordings.',
      highlights: [
        'Interactive live demonstrations in English & Hindi',
        'Practical lab walkthroughs covering scanning, enumeration & defense',
        'Recorded class lectures on web, Android & iOS apps'
      ]
    }
  ],
  batchScheduleSummary:
    '80+ hours over 20 modules (~2 months regular; weekend & fast-track tracks available).',
  feeTransparencyNote:
    'Contact admissions for current Pune classroom vs. live online batch fee and official EC-Council exam voucher pricing.',

  trainersHeading: 'Security & Ethical Hacking Mentors',
  trainersSubheading: 'Learn from CCIE Security, CEH/CEI, and multi-vendor firewall specialists.',
  trainerIds: ['baldev-singh', 'sudhanshu-bhat', 'shubham-singh'],

  labHeading: 'Practical Security Lab Environment',
  labSubheading: 'Guided offensive/defensive simulation labs focused on real enterprise toolsets.',
  labFacilities: [
    'Authorized EC-Council practical exercise alignment & attack-defense simulations',
    'Hands-on vulnerability discovery, packet sniffing & firewall rule analysis',
    'Supervised lab assistance from security instructors'
  ],
  labEquipment: [
    'Kali Linux & Security Reconnaissance / Scanning Toolsets',
    'Wireshark Packet Inspection & Traffic Analysis Labs',
    'Web Application & SQL/Authentication Lab Targets',
    'Cisco, Palo Alto & Check Point Perimeter Security Concepts'
  ],
  labImageIndices: [3, 5, 6, 8],

  careerHeading: 'Career Relevance, Audience & Prerequisites',
  careerIntro:
    'Designed for students and IT engineers aiming to enter Pune’s growing Security Operations Centers (SOC) and vulnerability assessment teams.',
  targetAudience: [
    'Freshers & college graduates in Pune starting cybersecurity careers',
    'IT Support, Network & System Administrators transitioning into Security/SOC roles',
    'Developers & Cloud Engineers seeking defensive and OWASP security fluency',
    'Candidates targeting CEH (312-50) or CompTIA Security+ alignment'
  ],
  prerequisites: [
    'Basic understanding of computers, Windows/Linux operating systems & internet',
    'Foundational IP/networking awareness (foundation modules included for beginners)',
    'Coding is helpful but NOT mandatory for enrollment'
  ],
  careerRoles: [
    'SOC Analyst (L1 / L2)',
    'Information Security Analyst',
    'Vulnerability Assessment / Junior Penetration Tester',
    'Network Security Engineer',
    'Security Administrator / Consultant'
  ],

  testimonialsHeading: 'Student Reviews from Cybersecurity & Networking Alumni',
  testimonialsSubheading: 'Verified reviews and real career stories from I-Medita security graduates.',
  reviewIds: ['rev-3', 'rev-2', 'rev-1'],
  videoIds: ['video-mansi-kawtikwar', 'video-sourav-binary-global'],

  faqHeading: 'Cyber Security Course in Pune — Frequently Asked Questions',
  faqSubheading: 'Helpful answers on eligibility, duration, certifications, and placements.',
  faqs: [
    {
      question: 'What is the duration of the Cyber Security Course in Pune?',
      answer:
        'The core program runs across 20 modules (80+ hours). Regular batches take approximately 2 months, with weekend and fast-track schedules available.'
    },
    {
      question: 'Do I need coding knowledge or prior cybersecurity experience?',
      answer:
        'No prior cybersecurity job experience or advanced coding is required. Basic computer literacy and OS familiarity are enough to start, as networking and OS fundamentals are reinforced during the track.'
    },
    {
      question: 'Which industry certifications align with this course?',
      answer:
        'The syllabus is built around official EC-Council Certified Ethical Hacker (CEH 312-50) objectives and supports foundational Security+ readiness.'
    },
    {
      question: 'Are practical labs included in the Pune classes?',
      answer:
        'Yes. Students perform hands-on OSINT reconnaissance, vulnerability scanning, system testing, web security checks, and packet analysis labs.'
    },
    {
      question: 'Is placement assistance included after completion?',
      answer:
        'Yes. I-Medita provides resume preparation, technical & HR mock interviews, and interview referral support; note that formal written job guarantee terms apply specifically to the 8–10 month Multi-Track Job Guarantee Program.'
    }
  ],

  finalCtaHeading: 'Start Your Cyber Security Training in Pune Today',
  finalCtaDescription:
    'Speak with an admissions advisor to schedule a free demo session at Baner, Pune or join an online cohort.',
  finalCtaPrimaryLabel: 'Book Free Security Demo'
};
