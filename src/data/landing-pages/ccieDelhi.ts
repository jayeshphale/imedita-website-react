import { GeoLandingPageData } from '../../types/geoLanding';

export const ccieDelhi: GeoLandingPageData = {
  id: 2,
  key: 'ccieDelhi',
  slug: '/ccie-training-delhi/',
  pageType: 'city-online',
  courseName: 'Cisco CCIE Enterprise Infrastructure Training for Delhi NCR',
  courseShortName: 'CCIE Enterprise Infrastructure',
  categoryLabel: 'Advanced Enterprise Networking',
  cityName: 'Delhi NCR',
  regionLabel: 'Delhi / NCR / Gurgaon, India',
  hasLocalClassroom: false,

  seoTitle: 'Best CCIE Classes in Delhi - CCIE in Delhi | I-Medita',
  metaDescription:
    'Join Live Online CCIE Enterprise Infrastructure training for Delhi NCR & Gurgaon engineers. 300+ hours, 24x7 virtualized/rack labs & 30 dedicated lab prep sessions.',
  canonicalUrl: 'https://www.imedita.com/ccie-training-delhi/',
  ogTitle: 'Best CCIE Classes in Delhi - CCIE in Delhi | I-Medita',
  ogDescription:
    'Expert-led live online CCIE EI (ENCOR + Practical Lab) classes accessible from Delhi NCR, Gurgaon & Noida with 24x7 lab pods and Triple CCIE mentors.',
  heroImage: '/assets/courses/ccie-enterprise.svg',
  heroImageAlt: 'Cisco CCIE Enterprise Infrastructure Training for Delhi NCR',

  globalCourseSlug: 'ccie-training',
  globalCourseLabel: 'CCIE Enterprise Infrastructure',

  eyebrow: 'Live Online for Delhi NCR & Gurgaon • 300+ Hours + 24×7 Labs',
  h1: 'Advanced CCIE Enterprise Training for Networking Professionals in Delhi NCR',
  heroSummary:
    'Master Cisco CCIE Enterprise Infrastructure (v1.1) from Delhi, Gurgaon, or Noida through live online classes led by Triple CCIE mentors—backed by 300+ hours of training, 24×7 remote lab racks, and 30 dedicated 4-hour lab exam prep sessions.',
  trustPoints: [
    'Live Online Batches Built for Delhi NCR Work Schedules',
    '300+ Hours (~6–8 Months) Covering ENCOR + CCIE EI Lab',
    '24×7 Remote Lab Access (SD-WAN, SDA, IOSv, Cat 9300, ISE)',
    '30 Dedicated 4-Hour Lab Exam Prep Sessions'
  ],
  primaryCtaLabel: 'Request CCIE Roadmap & Demo',
  secondaryCtaLabel: 'View Full CCIE EI Global Syllabus',
  defaultCourseOption: 'Cisco CCIE Enterprise Infrastructure',
  defaultModeOption: 'Live Online + 24×7 Remote Lab',
  defaultLocation: 'Delhi NCR / Gurgaon',

  whyHeading: 'Why Delhi NCR Engineers Train with I-Medita for CCIE EI',
  whySubheading:
    'Direct mentorship from active Triple CCIE architects without wasting 3 hours daily commuting across NCR—plus full access to enterprise SD-WAN and SDA lab pods.',
  benefits: [
    {
      iconKey: 'mentor',
      title: 'Trained by Practicing Triple CCIE Architects',
      description:
        'Learn complex dual-stack IPv4/IPv6 enterprise design, BGP policy tuning, and troubleshooting directly from Saurabh Yadav (Triple CCIE) & Surendra Singh (CCIE EI).'
    },
    {
      iconKey: 'lab',
      title: '24×7 Remote Enterprise Lab Pods',
      description:
        'Practice anytime from Delhi, Gurgaon, or Noida on Cisco CSR 1000v, IOSv-L2, Catalyst 9300, Cisco SD-WAN, DNA Center & ISE labs.'
    },
    {
      iconKey: 'cert',
      title: '30 Dedicated CCIE Lab Prep Drills',
      description:
        'Go beyond concepts with 30 focused 4-hour exam prep sessions mirroring the Design (3h) + Deploy, Operate & Optimize (5h) lab structure.'
    },
    {
      iconKey: 'schedule',
      title: 'Weekday & Weekend NCR-Friendly Timings',
      description:
        'Attend Monday–Thursday morning/evening slots or Saturday–Sunday weekend cohorts with full video lecture archives.'
    },
    {
      iconKey: 'support',
      title: 'Transparent Classroom Clarification',
      description:
        'I-Medita delivers live online batches for Delhi NCR; learners wanting in-person bootcamps or hardware racks can also visit our flagship Baner, Pune campus.'
    },
    {
      iconKey: 'career',
      title: 'Targeted Toward Principal & Architect Roles',
      description:
        'Prepares experienced NOC, TAC, and MSP engineers in NCR for Senior Network Engineer, Network Architect, and Solutions Consultant tracks.'
    }
  ],

  overviewHeading: 'CCIE Enterprise Infrastructure Training for Delhi NCR',
  overviewLead:
    'Delhi NCR, Gurgaon, and Noida host major telecom carriers, global MSPs, BFSI networks, and Cisco TAC/partner ecosystems where CCIE-caliber architects lead core infrastructure.',
  overviewParagraphs: [
    'Earning CCIE Enterprise Infrastructure validates expert mastery across the full enterprise network lifecycle: Design, Deploy, Operate, and Optimize across dual-stack IPv4 and IPv6 environments. Because complex SD-WAN, SD-Access, MPLS L3VPN, and automation stacks cannot be learned through slides, engineers in Delhi NCR need continuous remote rack availability.',
    'Note on Delivery Accuracy: I-Medita does not operate a physical branch centre in Delhi or Gurgaon. Instead, Delhi NCR professionals train live online with real-time mentor interaction, instant troubleshooting support, and 24×7 remote enterprise lab access—with the option to attend in-person sessions at our Baner, Pune datacenter campus whenever desired.'
  ],
  aeoAnswers: [
    {
      question: 'Does I-Medita have a physical classroom branch in Delhi NCR?',
      answer:
        'No. I-Medita’s physical campus and hardware lab are in Baner, Pune. Learners in Delhi, Gurgaon, and Noida attend interactive Live Online classes with 24×7 remote rack/lab access—and may optionally attend in-person sessions at our Pune campus.'
    },
    {
      question: 'What five domains are covered in CCIE EI training?',
      answer:
        'Network Infrastructure (switching, EIGRP, OSPF, BGP, multicast), Software-Defined Infrastructure (Cisco SD-Access & SD-WAN), Transport Technologies (GRE, MPLS, DMVPN), Infrastructure Security & Services, and Automation & Programmability.'
    },
    {
      question: 'Do I need to pass ENCOR before the CCIE lab exam?',
      answer:
        'Yes. Passing the 350-401 ENCOR qualifying written exam at Pearson VUE / OnVUE is required before booking the 8-hour hands-on CCIE Enterprise Infrastructure Lab exam.'
    }
  ],

  curriculumHeading: 'CCIE Enterprise Infrastructure Domain Highlights',
  curriculumSubheading:
    '6 comprehensive domains spanning 300+ hours of theory, rack configuration, and 30 mock lab prep sessions.',
  durationBadge: '6–8 Months (300+ Hours)',
  totalHoursLabel: '300+ Hours + 120h Prep Drills',
  examAlignment: '350-401 ENCOR + CCIE EI v1.1 Lab',
  modules: [
    {
      moduleCode: 'Domain 01',
      title: 'Core Enterprise Switching, Routing & Multicast',
      summary: 'Deep dual-stack routing, switched campus resiliency, and multicast distribution.',
      topics: [
        'PVST+, Rapid PVST+, MST, EtherChannel & Layer 2 loop/spoof guards',
        'VRF-Lite, PBR, Named EIGRP, OSPFv2/v3 throttling, BGP communities & route reflectors',
        'IGMP, PIM Sparse Mode, Source-Specific Multicast & Anycast RP (MSDP)'
      ]
    },
    {
      moduleCode: 'Domain 02',
      title: 'Software-Defined Access (SDA) & Cisco SD-WAN',
      summary: 'Controller-led campus fabrics and software-defined WAN orchestration.',
      topics: [
        'SD-Access Underlay (LAN automation/PnP), LISP/BGP control plane & VXLAN + TrustSec',
        'Cisco SD-WAN vManage, vBond, vSmart controllers & OMP control plane',
        'SD-WAN device templates, centralized data policies & app-aware routing'
      ]
    },
    {
      moduleCode: 'Domain 03',
      title: 'MPLS, DMVPN & Transport Technologies',
      summary: 'Carrier-grade WAN overlays and enterprise VPN transport.',
      topics: [
        'MPLS LDP, label stacks, LSR/LSP verification & MPLS L3VPN (PE-CE BGP)',
        'Static GRE tunnels & Phase 1/2/3 DMVPN with NHRP and IPsec protection',
        'Multi-vendor interoperability insights (Palo Alto, FortiGate, F5, AWS-SAA overview)'
      ]
    },
    {
      moduleCode: 'Domain 04–05',
      title: 'Infrastructure Security, QoS & Programmability',
      summary: 'Network hardening, quality of service, and modern telemetry/API automation.',
      topics: [
        'Zone-based security, CoPP, QoS marking/queuing & SLA monitoring',
        'JSON, XML, YAML, Jinja templates, EEM & Guest Shell',
        'RESTCONF, NETCONF, vManage / DNA Center APIs & gRPC telemetry'
      ]
    }
  ],

  trainingModesHeading: 'How Delhi NCR Learners Complete CCIE Enterprise Training',
  trainingModesSubheading:
    'Accurate delivery transparency: live online instruction tailored to Delhi NCR schedules, backed by remote hardware & virtual racks.',
  deliveryModes: [
    {
      modeTitle: 'Live Online CCIE Training (Delhi / Gurgaon / Noida)',
      badge: 'Primary Mode for Delhi NCR',
      isPrimaryForPage: true,
      scheduleOptions: ['Mon–Thu Regular (2–4 hrs)', 'Weekend Batches (Sat–Sun)'],
      description:
        'Interactive live instructor sessions led by Triple CCIE faculty, paired with 24×7 remote access to our CCIE EI lab environment and 30 four-hour exam prep workshops.',
      highlights: [
        '24×7 access to SD-WAN, DNA Center, Cat 9300, CSR 1000v & ISE topologies',
        'Workbooks, notes handouts & lecture recordings on web/Android/iOS apps',
        'No commuting loss across Delhi NCR—study from home or office'
      ]
    },
    {
      modeTitle: 'Optional In-Person Classroom at Baner, Pune Campus',
      badge: 'Optional Pune Residential Immersion',
      isPrimaryForPage: false,
      scheduleOptions: ['Classroom Batches in Pune', '15-Day Mock Lab Immersion'],
      description:
        'Professionals who wish to attend face-to-face classroom sessions or final lab bootcamps in person can join batches at our Baner, Pune datacenter campus.',
      highlights: [
        'Located at Baner Road, Pune (Maharashtra)—not Delhi NCR',
        'Ideal for focused final-stage lab exam mock drills',
        'Seamless continuity between online study and Pune physical rack access'
      ]
    }
  ],
  batchScheduleSummary:
    '300+ hours over ~6–8 months (Mon–Thu regular or Sat–Sun weekend tracks; Hindi & English).',
  feeTransparencyNote:
    'Historical reference fee on page was ₹1,04,000–₹1,20,000 depending on batch format; confirm current CCIE EI fee, No-Cost EMI credit/debit options, and instalment plans with admissions.',

  trainersHeading: 'CCIE Enterprise Architects Leading Your Training',
  trainersSubheading: 'Learn complex topologies from active Triple CCIE and CCIE Enterprise mentors.',
  trainerIds: ['saurabh-yadav', 'surendra-singh', 'praveen-mishra'],

  labHeading: 'CCIE EI Practice Topology & Software Stack',
  labSubheading:
    'Verified platform releases used during your 24×7 remote lab sessions and mock exam preparation.',
  labFacilities: [
    '24×7 remote rack & virtual lab booking portal during training',
    '30 dedicated 4-hour exam prep sessions targeting Design & Deploy/Operate/Optimize modules',
    'Instant technical assistance in live online labs plus full lecture archives'
  ],
  labEquipment: [
    'Cisco CSR 1000v Cloud Services Routers & IOS XE SD-WAN (Rel. 16.12)',
    'Cisco Catalyst 9300 Series Switches & IOSv / IOSv-L2 Images',
    'Cisco SD-WAN (vManage, vBond, vSmart, vEdge) & DNA Center',
    'Cisco Identity Services Engine (ISE), Windows 10 & Ubuntu Automation Hosts'
  ],
  labImageIndices: [4, 6, 1, 9],

  careerHeading: 'Eligibility, Prerequisites & Career Scope in Delhi NCR',
  careerIntro:
    'CCIE is Cisco’s expert-level engineering credential, built for working networking professionals—not absolute beginners.',
  targetAudience: [
    'CCNA / CCNP certified engineers working in Delhi, Gurgaon, or Noida NOCs & MSPs',
    'Senior Network Engineers & System Integrators scaling multi-site WANs',
    'Solutions Architects & Network Consultants handling SD-WAN / SDA migrations',
    'Experienced Data Center & Cloud Infrastructure specialists'
  ],
  prerequisites: [
    'No formal Cisco prerequisite to study, but passing 350-401 ENCOR is mandatory before taking the CCIE Lab',
    'Strong prior experience in TCP/IP routing, switching, OSPF, BGP & Cisco IOS CLI',
    'Not designed for complete beginners—newcomers should start with CCNA + CCNP first'
  ],
  careerRoles: [
    'CCIE Enterprise Network Architect',
    'Principal / Lead Network Consultant',
    'Senior SD-WAN & Enterprise Core Engineer',
    'Escalation Engineer (L3/L4 TAC & Managed Services)',
    'Enterprise Infrastructure Lead'
  ],
  eligibilityConditions:
    'CCIE Enterprise Infrastructure requires intensive self-practice (300+ guided hours + independent workbook drills). Total duration ranges ~6–8 months depending on daily hours.',

  testimonialsHeading: 'Alumni Success Across India’s Top Networking Firms',
  testimonialsSubheading: 'Verified reviews and student stories from I-Medita CCIE, SD-WAN & multi-track graduates.',
  reviewIds: ['rev-4', 'rev-6', 'rev-1'],
  videoIds: ['video-mrunal-ccie-sdwan', 'video-vikas-mulik'],

  faqHeading: 'CCIE Classes for Delhi NCR — Frequently Asked Questions',
  faqSubheading: 'Honest answers about Delhi NCR online classes, remote labs, and ENCOR/Lab preparation.',
  faqs: [
    {
      question: 'Does I-Medita have a physical classroom centre in Delhi or Gurgaon?',
      answer:
        'No. I-Medita’s physical campus is located in Baner, Pune. Learners from Delhi, Gurgaon, and Noida attend interactive Live Online CCIE classes with 24×7 remote enterprise lab access—and can optionally attend classroom/bootcamp immersion in Pune.'
    },
    {
      question: 'Is CCIE Enterprise Infrastructure suitable for freshers without networking experience?',
      answer:
        'No. CCIE is an expert-level track best suited to engineers who already hold CCNA/CCNP-level routing and switching experience. Beginners should build foundations through CCNA and CCNP Enterprise first.'
    },
    {
      question: 'What does the CCIE Enterprise lab environment include?',
      answer:
        'Learners receive 24×7 lab access featuring Cisco CSR 1000v, IOSv/IOSv-L2, Catalyst 9300 switches, Cisco SD-WAN controllers (vManage/vBond/vSmart), Cisco DNA Center, and Cisco ISE.'
    },
    {
      question: 'Does the program include dedicated CCIE lab exam mock sessions?',
      answer:
        'Yes. Beyond 300+ hours of training, the track includes 30 dedicated 4-hour lab exam preparation sessions plus structured workbooks and lecture recordings.'
    },
    {
      question: 'What batch schedules are available for working professionals in Delhi NCR?',
      answer:
        'Both Monday–Thursday weekday cohorts and Saturday–Sunday weekend batches are available, along with recorded sessions via web, Android, and iOS portals.'
    }
  ],

  finalCtaHeading: 'Plan Your CCIE EI Preparation from Delhi NCR',
  finalCtaDescription:
    'Connect with a senior I-Medita counselor for live online batch dates, lab access walkthrough, and current fee/EMI options.',
  finalCtaPrimaryLabel: 'Book Free CCIE Counseling'
};
