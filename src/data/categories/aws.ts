import { CourseCategoryData } from '../../types/category';

export const awsCategory: CourseCategoryData = {
  slug: 'aws-certifications',
  originalCategoryTitle: 'AWS All Courses',
  displayHeading: 'Explore AWS Certification & Cloud Networking Training',
  heroEyebrow: 'Explore the World of AWS Cloud & Networking',
  heroPrimaryCtaLabel: 'Explore AWS Courses',
  heroSecondaryCtaLabel: 'Talk to a Training Expert',
  breadcrumbLabel: 'AWS Certifications',
  heroDescription:
    'Build expertise in cloud architecture, AWS networking and scalable infrastructure through professional technology training—spanning AWS Solutions Architect Associate (SAA-C03) and AWS Advanced Networking Specialty (ANS-C01).',
  heroImage: '/assets/courses/aws-cloud-hero.svg',
  heroImageAlt: 'AWS Cloud Architecture and Hybrid Networking Blueprint at I-Medita',
  sourceUrl: 'https://www.imedita.com/course-category/aws-certifications/',
  canonicalUrl: 'https://www.imedita.com/course-category/aws-certifications/',
  metaTitle: 'AWS All Courses | Solutions Architect & Advanced Networking | I-Medita',
  metaDescription:
    'Explore AWS All Courses at I-Medita: AWS Advanced Networking Specialty Training (ANS-C01) and AWS Solutions Architect Associate Training with live cloud labs.',
  introSection: {
    eyebrow: 'AWS Learning Pathway · Associate to Specialty',
    heading: 'Master Production Cloud Architecture & Enterprise AWS Connectivity',
    description:
      'Designed for cloud engineers, network administrators, and aspiring architects, I-Medita’s AWS tracks connect core infrastructure design (EC2, S3, IAM, RDS, Auto Scaling) with specialized hybrid cloud networking (Transit Gateway, Direct Connect, BGP VPN, and Network Firewall).',
    highlights: [
      { label: 'Official Exam Blueprints', value: 'SAA-C03 & ANS-C01' },
      { label: 'Instructor-Led Depth', value: '60–80 Hours Each' },
      { label: 'Practical Training', value: '60+ Guided AWS Labs' },
      { label: 'Delivery Modes', value: 'Classroom & Live Online' }
    ]
  },
  keyBenefitsSection: {
    eyebrow: 'Why Learn AWS Cloud at I-Medita',
    heading: 'Enterprise Cloud Engineering Backed by Networking Mastery',
    subheading:
      'Go beyond exam slides with structured topology labs that mirror real enterprise cloud and on-premises hybrid production networks.',
    items: [
      {
        title: 'Scalable AWS Solution Architecture',
        description:
          'Design resilient multi-tier environments across VPCs, EC2 Auto-Scaling, Application & Network Load Balancers, Amazon S3, RDS, and Aurora.',
        metric: 'SAA-C03 Core Domain',
        iconKey: 'architecture'
      },
      {
        title: 'Hybrid Cloud & Transit Networking',
        description:
          'Implement Transit Gateway route domains, AWS Direct Connect virtual interfaces, BGP dynamic Site-to-Site VPNs, and PrivateLink connectivity.',
        metric: 'ANS-C01 Specialty',
        iconKey: 'networking'
      },
      {
        title: '24×7 Guided Practical Labs',
        description:
          'Validate every protocol and cloud service across 60+ hands-on lab scenarios covering VPC Flow Logs, Reachability Analyzer, WAF, and CloudFormation.',
        metric: '60+ Real Labs',
        iconKey: 'labs'
      },
      {
        title: 'CCIE & Industry-Expert Mentorship',
        description:
          'Learn from experienced networking and cloud practitioners who connect on-premises routing fundamentals directly to AWS cloud networking.',
        metric: 'Placement Assistance',
        iconKey: 'mentorship'
      }
    ]
  },
  ctaOverride: {
    eyebrow: 'AWS Career Consultation & Live Batch Schedule',
    heading: 'Ready to Build Your Future with AWS?',
    description:
      'Connect with our training experts and discover the right AWS learning path for your career goals—from Solutions Architect Associate to Advanced Networking Specialty.',
    primaryLabel: 'Explore AWS Training',
    secondaryLabel: 'Request a Callback'
  },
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
