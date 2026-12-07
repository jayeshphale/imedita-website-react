export type DomainBucket =
  | 'aws-cloud'
  | 'cyber-ceh'
  | 'firewall-security'
  | 'f5-adc'
  | 'net-automation'
  | 'job-guarantee'
  | 'ccnp-ccie'
  | 'ccna';

export interface DomainContentContext {
  key: string;
  slug: string;
  category: string;
  courseShortName: string;
  examAlignment: string;
  durationLabel: string;
  deliveryShort: string;
  batchScheduleSummary: string;
  scopeLabel: string; // e.g. city name or 'India & Live Online'
  hasLocalClassroom: boolean;
  careerRoles: string[];
}

export function classifyDomainBucket(ctx: Pick<DomainContentContext, 'key' | 'slug' | 'category'>): DomainBucket {
  const hay = `${ctx.key} ${ctx.slug} ${ctx.category}`.toLowerCase();
  if (hay.includes('job-guaranteed') || hay.includes('job guarantee')) return 'job-guarantee';
  if (hay.includes('aws') || hay.includes('cloud')) return 'aws-cloud';
  if (hay.includes('ansible') || hay.includes('devnet') || hay.includes('automation')) return 'net-automation';
  if (hay.includes('f5-training') || hay.includes('big-ip') || /\bf5\b/.test(hay)) return 'f5-adc';
  if (hay.includes('ethical-hacking') || hay.includes('ceh') || hay.includes('cyber')) return 'cyber-ceh';
  if (
    hay.includes('palo-alto') ||
    hay.includes('fortinet') ||
    hay.includes('checkpoint') ||
    hay.includes('multi-vendor') ||
    hay.includes('cisco-ise') ||
    hay.includes('vpn-training') ||
    hay.includes('ccnp-security') ||
    hay.includes('ccie-security') ||
    hay.includes('firewall') ||
    hay.includes('cisco security')
  ) {
    return 'firewall-security';
  }
  if (hay.includes('ccie') || hay.includes('ccnp') || hay.includes('sd-wan') || hay.includes('sda')) {
    return 'ccnp-ccie';
  }
  return 'ccna';
}

