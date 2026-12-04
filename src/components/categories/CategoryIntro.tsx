import React from 'react';
import { Info } from 'lucide-react';
import { CategoryIntroSectionData } from '../../types/category';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './CategoryPage.module.css';

interface CategoryIntroProps {
  note?: string;
  introSection?: CategoryIntroSectionData;
}

export const CategoryIntro: React.FC<CategoryIntroProps> = ({ note, introSection }) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.15);

  if (!note && !introSection) return null;

  return (
    <>
      {introSection && (
        <section
          ref={ref}
          className={`${styles.introSectionBand} ${styles.revealSection} ${
            isVisible ? styles.revealSectionVisible : ''
          }`}
          aria-labelledby="category-intro-heading"
        >
          <div className={styles.container}>
            <div className={styles.introEditorialGrid}>
              <div>
                <span className={styles.sectionEyebrow}>{introSection.eyebrow}</span>
                <h2 id="category-intro-heading" className={styles.sectionHeading}>
                  {introSection.heading}
                </h2>
                <p className={styles.sectionSubtext} style={{ marginTop: '0.65rem' }}>
                  {introSection.description}
                </p>
              </div>

              <div className={styles.introHighlightsGrid}>
                {introSection.highlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className={styles.introHighlightTile}
                    style={{ transitionDelay: `${Math.min(idx * 85, 320)}ms` }}
                  >
                    <span className={styles.introHighlightVal}>{item.value}</span>
                    <span className={styles.introHighlightLabel}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {note && (
        <div className={styles.introNoticeWrap}>
          <div className={styles.container}>
            <div className={styles.introNoticeCard} role="note">
              <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{note}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
