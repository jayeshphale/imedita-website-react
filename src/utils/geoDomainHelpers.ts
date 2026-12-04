import { GeoFaqItem, GeoLandingPageData } from '../types/geoLanding';

export interface SplitHeadline {
  prefix: string;
  highlight: string;
  suffix: string;
}

/**
 * Splits any location-specific H1 into prefix / orange highlighted phrase (with white doodle underline) / suffix
 * matching CCNACoursePage & CourseDetailTemplate visually while preserving every exact H1 word in order.
 */
export function splitGeoHeroHeadline(h1: string): SplitHeadline {
  const clean = h1.replace(/\s+/g, ' ').trim();

  // Pattern 1: "... with [Professional / Live Online / Official / Our] <Highlight>"
  const withIdx = clean.toLowerCase().indexOf(' with ');
  if (withIdx > 8) {
    const before = clean.slice(0, withIdx + 5); // includes " with"
    const afterWords = clean.slice(withIdx + 6).trim().split(/\s+/);
    if (afterWords.length >= 2) {
      // Keep adjectives like "Professional", "Flagship", "Official", "Our" in prefix so highlight holds core course+city phrase
      if (/^(professional|flagship|official|our|live)$/i.test(afterWords[0]) && afterWords.length >= 3) {
        const moveCount = afterWords[0].toLowerCase() === 'live' && afterWords[1]?.toLowerCase() === 'online' ? 2 : 1;
        return {
          prefix: `${before} ${afterWords.slice(0, moveCount).join(' ')}`,
          highlight: afterWords.slice(moveCount).join(' '),
          suffix: ''
        };
      }
      return {
        prefix: before,
        highlight: afterWords.join(' '),
        suffix: ''
      };
    }
  }

  // Pattern 2: "... in Our <Highlight>"
  const inOurIdx = clean.toLowerCase().indexOf(' in our ');
  if (inOurIdx > 8) {
    return {
      prefix: clean.slice(0, inOurIdx + 7),
      highlight: clean.slice(inOurIdx + 8).trim(),
      suffix: ''
    };
  }

  // Pattern 3: "<Prefix> <Course Phrase> for <Audience/City>" (avoid putting trailing "for" inside orange highlight)
  const forIdx = clean.toLowerCase().indexOf(' for ');
  if (forIdx > 10) {
    const beforeWords = clean.slice(0, forIdx).trim().split(/\s+/);
    const afterFor = clean.slice(forIdx).trim(); // starts with "for ..."
    if (beforeWords.length >= 2) {
      const prefixWords = beforeWords.length >= 4 ? beforeWords.slice(0, 1) : [];
      const hlWords = beforeWords.slice(prefixWords.length);
      return {
        prefix: prefixWords.join(' '),
        highlight: hlWords.join(' '),
        suffix: afterFor
      };
    }
  }

  // Fallback: highlight key central course phrase cleanly
  const words = clean.split(/\s+/);
  if (words.length <= 3) {
    return { prefix: '', highlight: clean, suffix: '' };
  }
  const start = Math.min(2, Math.floor(words.length / 3));
  const end = Math.min(words.length, start + 3);
  return {
    prefix: words.slice(0, start).join(' '),
    highlight: words.slice(start, end).join(' '),
    suffix: words.slice(end).join(' ')
  };
}

export function truncateAtWord(text: string, maxChars = 40): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars);
  const lastSpace = slice.lastIndexOf(' ');
  return lastSpace > 12 ? slice.slice(0, lastSpace).replace(/[•+|–-]+$/g, '').trim() : slice.trim();
}

export function getGeoConciseText(text: string, maxChars = 275): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
  let out = '';
  for (const s of sentences) {
    const candidate = out ? `${out} ${s.trim()}` : s.trim();
    if (candidate.length > maxChars && out.length > 90) break;
    out = candidate;
    if (out.length >= 180) break;
  }
  return out || `${clean.slice(0, maxChars - 3).trim()}...`;
}

export function keepGeoHyphensTogether(text: string): string {
  return text
    .replace(/(\d+)-(\d+)/g, '$1\u2011$2')
    .replace(/(SAA|24|EC|v13)-(C03|7|Council|v1)/gi, '$1\u2011$2');
}

