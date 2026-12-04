import React from 'react';
import { Award, ExternalLink, ShieldCheck, Star } from 'lucide-react';
import type { PartnerLogoItem, ReviewsSummaryData } from '../../types/successStory';
import { PartnerLogos } from './PartnerLogos';
import styles from './SuccessStories.module.css';

interface ReviewsRecognitionProps {
  reviews: ReviewsSummaryData;
  partners: PartnerLogoItem[];
  videoCount: number;
}

export function ReviewsRecognition({
  reviews,
  partners,
  videoCount,
}: ReviewsRecognitionProps) {
  return (
    <section
      className={styles.editorialSectionSoftBlue}
      aria-labelledby="reviews-recognition-heading"
    >
      <div className={styles.container}>
        <header className={styles.editorialHeaderRow}>
          <div>
            <span className={styles.sectionIndex}>
              <ShieldCheck size={14} aria-hidden="true" />
              CHAPTER 04 · RECOGNITION &amp; ECOSYSTEM
            </span>
            <h2 id="reviews-recognition-heading" className={styles.sectionHeading}>
              Student reviews{' '}
              <span className={styles.sectionHeadingSerif}>&amp; industry recognitions</span>
            </h2>
          </div>
          <p className={styles.sectionLead}>{reviews.subheading}</p>
        </header>

        <div className={styles.authorityGrid}>
          {/* Monumental Verified Rating Panel */}
          <div className={styles.ratingMonumentCard}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <span className={styles.googleWhitePill}>
                <img
                  src={reviews.googleLogoUrl}
                  alt="Google Reviews"
                  loading="lazy"
                  decoding="async"
                  className={styles.googleLogoImg}
                />
              </span>
              <span style={{ fontSize: '0.82rem', color: '#93c5fd', fontWeight: 600 }}>
                Verified Student Feedback
              </span>
            </div>

            <div>
              <div className={styles.ratingNumeralRow}>
                <span className={styles.ratingMonumentNum}>{reviews.rating}</span>
                <span className={styles.ratingDenominator}>/ 5.0</span>
                <div style={{ display: 'flex', gap: 4, marginLeft: 4 }} aria-label="4.8 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      size={20}
                      fill="#f59e0b"
                      stroke="#f59e0b"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <p style={{ marginTop: 10, fontSize: '1.05rem', color: '#e2e8f0', fontWeight: 600 }}>
                Based on {reviews.reviewCount}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {reviews.googleReviewsUrl && (
                <a
                  href={reviews.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  <span>Read 2,000+ Reviews on Google</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
              <a
                href={reviews.sourcePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryLightBtn}
              >
                <span>Original Success Stories Page</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Verified Archive Milestones */}
          <div className={styles.milestonesPlinth}>
            <div>
              <span className={styles.sectionIndex} style={{ marginBottom: 8 }}>
                <Award size={14} aria-hidden="true" />
                VERIFIED ARCHIVE HIGHLIGHTS
              </span>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0b2149', lineHeight: 1.25 }}>
                Documented Outcomes Across Official Student Stories
              </h3>
            </div>

            <div className={styles.milestoneFactsGrid}>
              <div className={styles.milestoneFactBox}>
                <div className={styles.milestoneFactNum}>685+</div>
                <div className={styles.milestoneFactLabel}>Verified Alumni Stories</div>
              </div>
              <div className={styles.milestoneFactBox}>
                <div className={styles.milestoneFactNum}>2,000+</div>
                <div className={styles.milestoneFactLabel}>Verified Google Reviews</div>
              </div>
              <div className={styles.milestoneFactBox}>
                <div className={styles.milestoneFactNum}>{videoCount}+</div>
                <div className={styles.milestoneFactLabel}>YouTube Video Testimonials</div>
              </div>
              <div className={styles.milestoneFactBox}>
                <div className={styles.milestoneFactNum}>{partners.length}</div>
                <div className={styles.milestoneFactLabel}>Authorized Vendor Partners</div>
              </div>
            </div>
          </div>
        </div>

        <PartnerLogos partners={partners} />
      </div>
    </section>
  );
}
