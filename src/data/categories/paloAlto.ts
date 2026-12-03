import { CourseCategoryData } from '../../types/category';

export const paloAltoCategory: CourseCategoryData = {
  slug: 'palo-alto-certifications',
  originalCategoryTitle: 'Palo Alto Courses',
  displayHeading: 'Palo Alto Firewall Training',
  heroEyebrow: 'Palo Alto Courses',
  breadcrumbLabel: 'Palo Alto Certifications',
  heroDescription:
    'Next-generation firewall mastery covering PAN-OS architecture, App-ID, Content-ID, NAT, URL Filtering, SSL decryption, GlobalProtect VPN, Active/Passive HA, and PCNSA / PCNSE prep.',
  heroImage: '/assets/courses/palo-alto-pcnse.svg',
  heroImageAlt: 'Palo Alto Firewall PCNSA PCNSE Security Architecture',
  sourceUrl: 'https://www.imedita.com/course-category/palo-alto-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/palo-alto-certifications/',
  metaTitle: 'Palo Alto Courses | PCNSA & PCNSE Firewall Training | I-Medita',
  metaDescription:
    'Explore Palo Alto Firewall PCNSA/PCNSE Training at I-Medita with real PAN-OS firewall policies, App-ID, GlobalProtect VPN, Threat Prevention, and Active/Passive HA labs.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'Palo Alto Firewall PCNSA/PCNSE Training',
      courseSlug: 'palo-alto-firewall-training',
      originalSourceUrl: 'https://www.imedita.com/courses/palo-alto-firewall-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'pa-security',
      title: 'Popular Network Security Programs',
      subtitle: 'Companion next-generation firewall and multi-vendor security programs.',
      courseSlugs: ['fortinet-firewall-training', 'checkpoint-firewall-training', 'multi-vendor-training']
    },
    {
      id: 'pa-trending',
      title: 'Popular Trending Courses',
      subtitle: 'Enterprise routing, SD-WAN, and core Cisco certification paths.',
      courseSlugs: ['ccna-training', 'ccnp-security-training', 'sd-wan-training']
    }
  ],
  resources: [
    {
      title: 'Top Palo Alto Firewall Interview Questions',
      description: 'Technical scenarios on App-ID, packet flow, GlobalProtect, and HA clustering.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Palo Alto Guide'
    },
    {
      title: 'Free Resume Templates & Exam Prep',
      description: 'Firewall engineer resume formats and study guides from I-Medita.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
