import { CourseCategoryData } from '../../types/category';

export const ecCouncilCategory: CourseCategoryData = {
  slug: 'ec-council-certifications',
  originalCategoryTitle: 'EC - Council',
  displayHeading: 'EC-Council Certification Training',
  heroEyebrow: 'EC - Council',
  breadcrumbLabel: 'EC-Council Certifications',
  heroDescription:
    'Authorized EC-Council Certified Ethical Hacker (CEH v13) training with AI-assisted attack workflows, real-world penetration testing labs, and red-team methodology.',
  heroImage: '/assets/courses/ceh-ethical-hacking.svg',
  heroImageAlt: 'EC-Council CEH Ethical Hacking & Red Team Architecture',
  sourceUrl: 'https://www.imedita.com/course-category/ec-council-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/ec-council-certifications/',
  metaTitle: 'EC-Council Certifications | Certified Ethical Hacker (CEH v13) | I-Medita',
  metaDescription:
    'Prepare for EC-Council Certified Ethical Hacker (CEH v13) at I-Medita with 20 practical ethical hacking modules, penetration testing labs, and official EC-Council curriculum.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'Certified Ethical Hacker Certification Training',
      courseSlug: 'ethical-hacking-training',
      originalSourceUrl: 'https://www.imedita.com/courses/ethical-hacking-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'ec-jg',
      title: 'Popular 100% Job Guaranteed Programs',
      subtitle: 'Career-focused cybersecurity tracks integrating Ethical Hacking foundations.',
      courseSlugs: [
        'job-guaranteed-training-for-cyber-security-engineers',
        'job-guaranteed-training-for-network-engineers',
        'multi-vendor-training'
      ]
    },
    {
      id: 'ec-sec',
      title: 'Popular Network Security Programs',
      subtitle: 'Enterprise perimeter defense and firewall specialization courses.',
      courseSlugs: ['palo-alto-firewall-training', 'checkpoint-firewall-training', 'fortinet-firewall-training']
    },
    {
      id: 'ec-trend',
      title: 'Popular Trending Courses',
      subtitle: 'Core Cisco and enterprise networking credentials.',
      courseSlugs: ['ccna-training', 'ccnp-security-training', 'ccie-security-training']
    }
  ],
  resources: [
    {
      title: 'Top Networking & Security Interview Questions',
      description: 'Interview question sets across ethical hacking, network security, and firewalls.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Blog Guides'
    },
    {
      title: 'Free Resume Templates & Study Guides',
      description: 'Downloadable cybersecurity resume formats and exam practice sets.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
