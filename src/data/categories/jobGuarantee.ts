import { CourseCategoryData } from '../../types/category';

export const jobGuaranteeCategory: CourseCategoryData = {
  slug: 'job-guarantee-courses',
  originalCategoryTitle: '100% Job Courses',
  displayHeading: 'Industry-Focused Job Guarantee Training Programs',
  heroEyebrow: '100% Job Courses',
  breadcrumbLabel: 'Job Guarantee Courses',
  heroDescription:
    'Multi-track instructor-led classroom and online programs integrating core Cisco routing, switching, firewalls, and interview readiness.',
  heroImage: '/assets/courses/job-guaranteed-network.svg',
  heroImageAlt: 'Job Guarantee Network & Security Training Architecture',
  sourceUrl: 'https://www.imedita.com/course-category/job-guarantee-courses/',
  canonicalUrl: 'https://www.imedita.com/course-category/job-guarantee-courses/',
  metaTitle: '100% Job Courses | Job Guarantee Networking & Cyber Security | I-Medita',
  metaDescription:
    'Explore 100% Job Courses at I-Medita: Multi-Track Job Guaranteed Training for Network Engineers, Cyber Security Engineer Job Guaranteed Training, and Multi-Vendor Network Security Training.',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'Multi-Track Job Guaranteed Training for Network Engineers',
      courseSlug: 'job-guaranteed-training-for-network-engineers',
      filterTag: 'Network Engineering',
      originalSourceUrl: 'https://www.imedita.com/courses/job-guaranteed-training-for-network-engineers/'
    },
    {
      originalTitle: 'Cyber Security Engineer Job Guaranteed Training',
      courseSlug: 'job-guaranteed-training-for-cyber-security-engineers',
      filterTag: 'Cyber Security',
      originalSourceUrl: 'https://www.imedita.com/courses/job-guaranteed-training-for-cyber-security-engineers/'
    },
    {
      originalTitle: 'Multi-Vendor Job Guaranteed Training for Network Engineers',
      courseSlug: 'multi-vendor-training',
      filterTag: 'Multi-Vendor Security',
      originalSourceUrl: 'https://www.imedita.com/courses/multi-vendor-training'
    }
  ],
  recommendationGroups: [
    {
      id: 'trending-core',
      title: 'Popular Trending Courses',
      subtitle: 'Individual vendor certifications included across our multi-track career pathways.',
      courseSlugs: ['ccna-training', 'ccnp-training', 'palo-alto-firewall-training']
    }
  ],
  resources: [
    {
      title: 'Top CCNA Resume Templates & Career Guides',
      description: 'Resume formatting templates and entry-to-engineer interview guidance.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    },
    {
      title: 'Top CCNA & CCNP Interview Questions',
      description: 'Technical question sets covering routing, switching, and security screening rounds.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Interview Prep'
    }
  ]
};
