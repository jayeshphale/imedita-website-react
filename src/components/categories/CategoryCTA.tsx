import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck2, PhoneCall } from 'lucide-react';
import styles from './CategoryPage.module.css';

interface CategoryCTAProps {
  categoryTitle: string;
  onOpenDemo: (courseTitle?: string) => void;
}

export const CategoryCTA: React.FC<CategoryCTAProps> = ({ categoryTitle, onOpenDemo }) => {
  return (
    <section className={styles.ctaSection} aria-label="Book counseling or free demo session">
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
            1-on-1 Career Roadmap &amp; Batch Schedule
          </span>
          <h2 className={styles.ctaTitle}>
            Not Sure Which {categoryTitle} Course Fits Your Career Goal?
          </h2>
          <p className={styles.ctaSub}>
            Speak with an I-Medita academic advisor for a personalized certification roadmap, upcoming
            classroom/online batch timings, and live lab demonstrations.
          </p>
          <div className={styles.ctaButtons}>
            <button
              type="button"
              onClick={() => onOpenDemo(categoryTitle)}
              className={styles.primaryBtn}
            >
              <CalendarCheck2 size={17} />
              Book Free Demo &amp; Consultation
            </button>
            <Link to="/contact/" className={styles.secondaryBtn}>
              <PhoneCall size={16} />
              Contact Training Advisor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
