import { createContext } from 'react';
import type { BlogArticleData } from '../types/blog';
import type { VoucherPageData } from '../types/voucher';

export interface SsrPreloadData {
  blogArticle?: BlogArticleData | null;
  voucherData?: VoucherPageData | null;
}

export const SsrPreloadContext = createContext<SsrPreloadData | null>(null);
