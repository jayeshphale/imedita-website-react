export type GeoLandingPageType = 'city-pune' | 'city-online' | 'bootcamp';

export interface GeoBenefitItem {
  title: string;
  description: string;
  iconKey: 'mentor' | 'lab' | 'cert' | 'support' | 'career' | 'schedule';
}

export interface GeoAeoAnswer {
  question: string;
  answer: string;
}

export interface GeoCurriculumModule {
  moduleCode: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface GeoDeliveryModeCard {
  modeTitle: string;
  badge: string;
  isPrimaryForPage: boolean;
  scheduleOptions: string[];
  description: string;
  highlights: string[];
}

export interface GeoFaqItem {
  question: string;
  answer: string;
}

export interface GeoLandingPageData {
  id: number;
  key: string;
  slug: string;
  pageType: GeoLandingPageType;
  courseName: string;
  courseShortName: string;
  categoryLabel: string;
  cityName: string;
  regionLabel: string;
  hasLocalClassroom: boolean;

  // SEO & Metadata
  seoTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  heroImage: string;
  heroImageAlt: string;

  // Contextual Navigation back to Global Course Detail Page
  globalCourseSlug: string;
  globalCourseLabel: string;

  // Section 01: Hero
  eyebrow: string;
  h1: string;
  heroSummary: string;
  trustPoints: string[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  defaultCourseOption: string;
  defaultModeOption: 'Classroom (Baner, Pune)' | 'Live Online + 24×7 Remote Lab';
  defaultLocation: string;

  // Section 02: Why Choose I-Medita
  whyHeading: string;
  whySubheading: string;
  benefits: GeoBenefitItem[];

  // Section 03: Course Overview + AEO Self-Contained Answers
  overviewHeading: string;
  overviewLead: string;
  overviewParagraphs: string[];
  aeoAnswers: GeoAeoAnswer[];

  // Section 04: Curriculum Highlights
  curriculumHeading: string;
  curriculumSubheading: string;
  durationBadge: string;
  totalHoursLabel: string;
  examAlignment: string;
  modules: GeoCurriculumModule[];

  // Section 05: Training Modes & Honest Local Availability
  trainingModesHeading: string;
  trainingModesSubheading: string;
  deliveryModes: GeoDeliveryModeCard[];
  batchScheduleSummary: string;
  feeTransparencyNote: string;

  // Section 06: Trainers
  trainersHeading: string;
  trainersSubheading: string;
  trainerIds: string[];

  // Section 07: Hands-On Lab Experience
  labHeading: string;
  labSubheading: string;
  labFacilities: string[];
  labEquipment: string[];
  labImageIndices: number[];

  // Section 08: Career Relevance & Eligibility
  careerHeading: string;
  careerIntro: string;
  targetAudience: string[];
  prerequisites: string[];
  careerRoles: string[];
  eligibilityConditions?: string;

  // Section 09: Testimonials
  testimonialsHeading: string;
  testimonialsSubheading: string;
  reviewIds: string[];
  videoIds: string[];

  // Section 10: FAQs
  faqHeading: string;
  faqSubheading: string;
  faqs: GeoFaqItem[];

  // Section 11: Final CTA
  finalCtaHeading: string;
  finalCtaDescription: string;
  finalCtaPrimaryLabel: string;
}