export function inferGeoFaqCategory(q: string): string {
  const s = q.toLowerCase();
  if (/fee|emi|installment|cost|price|payment/.test(s)) return 'payment';
  if (/exam|certif|pearson|voucher|ceh|312-50|saa-c03|200-301|encor|enarsi/.test(s)) return 'certificate';
  if (/batch|timing|weekend|weekday|duration|how long|long does|language|english|classroom|branch|pune|chennai|delhi|bengaluru|bangalore|hyderabad|online/.test(s)) {
    return 'time-mode';
  }
  if (/prereq|eligibility|coding|programming|beginner|fresher|background|prior|experience/.test(s)) return 'prerequisites';
  if (/job|career|placement|role|interview|salary/.test(s)) return 'placement';
  return 'training';
}

export function mapGeoFaqsForReader(faqs: GeoFaqItem[]) {
  return faqs.map((f) => {
    const category = inferGeoFaqCategory(f.question);
    const catLabels: Record<string, string> = {
      training: 'Training & Labs',
      'time-mode': 'Batch & Delivery Mode',
      prerequisites: 'Prerequisites',
      placement: 'Career & Readiness',
      payment: 'Fees & Installments',
      certificate: 'Exam & Certification'
    };
    return {
      category: catLabels[category] || 'Program FAQ',
      question: f.question,
      answer: f.answer
    };
  });
}

function getDomainKind(data: GeoLandingPageData): 'aws-cloud' | 'cyber-ceh' | 'ccnp-ccie' | 'ccna' {
  const k = data.key.toLowerCase();
  if (k.includes('aws') || k.includes('cloud')) return 'aws-cloud';
  if (k.includes('cyber') || k.includes('ceh')) return 'cyber-ceh';
  if (k.includes('ccie') || k.includes('ccnp')) return 'ccnp-ccie';
  return 'ccna';
}

export function getGeoTerminalConfig(data: GeoLandingPageData) {
  const kind = getDomainKind(data);

  if (kind === 'aws-cloud') {
    return {
      host: 'aws-cloud-lab@im-pod-01:~',
      banner1: `# ${data.courseShortName} (${data.cityName}) — Cloud Architecture Lab Verification`,
      banner2: `# Blueprint: ${data.examAlignment} • Multi-Tier VPC & High Availability`,
      prompt: 'aws-lab$',
      lines: [
        '$ aws ec2 describe-vpcs --region ap-south-1',
        '{ "VpcId": "vpc-0a9f81c2b", "CidrBlock": "10.10.0.0/16", "State": "available" }',
        '$ aws elbv2 describe-target-health --target-group-arn arn:aws:elasticloadbalancing:ap-south-1:tg/web-tier',
        '{ "TargetHealthStates": [{ "TargetHealth": { "State": "healthy" } }] }',
        '[OK] Multi-AZ VPC Subnets, NAT Gateway & Auto Scaling Health Verified.'
      ]
    };
  }

  if (kind === 'cyber-ceh') {
    return {
      host: 'sec-range@im-pod-01:~',
      banner1: `# ${data.courseShortName} (${data.cityName}) — Authorized Cyber Range Sandbox`,
      banner2: `# Blueprint: ${data.examAlignment} • Controlled Defensive Assessment`,
      prompt: 'analyst@sec-pod:~$',
      lines: [
        '$ nmap -sV -Pn --top-ports 20 10.20.50.15',
        'PORT    STATE SERVICE  VERSION',
        '22/tcp  open  ssh      OpenSSH 8.9p1 Ubuntu',
        '443/tcp open  ssl/http nginx 1.24.0 (TLS 1.3 Verified)',
        '[OK] Authorized reconnaissance & service hardening verification completed.'
      ]
    };
  }

  if (kind === 'ccnp-ccie') {
    return {
      host: 'enterprise-core@im-pod-01:~',
      banner1: `# ${data.courseShortName} (${data.cityName}) — Enterprise Rack & SD-WAN Pod`,
      banner2: `# Blueprint: ${data.examAlignment} • ${data.totalHoursLabel}`,
      prompt: 'CORE-RTR-01#',
      lines: [
        'CORE-RTR-01# show ip bgp vpnv4 all summary',
        'Neighbor        V    AS MsgRcvd MsgSent   TblVer  Up/Down  State/PfxRcd',
        '10.255.0.2      4 65100    1420    1418       42 06:42:19        28',
        'CORE-RTR-01# show sdwan control connections',
        '[OK] MPLS L3VPN BGP peering & SD-WAN control plane verified.'
      ]
    };
  }

  return {
    host: 'cisco-ios-cli@im-pod-01:~',
    banner1: `# ${data.courseShortName} (${data.cityName}) — Cisco Hardware & Remote Rack Pod`,
    banner2: `# Blueprint: ${data.examAlignment} • ${data.totalHoursLabel}`,
    prompt: 'CCNA-Core#',
    lines: [
      'CCNA-Core# show ip ospf neighbor',
      'Neighbor ID     Pri   State           Dead Time   Address         Interface',
      '2.2.2.2           1   FULL/DR         00:00:34    10.10.10.2      GigabitEthernet0/1',
      'CCNA-Core# show vlan brief',
      '[OK] Inter-VLAN trunking and OSPF routing adjacency verified.'
    ]
  };
}

