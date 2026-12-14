import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { CourseCategoryData } from '../../types/category';
import { getCourseBySlug } from '../../data/courses';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { CategoryCourseCard } from './CategoryCourseCard';
import styles from './CategoryPage.module.css';

interface CategoryCourseGridProps {
  category: CourseCategoryData;
  onOpenDemo: (courseTitle?: string) => void;
}

export const CategoryCourseGrid: React.FC<CategoryCourseGridProps> = ({
  category,
  onOpenDemo
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.1);

  const showDiscoveryControls = Boolean(
    category.enableDiscoveryControls && category.listings.length >= 3
  );

  const filterTags = useMemo(() => {
    const seen = new Set<string>(['All']);
    category.listings.forEach((item) => {
      if (item.filterTag && !seen.has(item.filterTag)) {
        seen.add(item.filterTag);
      }
    });
    return Array.from(seen);
  }, [category.listings]);

  const filteredListings = useMemo(() => {
    if (!showDiscoveryControls) return category.listings;
    const q = searchQuery.trim().toLowerCase();

    return category.listings.filter((item) => {
      const matchesTag = activeTag === 'All' || item.filterTag === activeTag;
      if (!matchesTag) return false;
      if (!q) return true;

      const course = item.courseSlug ? getCourseBySlug(item.courseSlug) : undefined;
      const haystack = [
        item.originalTitle,
        item.filterTag,
        item.fallbackDescription,
        course?.title,
        course?.heroDescription,
        course?.examCode,
        course?.category
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [category.listings, showDiscoveryControls, searchQuery, activeTag]);

  const isTwoUp = filteredListings.length === 2;

  return (
    <section
      id="category-catalog"
      ref={ref}
      className={`${styles.catalogSection} ${styles.revealSection} ${
        isVisible ? styles.revealSectionVisible : ''
      }`}
      aria-labelledby="category-courses-heading"
    >
      <div className={styles.container}>
        <div className={styles.catalogHeaderRow}>
          <div>
            <span className={styles.sectionEyebrow}>
              Official Curriculum Catalog • {category.listings.length}{' '}
              {category.listings.length === 1 ? 'Program' : 'Programs'}
            </span>
            <h2 id="category-courses-heading" className={styles.sectionHeading}>
              Courses Under {category.originalCategoryTitle}
            </h2>
            <p className={styles.sectionSubtext}>
              Explore verified instructor-led programs with 24×7 practical lab access, recorded
              sessions, and certification &amp; career guidance.
            </p>
          </div>
        </div>

        {showDiscoveryControls && (
          <div className={styles.discoveryBar} role="search" aria-label="Filter category courses">
            <div className={styles.searchInputWrap}>
              <Search size={16} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search within ${category.originalCategoryTitle}...`}
                className={styles.searchInput}
                aria-label={`Search courses in ${category.originalCategoryTitle}`}
              />
            </div>

            {filterTags.length > 1 && (
              <div className={styles.filterPillsWrap} role="group" aria-label="Course track filter">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: '#64748b',
                    paddingRight: '0.25rem'
                  }}
                >
                  <SlidersHorizontal size={13} aria-hidden="true" />
                  Track:
                </span>
                {filterTags.map((tag) => {
                  const isActive = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      aria-pressed={isActive}
                      className={`${styles.filterPill} ${isActive ? styles.filterPillActive : ''}`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {filteredListings.length > 0 ? (
          <div className={`${styles.coursesGrid} ${isTwoUp ? styles.coursesGridTwoCol : ''}`}>
            {filteredListings.map((listing, idx) => (
              <CategoryCourseCard
                key={`${category.slug}-${listing.originalTitle}`}
                listing={listing}
                onOpenDemo={onOpenDemo}
                staggerIndex={idx}
                revealed={isVisible}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyFilterCard}>
            <p style={{ margin: '0 0 0.85rem', fontWeight: 700, color: '#0b1f3a' }}>
              No matching courses found for &ldquo;{searchQuery || activeTag}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTag('All');
              }}
              className={styles.filterPillActive}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.55rem 1rem',
                borderRadius: '0.65rem',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700
              }}
            >
              <RotateCcw size={14} />
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