export function buildDomainComparisonConfig(ctx: DomainContentContext) {
  const kind = classifyDomainBucket(ctx);

  if (kind === 'aws-cloud') {
    return {
      instituteTitle: `Cloud & AWS Institutes (${ctx.scopeLabel})`,
      authorizedBadgeText: 'Live AWS Architecture Labs',
      topRatedText: '4.8/5 Google Rated Cloud & Networking Academy',
      scoreVerdictText: '100% Architecture-Driven Cloud Training',
      footerNoteText: `Master ${ctx.courseShortName} (${ctx.examAlignment}) through real VPC, IAM, EC2, Transit Gateway & Load Balancer architectures (${ctx.deliveryShort}).`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'Instructor Cloud & Networking Depth',
          icon: 'faculty',
          imedita: 'Multi-Cloud & CCIE Mentors',
          imeditaDetail: 'Architects holding AWS, Azure, GCP & CCIE/CCNP networking mastery (Rahul Kamble & Sudhanshu Bhat)',
          other: 'Slide-Only Trainers',
          otherDetail: 'Surface-level console demos without VPC routing, Direct Connect or IAM debugging depth'
        },
        {
          id: 'dedicated-lab-trainers',
          category: 'faculty',
          feature: 'Guided Lab Doubt Support',
          icon: 'users',
          imedita: 'Live Troubleshooting Mentorship',
          imeditaDetail: '1-on-1 assistance debugging IAM policies, VPC peering, subnets & security groups',
          other: 'Limited Doubt Clearance',
          otherDetail: 'Crowded webinars with little time for architectural debugging'
        },
        {
          id: 'lab-access',
          category: 'labs',
          feature: 'Cloud & Infrastructure Labs',
          icon: 'labs',
          imedita: 'Practical Multi-AZ Cloud Workflows',
          imeditaDetail: 'EC2 Auto Scaling, ELB, VPC, NAT/Transit Gateway, Direct Connect, S3, RDS & CloudWatch labs',
          other: 'Basic Sandbox Clips',
          otherDetail: 'Only isolated single-instance launches without multi-tier high availability'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'Certification Blueprint Alignment',
          icon: 'curriculum',
          imedita: ctx.examAlignment,
          imeditaDetail: 'Complete domain mapping across security, resilience, high performance & cost optimization',
          other: 'Outdated Exam Slides',
          otherDetail: 'Old blueprints missing modern cloud security and hybrid networking workflows'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Underlay Networking + Cloud Integration',
          icon: 'terminal',
          imedita: 'Strong BGP, DNS & Hybrid Focus',
          imeditaDetail: 'Deep clarity on CIDR planning, Route 53, Direct Connect/BGP & hybrid IPsec VPN connectivity',
          other: 'Skipped Networking Basics',
          otherDetail: 'Learners struggle when debugging real multi-VPC or hybrid routing failures'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Session Recordings & Revision Portal',
          icon: 'material',
          imedita: 'LMS Video Archive & Guides',
          imeditaDetail: 'Recorded lectures on Web/Android/iOS plus architectural diagrams and lab guides',
          other: 'Generic Slide PDFs',
          otherDetail: 'No structured revision workflow or recorded class backup'
        },
        {
          id: 'placement-support',
          category: 'placement',
          feature: 'Interview & Resume Preparation',
          icon: 'placement',
          imedita: 'Structured Career Readiness',
          imeditaDetail: 'Technical mock interview drills, architecture case studies & resume coaching',
          other: 'Self-Search Only',
          otherDetail: 'Little guidance on presenting cloud projects to technical recruiters'
        },
        {
          id: 'projects',
          category: 'curriculum',
          feature: 'Real Architecture Scenarios',
          icon: 'projects',
          imedita: 'Multi-Tier Web & HA Builds',
          imeditaDetail: 'Production-aligned load-balanced topologies, multi-AZ RDS & fault-tolerant transit routing',
          other: 'Toy Console Demos',
          otherDetail: 'Minimal exposure to real cost and fault-tolerance tradeoffs'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Batch Delivery Transparency',
          icon: 'support',
          imedita: ctx.deliveryShort,
          imeditaDetail: ctx.batchScheduleSummary,
          other: 'Unclear Delivery Claims',
          otherDetail: 'Pre-recorded playlists sold as live mentorship without interactive help'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Free Orientation Before Enrolling',
          icon: 'demo',
          imedita: 'Free Live Demo Class',
          imeditaDetail: 'Inspect teaching clarity, VPC workflow & curriculum roadmap before enrolling',
          other: 'Pre-Recorded Sales Pitch',
          otherDetail: 'No opportunity to evaluate the actual instructor before paying'
        }
      ]
    };
  }

  if (kind === 'cyber-ceh') {
    return {
      instituteTitle: `Cyber Security Institutes (${ctx.scopeLabel})`,
      authorizedBadgeText: 'Authorized Cyber Range Standards',
      topRatedText: '4.8/5 Google Rated Security & Networking Academy',
      scoreVerdictText: '100% Authorized Defensive & VAPT Lab Standards',
      footerNoteText: `Prepare for ${ctx.courseShortName} (${ctx.examAlignment}) inside sandboxed authorized cyber ranges under CCIE Security & CEH/CEI faculty.`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'Faculty Security Credentials',
          icon: 'faculty',
          imedita: 'CCIE Sec, CEH, CEI & PCNSE Mentors',
          imeditaDetail: 'Led by Baldev Singh (CCIE Sec #37094, PCNSE) & Sudhanshu Bhat (CCIE, CEH, CEI)',
          other: 'Freshers Teaching Tools',
          otherDetail: 'Instructors lacking real network defense & enterprise firewall deployment experience'
        },
        {
          id: 'dedicated-lab-trainers',
          category: 'faculty',
          feature: 'Lawful & Ethical Range Supervision',
          icon: 'users',
          imedita: 'Authorized Sandboxed Labs Only',
          imeditaDetail: 'Strict defensive & authorized VAPT ethics separated from malicious activity',
          other: 'Unstructured Tool Scripts',
          otherDetail: 'Random automated scans taught without defensive remediation or legal clarity'
        },
        {
          id: 'lab-access',
          category: 'labs',
          feature: 'Hands-On Practical Methodology',
          icon: 'labs',
          imedita: 'Guided Cyber Range & Packet Labs',
          imeditaDetail: 'OSINT, enumeration, packet analysis, OWASP web hardening & firewall defense',
          other: 'Theory-Heavy Slides',
          otherDetail: 'Slideshow definitions with minimal live incident remediation practice'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'Security Blueprint Coverage',
          icon: 'curriculum',
          imedita: ctx.examAlignment,
          imeditaDetail: 'Structured coverage across reconnaissance, system defense, web/API, cloud & IoT posture',
          other: 'Fragmented Old Syllabi',
          otherDetail: 'Outdated materials missing modern web/API & AI-assisted threat defense'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Network + Firewall Foundation',
          icon: 'terminal',
          imedita: 'Core TCP/IP + NGFW Defense',
          imeditaDetail: 'Clear mastery of ports, protocols, IDS/IPS, Wireshark forensics & firewall mitigation',
          other: 'Skipped Protocol Mastery',
          otherDetail: 'Students cannot interpret packet captures or firewall logs accurately'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Exam Drills & LMS Access',
          icon: 'material',
          imedita: 'Practice Drills & Session Recordings',
          imeditaDetail: 'Targeted exam readiness guides plus recorded revision lectures',
          other: 'Unorganized Links Only',
          otherDetail: 'No structured security mock drills or revision recordings'
        },
        {
          id: 'placement-support',
          category: 'placement',
          feature: 'SOC & VAPT Interview Readiness',
          icon: 'placement',
          imedita: 'Technical Mock Interviews',
          imeditaDetail: 'Scenario preparation for SOC Analyst, Cyber Security Analyst & VAPT screening',
          other: 'Generic Job Portals',
          otherDetail: 'No technical defensive scenario drills before recruiter interviews'
        },
        {
          id: 'projects',
          category: 'curriculum',
          feature: 'End-to-End Assessment Workflow',
          icon: 'projects',
          imedita: '5-Phase Security Assessment Lifecycle',
          imeditaDetail: 'Reconnaissance, Scanning, Enumeration, Vulnerability Validation & Remediation Reporting',
          other: 'Isolated Command Usage',
          otherDetail: 'No structured documentation or blue-team hardening skills'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Delivery & Mode Transparency',
          icon: 'support',
          imedita: ctx.deliveryShort,
          imeditaDetail: ctx.batchScheduleSummary,
          other: 'Rigid Timetables',
          otherDetail: 'Missed sessions mean falling behind without revision recordings'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Free Counseling & Orientation',
          icon: 'demo',
          imedita: 'Live Security Demo Session',
          imeditaDetail: 'Inspect syllabus depth, security sandbox labs & exam pathways before enrolling',
          other: 'Sales-First Enrollment',
          otherDetail: 'Little clarity on exam prerequisites or lab scope upfront'
        }
      ]
    };
  }

  if (kind === 'firewall-security') {
    return {
      instituteTitle: `${ctx.courseShortName} Institutes`,
      authorizedBadgeText: '24×7 Multi-Vendor Firewall Racks',
      topRatedText: '4.8/5 Google Rated Network Security Academy',
      scoreVerdictText: '100% Real Appliance HA, VPN & Policy Lab Standards',
      footerNoteText: `Master ${ctx.courseShortName} (${ctx.examAlignment}) on live security appliances — PAN-OS, FortiOS, Check Point Quantum, Cisco ISE & VPN clusters.`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'Security Architect Faculty',
          icon: 'faculty',
          imedita: 'CCIE Sec, PCNSE & CCSE Experts',
          imeditaDetail: 'Led by Baldev Singh (CCIE Sec #37094, PCNSE) & Shubham Singh (CCIE Sec #58858, CCSE, PCNSE)',
          other: 'Generalist Trainers',
          otherDetail: 'Instructors lacking live enterprise HA firewall cluster & SSL inspection experience'
        },
        {
          id: 'dedicated-lab-trainers',
          category: 'faculty',
          feature: 'Policy & Packet Troubleshooting Help',
          icon: 'users',
          imedita: '1-on-1 Lab Debug Support',
          imeditaDetail: 'Live trace assistance on NAT rules, IKEv1/IKEv2 Phase-1/2 VPNs, App-ID & RADIUS/TACACS+',
          other: 'Minimal Troubleshooting',
          otherDetail: 'Theory overview without diagnosing broken IPsec tunnels or dropped flows'
        },
        {
          id: 'lab-access',
          category: 'labs',
          feature: 'Live Firewall & Appliance Access',
          icon: 'labs',
          imedita: 'Real NGFW Racks & Cluster Topologies',
          imeditaDetail: 'Hands-on Active/Passive HA, GlobalProtect/SSL VPN, SmartConsole & Zero-Trust NAC labs',
          other: 'Slide-Only Walkthroughs',
          otherDetail: 'Basic single-firewall UI screenshots without HA failover or decryption practice'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'Vendor Exam Blueprint Coverage',
          icon: 'curriculum',
          imedita: ctx.examAlignment,
          imeditaDetail: `${ctx.durationLabel} structured cleanly to official vendor security & HA objectives`,
          other: 'Outdated Firewall Topics',
          otherDetail: 'Old port-based ACL coverage missing App-ID, User-ID, SD-WAN security & ISE posture'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Zero-Trust & Decryption Practice',
          icon: 'terminal',
          imedita: 'Deep Packet & Inspection Drills',
          imeditaDetail: 'Configure SSL inbound/outbound decryption, IPS profiles, Threat Prevention & NAT failover',
          other: 'Surface UI Clicks Only',
          otherDetail: 'Rules created without understanding zone policy order or session teardown'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Topology Guides & Recordings',
          icon: 'material',
          imedita: 'Lab Workbooks + Video Portal',
          imeditaDetail: 'Step-by-step firewall configuration runbooks and full recorded session archive',
          other: 'Disconnected Notes',
          otherDetail: 'No repeatable HA cluster or VPN lab guides'
        },
        {
          id: 'placement-support',
          category: 'placement',
          feature: 'Network Security Interview Prep',
          icon: 'placement',
          imedita: 'Scenario & Packet-Flow Interviews',
          imeditaDetail: 'Mock interviews covering firewall packet flow, NAT precedence, IKE negotiation & HA split-brain',
          other: 'Generic Career Links',
          otherDetail: 'No technical security L2/L3 firewall engineering mock rounds'
        },
        {
          id: 'projects',
          category: 'curriculum',
          feature: 'Enterprise Multi-Site Topologies',
          icon: 'projects',
          imedita: 'Hub-and-Spoke VPN + HA Builds',
          imeditaDetail: 'Full enterprise perimeter combining firewall clustering, remote access VPN & threat logging',
          other: 'Single-Box Demos',
          otherDetail: 'No branch-to-HQ VPN redundancy or multi-vendor integration'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Batch Delivery Flexibility',
          icon: 'support',
          imedita: ctx.deliveryShort,
          imeditaDetail: ctx.batchScheduleSummary,
          other: 'Missed Session Gaps',
          otherDetail: 'Working engineers fall behind when weekend batches lack replay support'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Free Technical Demo Before Paying',
          icon: 'demo',
          imedita: 'Live NGFW Lab Walkthrough',
          imeditaDetail: 'Preview real firewall management consoles and mentor style prior to admission',
          other: 'Sales Scripts Only',
          otherDetail: 'No live hands-on console walkthrough before enrollment'
        }
      ]
    };
  }

  if (kind === 'f5-adc') {
    return {
      instituteTitle: 'F5 BIG-IP ADC Institutes',
      authorizedBadgeText: 'Live F5 LTM & DNS Sandboxes',
      topRatedText: '4.8/5 Google Rated Infrastructure Academy',
      scoreVerdictText: '100% Application Delivery & iRules Practical Standards',
      footerNoteText: `Master ${ctx.courseShortName} (${ctx.examAlignment}) covering BIG-IP LTM load balancing, SSL offload, SNAT, monitors & iRules.`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'Load Balancer & Datacenter Faculty',
          icon: 'faculty',
          imedita: 'Senior ADC & CCIE Mentors',
          imeditaDetail: 'Engineers experienced in production BIG-IP LTM/GTM failover, SSL offload & enterprise VIP architectures',
          other: 'Theoretical Trainers',
          otherDetail: 'Slides-only overview of round-robin concepts without TMOS CLI depth'
        },
        {
          id: 'dedicated-lab-trainers',
          category: 'faculty',
          feature: 'Troubleshooting & Packet Tracing',
          icon: 'users',
          imedita: 'TMOS & tcpdump Guided Labs',
          imeditaDetail: 'Debug Virtual Server precedence, SNAT automap, persistence cookies & asymmetric routing',
          other: 'No Deep Packet Help',
          otherDetail: 'Little exposure to real F5 tcpdump or backend health monitor failures'
        },
        {
          id: 'lab-access',
          category: 'labs',
          feature: 'BIG-IP Practical Topologies',
          icon: 'labs',
          imedita: 'LTM + GTM DNS + HA Device Groups',
          imeditaDetail: 'Configure Pools, Nodes, Profiles, SSL termination, OneConnect, iRules & Wide-IPs',
          other: 'Single-Node Walkthroughs',
          otherDetail: 'Lacks Active/Standby config-sync, GSLB DNS failover & persistence drills'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'F5 Certification Alignment',
          icon: 'curriculum',
          imedita: ctx.examAlignment,
          imeditaDetail: `${ctx.durationLabel} aligned cleanly to F5 101, 201 & LTM Specialist workflows`,
          other: 'Fragmented Notes',
          otherDetail: 'Old GUI screenshots missing modern TLS profiles and automated iRules'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'iRules & SSL Profile Mastery',
          icon: 'terminal',
          imedita: 'Hands-On TCL iRules & Profiles',
          imeditaDetail: 'Write traffic steering iRules, HTTP header rewrites & client/server SSL offloading policies',
          other: 'Copy-Paste Scripts',
          otherDetail: 'Zero explanation of TMOS traffic flow event order'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Runbooks & Recorded Revision',
          icon: 'material',
          imedita: 'LMS Lectures + Config Reference',
          imeditaDetail: 'Replayable session recordings and step-by-step Virtual Server lab guides',
          other: 'Generic Slide Decks',
          otherDetail: 'No reproducible lab topologies for revision'
        },
        {
          id: 'placement-support',
          category: 'placement',
          feature: 'ADC & Network L2/L3 Interview Prep',
          icon: 'placement',
          imedita: 'Scenario-Based Mock Interviews',
          imeditaDetail: 'Targeted prep for ADC Support, Datacenter Operations & Application Delivery roles',
          other: 'Generic Resume Portals',
          otherDetail: 'No technical VIP/SNAT/SSL troubleshooting mock rounds'
        },
        {
          id: 'projects',
          category: 'curriculum',
          feature: 'Datacenter Redundancy Projects',
          icon: 'projects',
          imedita: 'Multi-DC LTM + DNS GSLB Lab',
          imeditaDetail: 'Active-standby HA pairs synchronized with GTM wide-IPs for disaster recovery',
          other: 'Basic Pool Setup Only',
          otherDetail: 'Never tests multi-datacenter failovers or priority group activation'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Schedule & Mode Clarity',
          icon: 'support',
          imedita: ctx.deliveryShort,
          imeditaDetail: ctx.batchScheduleSummary,
          other: 'Fixed Rigid Batches',
          otherDetail: 'Missed practical sessions remain uncovered'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Free Demo Before Enrollment',
          icon: 'demo',
          imedita: 'Live BIG-IP Lab Orientation',
          imeditaDetail: 'Preview lab environment and curriculum depth before committing',
          other: 'No Live Preview',
          otherDetail: 'Upfront fees requested without trainer interaction'
        }
      ]
    };
  }

  if (kind === 'net-automation') {
    return {
      instituteTitle: `${ctx.courseShortName} Institutes`,
      authorizedBadgeText: 'Python, Ansible & REST API Labs',
      topRatedText: '4.8/5 Google Rated NetDevOps Academy',
      scoreVerdictText: '100% API, IaC & Playbook Automation Standards',
      footerNoteText: `Master ${ctx.courseShortName} (${ctx.examAlignment}) using Python, Netmiko, Ansible Playbooks, Jinja2, Git & RESTCONF/NETCONF labs.`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'NetDevOps & Automation Faculty',
          icon: 'faculty',
          imedita: 'CCIE + Ansible + DevNet Mentors',
          imeditaDetail: 'Guided by Praveen Mishra (Triple CCIE, DevNet) & Deep Lepcha (Ansible, CCNP, Linux)',
          other: 'Pure Coding Trainers',
          otherDetail: 'Instructors lacking Cisco IOS, BGP, VLAN or enterprise router CLI context'
        },
        {
          id: 'dedicated-lab-trainers',
          category: 'faculty',
          feature: 'Code + CLI Debugging Help',
          icon: 'users',
          imedita: 'Live Script & Playbook Reviews',
          imeditaDetail: 'Step-by-step troubleshooting across YAML indentation, JSON parsing & Netmiko SSH sessions',
          other: 'No Network Context',
          otherDetail: 'Syntax-only slides without running code against live multi-router topologies'
        },
        {
          id: 'lab-access',
          category: 'labs',
          feature: 'API & Multi-Device Lab Sandbox',
          icon: 'labs',
          imedita: 'Real CLI Targets + REST Sandboxes',
          imeditaDetail: 'Run Python scripts & Ansible playbooks against live Cisco routers, Catalyst switches & controllers',
          other: 'Print-Statement Toy Exercises',
          otherDetail: 'Generic string loops unrelated to network devices or REST APIs'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'Modern NetDevOps Stack Coverage',
          icon: 'curriculum',
          imedita: ctx.examAlignment,
          imeditaDetail: 'Python from zero, REST/RESTCONF/NETCONF, YANG models, Ansible roles, Jinja2, Git & CI/CD basics',
          other: 'Outdated Expect Scripts',
          otherDetail: 'Skips model-driven programmability, idempotency, and Git workflows'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Zero-Coding Beginner Friendly',
          icon: 'terminal',
          imedita: 'Built for Network Engineers',
          imeditaDetail: 'Teaches Python & Git from foundational concepts straight to enterprise network automation',
          other: 'Assumes CS Degree',
          otherDetail: 'Leaves CLI engineers stranded in rapid software abstractions'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Git Repos & Recorded Labs',
          icon: 'material',
          imedita: 'Playbook Templates + LMS Recordings',
          imeditaDetail: 'Reusable Jinja2/Ansible starters plus recorded lab debugging sessions',
          other: 'Static Slide PDFs',
          otherDetail: 'No downloadable repo starters or session replays'
        },
        {
          id: 'placement-support',
          category: 'placement',
          feature: 'Automation Interview Readiness',
          icon: 'placement',
          imedita: 'API & Playbook Mock Drills',
          imeditaDetail: 'Prepare for NetDevOps, Network Automation Engineer & DevNet Associate roles',
          other: 'Traditional NOC Prep Only',
          otherDetail: 'Fails to highlight Python/Ansible automation portfolios in interviews'
        },
        {
          id: 'projects',
          category: 'curriculum',
          feature: 'Production Automation Projects',
          icon: 'projects',
          imedita: 'Multi-Device Config & Audit Pipelines',
          imeditaDetail: 'Automated VLAN/OSPF provisioning, structured backup validation & REST API queries',
          other: 'Single-Line Commands',
          otherDetail: 'No repeatable inventory or role structure'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Working-Pro Friendly Delivery',
          icon: 'support',
          imedita: ctx.deliveryShort,
          imeditaDetail: ctx.batchScheduleSummary,
          other: 'Rigid Timetables',
          otherDetail: 'No flexible repeat/revision options'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Live Code Walkthrough Demo',
          icon: 'demo',
          imedita: 'Free Practical Automation Demo',
          imeditaDetail: 'See live Python/Ansible device automation in action before enrolling',
          other: 'Sales Brochures Only',
          otherDetail: 'No technical code preview before admission'
        }
      ]
    };
  }

  if (kind === 'job-guarantee') {
    return {
      instituteTitle: `${ctx.courseShortName} Comparison`,
      authorizedBadgeText: '24×7 Multi-Vendor Hardware Labs',
      topRatedText: '4.8/5 Google Rated Training Institute',
      scoreVerdictText: '100% Structured 6-Hr/Day Multi-Track Bootcamp Standards',
      footerNoteText: `Compare I-Medita's intensive multi-track structure (${ctx.durationLabel}) with written eligibility criteria, 24×7 labs & dedicated interview preparation.`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'Multi-Vendor Specialist Faculty',
          icon: 'faculty',
          imedita: 'Triple CCIE & Security Architects',
          imeditaDetail: 'Dedicated domain mentors across Cisco Routing/Switching, Palo Alto, Check Point, FortiGate & CEH',
          other: 'Single Junior Trainer',
          otherDetail: 'One trainer attempting to cover multiple vendor firewalls and routing tracks superficially'
        },
        {
          id: 'dedicated-lab-trainers',
          category: 'faculty',
          feature: 'Full-Day Supervised Lab Hours',
          icon: 'users',
          imedita: '6 Hrs/Day Structured Schedule',
          imeditaDetail: '2 hrs theory + 2 hrs guided physical hardware lab + 2 hrs supervised engineering practice',
          other: 'Short 1-Hr Lectures',
          otherDetail: 'Fragmented 45–60 min sessions leaving weak practical retention'
        },
        {
          id: 'lab-access',
          category: 'labs',
          feature: '24×7 Multi-Vendor Hardware Racks',
          icon: 'labs',
          imedita: 'Cisco + Palo Alto + Check Point + FortiGate',
          imeditaDetail: 'Train on enterprise routing, switching, VPNs & next-gen firewalls on real physical/sandbox racks',
          other: 'Basic Free Simulators Only',
          otherDetail: 'No live NGFW clusters, BGP/MPLS labs or enterprise multi-vendor topologies'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'Multi-Track Depth & Scope',
          icon: 'curriculum',
          imedita: `${ctx.courseShortName} Blueprint`,
          imeditaDetail: 'Bridges foundational CCNA/Linux all the way to CCNP & multi-vendor firewall operations',
          other: 'Unconnected Short Modules',
          otherDetail: 'Isolated crash courses without integrated end-to-end architecture projects'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Practical Assessment Checkpoints',
          icon: 'terminal',
          imedita: 'Milestone Lab Exams & Drills',
          imeditaDetail: 'Hands-on troubleshooting benchmarks ensure job-ready command fluency before placements',
          other: 'Completion Without Skills Check',
          otherDetail: 'Certificates issued without testing real troubleshooting speed'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Workbooks, Resume & Recordings',
          icon: 'material',
          imedita: 'Full LMS + Engineering CV Sculpting',
          imeditaDetail: 'Technical resume building + recorded classes for continuous revision',
          other: 'Generic Word Resume Templates',
          otherDetail: 'Resumes fail recruiter technical screening keywords'
        },
        {
          id: 'placement-support',
          category: 'placement',
          feature: 'Written Placement Terms Clarity',
          icon: 'placement',
          imedita: 'Structured Eligibility & Mock Drills',
          imeditaDetail: 'Clear attendance, lab-clearance & mock interview criteria reviewed transparently before admission',
          other: 'Vague Verbal Promises',
          otherDetail: 'Unclear fine print or unbacked placement claims'
        },
        {
          id: 'projects',
          category: 'curriculum',
          feature: 'Enterprise Multi-Vendor Projects',
          icon: 'projects',
          imedita: 'Core-to-Perimeter Capstone Builds',
          imeditaDetail: 'Integrate dual-homed routing, switching redundancy, NAT, IPsec VPNs & perimeter firewalls',
          other: 'Single-Device Labs',
          otherDetail: 'No multi-vendor enterprise topology integration'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Delivery Modes',
          icon: 'support',
          imedita: ctx.deliveryShort,
          imeditaDetail: ctx.batchScheduleSummary,
          other: 'One-Size-Fits-All Only',
          otherDetail: 'Limited remote rack flexibility'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Upfront Program Counseling',
          icon: 'demo',
          imedita: 'Free Lab Demo & Terms Review',
          imeditaDetail: 'Inspect curriculum, trainer expertise & guarantee eligibility criteria upfront',
          other: 'High-Pressure Sales',
          otherDetail: 'Terms hidden until after fee payment'
        }
      ]
    };
  }

  // CCNA / CCNP / CCIE / SD-WAN / SDA Cisco Enterprise tracks
  const isAdvancedCisco = kind === 'ccnp-ccie';
  return {
    instituteTitle: isAdvancedCisco ? `${ctx.courseShortName} Institutes` : `CCNA Networking Institutes (${ctx.scopeLabel})`,
    authorizedBadgeText: '24×7 Cisco Hardware & Racks',
    topRatedText: '4.8/5 Google Rated Cisco Networking Academy',
    scoreVerdictText: '100% Verified CCIE Lab & Faculty Standards',
    footerNoteText: `Train on real hardware & remote Cisco pods for ${ctx.courseShortName} (${ctx.examAlignment}) with Triple CCIE mentors (${ctx.deliveryShort}).`,
    rows: [
      {
        id: 'trainer-level',
        category: 'faculty',
        feature: 'Faculty CCIE Pedigree',
        icon: 'faculty',
        imedita: 'Triple CCIE Certified Architects',
        imeditaDetail: 'Guided by Saurabh Yadav (#46962), Surendra Singh (#60346) & Praveen Mishra (#43614)',
        other: 'Junior / Temporary Trainers',
        otherDetail: 'Instructors without live production enterprise or ISP architecture background'
      },
      {
        id: 'dedicated-lab-trainers',
        category: 'faculty',
        feature: 'Dedicated Lab & Troubleshooting Help',
        icon: 'users',
        imedita: '24×7 Lab & Mentor Guidance',
        imeditaDetail: 'Step-by-step protocol debugging across routing, switching, SD-WAN & security',
        other: 'Limited Lab Hours',
        otherDetail: 'Theory-only classes with minimal live CLI troubleshooting'
      },
      {
        id: 'lab-access',
        category: 'labs',
        feature: 'Physical Hardware & Remote Pods',
        icon: 'labs',
        imedita: 'Real Cisco Hardware + Remote Racks',
        imeditaDetail: 'Dedicated pods covering Catalyst switches, ISR routers, SD-WAN, SDA & ISE',
        other: 'Basic Simulators Only',
        otherDetail: 'Packet Tracer shortcuts unable to run full BGP, MPLS or SD-WAN stacks'
      },
      {
        id: 'curriculum',
        category: 'curriculum',
        feature: 'Official Exam Blueprint Coverage',
        icon: 'curriculum',
        imedita: ctx.examAlignment,
        imeditaDetail: `${ctx.durationLabel} structured cleanly to current Cisco exam objectives`,
        other: 'Outdated Legacy Topics',
        otherDetail: 'Old routing commands without REST APIs, Python automation or controller overlays'
      },
      {
        id: 'hands-on-practice',
        category: 'labs',
        feature: 'Practical-First Methodology',
        icon: 'terminal',
        imedita: 'Topology & CLI-First Training',
        imeditaDetail: 'Live packet inspection, break-fix fault isolation & multi-site WAN simulation',
        other: 'Slide Memorization',
        otherDetail: 'Rote theory without real command-line debugging confidence'
      },
      {
        id: 'study-material',
        category: 'curriculum',
        feature: 'Workbooks & Video Portal',
        icon: 'material',
        imedita: 'Lab Guides + Session Recordings',
        imeditaDetail: 'Full session recordings on learning portal + practical command reference guides',
        other: 'Loose Downloaded PDFs',
        otherDetail: 'No structured lab topologies or replayable recorded demonstrations'
      },
      {
        id: 'placement-support',
        category: 'placement',
        feature: 'Interview & Placement Preparation',
        icon: 'placement',
        imedita: 'Mock Interviews & Resume Reviews',
        imeditaDetail: 'Dedicated interview prep targeting NOC, TAC, MSP & Enterprise Network teams',
        other: 'No Technical Grooming',
        otherDetail: 'Job alerts forwarded without technical round or CV readiness'
      },
      {
        id: 'projects',
        category: 'curriculum',
        feature: 'Enterprise Multi-Site Scenarios',
        icon: 'projects',
        imedita: 'Production-Aligned Topologies',
        imeditaDetail: 'High-availability switching, multi-area OSPF, BGP policies & WAN failover',
        other: '2-Router Toy Labs',
        otherDetail: 'Simple textbook setups lacking real enterprise redundancy'
      },
      {
        id: 'doubt-support',
        category: 'placement',
        feature: 'Batch Delivery Clarity',
        icon: 'support',
        imedita: ctx.deliveryShort,
        imeditaDetail: ctx.batchScheduleSummary,
        other: 'Unclear Schedule Commitments',
        otherDetail: 'Inconsistent timings or missed makeup access'
      },
      {
        id: 'demo-session',
        category: 'faculty',
        feature: 'Free Interactive Trial Session',
        icon: 'demo',
        imedita: 'Free Demo & Rack Tour',
        imeditaDetail: 'Attend live orientation session with faculty before enrollment',
        other: 'Upfront Fees Required',
        otherDetail: 'No live trainer preview available prior to admission'
      }
    ]
  };
}

