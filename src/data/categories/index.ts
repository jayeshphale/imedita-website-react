import { CourseCategoryData } from '../../types/category';
import { ciscoCategory } from './cisco';
import { jobGuaranteeCategory } from './jobGuarantee';
import { cyberSecurityCategory } from './cyberSecurity';
import { checkpointCategory } from './checkpoint';
import { ecCouncilCategory } from './ecCouncil';
import { f5NetworksCategory } from './f5Networks';
import { paloAltoCategory } from './paloAlto';
import { networkAutomationCategory } from './networkAutomation';
import { awsCategory } from './aws';
import { fortinetCategory } from './fortinet';

const ALL_CATEGORIES: CourseCategoryData[] = [
  ciscoCategory,
  jobGuaranteeCategory,
  cyberSecurityCategory,
  checkpointCategory,
  ecCouncilCategory,
  f5NetworksCategory,
  paloAltoCategory,
  fortinetCategory,
  networkAutomationCategory,
  awsCategory
];

export function getAllCategories(): CourseCategoryData[] {
  return ALL_CATEGORIES;
}

export function getCategoryBySlug(slug?: string): CourseCategoryData | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, '');
  return ALL_CATEGORIES.find((cat) => cat.slug.toLowerCase() === clean);
}
