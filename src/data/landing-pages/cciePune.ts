import { GeoLandingPageData } from '../../types/geoLanding';

export const cciePune: GeoLandingPageData = {
  id: 4,
  key: 'cciePune',
  slug: '/ccie-training-pune/',
  pageType: 'city-pune',
  courseName: 'Cisco CCIE Enterprise Infrastructure Training in Pune',
  courseShortName: 'CCIE Enterprise Infrastructure',
  categoryLabel: 'Advanced Enterprise Networking',
  cityName: 'Pune',
  regionLabel: 'Pune, Maharashtra, India',
  hasLocalClassroom: true,

  seoTitle: 'Best CCIE Training in Pune - CCIE Training in India | I-Medita',
  metaDescription:
    'Flagship CCIE Training in Pune at Baner physical Cisco hardware labs. 300+ hours covering ENCOR 350-401, CCIE EI v1.1 practical lab, 8-hour mock exams & automation.',
  canonicalUrl: 'https://www.imedita.com/ccie-training-pune/',
  ogTitle: 'Best CCIE Training in Pune - CCIE Training in India | I-Medita',
  ogDescription:
    'Train inside I-Medita’s Baner, Pune datacenter hardware labs for CCIE Enterprise Infrastructure. 10 modules, 300+ hours, 8-hour mock labs & Triple CCIE mentors.',
  heroImage: '/assets/courses/ccie-enterprise.svg',
  heroImageAlt: 'CCIE Enterprise Infrastructure Datacenter Hardware Lab in Baner Pune',

  globalCourseSlug: 'ccie-training',
  globalCourseLabel: 'CCIE Enterprise Infrastructure',

  eyebrow: 'Flagship Pune Campus (Baner) • Physical CCIE Lab Infrastructure',
  h1: 'Master Enterprise Architecture with Flagship CCIE Training in Pune',
  heroSummary:
    'Train inside I-Medita’s Baner, Pune physical datacenter lab with Triple CCIE mentors. Complete 10 modules and 300+ hours covering ENCOR (350-401), SD-WAN, SD-Access, automation, and full 8-hour CCIE EI v1.1 mock lab exam simulations.',
  trustPoints: [
    '10 Modules • 300+ Hours (6–8 Months)',
    'Flagship Baner, Pune Physical Hardware & Lab Centre',
    'Full 8-Hour CCIE Mock Lab Exam Simulations Included',
    'Direct Mentorship by Triple CCIE #46962 & #43614 Architects'
  ],
  primaryCtaLabel: 'Book Baner Lab Tour & Demo',
  secondaryCtaLabel: 'Explore Full CCIE Global Syllabus',
  defaultCourseOption: 'Cisco CCIE Enterprise Infrastructure',
  defaultModeOption: 'Classroom (Baner, Pune)',
  defaultLocation: 'Pune, Maharashtra',

  whyHeading: 'Why Engineers Across India Relocate to I-Medita Pune for CCIE',
  whySubheading:
    'Dedicated physical Catalyst switches, IOS XE routers, SD-WAN controllers, and intensive 8-hour mock exam simulations under one Baner roof.',
  benefits: [
    {
      iconKey: 'lab',
      title: 'Baner Physical Datacenter Lab Access',
      description:
        'Work directly on Catalyst 9300 switches, Cisco IOS XE routers, SD-WAN vManage/vEdge components, DNA Center, and EVE-NG/GNS3 topologies 24×7.'
    },
    {
      iconKey: 'cert',
      title: 'Full 8-Hour Mock Lab Simulations',
      description:
        'Build speed, Design (3h) precision, and Deploy/Operate/Optimize (5h) stamina through exam-realistic 8-hour mock labs with mentor feedback.'
    },
    {
      iconKey: 'mentor',
      title: 'In-Person Triple CCIE Mentorship',
      description:
        'Resolve multi-protocol redistribution loops and BGP path-selection subtleties directly at the whiteboard with Triple CCIE instructors.'
    },
    {
      iconKey: 'support',
      title: 'Structured Study & Lab Environment',
      description:
        'Dedicated Baner classroom workspaces, peer cohorts from across India, workbooks, and on-site lab coordinators.'
    },
    {
      iconKey: 'schedule',
      title: 'Classroom & Live Online Flexibility',
      description:
        'Attend regular weekday or weekend classroom batches in Baner, Pune—or seamlessly combine classroom lab days with live online backup.'
    },
    {
      iconKey: 'career',
      title: 'Architect & Senior Infrastructure Readiness',
      description:
        'Designed to take experienced engineers into Senior Network Engineer, Solutions Architect, and Technical Lead roles.'
    }
  ],

  overviewHeading: 'CCIE Training in Pune — Flagship Preparation for India',
  overviewLead:
    'As I-Medita’s headquarters and physical lab facility, our Baner, Pune centre attracts network engineers from Pune IT hubs and across India seeking serious, rack-intensive CCIE preparation.',
  overviewParagraphs: [
    'Passing CCIE Enterprise Infrastructure requires mastering two demanding milestones: the 120-minute ENCOR (350-401) qualifying exam and the 8-hour hands-on CCIE Lab exam split sequentially into Module 1: Design (3 hours) and Module 2: Deploy, Operate, and Optimize (5 hours). Simulator reading alone rarely builds the muscle memory needed under real 8-hour lab pressure.',
    'At our Baner Road, Pune facility, engineers configure hierarchical enterprise fabrics, Cisco Express Forwarding (CEF), EIGRP/OSPF/BGP optimization, SD-WAN overlays, SD-Access segmentation, and programmability scripts alongside peers preparing for the exact same Cisco Lab center milestone.'
  ],
  aeoAnswers: [
    {
      question: 'Where is I-Medita’s CCIE physical lab located in Pune?',
      answer:
        'Our flagship datacenter hardware lab and classrooms are at 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045, Maharashtra.'
    },
    {
      question: 'Are 8-hour CCIE mock lab exams part of the Pune classroom program?',
      answer:
        'Yes. The program includes structured 8-hour mock lab simulations mirroring Cisco’s 3-hour Design + 5-hour Deploy/Operate/Optimize exam workflow, plus personalized mentor review.'
    },
    {
      question: 'Can outstation candidates from outside Pune attend?',
      answer:
        'Yes. Many outstation engineers join I-Medita’s Baner, Pune campus for full classroom training or final mock-lab phases, while others attend live online with 24×7 remote rack access.'
    }
  ],

  curriculumHeading: '10 Modules • 300+ Hours CCIE Enterprise Blueprint',
  curriculumSubheading:
    'From CEF packet-forwarding internals to SD-WAN, SD-Access, automation, and 8-hour lab exam strategy.',
  durationBadge: '6–8 Months (Classroom / Online)',
  totalHoursLabel: '300+ Hours • 10 Modules',
  examAlignment: 'ENCOR 350-401 + 8-Hour CCIE EI v1.1 Lab',
  modules: [
    {
      moduleCode: 'Modules 01–03',
      title: 'Enterprise Architecture, CEF & Layer 2 Switching',
      summary: 'Deep switch internals, control/data plane diagnostics, and STP resiliency.',
      topics: [
        'Cisco Express Forwarding (CEF), TCAM/CAM, control/data/management planes',
        'Switchport verification, VLAN/trunk tuning, VTP & RSTP/MSTP loop prevention',
        'High-availability Layer 2 campus design & EtherChannel troubleshooting'
      ]
    },
    {
      moduleCode: 'Modules 04–06',
      title: 'OSPF, EIGRP, BGP, Redistribution & MPLS',
      summary: 'Master complex enterprise routing policies and provider transport.',
      topics: [
        'OSPFv2/v3 multi-area optimization, EIGRP named mode & stub/leak maps',
        'iBGP/eBGP path attributes, communities, route reflectors & redistribution filtering',
        'MPLS LDP, L3VPN PE-CE routing & DMVPN overlay deployments'
      ]
    },
    {
      moduleCode: 'Modules 07–08',
      title: 'SD-WAN, SD-Access & Security Segmentation',
      summary: 'Modern controller-led fabrics and identity-aware network protection.',
      topics: [
        'Cisco SD-WAN vManage/vBond/vSmart orchestration & centralized data policies',
        'SD-Access underlay LAN automation, LISP/VXLAN overlay & TrustSec',
        'Infrastructure protection, ACL hardening, CoPP & QoS traffic shaping'
      ]
    },
    {
      moduleCode: 'Modules 09–10',
      title: 'Network Automation & 8-Hour Mock Lab Strategy',
      summary: 'NetDevOps scripting workflows paired with timed lab execution drills.',
      topics: [
        'Python scripting, JSON/YAML/Jinja, RESTCONF, NETCONF & DNA Center APIs',
        'Full 8-hour mock lab simulations (3h Design + 5h Deploy, Operate & Optimize)',
        'Lab time-management tactics & root-cause verification methodology'
      ]
    }
  ],

  trainingModesHeading: 'CCIE Study Formats at I-Medita Pune',
  trainingModesSubheading: 'Attend full classroom racks in Baner, Pune or join live online cohorts.',
  deliveryModes: [
    {
      modeTitle: 'Pune Flagship Classroom & Rack Lab (Baner)',
      badge: 'Primary Flagship Mode',
      isPrimaryForPage: true,
      scheduleOptions: ['Weekday Classroom Batches', 'Weekend Batches', 'Mock Lab Access'],
      description:
        'Full access to our Baner, Pune classroom sessions, hardware racks, whiteboard mentoring, and timed 8-hour mock lab practice.',
      highlights: [
        '3rd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045',
        'Physical Cisco routers, Catalyst 9300 switches, SD-WAN & DNA Center labs',
        'On-site Triple CCIE & CCIE EI mentor review during mock drills'
      ]
    },
    {
      modeTitle: 'Live Online + 24×7 Remote Rack Track',
      badge: 'Hybrid / Online Option',
      isPrimaryForPage: false,
      scheduleOptions: ['Morning / Evening IST', 'Weekend Slots'],
      description:
        'Join live online if commuting from distant Pune industrial belts or relocate later for final mock-lab bootcamp days.',
      highlights: [
        'Identical 300+ hour curriculum and 24×7 remote lab access',
        'Recorded class sessions for structured revision',
        'Seamless option to visit the Baner lab for mock sessions'
      ]
    }
  ],
  batchScheduleSummary:
    '300+ training hours across 6–8 months in weekday or weekend batches (English & Hindi).',
  feeTransparencyNote:
    'Contact Pune admissions directly for current CCIE Classroom/Online fee structures and available EMI plans.',

  trainersHeading: 'Baner Pune CCIE Faculty',
  trainersSubheading: 'Dual & Triple CCIE architects with 10–15+ years of enterprise & carrier deployment experience.',
  trainerIds: ['saurabh-yadav', 'praveen-mishra', 'surendra-singh'],

  labHeading: 'Baner Datacenter Lab Infrastructure',
  labSubheading: 'Purpose-built racks and virtualized enterprise controllers supporting continuous CCIE practice.',
  labFacilities: [
    'Physical Catalyst 9300 & IOS XE lab pods plus EVE-NG/GNS3 high-node topologies',
    'Timed 8-hour mock exam stations matching Cisco lab exam environment',
    '24×7 lab availability with mentor evaluation feedback'
  ],
  labEquipment: [
    'Cisco Catalyst 9300 Switches & Cisco IOS XE Routers',
    'Cisco SD-WAN (vManage, vBond, vSmart, vEdge) Fabric',
    'Cisco DNA Center & Identity Services Engine (ISE)',
    'EVE-NG / GNS3 Simulation & Python/Postman Automation Hosts'
  ],
  labImageIndices: [4, 1, 6, 7],

  careerHeading: 'Prerequisites, Audience & Career Progression',
  careerIntro:
    'CCIE validates architecture-level competence sought by global carriers, data centers, and top consulting integrators.',
  targetAudience: [
    'Network & L2/L3 Support Engineers in Hinjewadi, Kharadi, Baner & Magarpatta',
    'CCNA / CCNP Enterprise certified engineers planning expert certification',
    'Outstation professionals relocating to Pune for dedicated rack immersion',
    'Solutions Architects, Team Leads & Infrastructure Consultants'
  ],
  prerequisites: [
    'Solid routing, switching & TCP/IP fundamentals (CCNA/CCNP-level experience)',
    'Commitment to 300+ hours of lectures plus multi-hour lab workbook practice',
    'ENCOR (350-401) must be passed before taking the Cisco 8-hour practical lab'
  ],
  careerRoles: [
    'Senior Network Architect',
    'CCIE Solutions Consultant',
    'Enterprise Infrastructure Technical Lead',
    'Carrier / Core Routing & SD-WAN Specialist',
    'Network Operations / Engineering Manager'
  ],

  testimonialsHeading: 'Verified Student Reviews & Placements',
  testimonialsSubheading: 'Trusted by thousands of networking alumni working across global enterprise IT companies.',
  reviewIds: ['rev-4', 'rev-6', 'rev-1'],
  videoIds: ['video-mrunal-ccie-sdwan', 'video-vikas-mulik'],

  faqHeading: 'CCIE Training in Pune — Frequently Asked Questions',
  faqSubheading: 'Verified details on Baner hardware infrastructure, mock exams, and batch options.',
  faqs: [
    {
      question: 'Where is the CCIE classroom in Pune located?',
      answer:
        'At 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045, featuring dedicated classrooms and enterprise Cisco hardware racks.'
    },
    {
      question: 'Does CCIE Pune training include 8-hour mock labs?',
      answer:
        'Yes. Full 8-hour mock lab simulations (3-hour Design + 5-hour Deploy/Operate/Optimize) with performance review are included to develop exam speed and troubleshooting accuracy.'
    },
    {
      question: 'How long is the complete CCIE Enterprise program in Pune?',
      answer:
        'The program delivers 300+ hours of training and typically completes in 6 to 8 months depending on weekday or weekend batch selection.'
    },
    {
      question: 'Is prior CCNP knowledge required before joining CCIE in Pune?',
      answer:
        'There are no formal Cisco prerequisites to enroll, though strong routing, switching, and TCP/IP fundamentals (CCNA/CCNP level) are strongly recommended.'
    },
    {
      question: 'Can working professionals in Pune attend on weekends?',
      answer:
        'Yes. Weekend classroom and online cohorts run Saturday–Sunday alongside recorded backup sessions.'
    }
  ],

  finalCtaHeading: 'Visit Our Baner Datacenter Lab in Pune Today',
  finalCtaDescription:
    'Walk through the physical CCIE hardware racks in Baner, Pune and discuss a tailored 6–8 month study roadmap with our faculty.',
  finalCtaPrimaryLabel: 'Schedule Baner Lab Visit'
};
