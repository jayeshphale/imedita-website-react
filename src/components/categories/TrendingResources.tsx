import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookMarked } from 'lucide-react';
import { CategoryResourceItem } from '../../types/category';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './CategoryPage.module.css';

interface TrendingResourcesProps {
  resources: CategoryResourceItem[];
  categoryName: string;
}

export const TrendingResources: React.FC<TrendingResourcesProps> = ({
  resources,
  categoryName
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.12);

  if (!resources || resources.length === 0) return null;

  return (
    <section
      ref={ref}
      className={`${styles.resourcesSection} ${styles.revealSection} ${
        isVisible ? styles.revealSectionVisible : ''
      }`}
      aria-label={`Trending resources for ${categoryName}`}
    >
      <div className={styles.container}>
        <div>
          <span className={styles.sectionEyebrow}>
            <BookMarked size={12} aria-hidden="true" />
            Trending Resources &amp; Study Guides
          </span>
          <h2 className={styles.sectionHeading}>Free Preparation Guides &amp; Career Resources</h2>
          <p className={styles.sectionSubtext}>
            Interview preparation guides, certification cost breakdowns, and resume templates to
            complement your {categoryName} learning path.
          </p>
        </div>

        <div className={styles.resourcesGrid}>
          {resources.map((item, idx) => {
            const isInternal = item.href.startsWith('/');
            const content = (
              <>
                <div>
                  <span className={styles.resourceTag}>{item.tag}</span>
                  <h3 className={styles.resourceTitle}>{item.title}</h3>
                  <p className={styles.resourceDesc}>{item.description}</p>
                </div>
                <span className={styles.resourceIconCircle} aria-hidden="true">
                  {isInternal ? <ArrowRight size={17} /> : <ArrowUpRight size={17} />}
                </span>
              </>
            );

            const staggerClass = `${styles.resourceCard} ${styles.staggerCard} ${
              isVisible ? styles.staggerCardVisible : ''
            }`;

            return isInternal ? (
              <Link
                key={item.title}
                to={item.href}
                className={staggerClass}
                style={{ transitionDelay: `${Math.min(idx * 90, 270)}ms` }}
              >
                {content}
              </Link>
            ) : (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={staggerClass}
                style={{ transitionDelay: `${Math.min(idx * 90, 270)}ms` }}
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
