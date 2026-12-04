import React, { useEffect, useState } from 'react';
import { ArrowDown, BookOpen, Layers, PhoneCall, Sparkles } from 'lucide-react';
import { CourseCategoryData } from '../../types/category';
import { CategoryBreadcrumbs } from './CategoryBreadcrumbs';
import styles from './CategoryPage.module.css';

interface CategoryHeroProps {
  category: CourseCategoryData;
  onOpenDemo: (label?: string) => void;
}

export const CategoryHero: React.FC<CategoryHeroProps> = ({ category, onOpenDemo }) => {
  const count = category.listings.length;
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;
    if (reduced || isSmallScreen) return undefined;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 420);
        setScrollOffset(Math.round(y * 0.08 * 10) / 10);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced || window.innerWidth < 1024) return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: Number(x.toFixed(3)), y: Number(y.toFixed(3)) });
  };

  return (
    <header
      className={styles.heroSection}
      aria-labelledby="category-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
    >
      <div className={styles.heroGridOverlay} aria-hidden="true" />
      <div
        className={styles.glowBlue}
        style={{
          transform: `translate3d(${pointerOffset.x * -18}px, ${pointerOffset.y * -14 + scrollOffset}px, 0)`
        }}
        aria-hidden="true"
      />
      <div
        className={styles.glowOrange}
        style={{
          transform: `translate3d(${pointerOffset.x * 16}px, ${pointerOffset.y * 12 - scrollOffset * 0.6}px, 0)`
        }}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <CategoryBreadcrumbs label={category.breadcrumbLabel} />

        <div className={styles.heroSplit}>
          <div className={styles.heroCopyEntrance}>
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
                <span>{category.heroPrimaryCtaLabel || 'Browse Programs'}</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => onOpenDemo(category.originalCategoryTitle)}
              >
                <PhoneCall size={15} aria-hidden="true" />
                <span>{category.heroSecondaryCtaLabel || 'Talk to Training Advisor'}</span>
              </button>
            </div>
          </div>

          <div
            className={`${styles.heroVisualCard} ${styles.heroVisualEntrance}`}
            style={{
              transform: `translate3d(${pointerOffset.x * 8}px, ${pointerOffset.y * 6 + scrollOffset * 0.45}px, 0)`
            }}
          >
            <div className={styles.heroVisualFrame}>
              <img
                src={category.heroImage}
                alt={category.heroImageAlt}
                loading="eager"
                decoding="async"
                className={styles.heroVisualImg}
              />
            </div>
            <div className={styles.heroVisualMetaBar}>
              <span className={styles.heroVisualMetaTag}>
                <Layers size={13} aria-hidden="true" />
                <span>Live Architecture Topologies</span>
              </span>
              <span className={styles.heroVisualMetaSub}>
                24×7 Practical Labs · Instructor-Led
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
