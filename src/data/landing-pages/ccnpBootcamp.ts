import { GeoLandingPageData } from '../../types/geoLanding';

export const ccnpBootcamp: GeoLandingPageData = {
  id: 14,
  key: 'ccnpBootcamp',
  slug: '/ccnp-bootcamp/',
  pageType: 'bootcamp',
  courseName: 'Cisco CCNP Enterprise 30-Day Intensive Bootcamp',
  courseShortName: 'CCNP Enterprise Bootcamp',
  categoryLabel: 'Cisco Networking Bootcamp',
  cityName: 'Pan-India Intensive',
  regionLabel: 'India (30-Day Intensive Bootcamp)',
  hasLocalClassroom: true,

  seoTitle: 'Cisco CCNP Bootcamp - Cisco Certified Network Professional | I-Medita',
  metaDescription:
    'Master ENCOR 350-401 & ENARSI 300-410 in a concentrated 30-day Cisco CCNP Bootcamp. 25 days technology labs + 5 days intensive mock labs (60% lecture / 40% lab).',
  canonicalUrl: 'https://www.imedita.com/ccnp-bootcamp/',
  ogTitle: 'Cisco CCNP Bootcamp - Cisco Certified Network Professional | I-Medita',
  ogDescription:
    'Accelerated 30-day CCNP Enterprise Bootcamp featuring 130–150 hours of routing, switching, DMVPN, VRF, SD-WAN & 5-day ENCOR/ENARSI mock lab prep.',
  heroImage: '/assets/courses/ccnp-enterprise.svg',
  heroImageAlt: 'Cisco CCNP Enterprise 30-Day Bootcamp at I-Medita',

  globalCourseSlug: 'ccnp-training',
  globalCourseLabel: 'CCNP Enterprise (ENCOR + ENARSI)',

  eyebrow: '30-Day Intensive Bootcamp • 25 Days Labs + 5 Days Mock Exams',
  h1: 'Complete ENCOR & ENARSI Rapidly in Our 30-Day Cisco CCNP Bootcamp',
  heroSummary:
    'Engineered for working network engineers and CCNA graduates needing accelerated CCNP Enterprise readiness without waiting 4 months. Train 60% lectures + 40% hands-on labs over 25 intensive lab days, followed by 5 full days of ENCOR & ENARSI mock labs.',
  trustPoints: [
    '30-Day Concentrated Sprint (25 Lab Days + 5 Mock Days)',
    'Covers Both ENCOR (350-401) & ENARSI (300-410)',
    '60% Concept Deep-Dive + 40% Real Rack Labs',
    '24×7 Remote Rack Access + Pune Classroom Option'
  ],
  primaryCtaLabel: 'Check Next CCNP Bootcamp Dates',
  secondaryCtaLabel: 'Compare Standard 3–4 Month CCNP',
  defaultCourseOption: 'Cisco CCNP Bootcamp',
  defaultModeOption: 'Live Online + 24×7 Remote Lab',
  defaultLocation: 'India (Online / Pune)',

  whyHeading: 'Why Engineers Choose the 30-Day CCNP Bootcamp',
  whySubheading:
    'Compressed timetable ideal for corporate leave sprints, urgent project readiness, and focused dual-exam candidates.',
  benefits: [
    {
      iconKey: 'schedule',
      title: '25-Day Tech + 5-Day Mock Lab Structure',
      description:
        'First 25 days immerse you in ENCOR/ENARSI topologies; the final 5 days focus intensely on timed ENCOR & ENARSI mock labs.'
    },
    {
      iconKey: 'lab',
      title: '24×7 Online Racks, GNS3 & EVE-NG',
      description:
        'Reinforce EIGRP, OSPFv2/v3, BGP, PBR, HSRP/VRRP, VRF-Lite, DMVPN, and Wireshark diagnostics immediately after daily lectures.'
    },
    {
      iconKey: 'cert',
      title: 'Unified Dual-Exam Alignment',
      description:
        'Bridges 350-401 ENCOR (120-min exam) and 300-410 ENARSI (90-min exam) so routing theory translates straight into CLI troubleshooting.'
    },
    {
      iconKey: 'mentor',
      title: 'Live Instructor Debugging',
      description:
        'Active CCIE/CCNP trainers guide complex redistribution and BGP path-selection scenarios daily.'
    },
    {
      iconKey: 'support',
      title: 'Mobile & Web Recording Archives',
      description:
        'High-density sessions stay backed up cleanly on the LMS portal so candidates can replay redistribution or SD-WAN modules anytime.'
    },
    {
      iconKey: 'career',
      title: 'Interview & Enterprise Role Prep',
      description:
        'Positions working engineers for rapid advancement into Senior Network Engineer, TAC, and Cloud Connectivity tracks.'
    }
  ],

  overviewHeading: 'Inside the 30-Day Cisco CCNP Enterprise Bootcamp',
  overviewLead:
    'Instead of stretching 9 CCNP modules across 16 weeks, this bootcamp runs full-focus daily blocks designed for professionals taking study sprints.',
  overviewParagraphs: [
    'Days 1–25 deliver dual-stack IPv4/IPv6 architecture, hardware CAM/TCAM & CEF switching, STP/RSTP/MST, EtherChannel, classic & named EIGRP, OSPFv2/v3, single/dual-homed iBGP/eBGP, MP-BGP route reflectors, route redistribution & PBR, HSRP/VRRP, NAT/VRF-Lite, DMVPN, and automation.',
    'Days 26–30 concentrate exclusively on integrated ENCOR and ENARSI mock lab simulations, time-bound fault isolation, and Pearson VUE exam practice questions.'
  ],
  aeoAnswers: [
    {
      question: 'How is the 30-day CCNP Bootcamp schedule organized?',
      answer:
        'It runs as a 30-day program (60% instruction, 40% hands-on labs): the first 25 days focus on technology-centric labs across ENCOR and ENARSI, and the final 5 days focus on intensive ENCOR & ENARSI mock labs.'
    },
    {
      question: 'Can complete beginners join the 30-day CCNP Bootcamp?',
      answer:
        'No. This is an advanced fast-track bootcamp. Solid CCNA-level routing, switching, and TCP/IP knowledge is recommended before enrolling.'
    },
    {
      question: 'What Cisco exams does the bootcamp prepare you for?',
      answer:
        'It prepares candidates for 350-401 ENCOR ($400 + tax) and 300-410 ENARSI ($300 + tax), scheduled separately via Pearson VUE.'
    }
  ],

  curriculumHeading: '30-Day Bootcamp Curriculum & Mock Lab Sprint',
  curriculumSubheading:
    '9 blueprint modules spanning 130+ intensive hours across ENCOR 350-401 & ENARSI 300-410.',
  durationBadge: '30-Day Sprint (25+5 Days)',
  totalHoursLabel: '130+ Intensive Hours • 9 Modules',
  examAlignment: '350-401 ENCOR + 300-410 ENARSI',
  modules: [
    {
      moduleCode: 'Days 01–07',
      title: 'CEF Switching, STP/MST, EtherChannel & Dual-Stack',
      summary: 'Build Layer 2/Layer 3 core hardware understanding rapidly.',
      topics: [
        'Hierarchical design, CAM/TCAM lookups & Cisco Express Forwarding',
        'VLANs, 802.1Q trunks, STP/RSTP/MST & EtherChannel LACP',
        'Dual-stack IPv4/IPv6 addressing, DHCPv4/v6 & NAT'
      ]
    },
    {
      moduleCode: 'Days 08–16',
      title: 'EIGRP, OSPFv2/v3, Redistribution & PBR',
      summary: 'Master complex interior routing optimization and loop-free redistribution.',
      topics: [
        'Classic/named EIGRP, summarization, stub & leak verification',
        'OSPFv2/v3 LSDB debugging, stub areas & authentication',
        'Multi-protocol redistribution, route-maps & Policy-Based Routing'
      ]
    },
    {
      moduleCode: 'Days 17–25',
      title: 'BGP, HSRP/VRRP, VRF-Lite, DMVPN & Assurance',
      summary: 'Deploy edge peering, virtual routing tables, and encrypted overlays.',
      topics: [
        'eBGP/iBGP, route reflectors, MP-BGP & BGP path manipulation',
        'HSRP/VRRP redundancy, VRF-Lite & DMVPN (NHRP/IPsec)',
        'NetFlow, IP SLA, QoS, SD-WAN/SDA & REST automation basics'
      ]
    },
    {
      moduleCode: 'Days 26–30',
      title: 'Dedicated ENCOR & ENARSI Mock Lab Days',
      summary: 'Five intensive days of full-scale troubleshooting and exam simulation.',
      topics: [
        'Timed multi-protocol trouble ticket isolation',
        'Integrated ENCOR + ENARSI architecture drills',
        'Mentor debriefs & certification readiness verification'
      ]
    }
  ],

  trainingModesHeading: 'Bootcamp Formats (Live Online & Baner, Pune)',
  trainingModesSubheading: 'Attend remotely across India or in person at our Baner datacenter campus.',
  deliveryModes: [
    {
      modeTitle: 'Live Online CCNP Bootcamp',
      badge: 'Pan-India Live Mode',
      isPrimaryForPage: true,
      scheduleOptions: ['30-Day Intensive Cohort', '24×7 Online Rack Portal'],
      description:
        'Daily live instructor lectures and guided labs streamed across India with 24×7 access to online Cisco racks, EVE-NG/GNS3, and class recordings.',
      highlights: [
        'Zero travel interruption—join from home or corporate desk',
        '24×7 online racks + Wireshark packet diagnostics',
        'Full 5-day closing mock lab marathon included'
      ]
    },
    {
      modeTitle: 'Baner, Pune Physical Bootcamp',
      badge: 'Offline Campus • Pune',
      isPrimaryForPage: false,
      scheduleOptions: ['In-Person Baner Classroom'],
      description:
        'Attend on-site in Baner, Pune alongside fellow bootcamp engineers with direct physical rack and mentor access.',
      highlights: [
        'Located at Baner Road, Pune – 411045',
        'Physical routers, Catalyst switches, WLCs & firewall racks',
        'Immediate whiteboard review during mock-lab sprint days'
      ]
    }
  ],
  batchScheduleSummary:
    '30 days (25 tech lab days + 5 mock lab days), 60% lecture / 40% practical; English & Hindi explanation.',
  feeTransparencyNote:
    'Historical reference fee on source page: ₹39,900–₹49,900 (official Pearson VUE ENCOR $400 & ENARSI $300 exam fees separate). Confirm next bootcamp dates & pricing with admissions.',

  trainersHeading: 'CCNP Bootcamp Mentors',
  trainersSubheading: 'Lead routing & switching instructors delivering intensive bootcamp cohorts.',
  trainerIds: ['vikas-nichal', 'surendra-singh', 'saurabh-yadav'],

  labHeading: 'Bootcamp Rack & Simulation Platform',
  labSubheading: 'Full CLI hardware and virtualization tools supporting intensive daily drills.',
  labFacilities: [
    '24×7 online rack access throughout the 30-day bootcamp',
    'Structured ENCOR + ENARSI workbooks & 5 closing days of mock lab troubleshooting',
    'LMS video playback for quick daily revision'
  ],
  labEquipment: [
    'Cisco Enterprise Routers, Catalyst Switches & Access Points/WLCs',
    'Cisco IOS, Windows & Linux Lab Hosts',
    'VMware/VirtualBox, Packet Tracer, GNS3 & EVE-NG',
    'Wireshark Network Protocol Analyzer'
  ],
  labImageIndices: [4, 6, 7, 1],

  careerHeading: 'Bootcamp Eligibility, Audience & Career Scope',
  careerIntro:
    'Structured specifically for engineers already comfortable with CCNA fundamentals who want rapid CCNP Enterprise upskilling.',
  targetAudience: [
    'CCNA-certified engineers targeting rapid L2/L3 promotion',
    'L1 Network Support / NOC technicians preparing for enterprise transitions',
    'Working Network Administrators seeking formal ENCOR + ENARSI readiness',
    'Engineers booking corporate training leave for focused exam prep'
  ],
  prerequisites: [
    'Prior CCNA training or equivalent practical TCP/IP & switching experience is strongly advised',
    'Solid understanding of IPv4 subnetting, VLANs & basic OSPF',
    'Ability to dedicate consistent daily study hours across all 30 bootcamp days'
  ],
  careerRoles: [
    'Senior Network Engineer (L2/L3)',
    'TAC / Escalation Specialist',
    'Enterprise Routing & WAN Consultant',
    'Cloud Connectivity / Systems Engineer',
    'Network Operations Specialist'
  ],
  eligibilityConditions:
    'This 30-day accelerated bootcamp is fast-paced and not recommended for complete IT beginners. Newcomers should complete CCNA before enrolling.',

  testimonialsHeading: 'Verified Student Reviews',
  testimonialsSubheading: 'Reviews from engineers trained at I-Medita across networking tracks.',
  reviewIds: ['rev-4', 'rev-6', 'rev-1'],
  videoIds: ['video-mrunal-ccie-sdwan', 'video-vikas-mulik'],

  faqHeading: 'Cisco CCNP Bootcamp — Frequently Asked Questions',
  faqSubheading: 'Common questions about the 30-day schedule, prerequisites, and ENCOR/ENARSI prep.',
  faqs: [
    {
      question: 'What is the split between theory and labs in the CCNP Bootcamp?',
      answer:
        'The 30-day bootcamp spends roughly 60% on structured lectures and 40% on hands-on lab drills—25 days of topic labs plus 5 dedicated days of ENCOR & ENARSI mock labs.'
    },
    {
      question: 'Can a complete beginner attend the CCNP Bootcamp?',
      answer:
        'No. CCNP is an advanced professional track; CCNA-level TCP/IP, VLAN, and routing familiarity is recommended first.'
    },
    {
      question: 'What real labs are completed during the bootcamp?',
      answer:
        'Labs include EIGRP (IPv4/IPv6), OSPFv2/v3, iBGP/eBGP route reflectors & MP-BGP, redistribution with policy-based routing, HSRP/VRRP, NAT, VRF-Lite, and DMVPN.'
    },
    {
      question: 'Is the bootcamp offered live online as well as in Pune?',
      answer:
        'Yes. Learners join live online from anywhere in India with 24×7 remote rack access, or attend offline at our Baner, Pune campus.'
    },
    {
      question: 'Are official ENCOR and ENARSI exam vouchers included?',
      answer:
        'No. Official Cisco exams ($400 ENCOR + $300 ENARSI + taxes) are paid separately to Pearson VUE.'
    }
  ],

  finalCtaHeading: 'Reserve Your Spot in the Next CCNP Bootcamp',
  finalCtaDescription:
    'Confirm upcoming 30-day cohort start dates, daily lab schedule, and seat availability.',
  finalCtaPrimaryLabel: 'Request CCNP Bootcamp Dates'
};
