import React from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import { getAllCategories, getCategoryBySlug } from '../../data/categories';
import { CourseCategoryTemplate } from '../../components/categories/CourseCategoryTemplate';
import { NotFoundPage } from '../NotFoundPage';

interface LayoutOutletContext {
  handleOpenDemo?: (courseTitle?: string) => void;
  openDemoModal?: (courseTitle?: string) => void;
}

export const CourseCategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const context = useOutletContext<LayoutOutletContext>() || {};
  const onOpenDemo = context.handleOpenDemo || context.openDemoModal || (() => {});

  const normalizedSlug = (categorySlug || '').replace(/\/+$/, '');
  const category = getCategoryBySlug(normalizedSlug);

  if (!category) {
    return <NotFoundPage entityLabel="Category" />;
  }

  const allCategories = getAllCategories();

  return (
    <CourseCategoryTemplate
      category={category}
      allCategories={allCategories}
      onOpenDemo={onOpenDemo}
    />
  );
};

export default CourseCategoryPage;
