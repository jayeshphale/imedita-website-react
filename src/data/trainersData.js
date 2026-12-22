/**
 * Verified Elite Mentors & Instructors Dataset (11 Instructors)
 * Certified CCIE Network Architects & Corporate Specialists
 * Strictly Zero Emojis | 100% SVG Vector Icons
 */

export const trainersData = [
  {
    id: 'saurabh-yadav',
    name: 'Saurabh Yadav',
    roleTitle: 'Triple CCIE Network Architect & Senior Mentor',
    categoryLabel: 'Enterprise Core & Security',
    credentials: 'Triple CCIE # 46962 (EI, Security, SP)',
    experience: '15+ Years',
    specialization: 'Cisco SD-WAN, Check Point & Enterprise Infrastructure',
    bio: 'A Triple CCIE with over 15 years of experience, Saurabh specializes in Cisco, Checkpoint, SD-WAN, and more, having deployed complex enterprise networks for global clients.',
    extendedBio:
      'Holding Triple CCIE certification (#46962) across Enterprise Infrastructure, Security, and Service Provider tracks, Saurabh Yadav brings over 15 years of live enterprise backbone and carrier deployment experience into the I-Medita datacenter classroom. His mentoring translates large-scale SD-WAN controller architectures and multi-site enterprise topologies into step-by-step hardware lab walkthroughs.',
    certBadges: [
      { code: 'CCIE #46962', detail: 'Enterprise Infrastructure (EI)' },
      { code: 'CCIE Security', detail: 'Network & Perimeter Security' },
      { code: 'CCIE SP', detail: 'Service Provider Core' },
      { code: 'Check Point & SD-WAN', detail: 'Enterprise WAN Fabric' }
    ],
    focusDomains: [
      {
        title: 'Cisco SD-WAN & Overlay Fabrics',
        summary: 'Controller orchestration, policy-based WAN routing, and multi-branch enterprise deployment.'
      },
      {
        title: 'Enterprise & Service Provider Routing',
        summary: 'High-scale BGP, MPLS carrier topologies, OSPF convergence, and redundant core design.'
      },
      {
        title: 'Check Point & Perimeter Security',
        summary: 'Enterprise gateway policies, site-to-site VPN tunnels, and defense-in-depth topologies.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/saurabh-yadav-triple-ccie-46962/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071401/Saurabh-Yadav-imedita.svg',
    isTripleCCIE: true
  },
  {
    id: 'praveen-mishra',
    name: 'Praveen Mishra',
    roleTitle: 'Triple CCIE Data Center & DevNet Architect',
    categoryLabel: 'Data Center, Security & Automation',
    credentials: 'Triple CCIE # 43614 (DC, Sec, DevNet)',
    experience: '12+ Years',
    specialization: 'Data Center, Cisco DevNet & Network Security',
    bio: 'A Triple CCIE with expertise in network and security infrastructure optimization, Praveen brings over 12+ years of experience and a slew of certifications including CCIE Security and Data Center.',
    extendedBio:
      'Certified as a Triple CCIE (#43614) spanning Data Center, Security, and Cisco DevNet, Praveen Mishra has spent more than 12 years optimizing enterprise datacenter switching, security infrastructure, and API-driven network programmability. Students learn directly how modern Nexus fabrics and automated NetDevOps workflows come together on production racks.',
    certBadges: [
      { code: 'CCIE #43614', detail: 'Data Center (DC)' },
      { code: 'CCIE Security', detail: 'Infrastructure Optimization' },
      { code: 'CCIE DevNet', detail: 'Network Programmability & APIs' },
      { code: '12+ Years Exp', detail: 'Data Center & Security Specialist' }
    ],
    focusDomains: [
      {
        title: 'Cisco Data Center Architectures',
        summary: 'High-availability switching fabrics, Nexus datacenter infrastructure, and core resilience.'
      },
      {
        title: 'Cisco DevNet & Programmability',
        summary: 'REST APIs, Python automation workflows, and infrastructure-as-code integration.'
      },
      {
        title: 'Security Infrastructure Optimization',
        summary: 'Hardening enterprise traffic paths, segmentation, and throughput tuning.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/praveen-kumar-triple-ccie-43614-devnet/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/03/10071323/Praveen-Kumar-imedita-300x300-1.webp',
    isTripleCCIE: true
  },
  {
    id: 'baldev-singh',
    name: 'Baldev Singh',
    roleTitle: 'CCIE Security & Multi-Vendor Firewall Architect',
    categoryLabel: 'Cyber & Network Security',
    credentials: 'CCIE Sec # 37094, PCNSE, CCSE, MCSE',
    experience: '15+ Years',
    specialization: 'Network Security, Palo Alto, Check Point & Microsoft',
    bio: 'With over 15 years of experience and a wealth of certifications including CCIE Sec, PCNSE, and more, Baldev brings deep expertise in network security to our team.',
    extendedBio:
      'With over 15 years of hands-on network security engineering and CCIE Security (#37094) along with Palo Alto PCNSE, Check Point CCSE, and Microsoft MCSE credentials, Baldev Singh leads multi-vendor firewall and perimeter defense instruction. His sessions center on live firewall rulebases, high-availability clusters, and practical threat mitigation.',
    certBadges: [
      { code: 'CCIE Sec #37094', detail: 'Cisco Certified Internetwork Expert Security' },
      { code: 'PCNSE', detail: 'Palo Alto Networks Certified Security Engineer' },
      { code: 'CCSE', detail: 'Check Point Certified Security Expert' },
      { code: 'MCSE', detail: 'Microsoft Certified Solutions Expert' }
    ],
    focusDomains: [
      {
        title: 'Palo Alto Next-Gen Firewalls',
        summary: 'App-ID, threat prevention profiles, Panorama policy workflows, and enterprise perimeter defense.'
      },
      {
        title: 'Check Point Security Administration',
        summary: 'Multi-gateway policy enforcement, NAT architecture, and high-availability failover clusters.'
      },
      {
        title: 'Cisco & Microsoft Infrastructure Security',
        summary: 'Identity-aware access control, VPN concentrators, and hybrid enterprise directory integration.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/baldev-singh-ccie-security-37094/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/01/10071335/Baldev-Singh-imedita-3-1.svg',
    isTripleCCIE: false
  },
  {
    id: 'sudhanshu-bhat',
    name: 'Sudhanshu Bhat',
    roleTitle: 'CCIE Networking, Cloud & Offensive Security Mentor',
    categoryLabel: 'Cloud, Security & Core Networking',
    credentials: 'CCIE # 41212, AWS, PCNSE, CEH, CEI',
    experience: '12+ Years',
    specialization: 'Cloud Networking, AWS, Palo Alto & Ethical Hacking',
    bio: 'With certifications including CCIE, AWS, and PCNSE, Sudhanshu brings over 12 years of experience in cloud and network technologies to the table.',
    extendedBio:
      'Combining CCIE (#41212) enterprise networking depth with AWS cloud credentials, Palo Alto PCNSE, and Certified Ethical Hacker / Instructor (CEH, CEI) certifications, Sudhanshu Bhat bridges on-premise datacenter networking with cloud infrastructure and ethical hacking across 12+ years of practical industry training.',
    certBadges: [
      { code: 'CCIE #41212', detail: 'Cisco Certified Internetwork Expert' },
      { code: 'AWS & PCNSE', detail: 'Cloud Networking & Palo Alto Security' },
      { code: 'CEH & CEI', detail: 'Certified Ethical Hacker & Instructor' },
      { code: '12+ Years Exp', detail: 'Cloud & Network Technologies' }
    ],
    focusDomains: [
      {
        title: 'Cloud Networking & AWS Infrastructure',
        summary: 'Hybrid VPC connectivity, secure routing between enterprise racks and AWS environments.'
      },
      {
        title: 'Palo Alto & Next-Gen Defense',
        summary: 'Inspection policies, IPS signatures, and secure perimeter segmentation.'
      },
      {
        title: 'Ethical Hacking & Vulnerability Assessment',
        summary: 'Practical reconnaissance, network auditing, and defensive hardening methodologies.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/sudhanshu-bhat-cisco-ccie-41212/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071359/Sudhanshu-Bhat-imedita.svg',
    isTripleCCIE: false
  },
  {
    id: 'surendra-singh',
    name: 'Surendra Singh',
    roleTitle: 'CCIE Enterprise Infrastructure & SD-WAN Lead',
    categoryLabel: 'Enterprise Infrastructure',
    credentials: 'CCIE EI # 60346, SD-WAN, ENCOR',
    experience: '10+ Years',
    specialization: 'Enterprise Infrastructure & SD-WAN Architectures',
    bio: 'With over 12 years of experience and certifications such as CCNP and CCIE EI, Surendra specializes in SDWAN and enterprise networking solutions.',
    extendedBio:
      'A CCIE Enterprise Infrastructure (#60346) architect holding SD-WAN and ENCOR certifications, Surendra Singh guides engineers through complex BGP route-maps, multi-homed WANs, and Cisco SD-WAN controller orchestrations on dedicated physical Cisco routers and switches.',
    certBadges: [
      { code: 'CCIE EI #60346', detail: 'Enterprise Infrastructure' },
      { code: 'Cisco SD-WAN', detail: 'Software-Defined WAN Architecture' },
      { code: 'CCNP ENCOR', detail: 'Enterprise Network Core Technologies' },
      { code: '10+ Years Exp', detail: 'Routing, Switching & WAN Engineering' }
    ],
    focusDomains: [
      {
        title: 'Enterprise Routing & ENCOR Core',
        summary: 'Complex BGP path manipulation, multi-area OSPF, EIGRP, and dual-stack IPv4/IPv6 design.'
      },
      {
        title: 'Cisco SD-WAN Controller Orchestration',
        summary: 'Control-plane bring-up, OMP routing policies, and resilient branch connectivity.'
      },
      {
        title: 'Multi-Homed WAN Troubleshooting',
        summary: 'CLI packet-flow tracing and live hardware failover verification.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/surendra-singh-ccie-ei-60346/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071358/surendra-singh-imedita.svg',
    isTripleCCIE: false
  },
  {
    id: 'shubham-singh',
    name: 'Shubham Singh',
    roleTitle: 'CCIE Security & Firewall Cluster Specialist',
    categoryLabel: 'Cyber & Network Security',
    credentials: 'CCIE Sec # 58858, CCSE, CCMSE, PCNSE',
    experience: '10+ Years',
    specialization: 'Firewall Architecture, Check Point & Palo Alto',
    bio: 'With certifications including CCIE, CCSE, and CEH, Shubham is a seasoned expert in IT networking and security with over a decade of hands-on experience.',
    extendedBio:
      'Holding CCIE Security (#58858) alongside Check Point CCSE, CCMSE, and Palo Alto PCNSE credentials, Shubham Singh brings over a decade of practical IT security experience—training learners on high-availability firewall clusters, site-to-site VPN topologies, and active-passive failover diagnostics.',
    certBadges: [
      { code: 'CCIE Sec #58858', detail: 'Cisco Certified Internetwork Expert Security' },
      { code: 'CCSE & CCMSE', detail: 'Check Point Security & Multi-Domain Expert' },
      { code: 'PCNSE', detail: 'Palo Alto Certified Network Security Engineer' },
      { code: '10+ Years Exp', detail: 'Firewall & Security Engineering' }
    ],
    focusDomains: [
      {
        title: 'High-Availability Firewall Clusters',
        summary: 'Active-passive synchronization, stateful failover validation, and enterprise resiliency.'
      },
      {
        title: 'Check Point Multi-Domain Management',
        summary: 'Distributed gateway management, VPN communities, and policy auditing.'
      },
      {
        title: 'Next-Generation Threat Policies',
        summary: 'SSL inspection, IPS rule tuning, and Palo Alto zone segmentation.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/shubhm-singh/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071400/Shubham-Singh-imedita.svg',
    isTripleCCIE: false
  },
  {
    id: 'vikas-nichal',
    name: 'Vikas Nichal',
    roleTitle: 'Senior Routing & Switching Specialist',
    categoryLabel: 'Core Routing & Switching',
    credentials: 'CCNA, CCNP, ENARSI, ENCOR',
    experience: '08+ Years',
    specialization: 'Routing Protocols, Switching & Enterprise Core',
    bio: 'With over 8 years of experience, Vikas specializes in routing protocols, switching technologies, and network security, holding certifications such as CCNA and CCNP.',
    extendedBio:
      'Certified in CCNA, CCNP Enterprise (ENCOR & ENARSI), Vikas Nichal has mentored thousands of engineers across more than 8 years of practical Cisco training—breaking down Layer 2 VLAN trunking, Spanning Tree Protocol, OSPF, EIGRP, BGP convergence, and enterprise core troubleshooting.',
    certBadges: [
      { code: 'CCNP ENCOR', detail: 'Enterprise Network Core Technologies' },
      { code: 'CCNP ENARSI', detail: 'Advanced Routing & Services' },
      { code: 'CCNA', detail: 'Routing, Switching & Network Fundamentals' },
      { code: '08+ Years Exp', detail: 'Core Routing & Switching' }
    ],
    focusDomains: [
      {
        title: 'Layer 2 Switching Foundations',
        summary: 'VLAN architectures, 802.1Q trunking, EtherChannel, and Rapid Spanning Tree engineering.'
      },
      {
        title: 'Enterprise Routing Protocols',
        summary: 'OSPF neighbor states, EIGRP metrics, BGP peering, and route redistribution.'
      },
      {
        title: 'CLI Troubleshooting Mastery',
        summary: 'Systematic packet verification on live Catalyst switches and ISR routers.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/vikas-nichal-ccna-ccnp-encor-enarsi/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071357/Vikas-Nichal-imedita.svg',
    isTripleCCIE: false
  },
  {
    id: 'deep-lepcha',
    name: 'Deep Lepcha',
    roleTitle: 'NetDevOps, Linux & Automation Mentor',
    categoryLabel: 'Automation, Linux & Security',
    credentials: 'Ansible, CCNP, CEH, Linux Professional',
    experience: '10+ Years',
    specialization: 'Ansible Automation, NetDevOps & Linux Admin',
    bio: 'Deep brings over 10 years of experience in technology, corporate training, and consulting, with expertise in network security, automation, and Linux administration.',
    extendedBio:
      'Combining CCNP Enterprise credentials with Ansible automation, CEH, and Linux Professional expertise, Deep Lepcha has spent over 10 years delivering corporate training and consulting—empowering network engineers to adopt Python Netmiko, Ansible playbooks, REST APIs, and Linux administration.',
    certBadges: [
      { code: 'Ansible Specialist', detail: 'Playbooks & Multi-Device Automation' },
      { code: 'CCNP & CEH', detail: 'Enterprise Networking & Security Testing' },
      { code: 'Linux Professional', detail: 'System Administration & Tooling' },
      { code: '10+ Years Exp', detail: 'Training & Consulting' }
    ],
    focusDomains: [
      {
        title: 'Ansible & Python Network Automation',
        summary: 'Writing repeatable playbooks, Jinja2 templates, and Netmiko scripts for Cisco CLI devices.'
      },
      {
        title: 'Linux Systems for Network Engineers',
        summary: 'Shell scripting, SSH key management, containerized lab environments, and Git workflows.'
      },
      {
        title: 'Security & Hardened Infrastructure',
        summary: 'Auditing configurations, automating compliance checks, and securing Linux hosts.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/deep-lepcha-ccna-ccnp-ceh-ansible/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071402/Deep-Lepcha-imedita.svg',
    isTripleCCIE: false
  },
  {
    id: 'rahul-kamble',
    name: 'Rahul Kamble',
    roleTitle: 'Multi-Cloud & Cloud Security Architect',
    categoryLabel: 'Cloud Architecture & Defense',
    credentials: 'AWS, Azure, GCP, Cloud Security Specialist',
    experience: '10+ Years',
    specialization: 'Multi-Cloud Architectures, VPCs & Cloud Defense',
    bio: 'With certifications in CCNP, AWS, Azure, and GCP, Rahul brings over a decade of experience to our team, specializing in network and cloud technologies.',
    extendedBio:
      'Holding CCNP alongside AWS, Microsoft Azure, and Google Cloud Platform (GCP) certifications, Rahul Kamble brings over a decade of cloud and network architecture experience—teaching multi-cloud VPC/VNet topologies, Direct Connect/ExpressRoute hybrid links, and cloud security defense.',
    certBadges: [
      { code: 'AWS Certified', detail: 'VPC, Direct Connect & Cloud Networking' },
      { code: 'Microsoft Azure', detail: 'Virtual Networks & Hybrid Security' },
      { code: 'Google Cloud (GCP)', detail: 'Cloud Architecture & Infrastructure' },
      { code: 'CCNP', detail: 'Enterprise Network Foundations' }
    ],
    focusDomains: [
      {
        title: 'Multi-Cloud Virtual Networking',
        summary: 'Designing resilient AWS VPCs, Azure VNets, peering, and transit gateway architectures.'
      },
      {
        title: 'Hybrid Cloud Connectivity',
        summary: 'Direct Connect, ExpressRoute, and encrypted site-to-cloud IPsec VPN integrations.'
      },
      {
        title: 'Cloud Perimeter & Identity Defense',
        summary: 'Security groups, network ACLs, IAM boundaries, and multi-cloud defense workflows.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/rahul-kamble-aws-azure-gcp-cloud-security',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/03/10071323/Rahul-Kamble-300x300-1.webp',
    isTripleCCIE: false
  },
  {
    id: 'sugandh-kansal',
    name: 'Sugandh Kansal',
    roleTitle: 'Certified Cisco Systems Instructor & Systems Lead',
    categoryLabel: 'Cisco Systems & Linux/Windows',
    credentials: 'CCSI # 33871, CCNA, MCSE, RHCSA',
    experience: '15+ Years',
    specialization: 'Cisco Systems Instruction, Systems & Enterprise Routing',
    bio: 'With 15+ years in IT training and consulting, Sugandh holds top certifications like CCNA, CCSI, MCSE, and RHCSA. His expertise in networking and systems administration enables him to deliver impactful training.',
    extendedBio:
      'An authorized Certified Cisco Systems Instructor (CCSI #33871) with CCNA, Microsoft MCSE, and Red Hat RHCSA credentials, Sugandh Kansal draws on 15+ years in IT training and consulting to build rock-solid foundations across networking protocols and enterprise Windows/Linux administration.',
    certBadges: [
      { code: 'CCSI #33871', detail: 'Certified Cisco Systems Instructor' },
      { code: 'CCNA', detail: 'Cisco Certified Network Associate' },
      { code: 'MCSE', detail: 'Microsoft Certified Solutions Expert' },
      { code: 'RHCSA', detail: 'Red Hat Certified System Administrator' }
    ],
    focusDomains: [
      {
        title: 'Authorized Cisco Instruction',
        summary: 'Structured lab-driven progression from IP addressing basics to dynamic routing protocols.'
      },
      {
        title: 'Red Hat Linux Administration',
        summary: 'RHCSA server configuration, permissions, storage management, and service troubleshooting.'
      },
      {
        title: 'Windows Server & Systems Integration',
        summary: 'Enterprise domain services, DHCP/DNS, and mixed OS infrastructure operations.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/sugandh-kansalccsi-33871-ccna-mcsa-mcse-rhcsa/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/03/10071322/MicrosoftTeams-image-300x300.webp',
    isTripleCCIE: false
  },
  {
    id: 'shweta-goswami',
    name: 'Shweta Goswami',
    roleTitle: 'Master Trainer – Soft Skills, Communication & Placements',
    categoryLabel: 'Career Readiness & Corporate Grooming',
    credentials: 'Master Trainer in Soft Skills & POSH Certified',
    experience: '20+ Years',
    specialization: 'Corporate Interview Drills, Personality & Behavioral Grooming',
    bio: 'Shweta Goswami is a seasoned professional trainer with over 20+ years of experience specializing in interpersonal communication, soft skills, and behavioral training. She has groomed thousands for industry placements.',
    extendedBio:
      'With more than 20 years of dedicated corporate and career-readiness training experience as a Master Trainer in Soft Skills and POSH-certified facilitator, Shweta Goswami equips I-Medita graduates to convert technical mastery into career offers through structured HR drills, executive communication coaching, and interview confidence.',
    certBadges: [
      { code: 'Master Trainer', detail: 'Soft Skills & Executive Communication' },
      { code: 'POSH Certified', detail: 'Workplace Ethics & Corporate Standards' },
      { code: '20+ Years Exp', detail: 'Behavioral & Career Placement Coaching' }
    ],
    focusDomains: [
      {
        title: 'Corporate Interview & HR Drills',
        summary: 'Mock HR interviews, technical-to-business articulation, and salary negotiation readiness.'
      },
      {
        title: 'Interpersonal & Workplace Communication',
        summary: 'Presentation skills, client call etiquette, and structured engineering explanation.'
      },
      {
        title: 'Personality & Placement Grooming',
        summary: 'Resume storytelling, confidence building, and POSH workplace awareness.'
      }
    ],
    profileUrl: 'https://www.imedita.com/trainers/shweta-goswami-soft-skills-and-behavioral/',
    imageUrl: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/03/10071322/MicrosoftTeams-image-1-300x300.webp',
    isTripleCCIE: false
  }
];

/**
 * Resolve a URL slug/id cleanly to an authentic instructor entry.
 * Supports canonical `trainer.id` as well as legacy full imedita.com slug formats.
 */
export function findTrainerBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).trim().toLowerCase().replace(/\/+$/, '');
  const exact = trainersData.find((t) => t.id.toLowerCase() === clean);
  if (exact) return exact;

  return (
    trainersData.find((t) => {
      const extPath = (t.profileUrl || '')
        .toLowerCase()
        .replace(/^https?:\/\/[^/]+\/trainers\//, '')
        .replace(/\/+$/, '');
      return extPath === clean || clean.startsWith(t.id.toLowerCase());
    }) || null
  );
}
