import { CourseCategoryData } from '../../types/category';

export const networkAutomationCategory: CourseCategoryData = {
  slug: 'network-automation-certifications',
  originalCategoryTitle: 'Network Automation',
  displayHeading: 'Network Automation Certification Training',
  heroEyebrow: 'Network Automation',
  breadcrumbLabel: 'Network Automation Certifications',
  heroDescription:
    'Master Python scripting, REST APIs, Cisco DevNet 200-901 programmability, and Red Hat Ansible Network Automation playbooks across multi-vendor network environments.',
  heroImage: '/assets/courses/cisco-sdwan.svg',
  heroImageAlt: 'Network Automation Python & Ansible Topology Blueprint',
  sourceUrl: 'https://www.imedita.com/course-category/network-automation-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/network-automation-certifications/',
  metaTitle: 'Network Automation | Cisco DevNet & Ansible Certification | I-Medita',
  metaDescription:
    'Explore Network Automation training at I-Medita: Cisco DevNet Associate Certification (200-901 DEVASC) and RedHat Ansible Network Automation Training (EX457).',
  enableDiscoveryControls: false,
  listings: [
    {
      originalTitle: 'Cisco Devnet Associate Certification Training',
      courseSlug: 'cisco-devnet-associate-training',
      filterTag: 'Cisco DevNet',
      originalSourceUrl: 'https://www.imedita.com/courses/cisco-devnet-associate-training/'
    },
    {
      originalTitle: 'RedHat Ansible Network Automation Training',
      courseSlug: 'ansible-network-automation-training',
      filterTag: 'Red Hat Ansible',
      originalSourceUrl: 'https://www.imedita.com/courses/ansible-network-automation-training/'
    }
  ],
  recommendationGroups: [
    {
      id: 'na-companion',
      title: 'Popular Trending Courses',
      subtitle: 'Companion automation and software-defined networking courses at I-Medita.',
      courseSlugs: ['ccna-automation-training', 'ansible-for-network-engineers', 'sd-wan-training']
    }
  ],
  resources: [
    {
      title: 'Top CCNA & Cisco SD-WAN Interview Questions',
      description: 'Core networking, REST APIs, and programmable infrastructure interview preparation.',
      href: 'https://www.imedita.com/blog/',
      tag: 'Interview Guide'
    },
    {
      title: 'Free Resume Templates & Exam Prep',
      description: 'Network engineer and automation resume templates and practice resources.',
      href: 'https://www.imedita.com/free-resources/',
      tag: 'Free Resources'
    }
  ]
};
