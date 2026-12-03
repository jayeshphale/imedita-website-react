import { Course } from '../../types/course';

export const sdaTraining: Course = {
  "key": "sdaTraining",
  "slug": "cisco-sda-training",
  "sourceUrl": "https://www.imedita.com/courses/cisco-sda-training/",
  "canonicalUrl": "https://www.imedita.com/courses/cisco-sda-training/",
  "title": "Cisco SDA Training | Cisco SD Access Training | DNA Center",
  "shortTitle": "Cisco SD-Access (SDA) Training",
  "category": "Advanced Enterprise Networking",
  "certification": "Cisco DNA Center & SD-Access",
  "heroHeading": "Cisco SDA Training – Cisco SD Access Training",
  "heroDescription": "Unlock the power of Cisco SD-Access with I-Medita’s training. Elevate your skills through hands-on learning, gaining a competitive edge in the evolving world of networking. Join us for a transformative experience and master the latest in network architecture. Stay ahead with I-Medita’s Cisco SD-Access Training.",
  "heroImage": "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071316/Cisco-SDA-Training-Cisco-SD-Access-Training-Cisco-DNA-Center.png",
  "heroImageAlt": "Cisco SD-Access (SDA) Training at I-Medita",
  "highlights": [
    "Total Duration : 40 Hrs (2 Months)",
    "Batches : Weekdays/Weekends",
    "Training Level : Advanced",
    "Lab Access: Yes, 24*7",
    "Training Mode: Classroom & Online",
    "Language: English, Hindi"
  ],
  "programFacts": [
    {
      "label": "Duration",
      "value": "40+ Hours"
    },
    {
      "label": "Training Mode",
      "value": "Classroom & Live Online"
    },
    {
      "label": "Batches",
      "value": "Weekday & Weekend"
    },
    {
      "label": "Lab Access",
      "value": "24/7 Practical Labs"
    },
    {
      "label": "Mentorship",
      "value": "CCIE & Industry Experts"
    }
  ],
  "overviewTitle": "What you’ll learn in Cisco SDA Training/Cisco SD Access Training",
  "overviewParagraphs": [
    "In the rapidly evolving landscape of networking, Cisco SD-Access has emerged as a transformative technology. Embarking on enterprise intent-based networking requires practical command of fabric automation and policy orchestration — I-Medita’s Cisco SD-Access Training delivers immersive hands-on lab mastery.",
    "Our Cisco SDA (Cisco SD-Access) Training teaches you how to deploy Software-Defined Access in enterprise campuses: covering SD-Access fundamentals, fabric provisioning, Cisco DNA Center & Cisco ISE integration, border operations, Cisco DNA Assurance, and migration strategies.",
    "By the end of the course, you can design, deploy, operate, and troubleshoot Cisco SD-Access campus fabrics, optimize client and application health via DNA Assurance, and onboard diverse endpoints securely.",
    "Recommended for Network Administrators, System Installers & Integrators, Solutions Designers, Network Engineers, Support Technicians, and candidates preparing for Cisco CCNP, SD-WAN, or CCIE Enterprise exams."
  ],
  "learningOutcomes": [
    {
      "title": "Software-Defined Campus & SD-Access Value",
      "description": "Understand SDN drivers, end-to-end Cisco SDN architecture (SD-Access, SD-WAN, ACI), key features, and migration strategies."
    },
    {
      "title": "Physical Layer & Catalyst 9k Fabric Roles",
      "description": "Distinguish Edge, Control Plane, Internal/External/Anywhere Border, Extended Nodes, Intermediate Nodes, and Fabric-in-a-Box."
    },
    {
      "title": "Underlay & LISP/VxLAN Overlay Fabric",
      "description": "Master manual vs. automated L2/L3 underlays, LISP control-plane mapping, and VxLAN-GPO encapsulation."
    },
    {
      "title": "Cisco TrustSec & Micro-Segmentation",
      "description": "Enforce Virtual Network macro-segmentation and SGT/SG-ACL policy matrix micro-segmentation across wired and wireless clients."
    },
    {
      "title": "Cisco DNA Center & ISE Controller Plane",
      "description": "Configure DNAC clusters (NCP/NDP subsystems) alongside Cisco ISE personas (PAN, PSN, MnT, PxGrid) and NAD onboarding."
    },
    {
      "title": "DNAC Design, Policy, Provision & API Workflows",
      "description": "Operate all four core DNA Center lifecycle workflows and interact programmatically using Cisco DNAC REST APIs."
    },
    {
      "title": "Distributed Campus, Shared Services & Wireless Fabric",
      "description": "Build multi-site IP/SDA/SD-WAN transits, host onboarding, fabric WLC/AP wireless integration, and multicast forwarding."
    },
    {
      "title": "DNA Assurance & End-to-End 24-Lab Execution",
      "description": "Diagnose client and fabric health using streaming telemetry, Intelligent Capture, Path-Trace, and 24 real DNAC/ISE lab exercises."
    }
  ],
  "curriculumTitle": "Cisco SD-Access (SDA) Training Curriculum",
  "curriculum": [
    {
      "module": "Module 01",
      "title": "Introduction to SDN & Cisco SD-Access",
      "description": "Drivers for software-defined campus networks, Cisco SDN portfolio (SDA, SD-WAN, ACI), use-cases, and migration paths.",
      "topics": [
        "Introduction to Cisco SD-Access Solution",
        "Why Software-Defined Networking?",
        "SDN Solutions offered by Cisco",
        "End-to-End SDN Solution using SD-Access, SD-WAN and ACI/APIC",
        "Cisco SD-Access Solution, use-cases and features",
        "Migrating existing network to Cisco SDA"
      ]
    },
    {
      "module": "Module 02",
      "title": "SD-Access Physical Layer & Fabric Device Roles",
      "description": "Catalyst 9k switches, IOS-XE platforms, Intermediate/Extended nodes, Edge/Control/Border roles, and Fabric-in-a-Box.",
      "topics": [
        "Cisco SD-Access Architecture",
        "SD-Access Physical Layer",
        "SD-Access Network Layer",
        "SD-Access Controller Layer",
        "SD-Access Management Layer",
        "Devices at SD-Access Physical Layer",
        "Catalyst 9k Platform Switches and IOS-XE",
        "Intermediate Nodes in SD-Access",
        "Extended and Policy Extended Nodes",
        "Roles of Devices at SD-Access Physical Layer",
        "Fabric Edge Node",
        "Fabric Control Plane Node",
        "Fabric Border Node – Internal, External and Anywhere",
        "Fabric-in-a-Box Feature"
      ]
    },
    {
      "module": "Module 03",
      "title": "SD-Access Underlay & Overlay (LISP, VxLAN & TrustSec)",
      "description": "L2/L3 underlays, LISP control plane (EID/RLOC, xTR), VxLAN-GPO data plane, and TrustSec macro/micro segmentation.",
      "topics": [
        "Components of SD-Access Fabric – Underlay and Overlay",
        "SD-Access Underlay",
        "Layer 2 and Layer 3 Underlay",
        "Manual and Automated Underlay",
        "SD-Access Overlay",
        "Control Plane",
        "Data Plane",
        "Policy Plane",
        "Traditional vs LISP Routing Architecture",
        "SD-Access Control Plane based on LISP",
        "LISP Terminology – EID and RLOC, MS/MR",
        "LISP Terminology – iTR, eTR, xTR, PiTR, PeTR, PxTR",
        "Traditional LISP vs SD-Access Implementation of LISP",
        "SD-Access Data Plane based on VxLAN",
        "Why VxLAN?",
        "VxLAN-GPO in SD-Access",
        "SD-Access Policy Plane based on Cisco TrustSec",
        "Macro Segmentation using Virtual Network",
        "Micro Segmentation using Scalable Group Tag",
        "Elements of CTS – SGT, Contracts, Policy Matrix",
        "CTS Operations – Classification, Propagation & Enforcement"
      ]
    },
    {
      "module": "Module 04",
      "title": "Controller Layer: Cisco DNA Center & ISE Architecture",
      "description": "DNA Center hardware specs, scale, HA clusters, NCP/NDP subsystems, and Cisco ISE personas (PAN, PSN, MnT, PxGrid).",
      "topics": [
        "Controllers used in SD-Access – Cisco DNAC and ISE",
        "Cisco DNA Center Appliance",
        "Hardware Specifications of Cisco DNAC",
        "Appliance Scale",
        "High Availability Cluster of Cisco DNAC",
        "NCP Sub-System of Cisco DNAC",
        "NDP Sub-System of Cisco DNAC",
        "Correlation between NCP and NDP",
        "Cisco Identity Services Engine (ISE)",
        "ISE Benefits and Use-Cases",
        "Components of ISE",
        "ISE Node, Types and Personas – PSN, PAN, MnT and PXG",
        "Network Access Device"
      ]
    },
    {
      "module": "Module 05",
      "title": "Cisco DNA Center Workflows & Northbound APIs",
      "description": "Navigating GUI and API access across Design, Policy, Provision, and Assurance workflows.",
      "topics": [
        "GUI and API to Access Cisco DNAC",
        "Different Workflows in Cisco DNAC",
        "Design Workflow",
        "Policy Workflow",
        "Provision Workflow",
        "Assurance Workflow",
        "Other Generic Workflows in DNAC",
        "Exploring Cisco DNAC APIs"
      ]
    },
    {
      "module": "Module 06",
      "title": "Distributed Campus, Transits & Host Onboarding",
      "description": "Fabric sites, IP/SD-Access/SD-WAN transits, authentication templates, VN-to-IP pool mapping, and port assignment.",
      "topics": [
        "Deploying Cisco SD-Access in a Distributed Campus",
        "Fabric Sites in Cisco SD-Access",
        "Fabric Domain and Transit",
        "Using IP Transits to connect to External Domain and Multisite",
        "Fabric Sites Connecting on WAN Transit",
        "Cisco SD-Access Transit",
        "Cisco SD-WAN Transit",
        "Requirements of Creating SD-Access Fabric",
        "Fabric Location",
        "Fabric VNs",
        "Fabric Device Roles",
        "Host Onboarding in Cisco SD-Access",
        "Authentication Template",
        "VN to IP Pool Mapping",
        "SSID to IP Pool Mapping",
        "Port-Assignment"
      ]
    },
    {
      "module": "Module 07",
      "title": "Shared Services, Multicast, Templates & Wireless in SDA",
      "description": "DHCP/DNS/NTP/AAA shared services, DNAC image management, LAN automation, multicast head-end replication, PnP, and fabric wireless.",
      "topics": [
        "Cisco SDA Shared Services",
        "DHCP in Cisco SD-Access",
        "DNS and NTP in Cisco SD-Access",
        "Syslog, SNMP, AAA and Other Services",
        "Advance Cisco SD-Access Topics",
        "Cisco DNAC Tools – Topology, Command Runner, Security Advisories",
        "Software Image Management",
        "DNAC LAN Automation",
        "Multicast in SD-Access",
        "Head-End Replication",
        "Native Multicast",
        "Layer 2 Flooding",
        "Layer 2 Border and Inter-Site",
        "Traffic Flow in Cisco SD-Access – Intra/Inter/External Destinations",
        "Template Editor Tools",
        "PnP Process in Cisco SD-Access",
        "Wireless in Cisco SD-Access",
        "WLC and AP in Cisco SD-Access",
        "Initial Onboarding of Cisco WLC in SD-Access Fabric",
        "Wireless Profile and Template",
        "Enabling Wireless in a Fabric-Site",
        "Traffic Flow for Wireless Users in SD-Access Fabric"
      ]
    },
    {
      "module": "Module 08",
      "title": "Cisco DNA Assurance, Streaming Telemetry & AI Analytics",
      "description": "DNA Analytics, Assurance architecture, health dashboards, Intelligent Capture, Anomaly Capture, and Path-Trace analytics.",
      "topics": [
        "Cisco SD-Access Assurance",
        "Cisco DNA Analytics",
        "DNA Assurance Architecture",
        "Streaming Telemetry and Health Dashboard",
        "Assurance Tools",
        "Intelligent Capture",
        "Anomaly Capture",
        "Path-Trace Analytic Tools",
        "Cisco AI Analytics"
      ]
    },
    {
      "module": "Module 09",
      "title": "Hands-On Cisco SD-Access Practical Labs (Labs 01–24)",
      "description": "Complete 24-lab execution covering DNAC setup, underlay/LAN automation, L3 Handoff, onboarding, SGT policies, wireless, APIs, and Assurance.",
      "topics": [
        "Lab 01 – DNAC Installation and Initial Configuration",
        "Lab 02 – Role-Based Access Control in DNAC",
        "Lab 03 – General Settings and Overview of Cisco DNAC",
        "Lab 04 – Creating Sites in Design Workflow",
        "Lab 05 – Network Settings – IP Address Pools, DHCP, DNS and others",
        "Lab 06 – Creating Underlay Network Manually",
        "Lab 07 – Device Discovery – Discovery Tool and Manual",
        "Lab 08 – Assigning Devices to Sites",
        "Lab 09 – Device Provisioning using Provision Tool in DNAC",
        "Lab 10 – Implementing LAN Automation in Lab",
        "Lab 11 – Assigning Device Roles in SDA Fabric – Edge, Control & Border",
        "Lab 12 – Fusion Router Configuration for Fabric Border Node",
        "Lab 13 – Layer-3 Handoff Configuration",
        "Lab 14 – Host-Onboarding – VN/SGT Assignment, IP Address Pools",
        "Lab 15 – Host-Onboarding – Port Assignment",
        "Lab 16 – Enabling DHCP for User in VN",
        "Lab 17 – Authentication Templates in Cisco DNAC",
        "Lab 18 – Creating VN, SGT and Policy in Policy Workflow",
        "Lab 19 – Enabling Multicast Support, Layer 2 Border",
        "Lab 20 – Template Editor in Cisco SD-Access",
        "Lab 21 – Onboarding a WLC using PnP Process",
        "Lab 22 – Creating a Wireless Profile in Cisco SDA",
        "Lab 23 – Exploring DNAC API",
        "Lab 24 – Assurance Dashboard Overview"
      ]
    }
  ],
  "targetAudience": [
    "Networking & IT Infrastructure Professionals",
    "Students & Recent Graduates",
    "Working Engineers Upskilling in This Track"
  ],
  "prerequisites": [
    "Candidates planning to take Cisco CCNP, SD-WAN, or CCIE EI examinations",
    "Strong understanding of enterprise WAN design",
    "CCNP-level core networking knowledge"
  ],
  "trainingMethodology": [
    "Live instructor-led sessions at Baner, Pune campus and online interactive classes.",
    "24x7 practical lab access with recorded session backups for revision.",
    "Dedicated interview preparation, resume guidance, and real production scenario labs."
  ],
  "labImage": "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg",
  "duration": "40+ Hours",
  "trainingModes": [
    "Classroom (Baner, Pune)",
    "Live Online",
    "Weekday / Weekend"
  ],
  "careerRoles": [
    "Network Administrator",
    "System Administrators",
    "Network Engineers"
  ],
  "trainerIds": [
    "saurabh-yadav",
    "surendra-singh"
  ],
  "trainerContextNote": "Taught by I-Medita certified faculty specializing in Advanced Enterprise Networking.",
  "testimonials": [
    {
      "name": "Vinay Ranjan",
      "placement": "Multitrack Program >> L&T",
      "quote": "Vinay embarked on his journey with I-MEDITA, enrolling in the Multi-Track (JGP) Training program. This comprehensive program covered various courses, including CCNA200-301, CCNP ENARSI, CCNP ENCOR, Firewall training,.."
    },
    {
      "name": "Shalini Chaudhari",
      "placement": "Multitrack Program >> TCL",
      "quote": "Shalini also praises the extensive practice and interview questions provided during the training, which played a crucial role in her preparation for the real-world challenges she faced during job interviews..."
    },
    {
      "name": "Vikas Mulik",
      "placement": "Multitrack Program >> Infosys",
      "quote": "Vikas Mulik shares his experience of enrolling in the CCIE Security training with I-Medita. He talks about how the training helped him gain the knowledge and skills needed to secure a job as a Network Security Expert with Infosys..."
    },
    {
      "name": "Prerna Ramraje",
      "placement": "Multitrack Program >> Wipro",
      "quote": "Prerna dives into her experience with I-MEDITA's comprehensive Job Guarantee Program, highlighting how the institute's top-notch training quality, innovative teaching methods, and hands-on practice sessions played a pivotal role..."
    }
  ],
  "faqs": [
    {
      "question": "How long does Cisco SDA Training typically last?",
      "answer": "The course spans 50+ hours, usually completed in 2–3 hours per day over weekdays or weekends."
    },
    {
      "question": "Does this training prepare me for Cisco SD-Access or CCNP/CCIE exams?",
      "answer": "Yes. The training covers SD-Access fundamentals, Cisco DNA Center, ISE integration, and advanced topics, preparing you for enterprise networking roles and Cisco certification exams."
    },
    {
      "question": "Will I get hands-on lab access during the training?",
      "answer": "Absolutely. Students get access to practical labs including DNAC setup, host onboarding, device provisioning, wireless and multicast configurations, and more."
    },
    {
      "question": "Who should enroll in Cisco SDA Training?",
      "answer": "This course is ideal for network engineers, administrators, system integrators, solutions designers, help desk technicians, and candidates preparing for Cisco CCNP/SD-WAN/CCIE exams."
    },
    {
      "question": "What benefits will I gain from Cisco SDA Training?",
      "answer": "You will learn to design, deploy, operate, and troubleshoot Cisco SD-Access networks, integrate Cisco DNA Center and ISE, optimize network performance, improve security, and enhance career opportunities in enterprise networking."
    }
  ],
  "relatedCourses": [
    "sd-wan-training",
    "ccnp-training",
    "ccie-training",
    "cisco-ise-training"
  ],
  "metaTitle": "Cisco SDA Training | Cisco SD Access Training | DNA Center",
  "metaDescription": "Explore the best Cisco SDA training for enhanced skills in Cisco SD Access. Elevate your expertise with comprehensive courses."
};
