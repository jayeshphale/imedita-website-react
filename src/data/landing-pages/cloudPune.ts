import { GeoLandingPageData } from '../../types/geoLanding';

export const cloudPune: GeoLandingPageData = {
  id: 15,
  key: 'cloudPune',
  slug: '/cloud-computing-courses-pune/',
  pageType: 'city-pune',
  courseName: 'Cloud Computing & Multi-Platform Infrastructure Course in Pune',
  courseShortName: 'Cloud Computing Course',
  categoryLabel: 'Cloud & Infrastructure',
  cityName: 'Pune',
  regionLabel: 'Pune, Maharashtra, India',
  hasLocalClassroom: true,

  seoTitle: 'Best Cloud Course in Pune - Cloud Computing Classes in Pune | I-Medita',
  metaDescription:
    'Join Cloud Computing classes in Pune covering virtualization, IaaS/PaaS/SaaS, AWS/Azure/GCP concepts, Terraform, CloudFormation & CI/CD across 12 modules.',
  canonicalUrl: 'https://www.imedita.com/cloud-computing-courses-pune/',
  ogTitle: 'Best Cloud Course in Pune - Cloud Computing Classes in Pune | I-Medita',
  ogDescription:
    'End-to-end Cloud Computing course in Baner, Pune for beginners & engineers: cloud fundamentals, AWS infrastructure, CloudFormation, Terraform & CI/CD automation.',
  heroImage: '/assets/courses/aws-cloud-hero.svg',
  heroImageAlt: 'Cloud Computing and DevOps Foundations Training in Pune',

  globalCourseSlug: 'aws-solution-architect-associate-training',
  globalCourseLabel: 'AWS & Cloud Infrastructure',

  eyebrow: 'Pune Classroom (Baner) & Online • 12 Modules • Cloud + IaC Intro',
  h1: 'Build Multi-Platform Cloud & Deployment Skills with Cloud Classes in Pune',
  heroSummary:
    'Different from single-exam cramming, I-Medita’s 12-module Cloud Computing Course in Pune takes beginners through cloud service models (IaaS, PaaS, SaaS), virtualization networking, AWS core services, Azure/GCP concepts, Infrastructure as Code (Terraform & CloudFormation), and CI/CD pipelines.',
  trustPoints: [
    '12 Broad Cloud Modules • 60+ Practical Hours (6–10 Weeks)',
    'Covers AWS Core + Multi-Cloud Concepts (Azure/GCP)',
    'Includes Terraform, CloudFormation & CI/CD Intro',
    'Classroom at Baner, Pune + Live Online Flexibility'
  ],
  primaryCtaLabel: 'Book Free Cloud Demo in Pune',
  secondaryCtaLabel: 'Compare Focused AWS SAA-C03 Track',
  defaultCourseOption: 'Cloud Computing Program',
  defaultModeOption: 'Classroom (Baner, Pune)',
  defaultLocation: 'Pune, Maharashtra',

  whyHeading: 'Why Start Cloud Computing at I-Medita in Pune?',
  whySubheading:
    'Bridges the full modern infrastructure stack—from virtualization & VPC fundamentals through Infrastructure as Code and cloud security governance.',
  benefits: [
    {
      iconKey: 'lab',
      title: '12-Module Broad Cloud Foundation',
      description:
        'Go beyond console clicks: understand public/private/hybrid cloud models, virtualization, storage (EBS/EFS/S3), and cloud networking cleanly.'
    },
    {
      iconKey: 'cert',
      title: 'Infrastructure as Code & CI/CD Intro',
      description:
        'Learn how teams automate deployments using Terraform, AWS CloudFormation, Git, CodePipeline, CodeBuild & CodeDeploy.'
    },
    {
      iconKey: 'mentor',
      title: 'Multi-Cloud Certified Architect Faculty',
      description:
        'Mentored by Rahul Kamble (AWS, Azure, GCP & CCNP certified) who connects networking fundamentals directly to multi-cloud designs.'
    },
    {
      iconKey: 'support',
      title: 'Cloud Security & Governance Focus',
      description:
        'Practice IAM least-privilege roles, MFA, encryption at rest/transit, billing alerts, CloudWatch & CloudTrail auditing.'
    },
    {
      iconKey: 'schedule',
      title: 'Weekday & Weekend Pune Campus Slots',
      description:
        'Attend classroom sessions at Baner Road, Pune or live online in 6–10 weeks without disrupting existing work or college.'
    },
    {
      iconKey: 'career',
      title: 'Placement Coaching for Pune Tech Parks',
      description:
        'Resume prep, technical mock interviews & career coaching targeting Cloud Support, Platform, and Junior DevOps roles in Pune.'
    }
  ],

  overviewHeading: 'Cloud Computing Classes in Pune — Broad vs. AWS-Only Focus',
  overviewLead:
    'Built specifically for Pune students, system admins, and developers seeking big-picture cloud computing fluency rather than an AWS-only exam checklist.',
  overviewParagraphs: [
    'Whereas our dedicated AWS Training in Pune (/aws-training-course-pune/) zooms tightly into the AWS SAA-C03 blueprint, this Cloud Computing Course in Pune spans 12 modules covering foundational IaaS/PaaS/SaaS concepts, hybrid cloud architecture, AWS compute/storage/VPC core, Azure & Google Cloud overview, and DevOps deployment automation with Git, Terraform, and CloudFormation.',
    'Beginners start right from setting up a Free Tier account, configuring billing alerts, launching Linux/Windows EC2 instances, and building custom VPCs before exploring automation and serverless patterns at our Baner, Pune campus or live online.'
  ],
  aeoAnswers: [
    {
      question: 'How is Cloud Computing Classes in Pune different from AWS Training in Pune?',
      answer:
        'This Cloud Computing program spans 12 modules including general cloud concepts, multi-cloud (AWS, Azure, GCP overview), CloudFormation, Terraform, and CI/CD intro—whereas our AWS page focuses tightly on AWS SAA-C03 exam preparation.'
    },
    {
      question: 'Which cloud platforms and tools are covered?',
      answer:
        'Core hands-on labs run on AWS (IAM, EC2, EBS/EFS/S3, VPC, Load Balancers, Lambda, CloudFormation), alongside conceptual coverage of Microsoft Azure, Google Cloud (GCP), Terraform, Git, and CI/CD workflows.'
    },
    {
      question: 'Is this cloud computing course in Pune beginner-friendly?',
      answer:
        'Yes. Courses start from cloud basics and gradually advance into architecture, security governance, and deployment automation.'
    }
  ],

  curriculumHeading: '12 Modules • 60+ Hours Cloud & Automation Curriculum',
  curriculumSubheading:
    'Balanced across cloud fundamentals, AWS infrastructure, multi-cloud overview, governance, and IaC/CI-CD.',
  durationBadge: '6–10 Weeks (60+ Hours)',
  totalHoursLabel: '60+ Hours • 12 Modules',
  examAlignment: 'Industry Cloud Standards + AWS-SAA & Multi-Cloud Concepts',
  modules: [
    {
      moduleCode: 'Modules 01–03',
      title: 'Cloud Models, Free-Tier Governance & IAM Security',
      summary: 'Start from core IaaS/PaaS/SaaS concepts, cost alerts, and identity defense.',
      topics: [
        'Public, private & hybrid deployment models + AWS Global Infrastructure',
        'AWS Billing alerts, Cost Management & Well-Architected Framework pillars',
        'IAM Users, Groups, Roles, custom policies, MFA & encryption fundamentals'
      ]
    },
    {
      moduleCode: 'Modules 04–06',
      title: 'Compute, Storage & Custom Cloud Networking',
      summary: 'Provision resilient workloads and isolated multi-tier virtual networks.',
      topics: [
        'Windows & Linux EC2 instances, custom AMIs, Auto Scaling & Load Balancing',
        'Amazon S3 object storage, EBS volumes/snapshots, EFS & AWS Backup',
        'Custom VPCs, subnets, route tables, IGW, NAT Gateway, Direct Connect & ACLs'
      ]
    },
    {
      moduleCode: 'Modules 07–09',
      title: 'Serverless, Databases, Monitoring & Multi-Cloud Concepts',
      summary: 'Combine managed PaaS services with Azure & GCP conceptual comparison.',
      topics: [
        'AWS Lambda serverless, API Gateway, RDS databases & Route 53 DNS',
        'CloudWatch monitoring, CloudTrail compliance logging & governance',
        'Microsoft Azure & Google Cloud (GCP) comparative architecture overview'
      ]
    },
    {
      moduleCode: 'Modules 10–12',
      title: 'Infrastructure as Code (IaC) & DevOps CI/CD',
      summary: 'Automate repeatable cloud infrastructure deployments cleanly.',
      topics: [
        'AWS CloudFormation templates & Terraform Infrastructure as Code basics',
        'Git version control & CI/CD deployment concepts',
        'AWS CodePipeline, CodeBuild & CodeDeploy automation workflow'
      ]
    }
  ],

  trainingModesHeading: 'Cloud Classes in Pune — Classroom & Live Online',
  trainingModesSubheading: 'Attend in person at Baner, Pune or join interactive remote classes.',
  deliveryModes: [
    {
      modeTitle: 'Pune Classroom Training (Baner Centre)',
      badge: 'Classroom Mode • Pune',
      isPrimaryForPage: true,
      scheduleOptions: ['Weekday (Mon–Thu)', 'Weekend (Sat–Sun)'],
      description:
        'Live whiteboard cloud architecture & DevOps lab guidance at I-Medita’s Baner Road campus in Pune.',
      highlights: [
        '3rd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045',
        'Step-by-step cloud console & Terraform/Git guided exercises',
        'Resume prep, mock interviews & placement support'
      ]
    },
    {
      modeTitle: 'Live Online Cloud Training',
      badge: 'Interactive Remote Mode',
      isPrimaryForPage: false,
      scheduleOptions: ['Morning / Evening IST', 'Weekend Cohorts'],
      description:
        'Attend live online across Pune tech hubs or remotely across India with 24×7 lab guides and full LMS recordings.',
      highlights: [
        'Live screen-share deployments & Q&A in English/Hindi',
        'Recorded lectures accessible via web, Android & iOS',
        'Identical 12-module lab curriculum & career mentoring'
      ]
    }
  ],
  batchScheduleSummary:
    '60+ hours across 12 modules completed in 6–10 weeks (weekday and weekend slots available).',
  feeTransparencyNote:
    'Contact admissions for current Pune Classroom vs. Live Online fee schedules and instalment options.',

  trainersHeading: 'Multi-Cloud & Infrastructure Faculty',
  trainersSubheading: 'Mentors certified across AWS, Azure, Google Cloud, Linux, and enterprise networking.',
  trainerIds: ['rahul-kamble', 'deep-lepcha', 'shweta-goswami'],

  labHeading: 'Practical Cloud & Automation Lab Stack',
  labSubheading: 'Real console and CLI configuration—from VPC routing to Terraform templates.',
  labFacilities: [
    'Guided free-tier safe governance labs with billing alert configuration',
    'Multi-tier web deployment, Auto Scaling & CloudWatch observability scenarios',
    'IaC & CI/CD workflow demonstrations using Git, CloudFormation & Terraform'
  ],
  labEquipment: [
    'AWS Management Console & AWS CLI Environments',
    'Amazon EC2, VPC, S3, EFS, RDS, Lambda & Route 53',
    'Terraform, AWS CloudFormation, Git & CI/CD Pipeline Services',
    'Multi-Cloud Reference Mapping (AWS / Azure / GCP)'
  ],
  labImageIndices: [0, 2, 5, 8],

  careerHeading: 'Career Scope, Audience & Prerequisites',
  careerIntro:
    'Prepares Pune graduates and sysadmins for modern Cloud Operations, Platform, and Junior DevOps pathways.',
  targetAudience: [
    'Fresh CS/IT/Engineering graduates in Pune exploring cloud infrastructure',
    'System, Linux & Network Administrators adding cloud & IaC skills',
    'Software developers wanting practical deployment, VPC & CI/CD awareness',
    'IT Support engineers pivoting into Cloud Administration'
  ],
  prerequisites: [
    'Basic computer literacy and OS comfort (Windows/Linux)',
    'Curiosity to work with cloud consoles and basic CLI commands',
    'Zero prior cloud certification needed—begins from cloud fundamentals'
  ],
  careerRoles: [
    'Cloud Support Engineer',
    'Cloud Administrator / Infrastructure Engineer',
    'Junior DevOps / Platform Engineer',
    'Cloud Solutions Associate',
    'Site Reliability Engineer (SRE Track)'
  ],

  testimonialsHeading: 'Verified Student Reviews',
  testimonialsSubheading: 'Feedback from I-Medita alumni placed across top Indian IT employers.',
  reviewIds: ['rev-5', 'rev-2', 'rev-6'],
  videoIds: ['video-harshvardhan-chougule', 'video-harsha-hcl'],

  faqHeading: 'Cloud Computing Courses in Pune — FAQs',
  faqSubheading: 'Answers on multi-cloud scope, IaC tools, duration, and Pune classroom batches.',
  faqs: [
    {
      question: 'Which cloud platforms and tools are introduced in these Pune classes?',
      answer:
        'Hands-on core infrastructure labs focus on AWS (EC2, VPC, S3, IAM, RDS, Lambda) alongside Terraform, CloudFormation, CI/CD concepts, and architectural overview of Microsoft Azure and Google Cloud (GCP).'
    },
    {
      question: 'Where in Pune are classroom batches held?',
      answer:
        'At I-Medita Learning Solutions, 3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045.'
    },
    {
      question: 'How long does the Cloud Computing course in Pune take?',
      answer:
        'Most learners complete the 12-module, 60+ hour program in 6 to 10 weeks across weekday or weekend slots.'
    },
    {
      question: 'Should I take Cloud Computing or AWS Training in Pune?',
      answer:
        'Choose this Cloud Computing track if you want broader coverage including Terraform, CloudFormation, CI/CD basics, and multi-cloud context; choose AWS Training in Pune if you are focused specifically on AWS SAA-C03 exam prep.'
    },
    {
      question: 'Are practical labs and placement assistance included?',
      answer:
        'Yes. Structured labs, project scenarios, resume refinement, mock interviews, and placement guidance are included.'
    }
  ],

  finalCtaHeading: 'Explore Cloud Computing Batches in Pune',
  finalCtaDescription:
    'Get upcoming Baner classroom & live online batch dates, detailed module breakdown, and fee counseling.',
  finalCtaPrimaryLabel: 'Schedule Free Cloud Counseling'
};
