import React from 'react';
import { ArrowDown, BookOpen, PhoneCall, Sparkles } from 'lucide-react';
import { CourseCategoryData } from '../../types/category';
import { CategoryBreadcrumbs } from './CategoryBreadcrumbs';
import styles from './CategoryPage.module.css';

interface CategoryHeroProps {
  category: CourseCategoryData;
  onOpenDemo: (label?: string) => void;
}

export const CategoryHero: React.FC<CategoryHeroProps> = ({ category, onOpenDemo }) => {
  const count = category.listings.length;

  return (
    <header className={styles.heroSection} aria-labelledby="category-hero-heading">
      <div className={styles.heroGridOverlay} aria-hidden="true" />
      <div className={styles.glowBlue} aria-hidden="true" />
      <div className={styles.glowOrange} aria-hidden="true" />

      <div className={styles.container}>
        <CategoryBreadcrumbs label={category.breadcrumbLabel} />

        <div className={styles.heroSplit}>
          <div>
            <div className={styles.heroPillRow}>
              <span className={styles.eyebrowBadge}>
                <Sparkles size={13} aria-hidden="true" />
                <span>{category.heroEyebrow}</span>
              </span>
              <span className={styles.countBadge}>
                <BookOpen size={13} aria-hidden="true" />
                <span>
                  {count} {count === 1 ? 'Program Listed' : 'Programs Listed'}
                </span>
              </span>
            </div>

            <h1 className={styles.heroHeading} id="category-hero-heading">
              {category.displayHeading}
            </h1>

            <p className={styles.heroSubtext}>{category.heroDescription}</p>

            <div className={styles.heroActions}>
              <a href="#category-catalog" className={styles.primaryBtn}>
                <span>Browse Programs</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => onOpenDemo(category.originalCategoryTitle)}
              >
                <PhoneCall size={15} aria-hidden="true" />
                <span>Talk to Training Advisor</span>
              </button>
            </div>
          </div>

          <div className={styles.heroVisualCard}>
            <div className={styles.heroVisualFrame}>
              <img
                src={category.heroImage}
                alt={category.heroImageAlt}
                className={styles.heroVisualImg}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
