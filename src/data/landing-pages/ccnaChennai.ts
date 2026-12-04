import { GeoLandingPageData } from '../../types/geoLanding';

export const ccnaChennai: GeoLandingPageData = {
  id: 5,
  key: 'ccnaChennai',
  slug: '/ccna-course-chennai/',
  pageType: 'city-online',
  courseName: 'Cisco CCNA (200-301) Live Online Training for Chennai',
  courseShortName: 'CCNA 200-301 Training',
  categoryLabel: 'Cisco Networking',
  cityName: 'Chennai',
  regionLabel: 'Chennai, Tamil Nadu, India',
  hasLocalClassroom: false,

  seoTitle: 'Best CCNA Course in Chennai - CCNA Classes in Chennai | I-Medita',
  metaDescription:
    'Learn Cisco CCNA 200-301 from Chennai via live instructor-led online classes, 24x7 remote Cisco IOS labs, 80-90 hrs training & placement guidance. Classroom campus in Pune.',
  canonicalUrl: 'https://www.imedita.com/ccna-course-chennai/',
  ogTitle: 'Best CCNA Course in Chennai - CCNA Classes in Chennai | I-Medita',
  ogDescription:
    'Build job-ready Cisco 200-301 skills from Chennai with live online mentors, 24x7 remote lab access, inter-VLAN, OSPF & NAT projects.',
  heroImage: '/assets/courses/ccna-200-301.svg',
  heroImageAlt: 'Cisco CCNA 200-301 Live Online Training for Chennai',

  globalCourseSlug: 'ccna-training',
  globalCourseLabel: 'Cisco CCNA (200-301)',

  eyebrow: 'Live Online for Chennai • 80–90 Hours + 24×7 Remote Labs',
  h1: 'Start Your Networking Career with Live Online CCNA Classes for Chennai',
  heroSummary:
    'Prepare for Cisco’s CCNA (200-301) exam from Chennai through interactive live online instruction, 24×7 remote lab access on Cisco IOS routers and switches, real campus switching/OSPF projects, and structured career mentorship.',
  trustPoints: [
    'Interactive Live Online Batches Accessible Across Chennai',
    '9 Modules • 80–90 Hours (2–3 Months)',
    '24×7 Remote Cisco Lab Pods (Routers, Switches, WLC)',
    'Mock Exams, Resume Coaching & Interview Prep'
  ],
  primaryCtaLabel: 'Book Free CCNA Online Demo',
  secondaryCtaLabel: 'Explore Full CCNA 200-301 Syllabus',
  defaultCourseOption: 'Cisco CCNA (200-301)',
  defaultModeOption: 'Live Online + 24×7 Remote Lab',
  defaultLocation: 'Chennai, Tamil Nadu',

  whyHeading: 'Why Aspiring Engineers in Chennai Join I-Medita Online for CCNA',
  whySubheading:
    'Real CLI configuration projects and CCIE-certified teaching delivered directly to Chennai learners—without settling for slide-based tuition.',
  benefits: [
    {
      iconKey: 'lab',
      title: 'Practical Labs Beyond Theory',
      description:
        'Build multi-VLAN inter-VLAN routing, multi-area OSPF, static/dynamic NAT & PAT, ACL traffic filtering, and HSRP redundancy with IP SLA.'
    },
    {
      iconKey: 'mentor',
      title: 'Taught from Scratch for Freshers',
      description:
        'Binary subnetting, OSI layers, and Cisco IOS CLI navigation are explained step by step—no prior IT networking degree required.'
    },
    {
      iconKey: 'support',
      title: '24×7 Remote Lab & Doubt Support',
      description:
        'Practice anytime from OMR, Guindy, Ambattur, or home using remote Cisco rack pods, Packet Tracer, EVE-NG/GNS3, and mentor troubleshooting.'
    },
    {
      iconKey: 'cert',
      title: 'CCNA 200-301 & Catalyst Center Coverage',
      description:
        'Updated coverage of security fundamentals (port security, BPDU Guard), wireless LAN controllers, REST APIs, and SDN architecture.'
    },
    {
      iconKey: 'schedule',
      title: 'Weekday, Evening & Weekend Options',
      description:
        'English-delivered (and bilingual English/Hindi batch options) scheduled around Chennai college timetables and IT shifts.'
    },
    {
      iconKey: 'career',
      title: 'Ready for Chennai IT & Manufacturing Infra Roles',
      description:
        'Prepares graduates and support staff for NOC Engineer, Network Administrator, and IT Infrastructure teams across Tamil Nadu’s tech corridors.'
    }
  ],

  overviewHeading: 'CCNA (200-301) Course Overview for Chennai Learners',
  overviewLead:
    'Chennai’s automotive IT centers, BFSI technology hubs, telecom providers, and SaaS operations along OMR and Guindy rely on certified L1/L2 network engineers to keep campus and WAN links running.',
  overviewParagraphs: [
    'Our 80–90 hour live online CCNA program equips learners in Chennai to configure Two-Tier/Three-Tier/Spine-Leaf topologies, IPv4/IPv6 addressing, Cisco Catalyst switches, wireless controllers, and telemetry tools like CDP, LLDP, NTP, SNMP, and Syslog.',
    'Important Location Clarification: I-Medita does not run a physical classroom center in Chennai. Chennai students attend live two-way online batches delivered in English (with full lecture recordings and 24×7 remote labs), while in-person classroom hardware training is hosted solely at our Baner, Pune campus.'
  ],
  aeoAnswers: [
    {
      question: 'Does I-Medita have a physical training institute in Chennai?',
      answer:
        'No. I-Medita’s physical campus is located in Baner, Pune. Learners in Chennai attend live instructor-led online classes with 24×7 remote lab access and complete mentor support (or may travel to Pune for classroom batches).'
    },
    {
      question: 'Are Chennai batches available in English?',
      answer:
        'Yes. Course documentation, workbooks, exam prep questions, and dedicated live online batch tracks are delivered in English (alongside bilingual English/Hindi options).'
    },
    {
      question: 'How is the Cisco 200-301 CCNA exam conducted in Chennai?',
      answer:
        'Candidates can sit the 120-minute CCNA 200-301 exam ($300 USD + taxes paid to Pearson VUE) either at an authorized Pearson VUE test center in Chennai or via OnVUE online proctoring.'
    }
  ],

  curriculumHeading: 'Cisco CCNA (200-301) Curriculum & Practical Projects',
  curriculumSubheading:
    '9 modules (~80–90 hours) covering core routing, switching, security, and network automation fundamentals.',
  durationBadge: '2–3 Months (80–90 Hours)',
  totalHoursLabel: '80–90 Hours • 9 Modules',
  examAlignment: 'Cisco 200-301 CCNA Blueprint',
  modules: [
    {
      moduleCode: 'Modules 01–02',
      title: 'OSI/TCP-IP, Cabling & IPv4/IPv6 Subnetting',
      summary: 'Master fiber/copper media, packet flow, and precision subnet planning.',
      topics: [
        'Single/Multi-mode fiber, copper cabling, Two/Three-Tier & Spine-Leaf designs',
        'IPv4 CIDR/VLSM subnetting, private/public IP planning & IPv6 SLAAC/static addressing',
        'Cisco IOS CLI modes, SSH management & initial router/switch hardening'
      ]
    },
    {
      moduleCode: 'Modules 03–04',
      title: 'Campus Switching, VLANs & Inter-VLAN Projects',
      summary: 'Configure switched enterprise LANs with loop protection and multi-VLAN routing.',
      topics: [
        'Data & voice VLANs, 802.1Q trunking, DTP & Native VLAN verification',
        'Inter-VLAN routing via router-on-a-stick & Layer 3 Catalyst switches',
        'Rapid PVST+ Spanning Tree, BPDU Guard & EtherChannel link aggregation'
      ]
    },
    {
      moduleCode: 'Modules 05–06',
      title: 'Routing, OSPF, NAT, DHCP & HSRP',
      summary: 'Implement dynamic shortest-path routing and resilient internet gateways.',
      topics: [
        'IPv4/IPv6 static & default routing plus single/multi-area OSPF setup',
        'Inside source Static NAT, Dynamic NAT & PAT overloading with ACL matching',
        'HSRP gateway redundancy with IP SLA tracking, DHCP relay, NTP, SNMP & Syslog'
      ]
    },
    {
      moduleCode: 'Modules 07–09',
      title: 'Device Security, Wireless GUI & API Basics',
      summary: 'Enforce Layer 2/3 traffic controls and explore Cisco Catalyst Center concepts.',
      topics: [
        'Standard & Extended ACL filtering, port security, DHCP Snooping & DAI',
        'Wireless LAN Controller (WLC) GUI setup, WPA2/WPA3 & RF fundamentals',
        'REST APIs, JSON formatting, overlay/underlay fabric & controller automation'
      ]
    }
  ],

  trainingModesHeading: 'CCNA Training Modes Available to Chennai Students',
  trainingModesSubheading:
    'Honest hybrid transparency: live online instruction from Chennai or optional Pune classroom attendance.',
  deliveryModes: [
    {
      modeTitle: 'Live Online CCNA Training (For Chennai Learners)',
      badge: 'Primary Mode • Chennai',
      isPrimaryForPage: true,
      scheduleOptions: ['Weekday (Mon–Thu)', 'Weekend (Sat–Sun)', 'Evening / Fast-Track'],
      description:
        'Live interactive classes streamed to Chennai with real-time screen sharing, Q&A, 24×7 remote Cisco lab access, and class recordings.',
      highlights: [
        'Complete 80–90 hour instructor-led track in 2–3 months',
        '24×7 remote access to real Cisco routers, switches & EVE-NG/Packet Tracer',
        'Exam practice questions, mock tests & interview question banks'
      ]
    },
    {
      modeTitle: 'Baner, Pune Physical Classroom Centre',
      badge: 'Optional Pune Campus',
      isPrimaryForPage: false,
      scheduleOptions: ['Classroom Batches in Pune'],
      description:
        'I-Medita’s physical classroom and hardware datacenter are situated in Baner, Pune for students wishing to attend offline in person.',
      highlights: [
        'Physical center address: Baner Road, Pune (not in Chennai)',
        'Identical syllabus, workbooks, and placement preparation support',
        'Seamless transition to CCNP Enterprise online afterwards'
      ]
    }
  ],
  batchScheduleSummary:
    '80–90 hours across 2–3 months with morning, evening, weekday, and weekend schedules.',
  feeTransparencyNote:
    'Historical online/classroom CCNA reference fee on site: ₹13,900–₹16,900 (separate from Pearson VUE 200-301 exam fee of $300 + taxes). Confirm latest batch fees with admissions.',

  trainersHeading: 'Certified Cisco Instructors',
  trainersSubheading: 'CCSI and CCIE-certified trainers guiding freshers and IT professionals through every lab.',
  trainerIds: ['sugandh-kansal', 'vikas-nichal', 'saurabh-yadav'],

  labHeading: '24×7 Remote Lab & Toolset Access',
  labSubheading: 'Everything Chennai learners use during guided sessions and independent practice.',
  labFacilities: [
    '24×7 remote lab portal access for routers, switches, and wireless topologies',
    'Hands-on projects covering OSPF, VLANs, NAT/PAT, ACLs, and HSRP redundancy',
    'Instant technical doubt assistance plus mobile/web recording playback'
  ],
  labEquipment: [
    'Cisco ISR Routers (2611 XM, 1841, 1905, 2811 & IOS XE equivalents)',
    'Cisco Catalyst Managed Switches (2950, 2960, 3560, 3750 & L3)',
    'Wireless LAN Controller (WLC) & PuTTY Console Workflows',
    'Cisco Packet Tracer, GNS3 & EVE-NG Virtual Lab Environments'
  ],
  labImageIndices: [1, 4, 8, 9],

  careerHeading: 'Career Scope, Audience & Prerequisites',
  careerIntro:
    'Ideal starting credential for Chennai students and support personnel entering enterprise networking.',
  targetAudience: [
    'Engineering, B.Sc, BCA & MCA freshers in Chennai targeting IT networking',
    'Desktop support & help desk technicians moving into L1 NOC roles',
    'Career switchers seeking structured, certification-backed IT skills',
    'Aspiring CCNP Enterprise or network security candidates'
  ],
  prerequisites: [
    'Basic computer literacy and internet navigation skills',
    'Familiarity with Windows or Linux desktop usage',
    'No prior networking or coding experience required—taught from fundamentals'
  ],
  careerRoles: [
    'Junior Network Engineer',
    'NOC / Network Operations Associate',
    'IT Infrastructure Support Engineer',
    'Network Administrator (L1)',
    'Help Desk / Desktop Escalation Engineer'
  ],

  testimonialsHeading: 'Verified Student Reviews',
  testimonialsSubheading: 'Real feedback from I-Medita alumni working across Chennai, Pune, Bengaluru & pan-India firms.',
  reviewIds: ['rev-1', 'rev-5', 'rev-6'],
  videoIds: ['video-harsha-hcl', 'video-harshvardhan-chougule'],

  faqHeading: 'CCNA Course for Chennai — Frequently Asked Questions',
  faqSubheading: 'Clear answers about live online delivery for Chennai, English batches, and labs.',
  faqs: [
    {
      question: 'Can I attend CCNA classes in Chennai without relocating to Pune?',
      answer:
        'Yes. Learners in Chennai join I-Medita’s interactive Live Online CCNA batches with 24×7 remote lab access, study books/materials, and full lecture recordings. Our physical classroom centre is in Baner, Pune only.'
    },
    {
      question: 'Are English-medium live online batches available for Chennai students?',
      answer:
        'Yes. Study materials, lab workbooks, and live online instructor tracks are available in English (plus bilingual English/Hindi sessions).'
    },
    {
      question: 'Is prior networking knowledge needed before joining?',
      answer:
        'No. Binary math, IPv4/IPv6 addressing, subnetting, and Cisco IOS CLI fundamentals are taught from scratch.'
    },
    {
      question: 'How long does the CCNA course take to finish?',
      answer:
        'It includes 80–90 instructor-led hours and typically completes in 2 to 3 months across regular weekday or weekend slots.'
    },
    {
      question: 'Where do I take the official Cisco 200-301 exam?',
      answer:
        'Once prepared, you schedule your 120-minute exam directly via Pearson VUE at an authorized test centre in Chennai or online via Pearson OnVUE.'
    }
  ],

  finalCtaHeading: 'Start Live Online CCNA Training from Chennai',
  finalCtaDescription:
    'Request the syllabus, check upcoming English/weekend batch timings, and attend a free demo session.',
  finalCtaPrimaryLabel: 'Book Free Chennai CCNA Demo'
};
