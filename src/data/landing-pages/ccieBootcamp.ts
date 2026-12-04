import { GeoLandingPageData } from '../../types/geoLanding';

export const ccieBootcamp: GeoLandingPageData = {
  id: 19,
  key: 'ccieBootcamp',
  slug: '/ccie-bootcamp/',
  pageType: 'bootcamp',
  courseName: 'Cisco CCIE Enterprise Infrastructure Intensive Lab Bootcamp',
  courseShortName: 'CCIE Enterprise Bootcamp',
  categoryLabel: 'CCIE Lab Sprint Bootcamp',
  cityName: 'Pan-India Intensive',
  regionLabel: 'India (CCIE Lab Exam Bootcamp)',
  hasLocalClassroom: true,

  seoTitle: 'Cisco CCIE Enterprise Bootcamp - CCIE Bootcamp | I-Medita',
  metaDescription:
    'Accelerate CCIE EI v1.1 practical readiness in I-Medita’s intensive CCIE Enterprise Bootcamp: full 8-hour mock labs (3h Design + 5h DOO), 30×4h lab prep & 24x7 enterprise racks.',
  canonicalUrl: 'https://www.imedita.com/ccie-bootcamp/',
  ogTitle: 'Cisco CCIE Enterprise Bootcamp - CCIE Bootcamp | I-Medita',
  ogDescription:
    'Intensive CCIE Enterprise Bootcamp built for lab-exam readiness: SD-WAN, SD-Access, MPLS L3VPN, DMVPN, Python/RESTCONF automation & timed 8-hour mock lab simulations.',
  heroImage: '/assets/courses/ccie-enterprise.svg',
  heroImageAlt: 'Cisco CCIE Enterprise Infrastructure Intensive Bootcamp at I-Medita',

  globalCourseSlug: 'ccie-training',
  globalCourseLabel: 'CCIE Enterprise Infrastructure',

  eyebrow: 'CCIE EI v1.1 Lab Bootcamp • 30×4h Prep Sessions + 8-Hour Mock Labs',
  h1: 'Sharpen Your Lab Speed & Accuracy in Our Cisco CCIE Enterprise Bootcamp',
  heroSummary:
    'Purpose-built for serious CCIE Enterprise Infrastructure candidates preparing to sit the 8-hour Cisco Lab Exam. Combine intensive technology topology execution across IOS XE, Catalyst 9300, SD-WAN, DNA Center, and ISE with 30 four-hour lab-prep drills and full 8-hour Design + DOO mock simulations.',
  trustPoints: [
    '15-Day Exam Mock Sprint OR Full 300+ Hour Track Options',
    '30 Dedicated 4-Hour CCIE Lab Exam Prep Sessions',
    'Mirrors Official 8h Exam (3h Design + 5h Deploy/Operate/Optimize)',
    'Baner, Pune Physical Lab Immersion + 24×7 Online Racks'
  ],
  primaryCtaLabel: 'Request CCIE Bootcamp Dates',
  secondaryCtaLabel: 'Explore Full 6–8 Month CCIE Track',
  defaultCourseOption: 'Cisco CCIE Enterprise Bootcamp',
  defaultModeOption: 'Live Online + 24×7 Remote Lab',
  defaultLocation: 'India (Online / Pune)',

  whyHeading: 'Why Lab Candidates Choose I-Medita’s CCIE Enterprise Bootcamp',
  whySubheading:
    'Focused exclusively on timed configuration fluency, multi-domain fault isolation, and Design + DOO exam pacing.',
  benefits: [
    {
      iconKey: 'cert',
      title: 'Mirrors Exact 8-Hour CCIE v1.1 Structure',
      description:
        'Drills both sequential exam modules cleanly: Module 1 Design (3 hours) and Module 2 Deploy, Operate & Optimize (5 hours).'
    },
    {
      iconKey: 'lab',
      title: '30 Dedicated 4-Hour Lab Prep Sessions',
      description:
        'Work through realistic multi-technology case studies spanning BGP, OSPF, MPLS L3VPN, DMVPN, SD-Access, SD-WAN, and automation.'
    },
    {
      iconKey: 'mentor',
      title: 'Debriefed Directly by Triple CCIE Mentors',
      description:
        'Catch subtle verification omissions, redistribution constraints, and SD-WAN policy traps before sitting the $1,600+tax Cisco lab.'
    },
    {
      iconKey: 'support',
      title: 'Full CCIE Hardware & Controller Stack',
      description:
        'Practice on CSR 1000v SD-WAN, IOSv/IOSv-L2, Catalyst 9300 switches, SD-WAN vManage/vBond/vSmart, DNA Center, and Cisco ISE.'
    },
    {
      iconKey: 'schedule',
      title: 'Two Structured Bootcamp Formats',
      description:
        'Join the 15-day final mock-lab sprint (8 hrs/day) if ready for exam finishing, or complete the full 300+ hour comprehensive bootcamp track.'
    },
    {
      iconKey: 'career',
      title: '24×7 Remote Racks or Pune Lab Immersion',
      description:
        'Train continuously from anywhere via 24×7 online racks or relocate to I-Medita’s Baner, Pune campus for focused in-person drills.'
    }
  ],

  overviewHeading: 'CCIE Enterprise Bootcamp vs. Full CCIE Course',
  overviewLead:
    'Built specifically around intense hands-on lab execution, case studies, and exam-simulation speed rather than introductory theory.',
  overviewParagraphs: [
    'Many experienced engineers who pass ENCOR (350-401) stumble on the 8-hour CCIE Practical Lab not because of missing conceptual knowledge, but due to time management, complex inter-domain dependencies (such as MPLS L3VPN + SD-WAN overlays + NETCONF automation), and unexpected troubleshooting tickets.',
    'Our CCIE Enterprise Bootcamp addresses this head-on—offering both a concentrated 15-day mock-lab sprint (8 hours/day for ENCOR-passed exam candidates) and full 300+ hour guided bootcamp tracks incorporating 30 four-hour prep workshops.'
  ],
  aeoAnswers: [
    {
      question: 'Who should join the 15-day vs. full CCIE Enterprise Bootcamp?',
      answer:
        'The 15-day intensive mock-lab sprint (8 hours/day) is ideal for candidates who already know CCNP/CCIE technologies and passed ENCOR; candidates needing end-to-end technology instruction choose the 300+ hour (6-month) track with 30 prep sessions.'
    },
    {
      question: 'What is the structure and cost of the official Cisco CCIE EI Lab exam?',
      answer:
        'The 8-hour Cisco Lab exam ($1,600 USD + local taxes at authorized Cisco Lab centers) is divided into Module 1: Design (3 hours) and Module 2: Deploy, Operate, and Optimize (5 hours).'
    },
    {
      question: 'Can beginners join the CCIE Bootcamp?',
      answer:
        'No. CCIE Enterprise Infrastructure is an expert track requiring strong prior routing, switching, TCP/IP, and Cisco CLI experience.'
    }
  ],

  curriculumHeading: 'Bootcamp Modules & Intensive Case Study Domains',
  curriculumSubheading:
    '9 technical blueprint domains reinforced with real-world case studies and timed 8-hour mock labs.',
  durationBadge: '15-Day Lab Sprint / 300h Track',
  totalHoursLabel: '30×4h Prep Sessions + Mock Labs',
  examAlignment: 'CCIE EI v1.1 Lab (Design 3h + DOO 5h)',
  modules: [
    {
      moduleCode: 'Case Study 01',
      title: 'Switched Campus, Routing Optimization & Multicast',
      summary: 'High-speed Layer 2/Layer 3 provisioning, VRF-Lite, redistribution, and PIM multicast.',
      topics: [
        'PVST+/MST, EtherChannel & Layer 2 security under lab constraints',
        'Named EIGRP, OSPFv2/v3 tuning, BGP communities & VRF-aware routing',
        'IGMP, PIM Sparse Mode, Source-Specific Multicast & Anycast RP'
      ]
    },
    {
      moduleCode: 'Case Study 02',
      title: 'SD-Access Fabric & Cisco SD-WAN Controllers',
      summary: 'Controller policy verification across SD-Access and multi-site SD-WAN.',
      topics: [
        'SD-Access underlay automation, LISP/BGP/VXLAN fabric & SGT segmentation',
        'SD-WAN vManage, vBond, vSmart templates & OMP policy tuning',
        'Centralized control/data policies & multi-transport failover'
      ]
    },
    {
      moduleCode: 'Case Study 03',
      title: 'MPLS L3VPN, DMVPN & Infrastructure Hardening',
      summary: 'Provider transport debugging, encrypted overlays, QoS & security.',
      topics: [
        'MPLS LDP labels, PE-CE BGP L3VPN & end-to-end LSP validation',
        'DMVPN Phase 3 with NHRP, IPsec/IKEv2 & GRE overlays',
        'CoPP, infrastructure ACLs, Cisco ISE & QoS scheduling'
      ]
    },
    {
      moduleCode: 'Case Study 04',
      title: 'Python/API Automation + 8-Hour Mock Simulations',
      summary: 'RESTCONF/EEM tasks paired with full Design + DOO mock testing.',
      topics: [
        'JSON/YAML/Jinja, Python Requests, REST APIs, EEM & Guest Shell',
        'Timed 3-hour Design + 5-hour Deploy, Operate & Optimize mocks',
        'Post-mock debriefing & score-gap elimination with Triple CCIE faculty'
      ]
    }
  ],

  trainingModesHeading: 'CCIE Bootcamp Delivery Modes',
  trainingModesSubheading: 'Attend 24×7 remotely nationwide or join physical racks at Baner, Pune.',
  deliveryModes: [
    {
      modeTitle: 'Live Online Bootcamp + 24×7 Remote Racks',
      badge: 'Remote Access Worldwide',
      isPrimaryForPage: true,
      scheduleOptions: ['15-Day Mock Sprint Option', 'Full 300+ Hr Cohort'],
      description:
        'Connect live with Triple CCIE mentors while practicing endlessly on 24×7 online racks hosting CSR 1000v, Catalyst 9300, SD-WAN, DNA Center, and ISE.',
      highlights: [
        'Full access to 30×4h lab exam preparation sessions',
        'Case-study workbooks & time-management templates',
        'LMS lecture playback for complex protocol review'
      ]
    },
    {
      modeTitle: 'Baner, Pune In-Person Lab Immersion',
      badge: 'Flagship Datacenter • Pune',
      isPrimaryForPage: false,
      scheduleOptions: ['In-Person Baner Lab Campus'],
      description:
        'Join face-to-face at I-Medita’s Baner, Pune campus—popular with outstation engineers dedicating two focused weeks before their Cisco Lab exam date.',
      highlights: [
        'Address: Baner Road, Pune – 411045',
        'Direct workstation mock environment + instant mentor debriefs',
        'Focused peer cohort tackling the CCIE EI v1.1 lab milestone'
      ]
    }
  ],
  batchScheduleSummary:
    'Available as an intensive 15-day final mock-lab sprint (8 hrs/day) or comprehensive 300+ hour (~6-month) track with 30×4h lab prep sessions.',
  feeTransparencyNote:
    'Historical reference fee on source page: ₹1,04,000–₹1,20,000 (full comprehensive program); confirm sprint-only pricing vs. full track & official $1,600+tax Cisco lab booking independently.',

  trainersHeading: 'Triple CCIE Bootcamp Mentors',
  trainersSubheading: 'Guided directly by Triple CCIE #46962, Triple CCIE #43614, and CCIE EI #60346 architects.',
  trainerIds: ['saurabh-yadav', 'praveen-mishra', 'surendra-singh'],

  labHeading: 'Verified CCIE Lab Software & Hardware Stack',
  labSubheading: 'Exact platform images aligned with Cisco CCIE Enterprise Infrastructure v1.1.',
  labFacilities: [
    '24×7 unlimited online lab rack access during technology instruction phases',
    '30 dedicated 4-hour lab prep workshops + 8-hour timed mock simulations',
    'Case-study troubleshooting tickets across SD-WAN, MPLS & Python APIs'
  ],
  labEquipment: [
    'Cisco CSR 1000v Cloud Services Routers & IOS XE SD-WAN (Rel. 16.12)',
    'Cisco Catalyst 9300 Switches, IOSv (15.8) & IOSv-L2 (15.2)',
    'Cisco SD-WAN (vManage, vBond, vSmart, vEdge) & DNA Center',
    'Cisco ISE 2.6, Windows 10 Pro & Ubuntu 18.04 Automation Hosts'
  ],
  labImageIndices: [4, 1, 6, 7],

  careerHeading: 'Eligibility, Prerequisites & Senior Outcomes',
  careerIntro:
    'Strictly aimed at experienced routing/switching professionals completing the final step toward CCIE Enterprise status.',
  targetAudience: [
    'ENCOR-passed engineers booking their upcoming 8-hour Cisco CCIE EI Lab',
    'Senior Network Engineers & Consultants needing intense SD-WAN/SDA lab polish',
    'CCNP-certified TAC engineers advancing into Principal Architect roles',
    'Network Leads validating automated & multi-protocol enterprise topologies'
  ],
  prerequisites: [
    'Mandatory to pass 350-401 ENCOR before sitting the Cisco 8-hour CCIE Lab Exam',
    'Strong hands-on proficiency in OSPF, EIGRP, BGP, switching & TCP/IP expected beforehand',
    'Not suitable for entry-level candidates—complete CCNA & CCNP Enterprise first'
  ],
  careerRoles: [
    'CCIE Enterprise Network Architect',
    'Principal Infrastructure Consultant',
    'Lead SD-WAN & Enterprise Core Designer',
    'L4 Escalation & Systems Architect',
    'Global Network Operations Technical Lead'
  ],
  eligibilityConditions:
    'Training equips candidates with structured lab workflows and mock practice, while earning official CCIE status requires passing Cisco’s ENCOR (350-401) and 8-hour CCIE EI Lab exam.',

  testimonialsHeading: 'Verified Student Reviews',
  testimonialsSubheading: 'Alumni reviews from I-Medita’s CCIE, SD-WAN & enterprise graduates.',
  reviewIds: ['rev-4', 'rev-6', 'rev-1'],
  videoIds: ['video-mrunal-ccie-sdwan', 'video-vikas-mulik'],

  faqHeading: 'Cisco CCIE Enterprise Bootcamp — FAQs',
  faqSubheading: 'Answers on sprint vs. full duration, ENCOR requirements, and 8-hour lab format.',
  faqs: [
    {
      question: 'What is the difference between the 15-day CCIE Bootcamp and the 6-month CCIE track?',
      answer:
        'The 15-day bootcamp (8 hours/day) serves ENCOR-ready candidates needing rapid mock-lab speed and debriefs; the full 300+ hour track spans ~6 months covering every technology module plus 30 four-hour prep drills.'
    },
    {
      question: 'What platforms are available inside the 24×7 CCIE bootcamp racks?',
      answer:
        'CSR 1000v IOS XE routers, Catalyst 9300 switches, IOSv/IOSv-L2, Cisco SD-WAN controllers, DNA Center for SD-Access, and Cisco ISE.'
    },
    {
      question: 'How is the official Cisco CCIE EI Lab exam structured?',
      answer:
        'It is an 8-hour hands-on exam ($1,600 USD + tax paid separately to Cisco) split into Module 1: Design (3 hours) and Module 2: Deploy, Operate, and Optimize (5 hours).'
    },
    {
      question: 'Can outstation engineers attend the final mock sprint in Pune?',
      answer:
        'Yes. Candidates frequently attend the 24×7 online modules remotely and optionally visit Baner, Pune for in-person mock-lab bootcamp immersion.'
    },
    {
      question: 'Does the bootcamp guarantee passing the CCIE Lab Exam?',
      answer:
        'No training institute can guarantee official Cisco lab exam results—passing depends on your individual lab execution, accuracy, and speed, which our 30 prep sessions are built to sharpen.'
    }
  ],

  finalCtaHeading: 'Consult a Triple CCIE Advisor on Your CCIE Bootcamp Timing',
  finalCtaDescription:
    'Check upcoming sprint dates, verify ENCOR-to-Lab readiness, and review 24×7 rack allocation.',
  finalCtaPrimaryLabel: 'Schedule CCIE Bootcamp Call'
};
