import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, BookOpen, Compass, PhoneCall } from 'lucide-react';
import { upsertMeta } from '../utils/seoHelpers';
import styles from './NotFoundPage.module.css';

export function NotFoundPage({ entityLabel = 'Page' }) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `404 — ${entityLabel} Not Found | I-Medita`;
    document.querySelector('link[rel="canonical"]')?.remove();
    upsertMeta('name', 'robots', 'noindex, nofollow');
    upsertMeta(
      'name',
      'description',
      'The requested I-Medita page could not be found. Browse our Cisco, Cybersecurity, Cloud training tracks, trainers, or contact admissions.'
    );
    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => {
      document.title = prevTitle;
      document.querySelector('meta[name="robots"]')?.remove();
    };
  }, [entityLabel]);

  return (
    <section className={styles.notFoundSection} aria-labelledby="not-found-heading">
      <div className={styles.card}>
        <div className={styles.codeBadge}>
          <AlertCircle size={15} aria-hidden="true" />
          <span>HTTP 404 · Not Found</span>
        </div>

        <h1 id="not-found-heading" className={styles.heading}>
          We Could Not Find That {entityLabel}
        </h1>

        <p className={styles.description}>
          The URL you requested may have moved or does not exist. Explore our global training courses,
          certification categories, or speak with our Pune admissions team directly.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <Link to="/courses/" className={styles.secondaryBtn}>
            <BookOpen size={16} aria-hidden="true" />
            <span>Browse All Courses</span>
          </Link>
          <Link to="/contact/" className={styles.secondaryBtn}>
            <PhoneCall size={16} aria-hidden="true" />
            <span>Contact Admissions</span>
          </Link>
        </div>

        <p className={styles.quickLinksTitle}>Popular Destinations</p>
        <div className={styles.quickLinks}>
          <Link to="/courses/ccna-training/" className={styles.quickLink}>
            CCNA (200-301)
          </Link>
          <Link to="/courses/ccie-training/" className={styles.quickLink}>
            CCIE Enterprise
          </Link>
          <Link to="/courses/palo-alto-firewall-training/" className={styles.quickLink}>
            Palo Alto Firewalls
          </Link>
          <Link to="/courses/aws-solution-architect-associate-training/" className={styles.quickLink}>
            AWS Solutions Architect
          </Link>
          <Link to="/trainers/" className={styles.quickLink}>
            CCIE Trainers
          </Link>
          <Link to="/blog/" className={styles.quickLink}>
            Engineering Blogs
          </Link>
          <Link to="/vouchers/" className={styles.quickLink}>
            Exam Vouchers
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
