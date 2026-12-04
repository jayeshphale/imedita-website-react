export interface CategoryListingEntry {
  /** Exact title as listed on the original live I-Medita category page */
  originalTitle: string;
  /** Matches `slug` in `src/data/courses/` when a verified React detail page exists */
  courseSlug?: string;
  /** Non-broken fallback target (e.g., ENARSI content inside `/courses/ccnp-training/`) */
  companionSlug?: string;
  companionLabel?: string;
  /** Fallback visual & summary when the target detail page returns 404 on live source */
  fallbackDescription?: string;
  fallbackImage?: string;
  fallbackBadge?: string;
  fallbackDuration?: string;
  /** Optional authentic vendor/track sub-tag used ONLY when multiple genuine tracks exist */
  filterTag?: string;
  /** Explicit flag for source URLs that returned 404 (e.g. ASA Firewall, CCNP ENARSI) */
  sourceUnavailable404?: boolean;
  originalSourceUrl: string;
}

export interface CategoryRecommendationGroup {
  id: string;
  title: string;
  subtitle: string;
  courseSlugs: string[];
}

export interface CategoryResourceItem {
  title: string;
  description: string;
  href: string;
  tag: string;
}

export interface CategoryBenefitItem {
  title: string;
  description: string;
  metric: string;
  iconKey: 'architecture' | 'networking' | 'labs' | 'mentorship';
}

export interface CategoryIntroSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  highlights: { label: string; value: string }[];
}

export interface CategoryCtaOverride {
  eyebrow?: string;
  heading: string;
  description: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export interface CourseCategoryData {
  slug: string;
  originalCategoryTitle: string;
  displayHeading: string;
  heroEyebrow: string;
  heroPrimaryCtaLabel?: string;
  heroSecondaryCtaLabel?: string;
  breadcrumbLabel: string;
  heroDescription: string;
  introNote?: string;
  introSection?: CategoryIntroSectionData;
  keyBenefitsSection?: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: CategoryBenefitItem[];
  };
  ctaOverride?: CategoryCtaOverride;
  heroImage: string;
  heroImageAlt: string;
  sourceUrl: string;
  canonicalUrl: string;
  metaTitle: string;
  metaDescription: string;
  listings: CategoryListingEntry[];
  recommendationGroups: CategoryRecommendationGroup[];
  resources: CategoryResourceItem[];
  enableDiscoveryControls?: boolean;
}
