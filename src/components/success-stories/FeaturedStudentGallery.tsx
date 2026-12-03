import React, { useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import type { FeaturedStudent } from '../../types/successStory';
import styles from './SuccessStories.module.css';

interface FeaturedStudentGalleryProps {
  students: FeaturedStudent[];
}

export function FeaturedStudentGallery({ students }: FeaturedStudentGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const currentStudent = students[activeIndex] || students[0];
  if (!currentStudent) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + students.length) % students.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % students.length);
  };

  return (
    <section
      id="featured-spotlights"
      ref={sectionRef}
      className={`${styles.editorialSection} ${styles.revealBlock} ${
        isVisible ? styles.revealVisible : ''
      }`}
      aria-labelledby="featured-spotlights-heading"
    >
      <div className={styles.container}>
        <header className={styles.editorialHeaderRow}>
          <div>
            <span className={styles.sectionIndex}>CHAPTER 01 · FEATURED ALUMNI</span>
            <h2 id="featured-spotlights-heading" className={styles.sectionHeading}>
              Real Outcomes,{' '}
              <span className={styles.sectionHeadingSerif}>Verified Careers</span>
            </h2>
          </div>
          <p className={styles.sectionLead}>
            Meet nine I-Medita graduates showcased for securing engineering roles across global
            IT services, cybersecurity, and telecommunications leaders.
          </p>
        </header>

        {/* Active Editorial Feature Spread */}
        <div className={styles.spotlightStage}>
          <div className={styles.spotlightFrame}>
            <img
              key={currentStudent.id}
              src={currentStudent.imageUrl}
              alt={`${currentStudent.name} placed at ${currentStudent.company}`}
              loading="eager"
              decoding="async"
              className={styles.spotlightImg}
            />
          </div>

          <div className={styles.spotlightCopy}>
            <span className={styles.spotlightCounter}>
              FEATURED ALUMNUS {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(students.length).padStart(2, '0')}
            </span>

            <h3 className={styles.spotlightStudentName}>{currentStudent.name}</h3>

            <span className={styles.spotlightCompanyBadge}>
              <Award size={15} aria-hidden="true" />
              <span>Placed at {currentStudent.company}</span>
            </span>

            <blockquote className={styles.spotlightQuote}>
              “Real hardware lab exposure, multi-vendor troubleshooting practice, and mentor
              guidance helped bridge the gap between classroom concepts and enterprise readiness.”
            </blockquote>

            <div className={styles.spotlightNavRow}>
              <button
                type="button"
                onClick={handlePrev}
                className={styles.circleIconBtn}
                aria-label="Previous featured alumni story"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className={styles.circleIconBtn}
                aria-label="Next featured alumni story"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <span style={{ fontSize: '0.84rem', color: '#64748b', fontWeight: 600 }}>
                Select any graduate below to preview
              </span>
            </div>
          </div>
        </div>

        {/* Contact Sheet Thumbnail Index for All 9 Featured Students */}
        <div
          className={styles.contactSheetGrid}
          role="listbox"
          aria-label="Select featured alumnus"
        >
          {students.map((student, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={student.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`${styles.contactTile} ${isSelected ? styles.contactTileActive : ''}`}
              >
                <div className={styles.contactThumbBox}>
                  <img
                    src={student.imageUrl}
                    alt={`${student.name} — ${student.company}`}
                    loading="lazy"
                    decoding="async"
                    className={styles.contactThumbImg}
                  />
                </div>
                <div className={styles.contactMeta}>
                  <p className={styles.contactName}>{student.name}</p>
                  <p className={styles.contactCompany}>{student.company}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
