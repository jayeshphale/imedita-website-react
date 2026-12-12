import React from 'react';
import { getInfoPageBySlug, INFO_PAGES } from '../data/infoPagesData';
import { InfoPageTemplate } from '../components/info-pages/InfoPageTemplate';
import { NotFoundPage } from './NotFoundPage';

interface InfoPageProps {
  pageSlug: string;
}

export function InfoPage({ pageSlug }: InfoPageProps) {
  const page = getInfoPageBySlug(pageSlug);

  if (!page) {
    return <NotFoundPage entityLabel="Page" />;
  }

  return <InfoPageTemplate page={page} allInfoPages={INFO_PAGES} />;
}

export default InfoPage;
