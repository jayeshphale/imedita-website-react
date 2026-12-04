import { GeoLandingPageData } from '../../types/geoLanding';

export const awsPune: GeoLandingPageData = {
  id: 1,
  key: 'awsPune',
  slug: '/aws-training-course-pune/',
  pageType: 'city-pune',
  courseName: 'AWS Solutions Architect – Associate Training in Pune',
  courseShortName: 'AWS Training (SAA-C03)',
  categoryLabel: 'Cloud Computing',
  cityName: 'Pune',
  regionLabel: 'Pune, Maharashtra, India',
  hasLocalClassroom: true,

  seoTitle: 'AWS Training in Pune - AWS Classes in Pune | I-Medita',
  metaDescription:
    'Join AWS Training in Pune with hands-on AWS SAA-C03 labs, real cloud architecture projects, classroom batches at Baner, Pune, and live online classes.',
  canonicalUrl: 'https://www.imedita.com/aws-training-course-pune/',
  ogTitle: 'AWS Training in Pune - AWS Classes in Pune | I-Medita',
  ogDescription:
    'Practical AWS classes in Pune covering EC2, VPC, IAM, S3, RDS, Auto Scaling & SAA-C03 exam preparation at I-Medita Baner or Live Online.',
  heroImage: '/assets/courses/aws-solutions-architect.svg',
  heroImageAlt: 'AWS Solutions Architect Associate Training at I-Medita Pune',

  globalCourseSlug: 'aws-solution-architect-associate-training',
  globalCourseLabel: 'AWS Solutions Architect – Associate',

  eyebrow: 'Pune Classroom (Baner) & Live Online • AWS SAA-C03',
  h1: 'Learn Cloud Architecture with Professional AWS Training in Pune',
  heroSummary:
    'Build production-ready AWS cloud skills through guided hands-on labs aligned with the AWS Certified Solutions Architect – Associate (SAA-C03) blueprint. Attend classroom AWS classes in Baner, Pune or join interactive live online batches.',
  trustPoints: [
    '9 Core Modules • 60+ Hours Practical Training',
    'Classroom at Baner, Pune + Live Online Mode',
    'Aligned with AWS SAA-C03 Exam Guide',
    'Placement Guidance, Mock Interviews & Resume Prep'
  ],
  primaryCtaLabel: 'Book Free AWS Demo Class',
  secondaryCtaLabel: 'Explore Full AWS SAA Syllabus',
  defaultCourseOption: 'AWS Solutions Architect – Associate (SAA-C03)',
  defaultModeOption: 'Classroom (Baner, Pune)',
  defaultLocation: 'Pune, Maharashtra',

  whyHeading: 'Why Choose I-Medita for AWS Classes in Pune?',
  whySubheading:
    'Focused architectural training combining networking clarity, live AWS console workflows, and Baner classroom lab mentorship.',
  benefits: [
    {
      iconKey: 'lab',
      title: 'Real AWS Architecture Projects',
      description:
        'Deploy high-availability web workloads using Auto Scaling, Load Balancers, Amazon VPC subnets, NAT Gateways, CloudFront, and Route 53.'
    },
    {
      iconKey: 'mentor',
      title: 'Multi-Cloud & Network Architects',
      description:
        'Learn how AWS VPC routing, Direct Connect, DNS, and security groups connect seamlessly with enterprise on-premises networks.'
    },
    {
      iconKey: 'cert',
      title: 'SAA-C03 Certification Alignment',
      description:
        'Structured exam domain walkthroughs, practice scenarios, and billing/shared-responsibility clarity built into every module.'
    },
    {
      iconKey: 'schedule',
      title: 'Pune Classroom & Online Flexibility',
      description:
        'Join weekday or weekend batches in person at Baner Road, Pune or attend live instructor-led sessions online with recorded backup access.'
    },
    {
      iconKey: 'support',
      title: 'Guided Troubleshooting & Doubt Solving',
      description:
        'Dedicated lab guidance for IAM policy debugging, VPC peering, subnetting, and EC2 security posture checks.'
    },
    {
      iconKey: 'career',
      title: 'Career & Interview Preparation',
      description:
        'Resume reviews, architectural interview scenario drills, and employer referral support for Pune IT parks in Hinjewadi, Baner, and Kharadi.'
    }
  ],

  overviewHeading: 'AWS Training in Pune — Course Overview',
  overviewLead:
    'Designed for engineering graduates, system administrators, and network engineers in Pune looking to transition into cloud infrastructure and DevOps roles.',
  overviewParagraphs: [
    'Modern IT teams across Pune’s Hinjewadi, Baner, Magarpatta, and Kharadi tech corridors rely heavily on Amazon Web Services for scalable compute, secure VPC networking, and fault-tolerant storage. Unlike slide-only courses, I-Medita’s AWS classes in Pune emphasize why cloud networks and IAM boundaries behave the way they do in production.',
    'Over 60+ instructor-led hours (typically 6–10 weeks depending on weekday or weekend batch selection), learners configure IAM policies, custom multi-tier Amazon VPC topologies, EC2 instance fleets, S3 lifecycle storage, RDS/DynamoDB databases, and serverless AWS Lambda workflows.'
  ],
  aeoAnswers: [
    {
      question: 'Which AWS certification does this Pune course prepare for?',
      answer:
        'The curriculum is aligned with the AWS Certified Solutions Architect – Associate (SAA-C03) examination alongside core cloud foundational concepts.'
    },
    {
      question: 'Do I need prior coding experience to join AWS classes in Pune?',
      answer:
        'Coding is not mandatory. Basic familiarity with operating systems, Linux commands, and IP networking helps, and core cloud networking concepts are taught during the program.'
    },
    {
      question: 'Are weekend classroom batches available in Pune?',
      answer:
        'Yes. Both weekday and weekend batches run at I-Medita’s Baner Road, Pune centre as well as live online.'
    }
  ],

  curriculumHeading: 'AWS SAA-C03 Training Curriculum Highlights',
  curriculumSubheading:
    'Structured across 9 core domains and 60+ hours of hands-on implementation—view the complete day-by-day syllabus on the global AWS course page.',
  durationBadge: '6–10 Weeks (60–80 Hours)',
  totalHoursLabel: '60+ Practical Hours',
  examAlignment: 'Aligned with AWS SAA-C03 Exam Blueprint',
  modules: [
    {
      moduleCode: 'Track 01',
      title: 'Cloud Concepts, Pricing & IAM Identity Security',
      summary: 'Foundational AWS global infrastructure, governance, and least-privilege identity management.',
      topics: [
        'AWS Regions, Availability Zones & Shared Responsibility Model',
        'IAM Users, Groups, Roles, Policies & Multi-Factor Authentication (MFA)',
        'AWS Billing, Pricing Calculators & Cost Optimization Concepts'
      ]
    },
    {
      moduleCode: 'Track 02',
      title: 'Amazon VPC, Cloud Networking & Hybrid Connectivity',
      summary: 'Design isolated, multi-tier virtual private clouds with enterprise routing control.',
      topics: [
        'Custom VPCs, Public vs. Private Subnets, Route Tables & Internet Gateways',
        'NAT Gateways, Security Groups vs. Network ACLs & VPC Peering',
        'Amazon Route 53 DNS Routing Policies & CloudFront Delivery'
      ]
    },
    {
      moduleCode: 'Track 03',
      title: 'Elastic Compute, Load Balancing & Storage Architectures',
      summary: 'Deploy resilient web application tiers using compute and durable object/block storage.',
      topics: [
        'Amazon EC2 Instance Families, AMIs, Elastic IP & EBS Snapshots',
        'Application/Network Load Balancers (ELB) & Auto Scaling Groups',
        'Amazon S3 Buckets, Lifecycle Policies, Versioning & Glacier Archival'
      ]
    },
    {
      moduleCode: 'Track 04',
      title: 'Managed Databases, Serverless & Cloud Monitoring',
      summary: 'Production data persistence, event-driven execution, and observability workflows.',
      topics: [
        'Amazon RDS Multi-AZ deployments & NoSQL DynamoDB fundamentals',
        'Serverless Computing with AWS Lambda & Event Integrations',
        'Amazon CloudWatch Metrics, Alarms, Logs & Automated Backup Strategies'
      ]
    }
  ],

  trainingModesHeading: 'AWS Training Modes & Batch Availability in Pune',
  trainingModesSubheading:
    'Choose classroom sessions at our Baner campus or join interactive live instructor-led online batches.',
  deliveryModes: [
    {
      modeTitle: 'Pune Classroom Training (Baner Campus)',
      badge: 'Physical Centre • Pune',
      isPrimaryForPage: true,
      scheduleOptions: ['Weekday Batches (Mon–Thu)', 'Weekend Batches (Sat–Sun)'],
      description:
        'Attend in-person lectures and guided architecture labs at I-Medita’s Baner Road training centre in Pune with direct mentor interaction.',
      highlights: [
        '3rd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045',
        'Face-to-face whiteboard topology design & lab troubleshooting',
        'Access to recorded sessions for revision'
      ]
    },
    {
      modeTitle: 'Live Online Instructor-Led Training',
      badge: 'Live Interactive Mode',
      isPrimaryForPage: false,
      scheduleOptions: ['Weekday Morning / Evening', 'Weekend Batches'],
      description:
        'Two-way live online AWS classes delivered in English & Hindi for working engineers commuting across Pune or remote learners.',
      highlights: [
        'Real-time screen-share architecture demos & Q&A',
        'Guided AWS console labs and real-time deployment walkthroughs',
        'Web, Android & iOS learning portal lecture recordings'
      ]
    }
  ],
  batchScheduleSummary:
    'Regular weekday and weekend schedules running 2–3 hours per session across 60+ training hours in English & Hindi.',
  feeTransparencyNote:
    'Fee details and available instalment/EMI choices are shared directly by admissions based on your selected batch format—no hidden charges.',

  trainersHeading: 'Learn from Experienced Cloud & Infrastructure Mentors',
  trainersSubheading: 'Instructors combining real cloud architecture credentials with enterprise network engineering experience.',
  trainerIds: ['rahul-kamble', 'sudhanshu-bhat', 'shweta-goswami'],

  labHeading: 'Practical Cloud Lab & Project Environment',
  labSubheading:
    'Every concept is reinforced with real AWS deployments, high-availability architectures, and guided troubleshooting.',
  labFacilities: [
    'Step-by-step guided labs for VPC design, EC2 auto scaling, and S3 static/CDN delivery',
    'Dedicated technical assistance from lab mentors during classroom and live online hours',
    'Hands-on deployment scenarios modeled on real enterprise cloud infrastructure'
  ],
  labEquipment: [
    'AWS Management Console & AWS CLI Lab Workflows',
    'Amazon EC2, Elastic Load Balancing & Auto Scaling',
    'Amazon VPC, Route 53 DNS, NAT Gateway & CloudFront',
    'Amazon S3, RDS, DynamoDB, IAM, CloudWatch & Lambda'
  ],
  labImageIndices: [0, 1, 2, 6],

  careerHeading: 'Career Scope & Prerequisites for AWS Learners in Pune',
  careerIntro:
    'Whether starting after graduation or transitioning from IT support and networking, AWS skills align directly with cloud operations and architecture roles.',
  targetAudience: [
    'Engineering & Computer Science graduates in Pune starting cloud careers',
    'System Administrators, Linux admins & IT Support engineers upskilling to AWS',
    'CCNA / Network Engineers building hybrid cloud & VPC expertise',
    'Aspiring DevOps & Cloud Operations professionals'
  ],
  prerequisites: [
    'Basic understanding of computer systems and OS fundamentals',
    'Familiarity with IP addressing and DNS concepts (covered early in class)',
    'No prior software development or coding background is strictly mandatory'
  ],
  careerRoles: [
    'AWS Cloud Support Engineer',
    'AWS Cloud Administrator',
    'AWS Cloud Engineer',
    'AWS Solutions Architect (Associate Level)',
    'Junior DevOps / Site Reliability Engineer'
  ],

  testimonialsHeading: 'Student Experiences with I-Medita Cloud & Networking',
  testimonialsSubheading: 'Verified reviews and student outcomes across AWS, networking, and multi-track programs.',
  reviewIds: ['rev-5', 'rev-2', 'rev-1'],
  videoIds: ['video-harshvardhan-chougule', 'video-harsha-hcl'],

  faqHeading: 'AWS Training in Pune — Frequently Asked Questions',
  faqSubheading: 'Clear, accurate answers about Pune classroom locations, curriculum scope, and batch options.',
  faqs: [
    {
      question: 'Where are I-Medita’s AWS classroom classes located in Pune?',
      answer:
        'Classroom sessions are conducted at I-Medita Learning Solutions, 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045 (accessible from Hinjewadi, Wakad, Kothrud, and Aundh).'
    },
    {
      question: 'Is AWS training in Pune good for freshers without coding experience?',
      answer:
        'Yes. AWS cloud architecture and infrastructure tracks focus primarily on cloud services, IAM permissions, networking (VPC), compute, and storage—coding is not mandatory to get started.'
    },
    {
      question: 'Which certification does this course prepare students for?',
      answer:
        'The training prepares learners for the AWS Certified Solutions Architect – Associate (SAA-C03) certification blueprint.'
    },
    {
      question: 'How long does the AWS training program in Pune take?',
      answer:
        'The structured curriculum covers 60+ hours across 9 core modules and is typically completed within 6 to 10 weeks depending on weekday or weekend batch pacing.'
    },
    {
      question: 'Can working professionals in Pune attend AWS classes online or on weekends?',
      answer:
        'Yes. Weekend batches (Saturday & Sunday) and live interactive online sessions are available, alongside class recordings for revision.'
    }
  ],

  finalCtaHeading: 'Discuss Your AWS Training Plan in Pune with an Advisor',
  finalCtaDescription:
    'Get current Baner Pune classroom dates, upcoming online AWS SAA-C03 batch timings, and complete fee guidance.',
  finalCtaPrimaryLabel: 'Schedule Free AWS Counseling'
};
