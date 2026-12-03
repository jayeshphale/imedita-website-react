import React from 'react';
import { CategoryListingEntry, CategoryRecommendationGroup } from '../../types/category';
import { getCourseBySlug } from '../../data/courses';
import { CategoryCourseCard } from './CategoryCourseCard';
import styles from './CategoryPage.module.css';

interface RelatedCoursesSectionProps {
  groups: CategoryRecommendationGroup[];
  excludeSlugs?: string[];
  onOpenDemo: (courseTitle?: string) => void;
}

export const RelatedCoursesSection: React.FC<RelatedCoursesSectionProps> = ({
  groups,
  excludeSlugs = [],
  onOpenDemo
}) => {
  const excluded = new Set(excludeSlugs);

  const visibleGroups = groups
    .map((group) => {
      const items: CategoryListingEntry[] = group.courseSlugs
        .filter((slug) => !excluded.has(slug))
        .map((slug) => {
          const course = getCourseBySlug(slug);
          if (!course) return null;
          return {
            originalTitle: course.title,
            courseSlug: course.slug,
            originalSourceUrl: course.originalUrl || `/courses/${course.slug}/`
          };
        })
        .filter((item): item is CategoryListingEntry => item !== null);

      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);

  if (visibleGroups.length === 0) return null;

  return (
    <section className={styles.recsSection} aria-label="Recommended career and certification tracks">
      <div className={styles.container}>
        {visibleGroups.map((group) => (
          <div key={group.id} className={styles.recGroupBlock}>
            <div className={styles.catalogHeaderRow} style={{ marginBottom: '1.5rem' }}>
              <div>
                <span className={styles.sectionEyebrow}>Recommended Programs</span>
                <h2 className={styles.sectionHeading}>{group.title}</h2>
                <p className={styles.sectionSubtext}>{group.subtitle}</p>
              </div>
            </div>

            <div className={styles.coursesGrid}>
              {group.items.map((listing) => (
                <CategoryCourseCard
                  key={`${group.id}-${listing.courseSlug}`}
                  listing={listing}
                  onOpenDemo={onOpenDemo}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
