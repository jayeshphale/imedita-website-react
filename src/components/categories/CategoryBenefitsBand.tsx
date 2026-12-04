import React from 'react';
import { Award, Layers, Network, Terminal } from 'lucide-react';
import { CategoryBenefitItem } from '../../types/category';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './CategoryPage.module.css';

interface CategoryBenefitsBandProps {
  section?: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: CategoryBenefitItem[];
  };
}

function BenefitIcon({ iconKey }: { iconKey: CategoryBenefitItem['iconKey'] }) {
  switch (iconKey) {
    case 'architecture':
      return <Layers size={20} aria-hidden="true" />;
    case 'networking':
      return <Network size={20} aria-hidden="true" />;
    case 'labs':
      return <Terminal size={20} aria-hidden="true" />;
    case 'mentorship':
    default:
      return <Award size={20} aria-hidden="true" />;
  }
}

export const CategoryBenefitsBand: React.FC<CategoryBenefitsBandProps> = ({ section }) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.12);

  if (!section || section.items.length === 0) return null;

  return (
    <section
      ref={ref}
      className={`${styles.benefitsSectionBand} ${styles.revealSection} ${
        isVisible ? styles.revealSectionVisible : ''
      }`}
      aria-labelledby="category-benefits-heading"
    >
      <div className={styles.container}>
        <div className={styles.catalogHeaderRow} style={{ marginBottom: '2rem' }}>
          <div>
            <span className={styles.sectionEyebrow}>{section.eyebrow}</span>
            <h2 id="category-benefits-heading" className={styles.sectionHeading}>
              {section.heading}
            </h2>
            <p className={styles.sectionSubtext}>{section.subheading}</p>
          </div>
        </div>

        <div className={styles.benefitsGrid}>
          {section.items.map((item, idx) => (
            <article
              key={item.title}
              className={`${styles.benefitCard} ${styles.staggerCard} ${
                isVisible ? styles.staggerCardVisible : ''
              }`}
              style={{ transitionDelay: `${Math.min(idx * 95, 360)}ms` }}
            >
              <div className={styles.benefitTopRow}>
                <span className={styles.benefitIconBox}>
                  <BenefitIcon iconKey={item.iconKey} />
                </span>
                <span className={styles.benefitMetricPill}>{item.metric}</span>
              </div>
              <h3 className={styles.benefitTitle}>{item.title}</h3>
              <p className={styles.benefitDesc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
