import { CourseCategoryData } from '../../types/category';

export const checkpointCategory: CourseCategoryData = {
  slug: 'checkpoint-certifications',
  originalCategoryTitle: 'Checkpoint All Courses',
  displayHeading: 'Checkpoint Firewall Certification Training',
  heroEyebrow: 'Checkpoint All Courses',
  breadcrumbLabel: 'Checkpoint Certifications',
  heroDescription:
    'Hands-on training covering Check Point Quantum Security Gateways, Gaia OS, SmartConsole R81.x administration, IPsec/SSL VPNs, NAT, and CCSA / CCSE exam preparation.',
  heroImage: '/assets/courses/checkpoint-ccse.svg',
  heroImageAlt: 'Check Point Firewall Quantum Gateway Architecture',
  sourceUrl: 'https://www.imedita.com/course-category/checkpoint-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/checkpoint-certifications/',
  metaTitle: 'Checkpoint All Courses | CCSA & CCSE Firewall Training | I-Medita',
  metaDescription:
    'Explore Check Point Firewall CCSA & CCSE certification training at I-Medita with real Quantum Gateway labs, Gaia OS, ClusterXL, and SmartConsole R81 workflows.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'Checkpoint Firewall CCSA/CCSE Training',
      courseSlug: 'checkpoint-firewall-training',
      originalSourceUrl: 'https://www.imedita.com/courses/checkpoint-firewall-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'cp-security',
      title: 'Popular Network Security Programs',
      subtitle: 'Companion next-generation firewall and multi-vendor security programs.',
      courseSlugs: ['palo-alto-firewall-training', 'fortinet-firewall-training', 'multi-vendor-training']
    },
    {
      id: 'cp-jg',
      title: 'Popular 100% Job Guaranteed Programs',
      subtitle: 'Comprehensive multi-track programs incorporating Check Point Firewall training.',
      courseSlugs: [
        'job-guaranteed-training-for-network-engineers',
        'job-guaranteed-training-for-cyber-security-engineers'
      ]
    },
    {
      id: 'cp-trending',
      title: 'Popular Trending Courses',
      subtitle: 'High-demand networking and cybersecurity certification tracks.',
      courseSlugs: ['ccna-training', 'ccnp-security-training', 'ethical-hacking-training']
    }
  ],
  resources: [
    {
      title: 'Top Palo Alto & Firewall Interview Questions',
      description: 'Firewall architecture, NAT, and site-to-site IPsec VPN interview questions.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Firewall Guide'
    },
    {
      title: 'Free Resume Templates & Exam Prep',
      description: 'Downloadable network security resume templates and practice questions.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
