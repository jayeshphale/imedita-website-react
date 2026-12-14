import type { BlogFaqItem } from './blog';
import type { EnquiryPayload } from '../utils/enquiryClient';

export type InfoPageKind =
  | 'b2b'
  | 'legal'
  | 'international'
  | 'utility'
  | 'resource-hub'
  | 'faq-hub'
  | 'sitemap-hub';

export interface InfoFactItem {
  label: string;
  value: string;
}

export interface InfoActionButton {
  label: string;
  href: string;
  external?: boolean;
  variant?: 'primary' | 'secondary';
  badge?: string;
  description?: string;
}

export interface InfoTableBlock {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface InfoGalleryItem {
  title: string;
  category: string;
  image: string;
  caption?: string;
}

export interface InfoContentSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  lists?: { ordered?: boolean; items: string[] }[];
  table?: InfoTableBlock;
  cards?: InfoActionButton[];
  gallery?: InfoGalleryItem[];
}

export interface InfoPageConfig {
  slug: string;
  url: string;
  canonicalUrl: string;
  kind: InfoPageKind;
  eyebrow: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  breadcrumbLabel: string;
  facts?: InfoFactItem[];
  primaryCta?: InfoActionButton;
  secondaryCta?: InfoActionButton;
  sections: InfoContentSection[];
  faqGroups?: { title: string; items: BlogFaqItem[] }[];
  showTrainersStrip?: boolean;
  showEnquiryForm?: boolean;
  enquiryFormTitle?: string;
  enquiryFormSubtitle?: string;
  enquiryFormSource?: EnquiryPayload['formType'];
  blogFilterTag?: 'interview-qa' | 'resume-sample';
  isHtmlSitemap?: boolean;
}
