import { GeoLandingPageData } from '../../types/geoLanding';

export const ccnaBootcamp: GeoLandingPageData = {
  id: 10,
  key: 'ccnaBootcamp',
  slug: '/ccna-bootcamp/',
  pageType: 'bootcamp',
  courseName: 'Cisco CCNA (200-301) Intensive Bootcamp',
  courseShortName: 'CCNA 200-301 Bootcamp',
  categoryLabel: 'Cisco Networking Bootcamp',
  cityName: 'Pan-India Intensive',
  regionLabel: 'India (Intensive Fast-Track Bootcamp)',
  hasLocalClassroom: true,

  seoTitle: 'Cisco CCNA Bootcamp - CCNA 200-301 Bootcamp | I-Medita',
  metaDescription:
    'Accelerate your Cisco 200-301 readiness in I-Medita’s 15-day / 80-hour intensive CCNA Bootcamp. 60% live instruction, 40% hands-on rack labs & 3 days of CCNA mock labs.',
  canonicalUrl: 'https://www.imedita.com/ccna-bootcamp/',
  ogTitle: 'Cisco CCNA Bootcamp - CCNA 200-301 Bootcamp | I-Medita',
  ogDescription:
    'Fast-track 15-day Cisco CCNA 200-301 Bootcamp combining 80 hours of concentrated routing/switching/security lectures, 24x7 lab racks, and 3 dedicated mock-lab days.',
  heroImage: '/assets/courses/ccna-200-301.svg',
  heroImageAlt: 'Cisco CCNA 200-301 Intensive Bootcamp at I-Medita',

  globalCourseSlug: 'ccna-training',
  globalCourseLabel: 'Cisco CCNA (200-301)',

  eyebrow: '15-Day Fast-Track Bootcamp • 80 Hours • Final 3 Days Mock Labs',
  h1: 'Accelerate Exam Readiness with Our Intensive Cisco CCNA 200-301 Bootcamp',
  heroSummary:
    'Built for engineers, IT support staff, and focused learners who want full CCNA (200-301) mastery in an accelerated schedule instead of a 3-month pace. Complete 80 concentrated hours (60% instruction, 40% hands-on labs) culminating in 3 dedicated mock-lab and exam prep days.',
  trustPoints: [
    '15-Day Intensive Format • 80 Total Training Hours',
    '60% Live Concept Drills + 40% Hands-On Cisco Labs',
    'Final 3 Days Dedicated to CCNA Mock Labs & Exam Review',
    'Baner, Pune Classroom + 24×7 Remote Rack Online Mode'
  ],
  primaryCtaLabel: 'Reserve Bootcamp Seat / Info',
  secondaryCtaLabel: 'Compare Standard 2–3 Month CCNA',
  defaultCourseOption: 'Cisco CCNA Bootcamp',
  defaultModeOption: 'Live Online + 24×7 Remote Lab',
  defaultLocation: 'India (Online / Pune)',

  whyHeading: 'Why Choose the CCNA Bootcamp Over a Slow-Paced Course?',
  whySubheading:
    'Engineered for momentum: continuous daily CLI immersion ensures protocols stay fresh straight through your final mock exam drills.',
  benefits: [
    {
      iconKey: 'schedule',
      title: 'Condensed 15-Day Delivery (80 Hours)',
      description:
        'Cover the complete 200-301 blueprint—fundamentals, access, IP connectivity, services, security, and automation—without waiting months.'
    },
    {
      iconKey: 'lab',
      title: '40% Dedicated Hands-On Rack Time',
      description:
        'Every concept is immediately configured on 24×7 online racks (Cisco ISR routers, Catalyst switches, WLCs), Packet Tracer, and EVE-NG.'
    },
    {
      iconKey: 'cert',
      title: 'Final 3-Day Mock Lab & Exam Sprint',
      description:
        'Days 13–15 focus exclusively on timed CCNA scenario simulations, troubleshooting drills, and Pearson VUE 200-301 exam strategy.'
    },
    {
      iconKey: 'mentor',
      title: 'Led by Practicing CCSI & CCIE Trainers',
      description:
        'Instructors resolve topology misunderstandings immediately during intensive lab blocks so fast-track momentum never stalls.'
    },
    {
      iconKey: 'support',
      title: 'Wireshark, AnyConnect & TFTP Drills',
      description:
        'Practice protocol header capture in Wireshark, VPN setup with AnyConnect, and IOS image/config management over TFTP.'
    },
    {
      iconKey: 'career',
      title: 'Interview Readiness & Recordings',
      description:
        'Includes study notes, practice question banks, interview preparation, and class recordings if you need to review intense sessions afterward.'
    }
  ],

  overviewHeading: 'How the Cisco CCNA 200-301 Bootcamp Works',
  overviewLead:
    'Unlike our regular 2–3 month evening/weekend CCNA batches, this bootcamp condenses 80 hours of classroom/live instruction and hardware labs into an immersive 15-day format.',
  overviewParagraphs: [
    'Bootcamp Days 1–12 guide learners sequentially through OSI/TCP-IP foundations, IPv4/IPv6 subnetting, VLANs & Rapid PVST+, static routing & single/multi-area OSPF, NAT/PAT & DHCP, HSRP failover, port security & ACLs, wireless LAN controllers, and REST API automation concepts.',
    'Days 13–15 switch into full exam-readiness mode with simulated CCNA lab topologies, packet-capture troubleshooting, and timed exam practice questions—making it ideal for working technicians taking dedicated study leave or fast-moving graduates.'
  ],
  aeoAnswers: [
    {
      question: 'How long does the Cisco CCNA Bootcamp run?',
      answer:
        'The intensive bootcamp covers 80 total hours in a 15-day schedule (60% instructor sessions, 40% hands-on labs), with the final 3 days devoted to mock labs and exam prep.'
    },
    {
      question: 'Is the CCNA Bootcamp okay for beginners, or only experienced technicians?',
      answer:
        'While beginners can enroll with basic computer literacy and OS skills, the daily pacing is fast—candidates prepared to dedicate full study focus daily benefit most. Beginners preferring a slower pace can choose the regular 2–3 month CCNA track.'
    },
    {
      question: 'Does bootcamp tuition include the official Cisco 200-301 exam fee?',
      answer:
        'No. The official Cisco 200-301 exam (120 minutes) is booked separately via Pearson VUE ($300 + local taxes).'
    }
  ],

  curriculumHeading: '15-Day CCNA Bootcamp Syllabus Structure',
  curriculumSubheading:
    '40% practical CLI configuration across 9 blueprint modules plus 3 days of mock labs.',
  durationBadge: '15 Days Intensive (80 Hours)',
  totalHoursLabel: '60% Lecture • 40% Hands-On Labs',
  examAlignment: 'Cisco CCNA (200-301) Blueprint + 3-Day Mock Labs',
  modules: [
    {
      moduleCode: 'Days 01–04',
      title: 'Network Fundamentals, IPv4/IPv6 & IOS CLI',
      summary: 'Establish subnet fluency, cabling awareness, and router/switch base configuration.',
      topics: [
        'Two/Three-Tier, Spine-Leaf & Cloud architectures, OSI & TCP/IP models',
        'Fast CIDR/VLSM IPv4 subnetting & IPv6 SLAAC/static addressing',
        'Switch & router CLI setup, SSH, TFTP backups & Wireshark capture analysis'
      ]
    },
    {
      moduleCode: 'Days 05–08',
      title: 'Switching, VLANs, STP & Inter-VLAN Routing',
      summary: 'Build loop-free campus switching topologies rapidly.',
      topics: [
        'VLAN partitioning, 802.1Q trunking, DTP & L3 inter-VLAN routing',
        'STP / Rapid PVST+, Root Guard, BPDU Guard & EtherChannel LACP',
        'Layer 2 switching fault isolation labs'
      ]
    },
    {
      moduleCode: 'Days 09–12',
      title: 'OSPF, NAT, HSRP, Security, Wireless & APIs',
      summary: 'Configure dynamic routing, NAT, redundancy, perimeter controls & automation.',
      topics: [
        'IPv4/IPv6 static routing & single/multi-area OSPFv2 verification',
        'NAT/PAT translation, DHCP relay, HSRP with IP SLA, NTP, SNMP & Syslog',
        'ACLs, port security, AnyConnect VPN concepts, WLC GUI & REST APIs/JSON'
      ]
    },
    {
      moduleCode: 'Days 13–15',
      title: 'Intensive Mock Labs & Exam Sprint',
      summary: 'End-to-end timed scenario drills testing speed and diagnostic precision.',
      topics: [
        'Full multi-topic CCNA topology integration labs',
        'Structured troubleshooting under time constraints',
        'Practice question reviews & 200-301 Pearson VUE readiness check'
      ]
    }
  ],

  trainingModesHeading: 'Bootcamp Delivery Options (Online & Pune Campus)',
  trainingModesSubheading: 'Attend from anywhere in India via live online racks or in-person at Baner, Pune.',
  deliveryModes: [
    {
      modeTitle: 'Live Online Bootcamp + 24×7 Remote Racks',
      badge: 'Pan-India Live Access',
      isPrimaryForPage: true,
      scheduleOptions: ['15-Day Fast-Track Cohort', 'Recorded LMS Access Included'],
      description:
        'Connect live from anywhere in India or abroad with full two-way instructor interaction, 24×7 online Cisco racks, and rapid doubt resolution.',
      highlights: [
        '80 concentrated hours without travel overhead',
        '24×7 access to ISR routers, Catalyst switches & WLC pods',
        'Wireshark, Packet Tracer & EVE-NG virtual lab integration'
      ]
    },
    {
      modeTitle: 'Baner, Pune Physical Bootcamp Classroom',
      badge: 'Offline Campus • Pune',
      isPrimaryForPage: false,
      scheduleOptions: ['In-Person Baner Classroom'],
      description:
        'Join face-to-face at I-Medita’s Baner, Pune datacenter campus for intensive classroom lectures and on-site physical hardware drills.',
      highlights: [
        'Located at Baner Road, Pune – 411045',
        'Direct console access on physical Cisco hardware racks',
        'Peer sprint cohort & mentor review during final 3 mock-lab days'
      ]
    }
  ],
  batchScheduleSummary:
    '15-day intensive format (80 hours total; 60% instruction / 40% lab practice; English & Hindi support).',
  feeTransparencyNote:
    'Historical reference range noted on source page: ₹13,900–₹16,900 (official 200-301 exam fee separate). Contact admissions for upcoming bootcamp start dates.',

  trainersHeading: 'Bootcamp Instructors',
  trainersSubheading: 'CCSI and CCIE mentors running high-energy daily bootcamp lab blocks.',
  trainerIds: ['sugandh-kansal', 'vikas-nichal', 'saurabh-yadav'],

  labHeading: 'Bootcamp Hardware & Virtual Lab Stack',
  labSubheading: 'Immediate CLI execution across real routers, switches, and protocol analyzers.',
  labFacilities: [
    '40% of total bootcamp hours structured directly inside hands-on lab scenarios',
    'Final 3 days focused strictly on exam-style mock labs & troubleshooting drills',
    '24×7 remote rack portal availability throughout the sprint'
  ],
  labEquipment: [
    'Cisco ISR Series Routers & Catalyst Series Switches',
    'Wireless LAN Controller (WLC) & Cisco AnyConnect Client',
    'Wireshark Protocol Analyzer & TFTP Config Server',
    'Cisco Packet Tracer, GNS3 & EVE-NG Simulation Platforms'
  ],
  labImageIndices: [1, 4, 6, 8],

  careerHeading: 'Who Should Enroll & Intensive Prerequisites',
  careerIntro:
    'Ideal for learners able to dedicate focused daily energy across 2+ consecutive weeks to achieve fast-track readiness.',
  targetAudience: [
    'IT Support & Help Desk engineers taking 2-week upskilling leave',
    'Professionals with informal experience seeking formal 200-301 exam prep',
    'Graduates wanting fast-track job-interview readiness before placement drives',
    'Network Technicians targeting L1/L2 NOC or SysAdmin advancement'
  ],
  prerequisites: [
    'Basic computer literacy, OS navigation & internet skills',
    'Basic familiarity with IP addresses helpful for faster Day-1 pace',
    'Daily commitment to complete evening lab exercises throughout the 15 days'
  ],
  careerRoles: [
    'Network Support Engineer / NOC Analyst',
    'Junior Network Administrator',
    'IT Infrastructure Engineer',
    'Technical Support Specialist',
    'Field Implementation Engineer'
  ],
  eligibilityConditions:
    'Because a 15-day / 80-hour bootcamp moves rapidly, candidates with zero prior IT familiarity who prefer lighter daily homework are advised to evaluate the regular 2–3 month CCNA track instead.',

  testimonialsHeading: 'Student Experiences',
  testimonialsSubheading: 'Feedback from I-Medita CCNA graduates who completed practical rack training.',
  reviewIds: ['rev-1', 'rev-5', 'rev-6'],
  videoIds: ['video-harsha-hcl', 'video-harshvardhan-chougule'],

  faqHeading: 'Cisco CCNA Bootcamp — Frequently Asked Questions',
  faqSubheading: 'Questions on bootcamp pacing, 40% lab split, and 200-301 exam prep.',
  faqs: [
    {
      question: 'How is the CCNA Bootcamp different from the standard 2–3 month CCNA course?',
      answer:
        'Both teach the full 80-hour CCNA (200-301) curriculum, but the Bootcamp compresses delivery into an intensive 15-day format (60% lectures, 40% labs) ending with 3 days of concentrated mock labs.'
    },
    {
      question: 'Is 15 days enough to cover practical hands-on Cisco configuration?',
      answer:
        'Yes, because daily hours are concentrated and backed by 24×7 remote rack access so learners configure routing, switching, NAT, ACLs, and HSRP immediately after each lecture.'
    },
    {
      question: 'Can I attend the CCNA Bootcamp online from outside Pune?',
      answer:
        'Yes. Learners across India join live online with 24×7 remote rack access, Wireshark/EVE-NG/Packet Tracer labs, and recordings.'
    },
    {
      question: 'Does passing the bootcamp guarantee passing the official Cisco 200-301 exam?',
      answer:
        'Training prepares you thoroughly via 80 hours of guided curriculum, mock labs, and practice questions, but earning certification requires passing the official 120-minute Pearson VUE exam.'
    },
    {
      question: 'Who should choose the regular batch instead of the bootcamp?',
      answer:
        'Learners balancing full-time weekday classes or preferring a gentler daily study load typically prefer our regular 2–3 month weekday or weekend cohorts.'
    }
  ],

  finalCtaHeading: 'Check Next CCNA Bootcamp Cohort Dates',
  finalCtaDescription:
    'Request the upcoming 15-day bootcamp calendar, daily timetable, and seat availability.',
  finalCtaPrimaryLabel: 'Request Bootcamp Schedule'
};
