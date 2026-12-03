import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import styles from './SuccessStories.module.css';

interface SuccessStoriesCTAProps {
  onTalkToExpert: () => void;
}

export function SuccessStoriesCTA({ onTalkToExpert }: SuccessStoriesCTAProps) {
  return (
    <section className={styles.manifestoBand} aria-label="Explore training programs">
      <div className={styles.container}>
        <div className={styles.manifestoGrid}>
          <div>
            <h2 className={styles.manifestoTitle}>
              Take a Leap into Your Dream Career with Our Industry-Aligned Courses.
            </h2>
            <p className={styles.sectionLead} style={{ marginBottom: 16 }}>
              Start your journey towards a rewarding career today across structured specialization
              tracks:
            </p>
            <div className={styles.trackQuickPills}>
              <Link to="/course-category/job-guarantee-courses/" className={styles.trackLinkPill}>
                <span>Job Guarantee Programs</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/course-category/cisco-certifications/" className={styles.trackLinkPill}>
                <span>Cisco Certifications</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/course-category/cyber-security/" className={styles.trackLinkPill}>
                <span>Cyber Security Tracks</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.manifestoActions}>
            <Link to="/course-category/cisco-certifications/" className={styles.outlineDarkBtn}>
              <span>Explore Our Courses</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button type="button" onClick={onTalkToExpert} className={styles.primaryBtn}>
              <PhoneCall size={16} aria-hidden="true" />
              <span>Talk to a Training Expert</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