export function getGeoComparisonConfig(data: GeoLandingPageData) {
  const kind = getDomainKind(data);
  const deliveryShort = data.hasLocalClassroom ? 'Baner, Pune Campus & Live Online' : `Live Online for ${data.cityName}`;

  if (kind === 'aws-cloud') {
    return {
      instituteTitle: `Cloud & AWS Institutes in ${data.cityName}`,
      authorizedBadgeText: 'Live AWS Architecture Labs',
      topRatedText: '4.9/5 Rated Cloud & Networking Academy',
      scoreVerdictText: '100% Architecture-Driven Cloud Training',
      footerNoteText: `Master ${data.courseShortName} (${data.examAlignment}) through real VPC, IAM, EC2, S3 & Load Balancer architectures with mentor support (${deliveryShort}).`,
      rows: [
        {
          id: 'trainer-level',
          category: 'faculty',
          feature: 'Instructor Cloud & Networking Depth',
          icon: 'faculty',
          imedita: 'Multi-Cloud & CCIE Mentors',
          imeditaDetail: 'Architects holding AWS, Azure, GCP & CCIE/CCNP networking mastery',
          other: 'Slide-Only Trainers',
          otherDetail: 'Surface-level console demos without VPC routing or IAM troubleshooting depth'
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
          imedita: '60+ Practical Cloud Workflows',
          imeditaDetail: 'EC2 Auto Scaling, ELB, VPC, NAT Gateway, S3, RDS, CloudWatch & IaC/Lambda labs',
          other: 'Basic Sandbox Clips',
          otherDetail: 'Only isolated single-instance launches without multi-tier high availability'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'Certification & Industry Alignment',
          icon: 'curriculum',
          imedita: data.examAlignment,
          imeditaDetail: 'Complete domain mapping across security, resilience, high performance & cost optimization',
          other: 'Outdated Exam Slides',
          otherDetail: 'Old blueprints missing modern cloud security and governance workflows'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Networking + Cloud Integration',
          icon: 'terminal',
          imedita: 'Strong Underlay Networking Focus',
          imeditaDetail: 'Deep clarity on CIDR, DNS Route 53, hybrid VPN connectivity & stateful firewalls',
          other: 'Skipped Networking Basics',
          otherDetail: 'Beginners struggle when debugging real cloud connectivity failures'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Session Recordings & Revision Portal',
          icon: 'material',
          imedita: 'LMS Video Archive & Notes',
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
          imeditaDetail: 'Production-aligned load-balanced topologies, multi-AZ RDS & S3 static/CDN delivery',
          other: 'Toy Console Demos',
          otherDetail: 'Minimal exposure to real cost/fault-tolerance tradeoffs'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Honest Batch Delivery',
          icon: 'support',
          imedita: deliveryShort,
          imeditaDetail: data.hasLocalClassroom
            ? 'In-person Baner Road Pune classroom plus live online flexibility'
            : 'Transparent live interactive online training delivered across India (campus in Pune)',
          other: 'Unclear Delivery Claims',
          otherDetail: 'Vague promises or pre-recorded playlists sold as live mentorship'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Free Orientation Before Enrolling',
          icon: 'demo',
          imedita: 'Free Live Demo Class',
          imeditaDetail: 'Inspect teaching clarity, VPC workflow & curriculum roadmap first',
          other: 'Pre-Recorded Sales Pitch',
          otherDetail: 'No opportunity to evaluate the actual instructor before paying'
        }
      ]
    };
  }

  if (kind === 'cyber-ceh') {
    return {
      instituteTitle: `Cyber Security Institutes for ${data.cityName}`,
      authorizedBadgeText: 'EC-Council ATC Standards',
      topRatedText: '4.9/5 Rated Cyber & Security Training',
      scoreVerdictText: '100% Authorized Defensive Lab Standards',
      footerNoteText: `Prepare for ${data.courseShortName} (${data.examAlignment}) inside sandboxed authorized cyber ranges under CCIE Security & CEH/CEI faculty.`,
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
          feature: 'Hands-On Practical Ratio',
          icon: 'labs',
          imedita: '~40% Authorized Range Practice',
          imeditaDetail: 'Guided OSINT, enumeration, packet analysis, OWASP web hardening & firewall defense',
          other: 'Theory-Heavy Slides',
          otherDetail: 'Slideshow definitions with minimal live incident remediation practice'
        },
        {
          id: 'curriculum',
          category: 'curriculum',
          feature: 'EC-Council CEH v13 Blueprint',
          icon: 'curriculum',
          imedita: data.examAlignment,
          imeditaDetail: 'Complete 20-module coverage aligned to EC-Council ATC standards',
          other: 'Fragmented Old Syllabi',
          otherDetail: 'Outdated versions missing cloud/IoT/OT security and AI-era defense topics'
        },
        {
          id: 'hands-on-practice',
          category: 'labs',
          feature: 'Network + Firewall Foundation',
          icon: 'terminal',
          imedita: 'Core TCP/IP + Firewall Defense',
          imeditaDetail: 'Clear mastery of ports, protocols, IDS/IPS, packet inspection & NGFW mitigation',
          other: 'Skipped Protocol Mastery',
          otherDetail: 'Students cannot interpret Wireshark captures or firewall logs accurately'
        },
        {
          id: 'study-material',
          category: 'curriculum',
          feature: 'Exam Drills & LMS Access',
          icon: 'material',
          imedita: 'CEH Practice Drills & Recordings',
          imeditaDetail: '125-MCQ / 4-hour pattern guidance plus recorded revision sessions',
          other: 'Unorganized Links Only',
          otherDetail: 'No structured CEH mock drills or revision recordings'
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
          imedita: '5-Phase Ethical Hacking Lifecycle',
          imeditaDetail: 'Reconnaissance, Scanning, Enumeration, Vulnerability Validation & Remediation Reporting',
          other: 'Isolated Command Usage',
          otherDetail: 'No structured documentation or blue-team hardening skills'
        },
        {
          id: 'doubt-support',
          category: 'placement',
          feature: 'Delivery & Mode Transparency',
          icon: 'support',
          imedita: deliveryShort,
          imeditaDetail: data.batchScheduleSummary,
          other: 'Rigid Timetables',
          otherDetail: 'Missed sessions mean falling permanently behind cohort'
        },
        {
          id: 'demo-session',
          category: 'faculty',
          feature: 'Free Counseling & Orientation',
          icon: 'demo',
          imedita: 'Live Security Demo Session',
          imeditaDetail: 'Understand CEH v13 voucher choices, syllabus scope & career pathways upfront',
          other: 'Sales-First Enrollment',
          otherDetail: 'Little clarity on exam vouchers or technical prerequisites'
        }
      ]
    };
  }

  return {
    instituteTitle: `${data.courseShortName} Institutes for ${data.cityName}`,
    authorizedBadgeText: '24×7 Cisco Hardware & Racks',
    topRatedText: '4.9/5 Rated Networking Institute',
    scoreVerdictText: '100% Verified CCIE Lab & Faculty Standards',
    footerNoteText: `Train on real hardware & remote Cisco pods for ${data.courseShortName} (${data.examAlignment}) with Triple CCIE mentors (${deliveryShort}).`,
    rows: [
      {
        id: 'trainer-level',
        category: 'faculty',
        feature: 'Faculty CCIE Pedigree',
        icon: 'faculty',
        imedita: 'Triple CCIE Certified Architects',
        imeditaDetail: 'Guided by Saurabh Yadav (#46962), Surendra Singh & veteran CCIE mentors',
        other: 'Junior / Temporary Trainers',
        otherDetail: 'Instructors without live production enterprise/ISP architecture background'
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
        imedita: data.examAlignment,
        imeditaDetail: `${data.totalHoursLabel} structured cleanly to current Cisco exam objectives`,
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
        imedita: deliveryShort,
        imeditaDetail: data.batchScheduleSummary,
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

export function getGeoCareerSteps(data: GeoLandingPageData) {
  const kind = getDomainKind(data);
  const roles = data.careerRoles;

  if (kind === 'aws-cloud') {
    return [
      {
        id: 'step-1',
        stageNum: 'STAGE 01',
        nodeIcon: 'layers',
        nodeLabel: 'FOUNDATION',
        focusShort: 'Core Skills',
        yearsTag: 'MODULES 1–3',
        roleTitle: roles[0] || 'AWS Cloud Support Associate',
        outcomeTitle: 'VPC, IAM & Compute Mastery',
        responsibilities:
          'Configure secure IAM identities, multi-tier Amazon VPC subnets, EC2 compute fleets, and Elastic Block Storage with Linux/OS fundamentals.',
        skills: ['IAM & Least Privilege', 'Amazon VPC', 'EC2 & AMIs', 'EBS & S3 Storage'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'Cloud Support Associate • Cloud Admin',
        nextCertification: `Target Track: ${data.courseShortName}`,
        growthText: 'Stage 01 Outcome',
        growthBadgeClass: 'badgeBlue',
        progressPercent: 25,
        subnote: `Grounded in ${data.courseShortName} foundational cloud workflows`,
        isFinal: false,
        rolePosition: 'left'
      },
      {
        id: 'step-2',
        stageNum: 'STAGE 02',
        nodeIcon: 'server',
        nodeLabel: 'ARCHITECTURE',
        focusShort: 'HA & Scaling',
        yearsTag: 'HIGH AVAILABILITY',
        roleTitle: roles[1] || 'Cloud Operations & Systems Engineer',
        outcomeTitle: 'Load Balanced & Auto-Scaled Tiers',
        responsibilities:
          'Deploy Application & Network Load Balancers, Auto Scaling policies, RDS Multi-AZ databases, NAT Gateways, and Route 53 health checks.',
        skills: ['ELB & Auto Scaling', 'RDS & DynamoDB', 'Route 53 DNS', 'CloudWatch Alerts'],
        hiringRoles: roles.slice(1, 3).join(' • ') || 'Cloud Engineer • AWS Systems Admin',
        nextCertification: `Checkpoint: ${data.examAlignment}`,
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
        focusShort: 'Cloud + IaC',
        yearsTag: 'SERVERLESS & GOVERNANCE',
        roleTitle: roles[2] || 'AWS Cloud Infrastructure Engineer',
        outcomeTitle: 'Event-Driven & Automated Cloud Stacks',
        responsibilities:
          'Implement serverless AWS Lambda functions, S3 lifecycle archiving, hybrid VPC peering, encryption posture checks, and infrastructure automation concepts.',
        skills: ['AWS Lambda', 'CloudTrail & Auditing', 'Hybrid Connectivity', 'IaC Concepts'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Cloud Infrastructure Engineer • Junior DevOps',
        nextCertification: 'Next Step: AWS SAA-C03 / Multi-Cloud Labs',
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
        focusShort: 'Solutions Architect',
        yearsTag: 'TARGET ROLE READINESS',
        roleTitle: roles[3] || 'AWS Solutions Architect (Associate)',
        outcomeTitle: 'Certified Cloud Solutions Architect',
        responsibilities:
          'Design resilient, cost-optimized enterprise cloud architectures connecting on-premises datacenters cleanly with multi-AZ public cloud deployments.',
        skills: ['Well-Architected Framework', 'Cost Optimization', 'Security Hardening', 'Multi-Region DR'],
        hiringRoles: roles.join(' • '),
        nextCertification: 'Book AWS Counseling & Roadmap Session',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Prepares learners for cloud opportunities in ${data.cityName} & nationwide`,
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
        yearsTag: 'MODULES 01–05',
        roleTitle: roles[0] || 'Junior Cyber Security / SOC Associate',
        outcomeTitle: 'Authorized Assessment & Enumeration',
        responsibilities:
          'Master ethical governance, passive/active OSINT footprinting, service discovery, Nmap enumeration, and identifying attack surfaces lawfully.',
        skills: ['Rules of Engagement', 'OSINT Footprinting', 'Service Enumeration', 'TCP/IP Analysis'],
        hiringRoles: roles.slice(0, 2).join(' • ') || 'SOC Analyst L1 • Information Security Trainee',
        nextCertification: `Aligned to ${data.examAlignment}`,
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
        yearsTag: 'MODULES 06–10',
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
        yearsTag: 'MODULES 11–18',
        roleTitle: roles[2] || 'Cyber Security Operations Engineer',
        outcomeTitle: 'OWASP Web, Firewall & Wireless Defense',
        responsibilities:
          'Evaluate OWASP Top 10 web flaws, SQL injection prevention, IDS/firewall defense principles, WPA3 wireless security, and cloud/IoT surface posture.',
        skills: ['OWASP Mitigation', 'SQLi Defense', 'Firewall Evasion Basics', 'Wireless Security'],
        hiringRoles: roles.slice(2, 4).join(' • ') || 'Junior Penetration Tester • SOC Analyst',
        nextCertification: 'CEH v13 (312-50) Practice Simulation',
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
        nodeLabel: 'CEH CERTIFIED',
        focusShort: 'v13 Ready',
        yearsTag: 'EXAM & CAREER LAUNCH',
        roleTitle: roles[3] || 'Certified Ethical Hacker (CEH v13) Professional',
        outcomeTitle: 'End-to-End Security Readiness',
        responsibilities:
          'Prepare for EC-Council CEH v13 (125 MCQs / 4 hrs), complete mock interviews, and build documented defensive assessment readiness.',
        skills: ['Cryptography Fundamentals', 'Incident Readiness', 'CEH 312-50 Mock Prep', 'Technical Interviews'],
        hiringRoles: roles.join(' • '),
        nextCertification: 'Schedule Free CEH Counseling & Demo',
        growthText: 'Certification Milestone',
        growthBadgeClass: 'badgeOrange',
        progressPercent: 100,
        subnote: `Available for learners in ${data.cityName} & pan-India online`,
        isFinal: true,
        rolePosition: 'right'
      }
    ];
  }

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
      nextCertification: `Current Track: ${data.courseShortName}`,
      growthText: 'Stage 01 Outcome',
      growthBadgeClass: 'badgeBlue',
      progressPercent: 25,
      subnote: `Hands-on CLI execution on verified ${data.courseShortName} topologies`,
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
      nextCertification: `Exam Alignment: ${data.examAlignment}`,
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
      focusShort: 'BGP & Automation',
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
      roleTitle: roles[3] || `${data.courseShortName} Certified Engineer`,
      outcomeTitle: `${data.examAlignment} Readiness`,
      responsibilities:
        'Complete guided workbook topologies, timed troubleshooting drills, resume reviews, and technical mock interviews tailored to core networking teams.',
      skills: ['Full Lab Troubleshooting', 'Exam Simulation', 'Resume Engineering', 'Mock Interviews'],
      hiringRoles: roles.join(' • '),
      nextCertification: `Book Free ${data.cityName} Counseling & Demo`,
      growthText: 'Certification Milestone',
      growthBadgeClass: 'badgeOrange',
      progressPercent: 100,
      subnote: `Available for learners in ${data.cityName}`,
      isFinal: true,
      rolePosition: 'right'
    }
  ];
}
