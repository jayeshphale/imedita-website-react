import { CourseCategoryData } from '../../types/category';

export const fortinetCategory: CourseCategoryData = {
  slug: 'fortinet-certifications',
  originalCategoryTitle: 'Fortinet',
  displayHeading: 'Fortinet FortiGate Firewall Training',
  heroEyebrow: 'Fortinet Certifications',
  breadcrumbLabel: 'Fortinet Certifications',
  heroDescription:
    'Hands-on training covering FortiGate Next-Generation Firewall deployment, FortiOS security policies, NAT, SSL/IPsec VPN, UTM inspection, High Availability (HA), and Fortinet NSE certification readiness.',
  heroImage: '/assets/courses/fortinet-nse.svg',
  heroImageAlt: 'Fortinet FortiGate Firewall Training at I-Medita',
  sourceUrl: 'https://www.imedita.com/course-category/fortinet-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/fortinet-certifications/',
  metaTitle: 'Fortinet Courses | FortiGate Firewall & NSE Certification Training | I-Medita',
  metaDescription:
    'Explore Fortinet FortiGate Firewall training at I-Medita covering FortiOS firewall policies, IPsec/SSL VPN, NAT, High Availability, and Fortinet NSE certification prep.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'Fortinet Fortigate Firewall Training',
      courseSlug: 'fortinet-firewall-training',
      originalSourceUrl: 'https://www.imedita.com/courses/fortinet-firewall-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'fortinet-security',
      title: 'Popular Network Security Programs',
      subtitle: 'Companion next-generation firewall and multi-vendor enterprise security courses.',
      courseSlugs: [
        'palo-alto-firewall-training',
        'checkpoint-firewall-training',
        'multi-vendor-training'
      ]
    },
    {
      id: 'fortinet-jg',
      title: 'Popular Job Guaranteed Programs',
      subtitle: 'Comprehensive multi-track programs incorporating FortiGate firewall training.',
      courseSlugs: [
        'job-guaranteed-training-for-network-engineers',
        'job-guaranteed-training-for-cyber-security-engineers'
      ]
    },
    {
      id: 'fortinet-trending',
      title: 'Popular Trending Courses',
      subtitle: 'Core routing, switching, SD-WAN, and multi-vendor cloud security tracks.',
      courseSlugs: ['ccna-training', 'ccnp-security-training', 'sd-wan-training']
    }
  ],
  resources: [
    {
      title: 'Top Fortinet Interview Questions & Answers',
      description: 'Technical Q&As on FortiGate packet flow, firewall policies, IPsec VPN, and HA failover.',
      href: '/blog/fortinet-interview-questions/',
      tag: 'Fortinet Guide'
    },
    {
      title: 'Fortinet Certification Cost & NSE Guide',
      description: 'Detailed breakdown of Fortinet NSE certification tracks and exam voucher guidance.',
      href: '/blog/fortinet-certification-cost/',
      tag: 'Certification Cost'
    },
    {
      title: 'Official Fortinet Exam Vouchers (Discounted)',
      description: 'Request discounted Pearson VUE vouchers across Fortinet NSE certification levels.',
      href: '/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/',
      tag: 'Exam Vouchers'
    }
  ]
};
