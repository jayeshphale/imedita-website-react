import { Course } from '../../types/course';

export const ccnaTraining: Course = {
  key: 'ccnaTraining',
  slug: 'ccna-training',
  sourceUrl: 'https://www.imedita.com/courses/ccna-training/',
  canonicalUrl: 'https://www.imedita.com/courses/ccna-training/',

  title: 'Cisco CCNA Training (200-301 CCNA)',
  shortTitle: 'CCNA Training',
  category: 'Cisco Networking',
  certification: 'CCNA 200-301 Global Certification',
  examCode: '200-301 CCNA (120 Minutes · Pearson VUE)',

  heroHeading: 'Cisco CCNA Training 200-301 CCNA',
  heroDescription:
    'Master enterprise networking with hands-on Cisco CCNA 200-301 training. Learn routing, switching, IPv4/IPv6, network security, and automation through real Cisco labs while preparing for the globally recognized CCNA certification.',
  heroImage:
    'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071403/Cisco-CCNA-Training-imedita.png',
  heroImageAlt: 'Cisco CCNA 200-301 Training Program at I-Medita',

  highlights: [
    '80+ Real-World Cisco Labs',
    '24x7 Access to Real Cisco Routers & Switches',
    'CCIE-Certified Trainers',
    'Dedicated Lab Support',
    'Mock Interviews & Q&A Sessions',
    'Bilingual Instruction (English + Hindi)'
  ],

  programFacts: [
    { label: 'Total Duration', value: '80 Hours (2-3 Months)' },
    { label: 'Batches', value: 'Weekday & Weekend' },
    { label: 'Lab Access', value: '24/7 Real Cisco Racks' },
    { label: 'Training Mode', value: 'Classroom (Pune) & Online' },
    { label: 'Students Trained', value: '11,210+ Alumni' }
  ],

  overviewTitle: 'Why CCNA Course / CCNA Training?',
  overviewParagraphs: [
    'Cisco is a worldwide leader in IT and networking whose routers, switches, and wireless platforms power organizations from small businesses to global enterprises.',
    'In India, Cisco holds leading market share across Ethernet switches, routers, and enterprise WLAN infrastructure—creating sustained demand for certified Cisco Networking Professionals.',
    'CCNA certification demonstrates the skills required to install, configure, operate, and verify IPv4 and IPv6 networks. This training builds a practical foundation across networking fundamentals, IP services, security fundamentals, wireless, automation, and programmability.'
  ],

  learningOutcomes: [
    {
      title: 'Networking Fundamentals',
      description: 'Learn the OSI model, TCP/IP, Ethernet, and core networking concepts used in enterprise networks.',
      iconKey: 'network'
    },
    {
      title: 'IPv4 & IPv6 Addressing',
      description: 'Master IPv4 and IPv6 addressing, subnetting, and IP planning for modern network infrastructure.',
      iconKey: 'network'
    },
    {
      title: 'Routers & Switches',
      description: 'Configure, manage, and troubleshoot Cisco routers and switches using Cisco IOS.',
      iconKey: 'switch'
    },
    {
      title: 'VLANs & Trunking',
      description: 'Implement VLANs, trunking, and inter-VLAN routing to build secure and scalable networks.',
      iconKey: 'switch'
    },
    {
      title: 'Routing Protocols',
      description: 'Configure static routing and OSPF to enable efficient communication across enterprise networks.',
      iconKey: 'sd-wan'
    },
    {
      title: 'NAT, DHCP & DNS',
      description: 'Deploy essential IP services including NAT, DHCP, and DNS for network connectivity.',
      iconKey: 'network'
    },
    {
      title: 'Network Security',
      description: 'Secure network devices using ACLs, port security, and Cisco security best practices.',
      iconKey: 'security'
    },
    {
      title: 'Troubleshooting',
      description: 'Identify and resolve real-world network issues using industry-standard troubleshooting techniques.',
      iconKey: 'trouble'
    },
    {
      title: 'Wireless Networking',
      description: 'Understand wireless networking fundamentals, WLCs, access points, and Wi-Fi security.',
      iconKey: 'sd-wan'
    },
    {
      title: 'SDN & Automation',
      description: 'Explore Cisco DNA Center, SD-WAN, SD-Access, and network automation fundamentals.',
      iconKey: 'auto'
    }
  ],

  curriculumTitle: 'Cisco CCNA 200-301 Course Syllabus',
  curriculum: [
    {
      module: 'Module 01',
      title: 'Networking Fundamentals & Cisco IOS',
      topics: [
        'Network fundamentals and architectures',
        'OSI Model and TCP/IP',
        'Network devices and components',
        'Ethernet technologies',
        'Cisco IOS basics',
        'Initial switch configuration',
        'CLI fundamentals',
        'Basic network troubleshooting'
      ]
    },
    {
      module: 'Module 02',
      title: 'IP Addressing, Routing & IPv6',
      topics: [
        'IPv4 Addressing & Subnetting',
        'Private & Public IP Addressing',
        'IPv6 Addressing',
        'Router configuration',
        'Routing fundamentals',
        'TCP & UDP',
        'Network connectivity verification'
      ]
    },
    {
      module: 'Module 03',
      title: 'Switching Technologies, VLANs & Inter-VLAN Routing',
      topics: [
        'VLAN Configuration',
        'Trunking',
        'Inter-VLAN Routing',
        'Layer 2 Switching',
        'Layer 3 Switching',
        'DTP',
        'EtherChannel Basics'
      ]
    },
    {
      module: 'Module 04',
      title: 'Routing Protocols & OSPF',
      topics: [
        'Static Routing',
        'Dynamic Routing',
        'Single Area OSPF',
        'Multi-Area OSPF',
        'Route Verification',
        'OSPF Optimization',
        'IPv6 Routing'
      ]
    },
    {
      module: 'Module 05',
      title: 'Enterprise Switching & High Availability',
      topics: [
        'Spanning Tree Protocol',
        'Rapid PVST+',
        'EtherChannel',
        'HSRP',
        'IP SLA',
        'BPDU Guard',
        'PortFast',
        'Port Security'
      ]
    },
    {
      module: 'Module 06',
      title: 'IP Services & Network Security',
      topics: [
        'ACLs',
        'Standard & Extended ACL',
        'IPv6 ACL',
        'NAT',
        'PAT',
        'DHCP',
        'DNS',
        'SSH',
        'Device Security'
      ]
    },
    {
      module: 'Module 07',
      title: 'Wireless Networking, WAN & VPN',
      topics: [
        'WLAN Fundamentals',
        'Wireless LAN Controller',
        'Access Points',
        'QoS',
        'WAN Technologies',
        'VPN Basics',
        'WPA2 & Wireless Security'
      ]
    },
    {
      module: 'Module 08',
      title: 'Network Automation & Cisco DNA Center',
      topics: [
        'Cisco DNA Center',
        'SDN',
        'SD-WAN',
        'SD-Access',
        'Virtualization',
        'Network Programmability',
        'REST APIs',
        'SNMP',
        'Syslog',
        'NTP'
      ]
    },
    {
      module: 'Module 09',
      title: 'Network Security & Device Hardening',
      topics: [
        'Network Threats',
        'AAA',
        'Device Hardening',
        'Secure Remote Access',
        'Port Security',
        'DHCP Snooping',
        'Dynamic ARP Inspection',
        'Security Best Practices'
      ]
    }
  ],

  targetAudience: [
    'Candidates passionate about achieving Cisco CCNA 200-301 Certification.',
    'Students enthusiastic about building a career as a Network Engineer.',
    'Working professionals in IT networking looking to strengthen core enterprise skills.',
    'Professionals employed in network administration, operations, and management.',
    'Entry-level network engineers, network administrators, support technicians, and help desk technicians.'
  ],

  prerequisites: [
    'No formal prerequisites for the Cisco CCNA 200-301 certification exam.',
    'Basic computer literacy and internet usage skills.',
    'Basic PC operating system navigation familiarity.',
    'Basic familiarity with IP addresses is helpful though topics are covered from scratch.'
  ],

  trainingMethodology: [
    '80+ real-world Cisco configuration and troubleshooting labs aligned with the CCNA 200-301 blueprint.',
    '24x7 access to real Cisco routers and switches for hardware lab practice.',
    'Live classroom sessions in Baner, Pune and interactive online training with full session recordings.',
    'Bilingual explanation (English + Hindi) with English study notes, resume building, and mock interviews.'
  ],

  labDetails: [
    'Dedicated lab trainers for one-to-one configuration verification and doubt solving.',
    'Cisco Wireless LAN Controllers (WLCs) and Access Point topologies for WLAN labs.'
  ],

  devicesList: [
    'Routers: Cisco 2611XM, 1841, 1905, 2811 & latest series',
    'Switches: Cisco 2950, 2960, 3560, 3750 & latest series',
    'Tools: Cisco IOS, PuTTY, GNS3, Cisco Packet Tracer, EVE-NG'
  ],

  labImage:
    'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg',

  duration: '80 Hours (2-3 Months)',
  trainingModes: ['Classroom (Baner, Pune)', 'Live Online', 'Weekday / Weekend / Fast-Track'],

  careerRoles: [
    'Network Associate',
    'Network Administrator',
    'Network Engineer',
    'Network Operations Center (NOC) Engineer',
    'Network Support Engineer',
    'Entry-Level Network Engineer',
    'Help Desk Technician',
    'Network Support Technician'
  ],

  trainerIds: ['saurabh-yadav', 'surendra-singh', 'vikas-nichal', 'sugandh-kansal'],
  trainerContextNote:
    'CCNA sessions are guided by verified CCIE, ENCOR/ENARSI, and CCSI certified networking faculty at I-Medita.',

  faqs: [
    {
      category: 'Training Specific',
      question: 'What does the CCNA training program cover?',
      answer:
        'Our CCNA training covers the complete Cisco CCNA 200-301 syllabus — networking fundamentals, routing & switching, IP services (NAT/DHCP/DNS), security, wireless, automation, and SDN. Every concept is paired with hands-on labs on real Cisco devices.'
    },
    {
      category: 'Training Specific',
      question: 'Will I get to practise on real Cisco hardware?',
      answer:
        'Yes. You get 24x7 access to real Cisco routers (2611XM, 1841, 2811, 1905) and switches (2950, 2960, 3560, 3750), plus tools like GNS3, Cisco Packet Tracer and EVE-NG.'
    },
    {
      category: 'Training Specific',
      question: 'Is the course suitable for absolute beginners?',
      answer:
        'Yes — beginners with basic computer literacy can complete the course successfully. The curriculum starts from networking fundamentals and progresses to advanced topics with mentor support.'
    },
    {
      category: 'Training Specific',
      question: 'Are interview questions and exam practice included?',
      answer:
        'Yes. The course includes interview questions, mock interviews and exam practice questions that align with the official Cisco CCNA 200-301 pattern.'
    },
    {
      category: 'Training Specific',
      question: 'Will I be ready for the CCNA 200-301 exam after this course?',
      answer:
        'Yes. The training is aligned with the latest CCNA 200-301 syllabus and includes simulation-based practice tests for Pearson VUE exam readiness.'
    },
    {
      category: 'Time & Mode',
      question: 'How long is the CCNA training?',
      answer:
        'Total duration is 80 hours, typically completed in 2-3 months depending on your batch (weekday, weekend or fast-track).'
    },
    {
      category: 'Time & Mode',
      question: 'Is the course available online or only classroom?',
      answer:
        'Both. You can attend live in our Baner, Pune classroom or join the same live session online from anywhere, with equal access to labs.'
    },
    {
      category: 'Time & Mode',
      question: 'Can I switch batches if I miss a session?',
      answer:
        'Yes. Missed sessions can be attended in a parallel batch, plus sessions are recorded for revision.'
    },
    {
      category: 'Prerequisites',
      question: 'Do I need a technical background to enroll?',
      answer:
        'No mandatory prerequisites. Basic computer literacy is enough. Topics start from foundational concepts so learners from non-technical backgrounds can transition smoothly.'
    },
    {
      category: 'Placement',
      question: 'Is placement assistance included?',
      answer:
        'Yes. Resume building, technical mock interviews, HR mock interviews, job alerts and introductions to hiring partners are included. Final placement depends on candidate performance.'
    },
    {
      category: 'Payment',
      question: 'What is the course fee and are EMI options available?',
      answer:
        'Reach out to our admissions team at +91 8750004411 for current fees, offers, and 3 / 6 / 9-month EMI options via partner finance providers.'
    },
    {
      category: 'Certificate',
      question: 'How do I take the official Cisco CCNA exam?',
      answer:
        'Schedule the 120-minute 200-301 exam via Pearson VUE at a test center or online via OnVUE. CCNA certification remains valid for 3 years.'
    }
  ],

  relatedCourses: [
    'ccnp-training',
    'ccna-automation-training',
    'sd-wan-training',
    'ccie-training'
  ],

  metaTitle: 'Cisco CCNA Course | CCNA Training | CCNA Certification',
  metaDescription:
    'Unlock Your Future with Cisco CCNA Training! Our CCNA Course covers the full 200-301 syllabus with hands-on Cisco hardware labs and placement support.'
};
