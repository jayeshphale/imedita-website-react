import { GeoLandingPageData } from '../../types/geoLanding';

export const ccnaPune: GeoLandingPageData = {
  id: 9,
  key: 'ccnaPune',
  slug: '/ccna-training-course-pune/',
  pageType: 'city-pune',
  courseName: 'Cisco CCNA (200-301) Training in Pune',
  courseShortName: 'CCNA 200-301 Training',
  categoryLabel: 'Cisco Networking',
  cityName: 'Pune',
  regionLabel: 'Pune, Maharashtra, India',
  hasLocalClassroom: true,

  seoTitle: 'Best CCNA Training in Pune - CCNA Institute in Pune | I-Medita',
  metaDescription:
    'Join CCNA Training in Pune with CCIE mentors, physical Cisco routers & switches at Baner campus, 24x7 lab access, and CCNA 200-301 exam prep.',
  canonicalUrl: 'https://www.imedita.com/ccna-training-course-pune/',
  ogTitle: 'Best CCNA Training in Pune - CCNA Institute in Pune | I-Medita',
  ogDescription:
    'Hands-on Cisco CCNA (200-301) classes in Baner, Pune & Live Online featuring real Cisco routers/switches, 24x7 lab access, and placement support.',
  heroImage: '/assets/courses/ccna-200-301.svg',
  heroImageAlt: 'Cisco CCNA 200-301 Hardware Lab Training in Pune',

  globalCourseSlug: 'ccna-training',
  globalCourseLabel: 'Cisco CCNA (200-301)',

  eyebrow: 'Pune Flagship Hardware Lab (Baner) • CCNA 200-301',
  h1: 'Build Your Networking Career with Professional CCNA Training in Pune',
  heroSummary:
    'Train directly on real physical Cisco routers, Catalyst switches, and wireless topologies at I-Medita’s Baner, Pune campus or live online. Master routing, switching, IPv4/IPv6 subnetting, security, and automation aligned to Cisco 200-301.',
  trustPoints: [
    '9 Modules • 80–90 Hours Practical Training',
    'Real Physical Cisco Hardware Racks in Baner, Pune',
    '24×7 Lab Access & Dedicated Lab Mentors',
    'Resume Prep, Mock Interviews & Placement Support'
  ],
  primaryCtaLabel: 'Book Free Pune Lab Visit / Demo',
  secondaryCtaLabel: 'View Complete CCNA 200-301 Syllabus',
  defaultCourseOption: 'Cisco CCNA (200-301)',
  defaultModeOption: 'Classroom (Baner, Pune)',
  defaultLocation: 'Pune, Maharashtra',

  whyHeading: 'Why Students Choose I-Medita as a CCNA Institute in Pune',
  whySubheading:
    'Physical Cisco rack infrastructure, CCIE-certified instruction, and unlimited practice hours set Baner classroom learning apart from simulator-only institutes.',
  benefits: [
    {
      iconKey: 'lab',
      title: 'Physical Cisco Racks in Pune',
      description:
        'Work with real Cisco ISR routers, Catalyst switches, cabling, and console connections inside our Baner lab—not just Packet Tracer.'
    },
    {
      iconKey: 'mentor',
      title: 'CCIE & CCSI Mentors',
      description:
        'Learn CLI workflows, troubleshooting logic, and protocol behavior directly from experienced CCIE and CCSI-certified trainers.'
    },
    {
      iconKey: 'support',
      title: 'Dedicated Lab Trainers & 24×7 Access',
      description:
        'Stuck on VLAN trunking or OSPF adjacency? Dedicated lab coordinators support doubt solving alongside round-the-clock practice access.'
    },
    {
      iconKey: 'cert',
      title: 'Full CCNA 200-301 Exam Coverage',
      description:
        'Complete coverage of Network Fundamentals, Network Access, IP Connectivity, IP Services, Security Fundamentals & Automation.'
    },
    {
      iconKey: 'schedule',
      title: 'Weekday, Weekend & Fast-Track Batches',
      description:
        'Join regular weekday batches, Saturday–Sunday working-professional tracks, or intensive classroom schedules in Pune.'
    },
    {
      iconKey: 'career',
      title: 'Career & Interview Readiness',
      description:
        'Structured HR & technical mock interviews, resume refinement, and referral drives for NOC & Network Engineer openings.'
    }
  ],

  overviewHeading: 'CCNA Training in Pune — Overview & Foundation',
  overviewLead:
    'CCNA (Cisco Certified Network Associate 200-301) is the primary industry benchmark for launching IT networking, system administration, and cybersecurity careers.',
  overviewParagraphs: [
    'At I-Medita’s Baner Road training centre in Pune, CCNA students spend significant hours typing real Cisco IOS commands, designing IPv4/IPv6 subnetting schemes, configuring VLANs, EtherChannel, Rapid Spanning Tree, OSPF routing, NAT, DHCP, and Access Control Lists on physical enterprise hardware.',
    'Spanning 80–90 instructor-led hours over 2–3 months in regular mode, the program bridges theory with troubleshooting skills tested in both Pearson VUE global certification exams and technical hiring rounds across Pune IT parks.'
  ],
  aeoAnswers: [
    {
      question: 'What does CCNA 200-301 training in Pune cover?',
      answer:
        'It covers OSI/TCP-IP models, IPv4/IPv6 subnetting, switching (VLANs, DTP, STP, EtherChannel), static and dynamic routing (OSPF), IP services (NAT, DHCP, DNS), ACL/port security, wireless basics, and network automation concepts.'
    },
    {
      question: 'What are typical CCNA course fees in Pune?',
      answer:
        'CCNA training fees in Pune generally range around ₹12,000 to ₹20,000 depending on batch format and study resources (separate from the official Cisco 200-301 Pearson VUE exam fee of $300 + local taxes).'
    },
    {
      question: 'Can freshers and non-IT graduates join?',
      answer:
        'Yes. Only basic computer literacy and OS familiarity are required; IP addressing and binary subnetting are taught from scratch.'
    }
  ],

  curriculumHeading: 'CCNA (200-301) Curriculum Modules in Pune',
  curriculumSubheading:
    '9 core modules (~80–90 hours) mapped cleanly to Cisco 200-301 exam domains—follow the link for the complete topic list.',
  durationBadge: '2–3 Months (90 Days)',
  totalHoursLabel: '80–90 Instructor Hours',
  examAlignment: 'Cisco CCNA (200-301) Exam Preparation',
  modules: [
    {
      moduleCode: 'Modules 01–02',
      title: 'Network Fundamentals & IPv4/IPv6 Addressing',
      summary: 'Build rock-solid TCP/IP understanding, subnet math, and initial router/switch CLI configuration.',
      topics: [
        'OSI & TCP/IP models, Ethernet cabling, Two-Tier, Three-Tier & Spine-Leaf topologies',
        'IPv4 CIDR/VLSM subnetting & IPv6 address configuration and verification',
        'Cisco IOS initial setup, SSH access & interface troubleshooting'
      ]
    },
    {
      moduleCode: 'Modules 03–04',
      title: 'Enterprise Switching, VLANs & STP',
      summary: 'Configure switched campus LANs for redundancy and broadcast isolation.',
      topics: [
        'VLAN segmentation, 802.1Q trunking, DTP & Native VLAN security',
        'Inter-VLAN routing via Router-on-a-Stick and Layer 3 switches',
        'Rapid PVST+ Spanning Tree & LACP/PAgP EtherChannel port aggregation'
      ]
    },
    {
      moduleCode: 'Modules 05–06',
      title: 'IP Connectivity, OSPF Routing & IP Services',
      summary: 'Route multi-subnet traffic dynamically and deploy essential enterprise services.',
      topics: [
        'Static routing, floating static routes & routing table decision logic',
        'Single-area & multi-area OSPFv2 configuration, DR/BDR & passive interfaces',
        'Static/Dynamic NAT, PAT overloading, DHCPv4/relay, DNS, NTP, SNMP & Syslog'
      ]
    },
    {
      moduleCode: 'Modules 07–09',
      title: 'Network Security, Wireless & Automation Basics',
      summary: 'Harden Layer 2/3 access and understand modern software-defined networking.',
      topics: [
        'Standard & Extended Access Control Lists (ACLs) & DHCP Snooping',
        'Layer 2 port security, DAI & wireless LAN controller fundamentals',
        'REST APIs, JSON data formats, controller-based networking & SDN overview'
      ]
    }
  ],

  trainingModesHeading: 'Classroom & Online CCNA Delivery Options in Pune',
  trainingModesSubheading:
    'Hands-on Baner physical lab classes alongside live online batches for complete flexibility.',
  deliveryModes: [
    {
      modeTitle: 'Pune Physical Classroom & Rack Lab (Baner)',
      badge: 'Classroom + Hardware Racks',
      isPrimaryForPage: true,
      scheduleOptions: ['Regular (Mon–Thu)', 'Weekend (Sat–Sun)', 'Fast-Track Options'],
      description:
        'Attend daily or weekend classroom sessions at our Baner Road facility with direct access to physical Cisco hardware racks and on-site lab mentors.',
      highlights: [
        'Hands-on cabling, console access & real hardware troubleshooting',
        'Dedicated lab trainers available for step-by-step assistance',
        'Physical books, lab workbooks & class video backup access'
      ]
    },
    {
      modeTitle: 'Live Online CCNA Training (Pune & Remote)',
      badge: '24×7 Remote Lab Access',
      isPrimaryForPage: false,
      scheduleOptions: ['Weekday Batches', 'Weekend Batches'],
      description:
        'Ideal for Pune commuters or outstation learners preferring home study while still logging into real Cisco lab pods 24×7.',
      highlights: [
        'Live instructor-led sessions in English & Hindi',
        '24×7 remote rack/lab access for unlimited CLI practice',
        'Full access to LMS recordings on web, Android & iOS apps'
      ]
    }
  ],
  batchScheduleSummary:
    '80–90 hours total across 2–3 months (weekdays Mon–Thu or weekends Sat–Sun; fast-track available).',
  feeTransparencyNote:
    'Published CCNA reference range on site: ~₹12,000–₹20,000 depending on batch format & resources; official Cisco 200-301 exam fee ($300 + taxes) is paid separately to Pearson VUE.',

  trainersHeading: 'Meet Your CCNA Instructors in Pune',
  trainersSubheading: 'Authorized CCSI and CCIE-certified mentors guiding every routing and switching lab.',
  trainerIds: ['sugandh-kansal', 'vikas-nichal', 'saurabh-yadav'],

  labHeading: 'Baner, Pune Physical Cisco Lab Environment',
  labSubheading: 'Real enterprise hardware infrastructure rather than software simulators alone.',
  labFacilities: [
    'On-premise hardware racks accessible in Baner classroom + remote 24×7 lab pods',
    'Dedicated lab instructors helping troubleshoot IOS configuration mistakes live',
    'Workbooks, interview question banks, and CCNA practice mock tests'
  ],
  labEquipment: [
    'Cisco ISR Series Enterprise Routers',
    'Cisco Catalyst Layer 2 & Layer 3 Managed Switches',
    'Dedicated Console Cabling & Terminal Access Servers',
    'Practice Exam Simulation & Topology Workbooks'
  ],
  labImageIndices: [1, 4, 7, 8],

  careerHeading: 'Who Should Enroll & CCNA Career Opportunities in Pune',
  careerIntro:
    'CCNA builds the essential networking skill set required across Pune’s managed service providers, enterprise IT teams, and data center operations.',
  targetAudience: [
    'Fresh engineering, B.Sc/BCA/MCA & diploma graduates seeking core IT roles',
    'Help desk & desktop support technicians aiming to enter NOC/Network roles',
    'Career switchers transitioning into enterprise infrastructure or cybersecurity',
    'Professionals planning ahead for CCNP Enterprise or CCIE Enterprise'
  ],
  prerequisites: [
    'Basic computer literacy and internet usage skills',
    'Familiarity with Windows or Linux desktop environments',
    'Willingness to practice CLI commands and IP subnetting regularly'
  ],
  careerRoles: [
    'Network Support Engineer / NOC Engineer',
    'Junior Network Administrator',
    'IT Infrastructure Support Associate',
    'Technical Assistance Center (TAC) Associate',
    'L1 Network Operations Engineer'
  ],

  testimonialsHeading: 'Verified Student Reviews & Outcomes',
  testimonialsSubheading: 'Feedback from I-Medita alumni placed after completing Cisco networking tracks.',
  reviewIds: ['rev-1', 'rev-5', 'rev-6'],
  videoIds: ['video-harsha-hcl', 'video-harshvardhan-chougule'],

  faqHeading: 'CCNA Training in Pune — Frequently Asked Questions',
  faqSubheading: 'Everything Pune learners ask before booking a free Baner lab visit or demo class.',
  faqs: [
    {
      question: 'Where is the I-Medita CCNA classroom located in Pune?',
      answer:
        'Our training centre and physical hardware lab is located at 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045, near the Baner Welcome Board.'
    },
    {
      question: 'Do students get practice on real Cisco switches and routers?',
      answer:
        'Yes. Students practice on physical Cisco routers and Catalyst switches inside the Baner lab as well as through 24×7 lab access.'
    },
    {
      question: 'How long does it take to finish CCNA 200-301 in Pune?',
      answer:
        'The training includes 80–90 instructor-led hours and typically takes 2 to 3 months in regular weekday or weekend batches, with fast-track options available.'
    },
    {
      question: 'Does the course fee include the Cisco global exam voucher?',
      answer:
        'The Cisco 200-301 certification exam fee (approx. $300 + local taxes) is charged separately by Cisco/Pearson VUE. I-Medita prepares you completely for the exam and assists with voucher/scheduling guidance.'
    },
    {
      question: 'Is placement assistance provided after CCNA completion?',
      answer:
        'Yes. Resume building, technical & HR mock interviews (led by soft-skills and CCIE mentors), and job referral support are included.'
    }
  ],

  finalCtaHeading: 'Visit I-Medita Baner or Book Your Free CCNA Demo Class',
  finalCtaDescription:
    'Experience our physical Cisco racks in Baner, Pune or join an upcoming live online CCNA 200-301 batch.',
  finalCtaPrimaryLabel: 'Book Free CCNA Demo in Pune'
};
