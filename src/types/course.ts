export type CourseCategory =
  | 'Cisco Networking'
  | 'Cisco Security'
  | 'Cloud Computing'
  | 'Cybersecurity'
  | 'Firewall Technologies'
  | 'Network Automation'
  | 'Job Guarantee Programs'
  | 'Advanced Enterprise Networking';

export interface LearningOutcome {
  title: string;
  description: string;
  iconKey?: string;
}

export type LessonType = 'theory' | 'practical' | 'lab' | 'troubleshooting';

export interface CurriculumLesson {
  id: string;
  title: string;
  type?: LessonType;
}

export interface CurriculumModule {
  id?: string;
  module: string;
  title: string;
  description?: string;
  topics: string[];
  lessons?: CurriculumLesson[];
}

export interface CourseFAQ {
  category?: string;
  question: string;
  answer: string;
}

export interface CourseTestimonial {
  name: string;
  role?: string;
  placement?: string;
  quote: string;
}

export interface CourseBatchDate {
  dateLabel: string;
  isoDate: string;
  mode?: string;
  timing?: string;
}

export interface CourseMetaStat {
  label: string;
  value: string;
}

export interface CourseJobGuaranteeDetails {
  summary: string;
  terms: string[];
}

export interface Course {
  key: string;
  slug: string;
  sourceUrl: string;
  canonicalUrl: string;

  title: string;
  shortTitle: string;
  category: CourseCategory;
  certification?: string;
  examCode?: string;

  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;

  highlights: string[];
  programFacts?: CourseMetaStat[];

  overviewTitle?: string;
  overviewParagraphs: string[];

  learningOutcomes: LearningOutcome[];

  curriculumTitle?: string;
  curriculum: CurriculumModule[];

  targetAudience: string[];
  prerequisites?: string[];

  trainingMethodology: string[];
  labDetails?: string[];
  devicesList?: string[];
  labImage?: string;

  duration?: string;
  trainingModes: string[];
  upcomingBatches?: CourseBatchDate[];

  careerRoles?: string[];
  jobGuaranteeDetails?: CourseJobGuaranteeDetails;

  /** Authentic trainer IDs referencing `src/data/trainersData.js`, only when directly relevant or listed on source */
  trainerIds?: string[];
  trainerContextNote?: string;

  testimonials?: CourseTestimonial[];

  faqs: CourseFAQ[];

  /** Slugs of domain-relevant related courses */
  relatedCourses: string[];

  metaTitle: string;
  metaDescription: string;
}
