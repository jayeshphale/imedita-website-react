import type { BlogBlock, BlogFaqItem } from './blog';

export type VoucherPageKind = 'exam-voucher' | 'vendor-category' | 'vouchers-hub';

export type VoucherVendor = 'Cisco' | 'CompTIA' | 'EC-Council' | 'AWS' | 'Fortinet' | 'All Vendors';

export interface VoucherFactItem {
  label: string;
  value: string;
}

export interface VoucherCatalogCardItem {
  num: number;
  slug: string;
  url: string;
  vendor: VoucherVendor;
  title: string;
  shortTitle: string;
  examCode: string;
  discountBadge: string;
  listedPrice?: string;
  originalPrice?: string;
  validity?: string;
  examMode?: string;
  tagline: string;
  image?: string;
}

export interface VoucherRelatedLinkRef {
  title: string;
  url: string;
  badge: string;
  desc: string;
}

export interface VoucherManifestEntry {
  num: number;
  slug: string;
  url: string;
  canonicalUrl: string;
  aliases: string[];
  kind: VoucherPageKind;
  vendor: VoucherVendor;
  vendorSlug: string;
  vendorCategoryUrl: string;
  title: string;
  metaDescription: string;
  h1: string;
  shortTitle: string;
  tagline: string;
  examCode: string;
  discountBadge: string;
  hasVerifiedPrice: boolean;
  listedPrice?: string;
  originalPrice?: string;
  validity?: string;
  examMode?: string;
  heroImage: { src: string; alt: string } | null;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  datePublished: string;
  dateModified: string;
  wordCount: number;
  faqsCount: number;
}

export interface VoucherPageData extends VoucherManifestEntry {
  quickAnswer: string;
  overviewFacts: VoucherFactItem[];
  highlights: string[];
  whatsIncluded: string[];
  eligibilityPoints: string[];
  redemptionSteps: string[];
  pricingNote: string;
  blocks: BlogBlock[];
  faqs: BlogFaqItem[];
  childVouchers: VoucherCatalogCardItem[];
  relatedVouchers: VoucherRelatedLinkRef[];
  relatedCoursesAndGuides: VoucherRelatedLinkRef[];
}
