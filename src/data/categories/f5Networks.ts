import { CourseCategoryData } from '../../types/category';

export const f5NetworksCategory: CourseCategoryData = {
  slug: 'f5-networks-certifications',
  originalCategoryTitle: 'F5 Networks',
  displayHeading: 'F5 Networks Certification Training',
  heroEyebrow: 'F5 Networks',
  breadcrumbLabel: 'F5 Networks Certifications',
  heroDescription:
    'Hands-on Application Delivery Controller training covering F5 BIG-IP Local Traffic Manager (LTM) and BIG-IP DNS (GTM), virtual servers, persistence, iRules, and traffic optimization.',
  heroImage: '/assets/courses/f5-load-balancer.svg',
  heroImageAlt: 'F5 BIG-IP Load Balancer & DNS Traffic Architecture',
  sourceUrl: 'https://www.imedita.com/course-category/f5-networks-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/f5-networks-certifications/',
  metaTitle: 'F5 Networks Certifications | F5 BIG-IP LTM & DNS Training | I-Medita',
  metaDescription:
    'Explore F5 Networks Certification Training at I-Medita featuring BIG-IP LTM and DNS load balancing, iRules programming, SSL offload, and TMOS administration.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'F5 Load Balancer Certification Training',
      courseSlug: 'f5-training',
      originalSourceUrl: 'https://www.imedita.com/courses/f5-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'f5-related',
      title: 'Popular Trending Courses',
      subtitle: 'Companion data center, firewall, and enterprise networking tracks.',
      courseSlugs: ['ccnp-training', 'palo-alto-firewall-training', 'multi-vendor-training']
    }
  ],
  resources: [
    {
      title: 'Top CCNP Interview Questions and Answers',
      description: 'Core switching, routing, and enterprise infrastructure interview prep.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Interview Guide'
    },
    {
      title: 'Free Resume Templates & Exam Resources',
      description: 'Infrastructure engineering resume templates and practice resources.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