export function buildDomainCareerSteps(ctx: DomainContentContext) {
  const kind = classifyDomainBucket(ctx);
  const roles = ctx.careerRoles;

  if (kind === 'aws-cloud') {
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'layers',
        nodeLabel: 'FOUNDATION',
        focusShort: 'Core VPC & IAM',
        yearsTag: 'PHASE 01',
        roleTitle: roles[0] || 'AWS Cloud Support Associate',
        outcomeTitle: 'VPC, IAM & Compute Mastery',
        responsibilities:
          'Configure secure IAM identities, multi-tier Amazon VPC subnets, EC2 compute fleets, and Elastic Block Storage with networking fundamentals.',
        skills: ['IAM & Least Privilege', 'Amazon VPC', 'EC2 & Subnets', 'S3 & Storage'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'Cloud Support Associate • Cloud Admin',
        nextCertification: `Target Track: ${ctx.courseShortName}`,
        growthText: 'Stage 01 Outcome',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: `Grounded in ${ctx.courseShortName} foundational cloud workflows`,
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'server',
        nodeLabel: 'ARCHITECTURE',
        focusShort: 'HA & Transit',
        yearsTag: 'HIGH AVAILABILITY',
        roleTitle: roles[1] || 'Cloud Network & Systems Engineer',
        outcomeTitle: 'Load Balanced & Hybrid Topologies',
        responsibilities:
          'Deploy Application & Network Load Balancers, Auto Scaling, Transit Gateway peering, Direct Connect/BGP, NAT Gateways, and Route 53 DNS.',
        skills: ['ELB & Auto Scaling', 'Transit Gateway', 'Route 53 DNS', 'Direct Connect / VPN'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'Cloud Engineer • AWS Systems Admin',
        nextCertification: `Checkpoint: ${ctx.examAlignment}`,
        growthText: 'Stage 02 Outcome',
        growthBadgeClass: 'badgeCyan',
        progressPercent: 50,
        subnote: 'Hands-on fault tolerance and automated monitoring readiness',
        isFinal: false,
        rolePosition: 'right'
      },
      {
        id: 'step-3',
        stageNum: 'STAGE 03',
        nodeIcon: 'activity',
        nodeLabel: 'AUTOMATION',
        focusShort: 'Cloud + Security',
        yearsTag: 'GOVERNANCE & SCALE',
        roleTitle: roles[2] || 'AWS Cloud Infrastructure Engineer',
        outcomeTitle: 'Event-Driven & Secured Cloud Stacks',
        responsibilities:
          'Implement serverless AWS Lambda functions, S3 lifecycle governance, KMS encryption posture, Network Firewall inspection, and automation concepts.',
        skills: ['AWS Lambda', 'CloudTrail & Auditing', 'Hybrid Security', 'IaC Foundations'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Cloud Infrastructure Engineer • Junior DevOps',
        nextCertification: 'Next Step: Multi-Region & Hybrid Labs',
        growthText: 'Stage 03 Outcome',
        growthBadgeClass: 'badgePurple',
        progressPercent: 75,
        subnote: 'Aligned to real cloud engineering workflows in enterprise IT',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-4',
        stageNum: 'STAGE 04',
        nodeIcon: 'award',
        nodeLabel: 'ARCHITECT',
        focusShort: 'Cloud Specialist',
        yearsTag: 'TARGET ROLE READINESS',
        roleTitle: roles[3] || `${ctx.courseShortName} Architect`,
        outcomeTitle: `Certified ${ctx.courseShortName} Readiness`,
        responsibilities:
          'Design resilient, cost-optimized enterprise cloud architectures connecting on-premises datacenters cleanly with multi-AZ AWS deployments.',
        skills: ['Well-Architected Framework', 'Cost Optimization', 'Security Hardening', 'Multi-Region DR'],
        hiringRoles: roles.join(' • ') || 'AWS Solutions Architect • Cloud Network Specialist',
        nextCertification: 'Book AWS Counseling & Roadmap Session',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Prepares learners across ${ctx.scopeLabel}`,
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

  if (kind === 'cyber-ceh') {
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'shield',
        nodeLabel: 'RECON & ETHICS',
        focusShort: 'Lawful Baseline',
        yearsTag: 'PHASE 01',
        roleTitle: roles[0] || 'Junior Cyber Security / SOC Associate',
        outcomeTitle: 'Authorized Assessment & Enumeration',
        responsibilities:
          'Master ethical governance, passive/active OSINT footprinting, service discovery, Nmap enumeration, and identifying attack surfaces lawfully.',
        skills: ['Rules of Engagement', 'OSINT Footprinting', 'Service Enumeration', 'TCP/IP Analysis'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'SOC Analyst L1 • Information Security Trainee',
        nextCertification: `Aligned to ${ctx.examAlignment}`,
        growthText: 'Stage 01 Outcome',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: 'Strictly conducted inside authorized, isolated cyber range labs',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'activity',
        nodeLabel: 'SYSTEM DEFENSE',
        focusShort: 'Host & Traffic',
        yearsTag: 'PHASE 02',
        roleTitle: roles[1] || 'Vulnerability Assessment Analyst',
        outcomeTitle: 'Host Hardening & Packet Forensics',
        responsibilities:
          'Validate system vulnerabilities, privilege escalation controls, malware countermeasures, ARP spoofing protection, and Wireshark traffic inspection.',
        skills: ['Vulnerability Analysis', 'Malware Countermeasures', 'Wireshark Sniffing', 'Session Security'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'VAPT Trainee • Network Security Analyst',
        nextCertification: 'Hands-On Defensive Range Labs',
        growthText: 'Stage 02 Outcome',
        growthBadgeClass: 'badgeCyan',
        progressPercent: 50,
        subnote: 'Maps vulnerabilities directly to defensive mitigation steps',
        isFinal: false,
        rolePosition: 'right'
      },
      {
        id: 'step-3',
        stageNum: 'STAGE 03',
        nodeIcon: 'cpu',
        nodeLabel: 'APP & PERIMETER',
        focusShort: 'Web & Wireless',
        yearsTag: 'PHASE 03',
        roleTitle: roles[2] || 'Cyber Security Operations Engineer',
        outcomeTitle: 'OWASP Web, Firewall & Wireless Defense',
        responsibilities:
          'Evaluate OWASP Top 10 web flaws, SQL injection prevention, IDS/firewall defense principles, WPA3 wireless security, and cloud/IoT posture.',
        skills: ['OWASP Mitigation', 'SQLi Defense', 'Firewall Defense', 'Wireless Security'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Junior Penetration Tester • SOC Analyst',
        nextCertification: `${ctx.examAlignment} Practice Simulation`,
        growthText: 'Stage 03 Outcome',
        growthBadgeClass: 'badgePurple',
        progressPercent: 75,
        subnote: 'Covers core blue-team & authorized testing interview domains',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-4',
        stageNum: 'STAGE 04',
        nodeIcon: 'award',
        nodeLabel: 'CERTIFIED',
        focusShort: 'Security Ready',
        yearsTag: 'EXAM & CAREER LAUNCH',
        roleTitle: roles[3] || `${ctx.courseShortName} Specialist`,
        outcomeTitle: 'End-to-End Security Readiness',
        responsibilities:
          'Prepare for certification assessment drills, complete mock technical interviews, and demonstrate documented defensive & VAPT reporting skills.',
        skills: ['Cryptography Fundamentals', 'Incident Readiness', 'Assessment Reporting', 'Technical Interviews'],
        hiringRoles: roles.join(' • ') || 'Ethical Hacker • SOC Analyst • VAPT Engineer',
        nextCertification: 'Schedule Free Security Counseling & Demo',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Available across ${ctx.scopeLabel}`,
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

  if (kind === 'firewall-security') {
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'shield',
        nodeLabel: 'PERIMETER BASE',
        focusShort: 'Zones & NAT',
        yearsTag: 'PHASE 01',
        roleTitle: roles[0] || 'Network Security Associate',
        outcomeTitle: 'Security Zoning, NAT & Rule Ordering',
        responsibilities:
          'Design security zones, stateful packet inspection policies, Source/Destination NAT translations, and initial management plane hardening.',
        skills: ['Security Zones', 'Policy Lookup', 'Source/Dest NAT', 'Packet Flow Tracing'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'Firewall Admin • Network Security Support',
        nextCertification: `Aligned to ${ctx.examAlignment}`,
        growthText: 'Stage 01 Outcome',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: `Built directly inside ${ctx.courseShortName} appliance labs`,
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'server',
        nodeLabel: 'INSPECTION & VPN',
        focusShort: 'IPsec & SSL',
        yearsTag: 'PHASE 02',
        roleTitle: roles[1] || 'Firewall & VPN Implementation Engineer',
        outcomeTitle: 'Encrypted Site-to-Site & Remote Access',
        responsibilities:
          'Configure IKEv1/IKEv2 IPsec tunnels, GlobalProtect/AnyConnect/SSL VPNs, App-ID/IPS security profiles, and identity integration (User-ID / ISE).',
        skills: ['IPsec VPN Tunnels', 'Remote SSL VPN', 'App-ID & IPS', 'RADIUS / AAA'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'Network Security Engineer • VPN Specialist',
        nextCertification: 'Live Appliance Tunnel Troubleshooting',
        growthText: 'Stage 02 Outcome',
        growthBadgeClass: 'badgeCyan',
        progressPercent: 50,
        subnote: 'Verified packet-level decryption and tunnel phase diagnostics',
        isFinal: false,
        rolePosition: 'right'
      },
      {
        id: 'step-3',
        stageNum: 'STAGE 03',
        nodeIcon: 'activity',
        nodeLabel: 'HA & ZERO TRUST',
        focusShort: 'Clusters & Nac',
        yearsTag: 'PHASE 03',
        roleTitle: roles[2] || 'Senior Perimeter Security Engineer',
        outcomeTitle: 'High Availability Clusters & Zero-Trust Policy',
        responsibilities:
          'Deploy Active/Passive firewall clusters, centralized management (Panorama/SmartConsole/FMG), SSL decryption, and automated threat blocking.',
        skills: ['Active/Passive HA', 'Central Management', 'SSL Decryption', 'Failover Diagnostics'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Sr. Firewall Engineer • Security Consultant',
        nextCertification: 'Mock Technical Screening Drills',
        growthText: 'Stage 03 Outcome',
        growthBadgeClass: 'badgePurple',
        progressPercent: 75,
        subnote: 'Aligned to MSSP, SOC perimeter & enterprise IT teams',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-4',
        stageNum: 'STAGE 04',
        nodeIcon: 'award',
        nodeLabel: 'ARCHITECT',
        focusShort: 'Security Lead',
        yearsTag: 'TARGET READINESS',
        roleTitle: roles[3] || `${ctx.courseShortName} Specialist`,
        outcomeTitle: `${ctx.examAlignment} Readiness`,
        responsibilities:
          'Lead multi-site enterprise firewall migrations, policy audits, zero-trust segmentation, and vendor certification/interview preparation.',
        skills: ['Enterprise Perimeter Design', 'Zero-Trust Segmentation', 'Audit Compliance', 'Mock Interviews'],
        hiringRoles: roles.join(' • ') || 'Security Architect • Multi-Vendor Firewall Lead',
        nextCertification: 'Book Free Security Lab & Career Session',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Available across ${ctx.scopeLabel}`,
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

  if (kind === 'f5-adc') {
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'layers',
        nodeLabel: 'TMOS & VIP BASICS',
        focusShort: 'Pools & Nodes',
        yearsTag: 'PHASE 01',
        roleTitle: roles[0] || 'ADC / Load Balancer Associate',
        outcomeTitle: 'BIG-IP Architecture & Virtual Servers',
        responsibilities:
          'Initialize BIG-IP appliances, build self-IPs, VLANs, Pools, Nodes, Health Monitors, and Standard vs Performance L4 Virtual Servers.',
        skills: ['BIG-IP TMOS CLI', 'Virtual Servers', 'Pool Load Balancing', 'Health Monitors'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'ADC Operations Engineer • L1/L2 Load Balancer Admin',
        nextCertification: `Target: ${ctx.examAlignment}`,
        growthText: 'Stage 01 Outcome',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: 'Hands-on BIG-IP web UI and TMSH command fluency',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'server',
        nodeLabel: 'SSL & PROFILES',
        focusShort: 'SNAT & TLS',
        yearsTag: 'PHASE 02',
        roleTitle: roles[1] || 'F5 BIG-IP LTM Engineer',
        outcomeTitle: 'SNAT, Persistence & SSL Termination',
        responsibilities:
          'Configure Client/Server SSL offload, cookie/source-IP persistence, SNAT pools, HTTP compression profiles, and tcpdump traffic capture.',
        skills: ['SSL Offloading', 'SNAT & Automap', 'Cookie Persistence', 'tcpdump Analysis'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'F5 LTM Engineer • Datacenter Network Engineer',
        nextCertification: 'LTM Traffic Flow & Monitor Verification',
        growthText: 'Stage 02 Outcome',
        growthBadgeClass: 'badgeCyan',
        progressPercent: 50,
        subnote: 'Resolves asymmetric routing & TLS inspection bottlenecks',
        isFinal: false,
        rolePosition: 'right'
      },
      {
        id: 'step-3',
        stageNum: 'STAGE 03',
        nodeIcon: 'activity',
        nodeLabel: 'IRULES & GTM DNS',
        focusShort: 'GSLB & HA',
        yearsTag: 'PHASE 03',
        roleTitle: roles[2] || 'Senior F5 ADC & GSLB Specialist',
        outcomeTitle: 'iRules Scripting, HA Sync & Global DNS',
        responsibilities:
          'Write traffic-routing TCL iRules, deploy Active/Standby device sync groups, and orchestrate multi-DC F5 GTM/DNS Wide-IP failover.',
        skills: ['TCL iRules', 'Active/Standby HA', 'F5 DNS / GSLB', 'Traffic Groups'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Senior ADC Specialist • Application Delivery Consultant',
        nextCertification: 'Datacenter DR Simulation Drills',
        growthText: 'Stage 03 Outcome',
        growthBadgeClass: 'badgePurple',
        progressPercent: 75,
        subnote: 'High-demand skillset across banking, telecom & SaaS datacenters',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-4',
        stageNum: 'STAGE 04',
        nodeIcon: 'award',
        nodeLabel: 'ADC ARCHITECT',
        focusShort: 'LTM/DNS Pro',
        yearsTag: 'CAREER MILESTONE',
        roleTitle: roles[3] || 'Enterprise Application Delivery Architect',
        outcomeTitle: `${ctx.examAlignment} Readiness`,
        responsibilities:
          'Architect resilient global application delivery fabrics, TLS migration blueprints, and pass rigorous enterprise ADC technical interviews.',
        skills: ['Global Load Balancing', 'Zero-Downtime VIP Upgrades', 'Security Hardening', 'Mock Interviews'],
        hiringRoles: roles.join(' • ') || 'F5 LTM Specialist • Enterprise ADC Architect',
        nextCertification: 'Book Free F5 Lab Demo & Career Guidance',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Available across ${ctx.scopeLabel}`,
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

  if (kind === 'net-automation') {
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'layers',
        nodeLabel: 'PYTHON & GIT',
        focusShort: 'CLI to Code',
        yearsTag: 'PHASE 01',
        roleTitle: roles[0] || 'Junior Network Automation Engineer',
        outcomeTitle: 'Python Foundations, JSON & Git Control',
        responsibilities:
          'Master Python variables, functions, dictionaries, JSON/YAML serialization, Git version control, and Linux environments tailored to NetOps.',
        skills: ['Python Basics', 'JSON & YAML', 'Git Workflows', 'Linux CLI'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'NetOps Automation Trainee • DevNet Associate',
        nextCertification: `Aligned to ${ctx.examAlignment}`,
        growthText: 'Stage 01 Outcome',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: 'Designed for network engineers starting without prior coding background',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'activity',
        nodeLabel: 'REST & NETMIKO',
        focusShort: 'API Clients',
        yearsTag: 'PHASE 02',
        roleTitle: roles[1] || 'Programmability & API Engineer',
        outcomeTitle: 'REST APIs, Netmiko & Model-Driven Telemetry',
        responsibilities:
          'Automate SSH CLI changes via Netmiko/NAPALM, query Cisco REST/RESTCONF/NETCONF endpoints using Postman/Python, and parse YANG models.',
        skills: ['Netmiko & SSH', 'REST APIs & Auth', 'NETCONF / RESTCONF', 'Postman'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'Network Programmability Engineer • Cisco DevNet Eng',
        nextCertification: 'Multi-Device Lab Automation Verification',
        growthText: 'Stage 02 Outcome',
        growthBadgeClass: 'badgeCyan',
        progressPercent: 50,
        subnote: 'Eliminates manual repetitive CLI rollouts across branch fleets',
        isFinal: false,
        rolePosition: 'right'
      },
      {
        id: 'step-3',
        stageNum: 'STAGE 03',
        nodeIcon: 'server',
        nodeLabel: 'ANSIBLE & IAC',
        focusShort: 'Playbooks',
        yearsTag: 'PHASE 03',
        roleTitle: roles[2] || 'NetDevOps / Infrastructure Automation Engineer',
        outcomeTitle: 'Ansible Playbooks, Jinja2 & CI/CD',
        responsibilities:
          'Build idempotent Ansible playbooks, dynamic Jinja2 config templates, Docker test sandboxes, and automated validation pipelines.',
        skills: ['Ansible Playbooks', 'Jinja2 Templates', 'Docker Basics', 'Config Compliance'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'NetDevOps Engineer • Ansible Network Specialist',
        nextCertification: 'Enterprise Automation Capstone Builds',
        growthText: 'Stage 03 Outcome',
        growthBadgeClass: 'badgePurple',
        progressPercent: 75,
        subnote: 'Bridges classic routing/switching directly with DevOps tooling',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-4',
        stageNum: 'STAGE 04',
        nodeIcon: 'award',
        nodeLabel: 'NETDEVOPS',
        focusShort: 'Automated Scale',
        yearsTag: 'CAREER LAUNCH',
        roleTitle: roles[3] || `${ctx.courseShortName} Engineer`,
        outcomeTitle: `${ctx.examAlignment} Readiness`,
        responsibilities:
          'Deliver end-to-end automated network provisioning portfolios, pass code walkthrough mock interviews, and build hybrid NetDevOps readiness.',
        skills: ['End-to-End NetDevOps', 'API Security', 'Portfolio Git Repo', 'Mock Interviews'],
        hiringRoles: roles.join(' • ') || 'Network Automation Engineer • NetDevOps Specialist',
        nextCertification: 'Book Free NetDevOps Demo & Career Session',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Available across ${ctx.scopeLabel}`,
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

  if (kind === 'job-guarantee') {
    const isCyberJG = ctx.slug.includes('cyber');
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'clock',
        nodeLabel: 'MONTHS 1–2',
        focusShort: 'Core Networking',
        yearsTag: 'FOUNDATION TRACK',
        roleTitle: roles[0] || (isCyberJG ? 'IT Security & NOC Trainee' : 'Junior Network Associate'),
        outcomeTitle: 'IP Addressing, Switching & Core CLI Mastery',
        responsibilities:
          'Build rock-solid TCP/IP, subnetting, VLAN, Spanning Tree, OSPF, NAT, ACLs, and device troubleshooting fluency across daily 6-hr classes & labs.',
        skills: ['Cisco IOS CLI', 'IPv4 & IPv6', 'OSPF & Switching', isCyberJG ? 'Linux Essentials' : 'NAT & ACLs'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'NOC Associate • Infrastructure Trainee',
        nextCertification: 'Milestone 1 Practical Evaluation',
        growthText: 'Foundation Track',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: '6 hrs/day guided classes, labs, and structured practice drills',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'server',
        nodeLabel: 'MONTHS 3–5',
        focusShort: 'Enterprise Core',
        yearsTag: 'ADVANCED ROUTING',
        roleTitle: roles[1] || (isCyberJG ? 'Network Security Associate' : 'Enterprise Network Engineer'),
        outcomeTitle: 'CCNP Routing, BGP, MPLS & WAN Resilience',
        responsibilities:
          'Deploy enterprise OSPF/EIGRP redistribution, BGP policies, MPLS L3VPNs, VRF, SD-WAN basics, and multi-site HA redundancy.',
        skills: ['ENCOR & ENARSI', 'BGP & MPLS', 'Layer 2/3 Redundancy', 'IPsec VPNs'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'Network Engineer • Operations Specialist',
        nextCertification: 'Milestone 2 Routing Lab Check',
        growthText: 'Enterprise Track',
        growthBadgeClass: 'badgeCyan',
        progressPercent: 50,
        subnote: 'Full multi-vendor hardware & lab workbook verification',
        isFinal: false,
        rolePosition: 'right'
      },
      {
        id: 'step-3',
        stageNum: 'STAGE 03',
        nodeIcon: 'shield',
        nodeLabel: 'MONTHS 6–8',
        focusShort: 'Multi-Vendor Sec',
        yearsTag: 'FIREWALL & DEFENSE',
        roleTitle: roles[2] || (isCyberJG ? 'Cyber Security & SOC Engineer' : 'Multi-Vendor Security Engineer'),
        outcomeTitle: isCyberJG
          ? 'NGFWs + CyberOps SOC + Ethical Hacking'
          : 'Palo Alto, Check Point, FortiGate & Cisco Firewalls',
        responsibilities: isCyberJG
          ? 'Configure Palo Alto, Check Point & FortiGate clusters alongside CyberOps SOC packet forensics and Ethical Hacking VAPT workflows.'
          : 'Configure Palo Alto PAN-OS, Check Point Quantum, FortiGate FortiOS & Cisco ASA HA clusters, Threat Prevention & VPNs.',
        skills: isCyberJG
          ? ['Palo Alto & Check Point', 'FortiGate NGFW', 'Cisco CyberOps SOC', 'Ethical Hacking VAPT']
          : ['Palo Alto PCNSE', 'Check Point CCSA/E', 'FortiGate NSE', 'Cisco ASA & VPNs'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Security Engineer • NGFW Specialist',
        nextCertification: 'Milestone 3 Capstone Audit',
        growthText: 'Specialization Track',
        growthBadgeClass: 'badgePurple',
        progressPercent: 75,
        subnote: 'Real enterprise defense topologies across multiple vendor platforms',
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-4',
        stageNum: 'STAGE 04',
        nodeIcon: 'award',
        nodeLabel: 'MONTHS 8–10',
        focusShort: 'Job Placement',
        yearsTag: 'PLACEMENT READINESS',
        roleTitle: roles[3] || (isCyberJG ? 'Job-Ready Cyber Security Engineer' : 'Job-Ready Network & Security Engineer'),
        outcomeTitle: 'Technical Drills, CV Sculpting & Placement Drives',
        responsibilities:
          'Complete 1-on-1 technical & HR mock interviews led by 15+ yr hiring mentors, project defense reviews, and corporate placement drives (subject to eligibility terms).',
        skills: ['Technical Mock Drills', 'HR Grooming', 'Engineering CV Review', 'Placement Drives'],
        hiringRoles: roles.join(' • ') || 'Network Engineer • Security Engineer • TAC Engineer',
        nextCertification: 'Review Batch Schedule & Eligibility Terms',
        growthText: 'Placement Readiness',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: 'Written placement terms & attendance/exam benchmarks shared upfront',
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

  // CCNA / CCNP / CCIE default Enterprise Networking
  return [
    {
      id: 'step-1',
      stageNum: 'STAGE 01',
      nodeIcon: 'clock',
      nodeLabel: 'FOUNDATIONS',
      focusShort: 'Core CLI & IP',
      yearsTag: 'PHASE 01',
      roleTitle: roles[0] || 'Network Support / NOC Associate',
      outcomeTitle: 'CLI, Subnetting & Switching Control',
      responsibilities:
        'Master Cisco IOS CLI operations, dual-stack IPv4/IPv6 subnetting, VLAN trunks, Rapid PVST+, and systematic Layer 1–3 diagnostics.',
      skills: ['Cisco IOS CLI', 'IPv4 & IPv6', 'VLAN & Trunking', 'Spanning Tree'],
      hiringRoles: roles.slice(0, 2).join(' • ') || 'NOC Engineer • Network Support',
      nextCertification: `Current Track: ${ctx.courseShortName}`,
      growthText: 'Stage 01 Outcome',
      growthBadgeClass: 'badgeBlue',
      progressPercent: 25,
      subnote: `Hands-on CLI execution on verified ${ctx.courseShortName} topologies`,
      isFinal: false,
      rolePosition: 'left'
    },
    {
      id: 'step-2',
      stageNum: 'STAGE 02',
      nodeIcon: 'activity',
      nodeLabel: 'DYNAMIC ROUTING',
      focusShort: 'OSPF & EIGRP',
      yearsTag: 'PHASE 02',
      roleTitle: roles[1] || 'Network Operations Engineer',
      outcomeTitle: 'Dynamic Routing & Enterprise Services',
      responsibilities:
        'Deploy OSPFv2/v3, EIGRP, HSRP gateway redundancy, NAT/PAT, DHCP Relay, ACLs, and secure remote SSH/AAA device hardening.',
      skills: ['Multi-Area OSPF', 'HSRP & VRRP', 'NAT / PAT', 'ACL & Port Security'],
      hiringRoles: roles.slice(1, 3).join(' • ') || 'Network Engineer • Operations Specialist',
      nextCertification: `Exam Alignment: ${ctx.examAlignment}`,
      growthText: 'Stage 02 Outcome',
      growthBadgeClass: 'badgeCyan',
      progressPercent: 50,
      subnote: 'Verified packet-level routing and security verification',
      isFinal: false,
      rolePosition: 'right'
    },
    {
      id: 'step-3',
      stageNum: 'STAGE 03',
      nodeIcon: 'star',
      nodeLabel: 'WAN & OVERLAYS',
      focusShort: 'BGP & Controllers',
      yearsTag: 'PHASE 03',
      roleTitle: roles[2] || 'Enterprise Network Specialist',
      outcomeTitle: 'WAN Resilience & Controller Fabrics',
      responsibilities:
        'Configure multi-site WAN routing, BGP path attributes, controller-led SD-WAN / Catalyst Center overlays, REST APIs, and Python automation fundamentals.',
      skills: ['BGP Policy Control', 'SD-WAN & DNA', 'REST APIs & JSON', 'Python Basics'],
      hiringRoles: roles.slice(2, 4).join(' • ') || 'Senior Network Engineer • Implementation Lead',
      nextCertification: 'Mock Lab & Interview Drills',
      growthText: 'Stage 03 Outcome',
      growthBadgeClass: 'badgePurple',
      progressPercent: 75,
      subnote: 'Aligned with modern enterprise & MSP core roles',
      isFinal: false,
      rolePosition: 'left'
    },
    {
      id: 'step-4',
      stageNum: 'STAGE 04',
      nodeIcon: 'award',
      nodeLabel: 'EXAM READY',
      focusShort: 'Target Track',
      yearsTag: 'CAREER LAUNCH',
      roleTitle: roles[3] || `${ctx.courseShortName} Certified Engineer`,
      outcomeTitle: `${ctx.examAlignment} Readiness`,
      responsibilities:
        'Complete guided workbook topologies, timed troubleshooting drills, resume reviews, and technical mock interviews tailored to core networking teams.',
      skills: ['Full Lab Troubleshooting', 'Exam Simulation', 'Resume Engineering', 'Mock Interviews'],
      hiringRoles: roles.join(' • ') || 'Network Architect • Senior Infrastructure Specialist',
      nextCertification: 'Book Free Counseling & Demo',
      growthText: 'Certification Milestone',
      growthBadgeClass: 'badgeOrange',
      progressPercent: 100,
      subnote: `Available across ${ctx.scopeLabel}`,
      isFinal: true,
      rolePosition: 'right'
    }
  ];
}
