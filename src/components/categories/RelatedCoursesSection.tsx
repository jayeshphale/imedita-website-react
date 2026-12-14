import React from 'react';
import { CategoryListingEntry, CategoryRecommendationGroup } from '../../types/category';
import { getCourseBySlug } from '../../data/courses';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { CategoryCourseCard } from './CategoryCourseCard';
import styles from './CategoryPage.module.css';

interface RelatedCoursesSectionProps {
  groups: CategoryRecommendationGroup[];
  excludeSlugs?: string[];
  onOpenDemo: (courseTitle?: string) => void;
}

interface RecommendationBandProps {
  group: CategoryRecommendationGroup & { items: CategoryListingEntry[] };
  bandIndex: number;
  onOpenDemo: (courseTitle?: string) => void;
}

const BAND_BG_CLASSES = [styles.recBandSoftBlue, styles.recBandWhite, styles.recBandLightBlue];

const RecommendationBand: React.FC<RecommendationBandProps> = ({
  group,
  bandIndex,
  onOpenDemo
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.1);
  const bgClass = BAND_BG_CLASSES[bandIndex % BAND_BG_CLASSES.length];

  return (
    <section
      ref={ref}
      className={`${styles.recGroupSection} ${bgClass} ${styles.revealSection} ${
        isVisible ? styles.revealSectionVisible : ''
      }`}
      aria-labelledby={`rec-heading-${group.id}`}
    >
      <div className={styles.container}>
        <div className={styles.catalogHeaderRow} style={{ marginBottom: '1.65rem' }}>
          <div>
            <span className={styles.sectionEyebrow}>Recommended Programs</span>
            <h2 id={`rec-heading-${group.id}`} className={styles.sectionHeading}>
              {group.title}
            </h2>
            <p className={styles.sectionSubtext}>{group.subtitle}</p>
          </div>
        </div>

        <div className={styles.coursesGrid}>
          {group.items.map((listing, idx) => (
            <CategoryCourseCard
              key={`${group.id}-${listing.courseSlug}`}
              listing={listing}
              onOpenDemo={onOpenDemo}
              staggerIndex={idx}
              revealed={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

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
        .map((slug): CategoryListingEntry | null => {
          const course = getCourseBySlug(slug);
          if (!course) return null;
          return {
            originalTitle: course.title,
            courseSlug: course.slug,
            originalSourceUrl: course.sourceUrl || course.canonicalUrl || `/courses/${course.slug}/`
          };
        })
        .filter((item): item is CategoryListingEntry => item !== null);

      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);

  if (visibleGroups.length === 0) return null;

  return (
    <div aria-label="Recommended career and certification tracks">
      {visibleGroups.map((group, bandIndex) => (
        <RecommendationBand
          key={group.id}
          group={group}
          bandIndex={bandIndex}
          onOpenDemo={onOpenDemo}
        />
      ))}
    </div>
  );
};
