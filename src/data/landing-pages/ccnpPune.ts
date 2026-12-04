import { GeoLandingPageData } from '../../types/geoLanding';

export const ccnpPune: GeoLandingPageData = {
  id: 13,
  key: 'ccnpPune',
  slug: '/ccnp-training-pune/',
  pageType: 'city-pune',
  courseName: 'Cisco CCNP Enterprise Training in Pune',
  courseShortName: 'CCNP Enterprise Training',
  categoryLabel: 'Cisco Networking',
  cityName: 'Pune',
  regionLabel: 'Pune, Maharashtra, India',
  hasLocalClassroom: true,

  seoTitle: 'Best CCNP Training in Pune - CCNP Course in Pune | I-Medita',
  metaDescription:
    'Join CCNP Training in Pune at I-Medita Baner physical hardware labs. 9 modules, 120+ hours covering ENCOR (350-401) & ENARSI (300-410), classroom & online.',
  canonicalUrl: 'https://www.imedita.com/ccnp-training-pune/',
  ogTitle: 'Best CCNP Training in Pune - CCNP Course in Pune | I-Medita',
  ogDescription:
    'Hands-on CCNP classes in Baner, Pune covering OSPF, EIGRP, BGP, PBR, route redistribution, STP/MST, DMVPN & enterprise troubleshooting with placement support.',
  heroImage: '/assets/courses/ccnp-enterprise.svg',
  heroImageAlt: 'Cisco CCNP Enterprise Hardware Lab Training in Baner Pune',

  globalCourseSlug: 'ccnp-training',
  globalCourseLabel: 'CCNP Enterprise (ENCOR + ENARSI)',

  eyebrow: 'Pune Classroom (Baner) & Live Online • ENCOR + ENARSI',
  h1: 'Advance to Senior Enterprise Roles with CCNP Training in Pune',
  heroSummary:
    'Train inside I-Medita’s Baner, Pune physical enterprise lab or live online. Across 9 comprehensive modules and 120+ hours, master OSPF, EIGRP, BGP, route maps, PBR, Layer 2 high availability, VPNs, and automation aligned for Hinjewadi, Baner & Kharadi IT hiring.',
  trustPoints: [
    '9 Modules • 120+ Hours Hands-On Enterprise Training',
    'Classroom & Physical Racks in Baner, Pune + Live Online',
    'Covers ENCOR (350-401) & ENARSI (300-410) Core Workflows',
    'Interview Prep & Placement Support for Pune IT Hubs'
  ],
  primaryCtaLabel: 'Book Baner CCNP Demo Class',
  secondaryCtaLabel: 'View Complete CCNP Syllabus',
  defaultCourseOption: 'Cisco CCNP Enterprise (ENCOR + ENARSI)',
  defaultModeOption: 'Classroom (Baner, Pune)',
  defaultLocation: 'Pune, Maharashtra',

  whyHeading: 'Why Choose I-Medita’s CCNP Institute in Pune?',
  whySubheading:
    'Bridges the gap between basic CCNA CLI knowledge and complex multi-protocol enterprise troubleshooting demanded by Pune hiring teams.',
  benefits: [
    {
      iconKey: 'lab',
      title: 'Real Enterprise Lab Infrastructure in Baner',
      description:
        'Configure OSPF, EIGRP, BGP, route redistribution, Policy-Based Routing, DMVPN & Layer 2 security on real hardware and 24×7 racks.'
    },
    {
      iconKey: 'mentor',
      title: 'Practicing CCIE & CCNP Specialists',
      description:
        'Mentors explain why asymmetric routing, redistribution feedback loops, and STP topology changes occur in live corporate networks.'
    },
    {
      iconKey: 'cert',
      title: 'ENCOR + ENARSI Exam Preparation',
      description:
        'Covers both Core ENCOR (350-401) and Advanced Routing concentration ENARSI (300-410) alongside exam practice material.'
    },
    {
      iconKey: 'schedule',
      title: 'Weekday & Weekend Pune Batches',
      description:
        'Flexible Baner classroom slots and live online tracks fit working IT schedules in Hinjewadi, Wakad, Baner, Magarpatta & Kharadi.'
    },
    {
      iconKey: 'support',
      title: 'Dedicated Troubleshooting Methodology',
      description:
        'Learn systematic packet-path isolation using IP SLA, NetFlow, SNMP, Syslog, and routing-table verification.'
    },
    {
      iconKey: 'career',
      title: 'Pune Placement & Mock Interview Support',
      description:
        'Technical & HR interview drills preparing L1 engineers and CCNA graduates for mid-to-senior networking interviews.'
    }
  ],

  overviewHeading: 'CCNP Training in Pune — Course Overview',
  overviewLead:
    'Built for CCNA holders, system administrators, and L1/L2 engineers across Pune ready to take ownership of multi-site routing cores, campus redundancy, and WAN overlays.',
  overviewParagraphs: [
    'Across Pune’s enterprise IT corridors—Hinjewadi, Baner, Aundh, Magarpatta, and EON IT Park Kharadi—employers expect network engineers to diagnose BGP path selection, tune OSPF/EIGRP redistribution cleanly, harden Layer 2 switches, and operate IPsec/DMVPN overlays reliably.',
    'At I-Medita’s Baner Road campus in Pune, learners transition from foundational CCNA concepts into 120+ hours of real-device configuration, high-availability switching, enterprise network services (DHCP, DNS, NTP, NetFlow, IP SLA), and automation fundamentals.'
  ],
  aeoAnswers: [
    {
      question: 'Where is I-Medita’s CCNP training centre in Pune located?',
      answer:
        'Physical classroom batches and enterprise hardware labs are held at 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045.'
    },
    {
      question: 'How many exams are needed to earn Cisco CCNP Enterprise?',
      answer:
        'Candidates pass two Pearson VUE exams: the core 350-401 ENCOR exam and a concentration exam such as 300-410 ENARSI.'
    },
    {
      question: 'Are 24×7 hands-on labs included in Pune CCNP batches?',
      answer:
        'Yes. Both Baner classroom students and live online learners receive 24×7 enterprise lab access for real-time troubleshooting.'
    }
  ],

  curriculumHeading: '9 Modules • 120+ Hours CCNP Enterprise Curriculum',
  curriculumSubheading:
    'Structured progression across campus architecture, advanced routing, switching, VPNs, and automation.',
  durationBadge: '3–4 Months (120+ Hours)',
  totalHoursLabel: '120+ Hours • 9 Modules',
  examAlignment: 'ENCOR (350-401) & ENARSI (300-410)',
  modules: [
    {
      moduleCode: 'Modules 01–03',
      title: 'Enterprise Design, High Availability & Advanced OSPF/EIGRP',
      summary: 'Architect campus/WAN networks and optimize multi-area dynamic routing.',
      topics: [
        'Enterprise campus, WAN & datacenter design + virtualization/hybrid cloud overview',
        'OSPF optimization, stub areas, EIGRP named mode & troubleshooting',
        'BGP fundamentals, attributes, path selection & route reflectors'
      ]
    },
    {
      moduleCode: 'Modules 04–05',
      title: 'Redistribution, PBR & Advanced Switching (RSTP/MST)',
      summary: 'Control complex route exchange and optimize Layer 2 switched cores.',
      topics: [
        'Route redistribution techniques, route maps, filtering & Policy-Based Routing (PBR)',
        'Advanced VLANs, Rapid PVST+, MST & EtherChannel link aggregation',
        'High-availability switching & Layer 2 port security hardening'
      ]
    },
    {
      moduleCode: 'Modules 06–07',
      title: 'Enterprise Services, Telemetry & Site-to-Site VPNs',
      summary: 'Deploy production infrastructure services and encrypted tunnels.',
      topics: [
        'DHCP, DNS, NTP, SNMP, Syslog, NetFlow & IP SLA operations',
        'Site-to-site IPsec, GRE & DMVPN secure connectivity',
        'Performance optimization & encrypted WAN debugging'
      ]
    },
    {
      moduleCode: 'Modules 08–09',
      title: 'Network Automation & Enterprise Troubleshooting',
      summary: 'Apply automation workflows and systematic fault-isolation discipline.',
      topics: [
        'Network automation & programmability concepts for enterprise operations',
        'Structured multi-layer root-cause diagnosis across mixed protocols',
        'Real-world enterprise lab simulations & interview readiness'
      ]
    }
  ],

  trainingModesHeading: 'Classroom & Online CCNP Options in Pune',
  trainingModesSubheading: 'Attend Baner hardware racks in person or join interactive online classes.',
  deliveryModes: [
    {
      modeTitle: 'Pune Physical Classroom & Rack Lab (Baner)',
      badge: 'Classroom + Hardware Racks',
      isPrimaryForPage: true,
      scheduleOptions: ['Weekday Batches', 'Weekend Batches'],
      description:
        'In-person mentoring at our Baner Road, Pune campus with direct access to enterprise routing/switching racks and lab trainers.',
      highlights: [
        '3rd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045',
        'Real hardware configuration & face-to-face whiteboard troubleshooting',
        'Class recordings, workbooks & placement interview coaching'
      ]
    },
    {
      modeTitle: 'Live Online CCNP Track (Pune & Remote)',
      badge: '24×7 Remote Enterprise Lab',
      isPrimaryForPage: false,
      scheduleOptions: ['Morning / Evening IST', 'Weekend Cohorts'],
      description:
        'Ideal for working engineers commuting between Kharadi, Magarpatta, or Pimpri-Chinchwad who prefer learning from home with full lab access.',
      highlights: [
        'Identical 120+ hour curriculum & CCIE instructors',
        '24×7 remote enterprise lab connectivity',
        'Access to web, Android & iOS recording portals'
      ]
    }
  ],
  batchScheduleSummary:
    '120+ hours typically completed across 3–4 months in weekday or weekend formats (English & Hindi).',
  feeTransparencyNote:
    'Contact Pune admissions directly for current Baner Classroom vs. Online fee structures and instalment/EMI options.',

  trainersHeading: 'Baner Pune CCNP Mentors',
  trainersSubheading: 'Experienced CCIE & CCNP specialists guiding advanced routing and switching practice.',
  trainerIds: ['vikas-nichal', 'surendra-singh', 'saurabh-yadav'],

  labHeading: 'Pune Enterprise Hardware & Lab Environment',
  labSubheading: 'Purpose-built racks supporting real-time route manipulation and VPN debugging.',
  labFacilities: [
    'On-site Baner enterprise hardware racks + 24×7 remote lab access',
    'Hands-on debugging across OSPF, EIGRP, BGP, PBR & DMVPN topologies',
    'Lab workbooks & mock technical interview feedback'
  ],
  labEquipment: [
    'Cisco Enterprise ISR / IOS XE Routers',
    'Cisco Catalyst Layer 2 & Layer 3 Managed Switches',
    'DMVPN / IPsec VPN & HSRP/VRRP Topologies',
    'NetFlow, IP SLA, Syslog & EVE-NG / GNS3 Simulation Hosts'
  ],
  labImageIndices: [1, 4, 6, 7],

  careerHeading: 'Target Audience, Prerequisites & Pune Career Roles',
  careerIntro:
    'Positions CCNA holders and L1 network staff for mid-level and senior infrastructure roles across Pune’s IT sector.',
  targetAudience: [
    'Candidates holding CCNA 200-301 or equivalent practical networking skills',
    'L1/L2 Network Engineers & Support Technicians in Pune IT parks',
    'System & Network Administrators managing campus/WAN operations',
    'TAC Engineers & Infrastructure Specialists scaling toward Architect tracks'
  ],
  prerequisites: [
    'CCNA-level understanding of IPv4/IPv6, VLANs, STP & basic routing',
    'Comfort navigating Cisco IOS CLI commands',
    'Prior workplace network operations experience is helpful though not strictly mandatory'
  ],
  careerRoles: [
    'Senior Network Engineer (L2/L3)',
    'Enterprise Routing & Switching Consultant',
    'TAC Escalation Engineer',
    'Cloud Connectivity / Hybrid Network Engineer',
    'Network Operations Lead'
  ],

  testimonialsHeading: 'Verified Student Feedback',
  testimonialsSubheading: 'Reviews from CCNP, SD-WAN & multi-track alumni placed across Pune & India.',
  reviewIds: ['rev-4', 'rev-6', 'rev-1'],
  videoIds: ['video-mrunal-ccie-sdwan', 'video-vikas-mulik'],

  faqHeading: 'CCNP Training in Pune — Frequently Asked Questions',
  faqSubheading: 'Clear answers on Baner campus attendance, dual exams, and lab access.',
  faqs: [
    {
      question: 'Where is I-Medita’s CCNP training centre in Pune?',
      answer:
        'At 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045, convenient from Hinjewadi, Wakad, Aundh, and Kothrud.'
    },
    {
      question: 'Can I attend CCNP classes in Pune on weekends while working full-time?',
      answer:
        'Yes. Dedicated Saturday–Sunday weekend batches (plus recorded class lectures) allow full-time Pune IT engineers to complete CCNP smoothly.'
    },
    {
      question: 'Does CCNP Pune training cover both ENCOR and ENARSI?',
      answer:
        'Yes. The 120+ hour track covers Core ENCOR (350-401) topics alongside ENARSI (300-410) advanced routing, redistribution, PBR, VPNs, and troubleshooting.'
    },
    {
      question: 'Do I need a valid CCNA certificate before joining CCNP in Pune?',
      answer:
        'Cisco no longer mandates an active CCNA exam pass as an official prerequisite, but solid CCNA-level routing and switching knowledge is strongly recommended to follow CCNP labs comfortably.'
    },
    {
      question: 'Are 24×7 labs and placement support included?',
      answer:
        'Yes. Students get 24×7 enterprise lab access, mock technical/HR interviews, resume coaching, and hiring assistance.'
    }
  ],

  finalCtaHeading: 'Book a Free CCNP Demo & Lab Walkthrough in Pune',
  finalCtaDescription:
    'Visit our Baner, Pune centre or join an upcoming live online CCNP Enterprise batch.',
  finalCtaPrimaryLabel: 'Book Free Pune CCNP Demo'
};
