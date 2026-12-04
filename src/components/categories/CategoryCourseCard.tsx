import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, MessageSquare } from 'lucide-react';
import { CategoryListingEntry } from '../../types/category';
import { getCourseBySlug } from '../../data/courses';
import styles from './CategoryPage.module.css';

const VISUAL_MAP: Record<string, string> = {
  'ccna-training': '/assets/courses/ccna-200-301.svg',
  'ccna-automation-training': '/assets/courses/ccna-200-301.svg',
  'cisco-devnet-associate-training': '/assets/courses/ccna-200-301.svg',
  'ccnp-training': '/assets/courses/ccnp-enterprise.svg',
  'ccie-training': '/assets/courses/ccie-enterprise.svg',
  'ccnp-security-training': '/assets/courses/cisco-ftd.svg',
  'ccie-security-training': '/assets/courses/cisco-ftd.svg',
  'cisco-ise-training': '/assets/courses/cisco-asa.svg',
  'vpn-training': '/assets/courses/cisco-ftd.svg',
  'sd-wan-training': '/assets/courses/cisco-sdwan.svg',
  'cisco-sda-training': '/assets/courses/cisco-sdaccess.svg',
  'palo-alto-firewall-training': '/assets/courses/palo-alto-pcnse.svg',
  'fortinet-firewall-training': '/assets/courses/fortinet-nse.svg',
  'checkpoint-firewall-training': '/assets/courses/checkpoint-ccse.svg',
  'multi-vendor-training': '/assets/courses/multivendor-firewall.svg',
  'f5-training': '/assets/courses/f5-load-balancer.svg',
  'ethical-hacking-training': '/assets/courses/ceh-ethical-hacking.svg',
  'aws-solution-architect-associate-training': '/assets/courses/aws-solutions-architect.svg',
  'aws-advanced-networking-specialty': '/assets/courses/aws-advanced-networking.svg',
  'ansible-for-network-engineers': '/assets/courses/cisco-sdwan.svg',
  'ansible-network-automation-training': '/assets/courses/ccnp-enterprise.svg',
  'job-guaranteed-training-for-network-engineers': '/assets/courses/job-guaranteed-network.svg',
  'job-guaranteed-training-for-cyber-security-engineers': '/assets/courses/job-guaranteed-cyber.svg'
};

function conciseText(text: string, maxChars = 148): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const trimmed = clean.slice(0, maxChars - 3).replace(/\s+\S*$/, '');
  return `${trimmed}...`;
}

function protectNumbers(text: string): string {
  return text
    .replace(/(\d+)-(\d+)/g, '$1\u2011$2')
    .replace(/(Multi|SD|BIG|PCNSA|Pre|Real)-(Track|WAN|Access|IP|OS|Requisites)/gi, '$1\u2011$2');
}

interface CategoryCourseCardProps {
  listing: CategoryListingEntry;
  onOpenDemo: (courseTitle?: string) => void;
  staggerIndex?: number;
  revealed?: boolean;
}

export const CategoryCourseCard: React.FC<CategoryCourseCardProps> = ({
  listing,
  onOpenDemo,
  staggerIndex = 0,
  revealed = true
}) => {
  const course = listing.courseSlug ? getCourseBySlug(listing.courseSlug) : undefined;

  const visualSrc =
    (course && VISUAL_MAP[course.slug]) ||
    listing.fallbackImage ||
    '/assets/courses/ccna-200-301.svg';
  const categoryBadge = course?.category || listing.fallbackBadge || 'Networking';
  const examBadge = course?.examCode
    ? course.examCode.split('(')[0].split('+')[0].trim()
    : listing.sourceUnavailable404
      ? 'Direct Enquiry'
      : 'Instructor-Led';
  const description = conciseText(course?.heroDescription || listing.fallbackDescription || '');
  const durationLabel = (course?.duration || listing.fallbackDuration || 'Instructor-Led')
    .split('(')[0]
    .split('/')[0]
    .trim();
  const modCount = course?.curriculum.length || 0;

  return (
    <article
      className={`${styles.courseCard} ${styles.staggerCard} ${
        revealed ? styles.staggerCardVisible : ''
      }`}
      style={{ transitionDelay: `${Math.min(staggerIndex * 95, 380)}ms` }}
    >
      <div className={styles.cardMedia}>
        <div className={styles.cardMediaGrid} aria-hidden="true" />
        <div className={styles.cardTopBadges}>
          <span className={styles.cardCategoryBadge}>{categoryBadge}</span>
          <span className={styles.cardExamBadge}>{examBadge}</span>
        </div>
        <img
          src={visualSrc}
          alt={course?.heroImageAlt || `${listing.originalTitle} architecture diagram`}
          loading="lazy"
          decoding="async"
          className={styles.cardImg}
        />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{protectNumbers(listing.originalTitle)}</h3>
        <p className={styles.cardDesc}>{description}</p>

        <div className={styles.cardMetaPills}>
          <span className={styles.metaPill}>
            <Clock size={12} color="#0284c7" aria-hidden="true" />
            <span>{durationLabel}</span>
          </span>
          {modCount > 0 && (
            <span className={styles.metaPill}>
              <BookOpen size={12} color="#0284c7" aria-hidden="true" />
              <span>
                {modCount} {modCount === 1 ? 'Module' : 'Modules'}
              </span>
            </span>
          )}
        </div>

        <div className={styles.cardActions}>
          {course ? (
            <Link to={`/courses/${course.slug}/`} className={styles.viewCourseBtn}>
              <span>View Course</span>
              <ArrowRight size={14} className={styles.viewCourseArrow} aria-hidden="true" />
            </Link>
          ) : listing.companionSlug ? (
            <Link to={`/courses/${listing.companionSlug}/`} className={styles.viewCourseBtn}>
              <span>{listing.companionLabel || 'View Course'}</span>
              <ArrowRight size={14} className={styles.viewCourseArrow} aria-hidden="true" />
            </Link>
          ) : null}

          <button
            type="button"
            className={styles.enquireBtn}
            onClick={() => onOpenDemo(listing.originalTitle)}
          >
            <MessageSquare size={13} aria-hidden="true" />
            <span>Enquire Now</span>
          </button>
        </div>
      </div>
    </article>
  );
};
