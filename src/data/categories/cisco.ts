import { CourseCategoryData } from '../../types/category';

export const ciscoCategory: CourseCategoryData = {
  slug: 'cisco-certifications',
  originalCategoryTitle: 'Cisco All Courses',
  displayHeading: 'Explore Professional Cisco Certification Training',
  heroEyebrow: 'Cisco All Courses',
  breadcrumbLabel: 'Cisco Certifications',
  heroDescription:
    'Master Cisco enterprise routing, switching, SD-WAN, SD-Access, network security, VPNs, ISE, and DevNet automation with hands-on real hardware rack training.',
  introNote:
    'Note: Two legacy Cisco category archive items (Cisco ASA Firewall Training and Cisco CCNP Routing 300-410 ENARSI Training) return 404 on the original portal and do not expose standalone pages; ENARSI routing is included in CCNP Enterprise Training, and direct enquiry support is provided on both listings below.',
  heroImage: '/assets/courses/ccna-200-301.svg',
  heroImageAlt: 'Cisco Certification Training Architecture Blueprint',
  sourceUrl: 'https://www.imedita.com/course-category/cisco-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/cisco-certifications/',
  metaTitle: 'Cisco All Courses | CCNA, CCNP, CCIE & Security Certifications | I-Medita',
  metaDescription:
    'Browse all 11 official Cisco certification training programs at I-Medita including CCNA 200-301, CCNP Enterprise, CCIE Enterprise Infrastructure, CCIE Security, SD-WAN, ISE, SDA, and SVPN.',
  enableDiscoveryControls: true,
  listings: [
    {
      originalTitle: 'Cisco CCNA Certification Training',
      courseSlug: 'ccna-training',
      filterTag: 'Associate & Core',
      originalSourceUrl: 'https://www.imedita.com/courses/ccna-training/'
    },
    {
      originalTitle: 'Cisco Devnet Associate Certification Training',
      courseSlug: 'cisco-devnet-associate-training',
      filterTag: 'Automation',
      originalSourceUrl: 'https://www.imedita.com/courses/cisco-devnet-associate-training/'
    },
    {
      originalTitle: 'Cisco CCNP Enterprise Certification Training',
      courseSlug: 'ccnp-training',
      filterTag: 'Enterprise Routing',
      originalSourceUrl: 'https://www.imedita.com/courses/ccnp-training/'
    },
    {
      originalTitle: 'Cisco SD-WAN Solutions (ENSDWI) Training',
      courseSlug: 'sd-wan-training',
      filterTag: 'Enterprise Routing',
      originalSourceUrl: 'https://www.imedita.com/courses/sd-wan-training/'
    },
    {
      originalTitle: 'CCIE Enterprise Infrastructure Certification Training',
      courseSlug: 'ccie-training',
      filterTag: 'Expert CCIE',
      originalSourceUrl: 'https://www.imedita.com/courses/ccie-training/'
    },
    {
      originalTitle: 'CCIE Security Certification Training',
      courseSlug: 'ccie-security-training',
      filterTag: 'Expert CCIE',
      originalSourceUrl: 'https://www.imedita.com/courses/ccie-security-training/'
    },
    {
      originalTitle: 'Cisco Identity Services Engine (ISE) Training',
      courseSlug: 'cisco-ise-training',
      filterTag: 'Security & VPN',
      originalSourceUrl: 'https://www.imedita.com/courses/cisco-ise-training/'
    },
    {
      originalTitle: 'Cisco SDA Training (SD Access) Training',
      courseSlug: 'cisco-sda-training',
      filterTag: 'Enterprise Routing',
      originalSourceUrl: 'https://www.imedita.com/courses/cisco-sda-training/'
    },
    {
      originalTitle: 'Cisco VPN Training - VPN Course - SVPN',
      courseSlug: 'vpn-training',
      filterTag: 'Security & VPN',
      originalSourceUrl: 'https://www.imedita.com/courses/vpn-training/'
    },
    {
      originalTitle: 'Cisco ASA Firewall Training - Cisco Firewall Training',
      filterTag: 'Security & VPN',
      sourceUnavailable404: true,
      originalSourceUrl: 'https://www.imedita.com/courses/cisco-asa-firewall-training',
      fallbackBadge: 'Cisco Security',
      fallbackImage: '/assets/courses/cisco-asa.svg',
      fallbackDuration: 'Instructor-Led',
      fallbackDescription:
        'Perimeter firewall policy control, NAT/PAT translation, Access Control Lists, HA failover, and site-to-site/remote VPN labs on Cisco ASA appliances.'
    },
    {
      originalTitle: 'Cisco CCNP Routing (300-410 ENARSI) Training',
      filterTag: 'Enterprise Routing',
      sourceUnavailable404: true,
      companionSlug: 'ccnp-training',
      companionLabel: 'View CCNP Enterprise',
      originalSourceUrl: 'https://www.imedita.com/courses/ccnp-routing-enarsi-training',
      fallbackBadge: 'Cisco Networking',
      fallbackImage: '/assets/courses/ccnp-enterprise.svg',
      fallbackDuration: 'Covered in CCNP ENCOR + ENARSI',
      fallbackDescription:
        'Advanced Enterprise Layer 3 routing, BGP route maps, OSPF/EIGRP troubleshooting, VRF, MPLS Layer 3 VPNs, DMVPN, and IPv6 implementation.'
    }
  ],
  recommendationGroups: [
    {
      id: 'jg-recs',
      title: 'Popular 100% Job Guaranteed Programs',
      subtitle: 'Multi-track career programs integrating Cisco certification tracks with practical placement preparation.',
      courseSlugs: [
        'job-guaranteed-training-for-network-engineers',
        'job-guaranteed-training-for-cyber-security-engineers',
        'multi-vendor-training'
      ]
    }
  ],
  resources: [
    {
      title: 'Top CCNA Interview Questions and Answers',
      description: 'Core networking, OSI/TCP-IP, VLAN, OSPF, and ACL interview preparation guides.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Interview Guide'
    },
    {
      title: 'Top CCNP Interview Questions and Answers',
      description: 'Advanced ENCOR, ENARSI, BGP, and enterprise switching interview walkthroughs.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Interview Guide'
    },
    {
      title: 'Top Cisco SD-WAN Interview Questions',
      description: 'Controller plane (vManage, vSmart, vBond), OMP routing, and policy preparation.',
      href: 'https://www.imedita.com/blog/',
      tag: 'SD-WAN Guide'
    },
    {
      title: 'Top CCNA Resume Templates & Free Resources',
      description: 'Downloadable resume templates and exam practice question sets from I-Medita.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
