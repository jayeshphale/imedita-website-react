import React from 'react';
import { ArrowUpRight, CalendarCheck2, PhoneCall } from 'lucide-react';
import { CategoryCtaOverride } from '../../types/category';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './CategoryPage.module.css';

interface CategoryCTAProps {
  categoryTitle: string;
  ctaOverride?: CategoryCtaOverride;
  onOpenDemo: (courseTitle?: string) => void;
}

export const CategoryCTA: React.FC<CategoryCTAProps> = ({
  categoryTitle,
  ctaOverride,
  onOpenDemo
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.15);

  const eyebrow = ctaOverride?.eyebrow || '1-on-1 Career Roadmap & Batch Schedule';
  const heading =
    ctaOverride?.heading || `Not Sure Which ${categoryTitle} Course Fits Your Career Goal?`;
  const description =
    ctaOverride?.description ||
    'Speak with an I-Medita academic advisor for a personalized certification roadmap, upcoming classroom/online batch timings, and live lab demonstrations.';
  const primaryLabel = ctaOverride?.primaryLabel || 'Book Free Demo & Consultation';
  const secondaryLabel = ctaOverride?.secondaryLabel || 'Request a Callback';

  return (
    <section
      ref={ref}
      className={`${styles.ctaSection} ${styles.revealSection} ${
        isVisible ? styles.revealSectionVisible : ''
      }`}
      aria-label="Book counseling or free demo session"
    >
      <div className={styles.ctaBackdropGrid} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.ctaCard}>
          <span
            className={styles.sectionEyebrow}
            style={{
              background: 'rgba(56, 189, 248, 0.16)',
              color: '#7dd3fc',
              border: '1px solid rgba(56, 189, 248, 0.32)'
            }}
          >
            {eyebrow}
          </span>
          <h2 className={styles.ctaTitle}>{heading}</h2>
          <p className={styles.ctaSub}>{description}</p>
          <div className={styles.ctaButtons}>
            {ctaOverride?.primaryLabel ? (
              <a href="#category-catalog" className={styles.primaryBtn}>
                <span>{primaryLabel}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenDemo(categoryTitle)}
                className={styles.primaryBtn}
              >
                <CalendarCheck2 size={17} aria-hidden="true" />
                <span>{primaryLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenDemo(categoryTitle)}
              className={styles.secondaryBtn}
            >
              <PhoneCall size={16} aria-hidden="true" />
              <span>{secondaryLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
