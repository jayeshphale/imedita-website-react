export type StoryCategory =
  | 'All Stories'
  | 'Placements'
  | 'CCIE & Cisco'
  | 'Cyber Security & Firewalls'
  | 'Multi-Track & Cloud';

export interface FeaturedStudent {
  id: string;
  name: string;
  company: string;
  imageUrl: string;
  tier: 'lead' | 'highlight' | 'portrait';
}

export interface VideoTestimonial {
  id: string;
  studentName: string;
  title: string;
  trackLabel: string;
  outcomeLabel?: string;
  thumbnailUrl: string;
  youtubeId: string;
}

export interface StudentStory {
  id: string;
  name: string;
  quote: string;
  avatarUrl: string;
  badgeUrl: string;
  badgeLabel: string;
  badgeType: 'company' | 'certification';
  company?: string;
  certification?: string;
  courseLink?: {
    label: string;
    to: string;
  };
  categories: Exclude<StoryCategory, 'All Stories'>[];
  youtubeId?: string;
  videoTitle?: string;
}

export interface PartnerLogoItem {
  id: string;
  name: string;
  imageUrl: string;
  linkTo?: string;
}

export interface ReviewsSummaryData {
  heading: string;
  subheading: string;
  rating: string;
  reviewCount: string;
  googleLogoUrl: string;
  ratingGraphicUrl: string;
  sourcePageUrl: string;
  googleReviewsUrl?: string;
}
