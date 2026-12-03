import { CourseCategoryData } from '../../types/category';

export const awsCategory: CourseCategoryData = {
  slug: 'aws-certifications',
  originalCategoryTitle: 'AWS All Courses',
  displayHeading: 'AWS Certification and Cloud Networking Training',
  heroEyebrow: 'AWS All Courses',
  breadcrumbLabel: 'AWS Certifications',
  heroDescription:
    'Practical cloud architecture and enterprise hybrid networking on Amazon Web Services — spanning AWS Solutions Architect Associate (SAA-C03) and AWS Advanced Networking Specialty.',
  heroImage: '/assets/courses/aws-solutions-architect.svg',
  heroImageAlt: 'AWS Cloud Networking & Solutions Architect Blueprint',
  sourceUrl: 'https://www.imedita.com/course-category/aws-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/aws-certifications/',
  metaTitle: 'AWS All Courses | Solutions Architect & Advanced Networking | I-Medita',
  metaDescription:
    'Explore AWS All Courses at I-Medita: AWS Advanced Networking Specialty Training (ANS-C01) and AWS Solutions Architect Associate Training with live cloud labs.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'AWS Advanced Networking Specialty Training',
      courseSlug: 'aws-advanced-networking-specialty',
      filterTag: 'Cloud Networking',
      originalSourceUrl: 'https://www.imedita.com/courses/aws-advanced-networking-specialty/'
    },
    {
      originalTitle: 'AWS Solutions Architect – Associate Training',
      courseSlug: 'aws-solution-architect-associate-training',
      filterTag: 'Cloud Architecture',
      originalSourceUrl: 'https://www.imedita.com/courses/aws-solution-architect-associate-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'aws-jg',
      title: 'Popular 100% Job Guaranteed Programs',
      subtitle: 'Full-stack multi-vendor programs combining networking, security, and cloud foundations.',
      courseSlugs: [
        'multi-vendor-training',
        'job-guaranteed-training-for-network-engineers',
        'job-guaranteed-training-for-cyber-security-engineers'
      ]
    },
    {
      id: 'aws-sec',
      title: 'Popular Network Security Programs',
      subtitle: 'Next-generation enterprise firewall and hybrid cloud perimeter tracks.',
      courseSlugs: ['palo-alto-firewall-training', 'checkpoint-firewall-training', 'fortinet-firewall-training']
    },
    {
      id: 'aws-trend',
      title: 'Popular Trending Courses',
      subtitle: 'Core routing, SD-WAN, and load balancing courses.',
      courseSlugs: ['ccna-training', 'sd-wan-training', 'f5-training']
    }
  ],
  resources: [
    {
      title: 'AWS Certification Cost in India (Complete Breakdown)',
      description: 'Exam fees, Foundational vs Associate vs Specialty pricing, and retake policies.',
      href: '/blog/aws-certification-cost/',
      tag: 'AWS Cost Guide'
    },
    {
      title: 'Top CCNA & CCNP Interview Questions',
      description: 'Foundational routing, BGP, IPsec, and hybrid cloud interview guides.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Interview Guide'
    },
    {
      title: 'Trending Free Resources & Resume Templates',
      description: 'Downloadable resume templates and cloud/networking exam practice materials.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
