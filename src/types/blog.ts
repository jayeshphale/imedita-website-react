export type BlogArticleType =
  | 'cost-guide'
  | 'interview-qa'
  | 'tech-guide'
  | 'resume-sample'
  | 'listicle-tool';

export interface BlogImageRef {
  src: string;
  alt: string;
  caption?: string;
  width?: number | null;
  height?: number | null;
}

export interface BlogListItem {
  html: string;
  text: string;
  images?: BlogImageRef[];
  children?: BlogListBlock[];
}

export interface BlogListBlock {
  type: 'list';
  ordered: boolean;
  start?: number;
  items: BlogListItem[];
}

export interface BlogHeadingBlock {
  type: 'heading';
  level: 2 | 3 | 4;
  id: string;
  text: string;
  html: string;
}

export interface BlogParagraphBlock {
  type: 'paragraph';
  html: string;
  text: string;
}

export interface BlogTableCell {
  html: string;
  text: string;
}

export interface BlogTableBlock {
  type: 'table';
  headers: string[];
  headerTexts: string[];
  rows: BlogTableCell[][];
  hasExplicitHeader?: boolean;
}

export interface BlogImageBlock {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
  width?: number | null;
  height?: number | null;
}

export interface BlogCodeBlockData {
  type: 'code';
  code: string;
  language?: string;
}

export interface BlogBlockquoteData {
  type: 'blockquote';
  html: string;
  text: string;
}

export interface BlogEmbedBlock {
  type: 'embed';
  src: string;
  title?: string;
}

export type BlogBlock =
  | BlogHeadingBlock
  | BlogParagraphBlock
  | BlogListBlock
  | BlogTableBlock
  | BlogImageBlock
  | BlogCodeBlockData
  | BlogBlockquoteData
  | BlogEmbedBlock;

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogTocItem {
  id: string;
  title: string;
  level?: number;
}

export interface BlogAuthorProfile {
  name: string;
  title: string;
  credentials: string;
  image: string;
  bio: string;
  verifiedBadge?: string;
  profileUrl?: string;
  tag1?: string;
  tag2?: string;
}

export interface BlogRelatedCourseRef {
  title: string;
  url: string;
  category: string;
  badge: string;
  desc: string;
}

export interface BlogRelatedPostRef {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  desc: string;
}

export interface BlogCtaButton {
  text: string;
  href: string;
}

export interface BlogVendorUpdateNote {
  badge: string;
  title: string;
  summary: string;
  verifiedDate: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
}

export interface BlogManifestEntry {
  num: number;
  slug: string;
  url: string;
  articleType: BlogArticleType;
  category: string;
  categorySlug: string;
  title: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  heroImage: BlogImageRef | null;
  readTime: string;
  wordCount: number;
  questionCount?: number;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  relatedCourses: BlogRelatedCourseRef[];
  relatedSlugs: string[];
  categoryLink?: { title: string; url: string };
  voucherLink?: { title: string; url: string };
}

export interface BlogArticleData extends BlogManifestEntry {
  quickAnswer: string;
  keyHighlights: string[];
  vendorUpdateNote?: BlogVendorUpdateNote;
  ctaButtons: BlogCtaButton[];
  toc: BlogTocItem[];
  blocks: BlogBlock[];
  faqs: BlogFaqItem[];
  author: BlogAuthorProfile;
  reviewer?: BlogAuthorProfile;
}
