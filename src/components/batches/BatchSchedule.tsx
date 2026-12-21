import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Monitor,
  RefreshCw,
  User
} from 'lucide-react';
import {
  filterBatchesByCourseSlug,
  filterHomepageBatches,
  HomepageCategoryTab,
  LiveBatchRecord,
  useBatchFeed
} from '../../services/batchFeedService';
import styles from './BatchSchedule.module.css';

export interface BatchScheduleProps {
  variant: 'homepage' | 'course';
  courseSlug?: string;
  courseName?: string;
  sectionId?: string;
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  onOpenDemo?: (courseLabel?: string) => void;
}

const HOMEPAGE_TABS: Array<{ id: HomepageCategoryTab; label: string }> = [
  { id: 'all', label: 'All Upcoming Batches' },
  { id: 'enterprise', label: 'Cisco & Enterprise' },
  { id: 'security', label: 'Cybersecurity & Firewalls' },
  { id: 'cloud', label: 'Cloud & SD-WAN' }
];

function getStatusBadgeClass(batch: LiveBatchRecord): string {
  if (batch.isFullOrSoldOut) return styles.statusFull;
  if (/\b(filling|few|limited)\b/i.test(`${batch.availabilityStatus} ${batch.seatInformation}`)) {
    return styles.statusFilling;
  }
  return styles.statusOpen;
}

function getModeBadgeClass(mode: string): string {
  if (/classroom|hybrid|campus|pune/i.test(mode)) {
    return `${styles.modeBadge} ${styles.modeBadgeClassroom}`;
  }
  if (/online|live/i.test(mode)) {
    return `${styles.modeBadge} ${styles.modeBadgeOnline}`;
  }
  return styles.modeBadge;
}

export const BatchSchedule: React.FC<BatchScheduleProps> = ({
  variant,
  courseSlug,
  courseName,
  sectionId = 'batches',
  eyebrow,
  heading,
  subtext,
  onOpenDemo
}) => {
  const { status, batches, lastUpdatedIso, errorMessage, refresh } = useBatchFeed();
  const [activeTab, setActiveTab] = useState<HomepageCategoryTab>('all');

  const homepageAllCount = useMemo(
    () => (variant === 'homepage' ? filterHomepageBatches(batches, 'all').length : 0),
    [variant, batches]
  );

  const visibleBatches = useMemo(() => {
    if (variant === 'homepage') {
      return filterHomepageBatches(batches, activeTab);
    }
    return filterBatchesByCourseSlug(batches, courseSlug);
  }, [variant, batches, activeTab, courseSlug]);

  const resolvedEyebrow =
    eyebrow || (variant === 'homepage' ? 'Upcoming Live Batches' : 'Live Batch Schedule');
  const resolvedHeading =
    heading ||
    (variant === 'homepage'
      ? 'Reserve Your Seat in Upcoming Schedules'
      : `Upcoming ${courseName || 'Course'} Batches`);
  const resolvedSubtext =
    subtext ||
    (variant === 'homepage'
      ? 'Live classroom (Baner, Pune) and instructor-led online schedules synchronized directly with admissions.'
      : `Live classroom and interactive online dates for ${courseName || 'this program'}.`);

  const triggerEnquiry = (batch?: LiveBatchRecord) => {
    if (!onOpenDemo) return;
    if (batch) {
      onOpenDemo(`${batch.courseName} - ${batch.startDateLabel}`);
      return;
    }
    onOpenDemo(courseName ? `${courseName} Batch Enquiry` : 'Upcoming Batch Enquiry');
  };

  const renderAction = (batch: LiveBatchRecord, fullWidth = false) => {
    const btnClasses = `${styles.actionBtn} ${batch.isFullOrSoldOut ? styles.actionBtnWaitlist : ''} ${
      fullWidth ? styles.mobileFullWidthBtn : ''
    }`;

    if (!batch.isFullOrSoldOut && batch.registrationUrl && /^https?:\/\//i.test(batch.registrationUrl)) {
      return (
        <a
          href={batch.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnClasses}
        >
          <span>Register Now</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      );
    }

    const label = batch.isFullOrSoldOut ? 'Enquire Next Date' : 'Book Seat';

    if (onOpenDemo) {
      return (
        <button
          type="button"
          className={btnClasses}
          onClick={() => triggerEnquiry(batch)}
          aria-label={`${label} for ${batch.batchTitle || batch.courseName} starting ${batch.startDateLabel}`}
        >
          <span>{label}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      );
    }

    const fallbackHref = batch.enquiryUrl || `/courses/${batch.courseSlug}/`;
    return (
      <Link to={fallbackHref} className={btnClasses}>
        <span>{label}</span>
        <ArrowRight size={13} aria-hidden="true" />
      </Link>
    );
  };

  const isLoading = status === 'idle' || status === 'loading';
  const showHomepageTabs = variant === 'homepage' && status === 'ready' && homepageAllCount > 0;

  return (
    <section
      className={`${styles.section} ${variant === 'course' ? styles.sectionCompact : ''}`}
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
    >
      <div className={styles.container}>
        <div className={styles.headerBlock}>
          <div className={styles.eyebrowBadge}>
            <Calendar size={13} aria-hidden="true" />
            <span>{resolvedEyebrow}</span>
          </div>
          <h2 className={styles.heading} id={`${sectionId}-heading`}>
            {resolvedHeading}
          </h2>
          <p className={styles.subtext}>{resolvedSubtext}</p>
        </div>

        {showHomepageTabs && (
          <div className={styles.tabsBar} role="tablist" aria-label="Filter upcoming batches by track">
            {HOMEPAGE_TABS.map((tab) => {
              const count = filterHomepageBatches(batches, tab.id).length;
              if (tab.id !== 'all' && count === 0) return null;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`${styles.tabBtn} ${selected ? styles.tabBtnActive : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        )}

        {isLoading && (
          <div className={styles.skeletonCard} role="status" aria-live="polite" aria-label="Loading upcoming batches">
            <div className={styles.skeletonRow} />
            <div className={styles.skeletonRow} />
            <div className={styles.skeletonRow} />
            <span className={styles.secondaryMeta}>Loading live batch schedule...</span>
          </div>
        )}

        {status === 'error' && (
          <div className={styles.stateCard} role="alert" aria-live="polite">
            <div className={`${styles.stateIconWrap} ${styles.stateIconError}`}>
              <AlertCircle size={22} aria-hidden="true" />
            </div>
            <h3 className={styles.stateTitle}>Live batch schedule is temporarily unavailable</h3>
            <p className={styles.stateDesc}>
              {errorMessage || 'We could not load live batch dates right now.'} Please retry or request the latest cohort dates directly from admissions.
            </p>
            <div className={styles.stateActions}>
              <button type="button" className={styles.secondaryBtn} onClick={() => void refresh()}>
                <RefreshCw size={14} aria-hidden="true" />
                <span>Retry Feed</span>
              </button>
              {onOpenDemo ? (
                <button type="button" className={styles.actionBtn} onClick={() => triggerEnquiry()}>
                  <span>Request Batch Dates</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              ) : (
                <Link to="/contact/" className={styles.actionBtn}>
                  <span>Contact Admissions</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        )}

        {status === 'ready' && visibleBatches.length === 0 && (
          <div className={styles.stateCard} aria-live="polite">
            <div className={styles.stateIconWrap}>
              <Calendar size={22} aria-hidden="true" />
            </div>
            <h3 className={styles.stateTitle}>Upcoming batch dates will be announced soon.</h3>
            <p className={styles.stateDesc}>
              {variant === 'course' && courseName
                ? `Admissions are open for upcoming ${courseName} weekday, weekend, and 1-on-1 fast-track cohorts. Request priority notification when the next schedule opens.`
                : 'New weekday, weekend, and fast-track cohort dates are being finalized by our academic team. Request priority schedule updates from admissions.'}
            </p>
            <div className={styles.stateActions}>
              {onOpenDemo ? (
                <button type="button" className={styles.actionBtn} onClick={() => triggerEnquiry()}>
                  <span>Enquire for Next Batch</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              ) : (
                <Link to="/contact/" className={styles.actionBtn}>
                  <span>Enquire for Next Batch</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
              {variant === 'homepage' && (
                <Link to="/courses/" className={styles.secondaryBtn}>
                  <span>Explore All 23 Courses</span>
                </Link>
              )}
            </div>
          </div>
        )}

        {status === 'ready' && visibleBatches.length > 0 && (
          <>
            {/* Desktop Interactive Table */}
            <div className={styles.desktopTableWrapper}>
              <table
                className={styles.table}
                aria-label={
                  variant === 'homepage'
                    ? 'Upcoming Live Batches Schedule'
                    : `Upcoming ${courseName || ''} Batches Schedule`
                }
              >
                <thead>
                  <tr>
                    <th scope="col">{variant === 'homepage' ? 'Course & Cohort' : 'Batch Cohort'}</th>
                    <th scope="col">Start Date</th>
                    <th scope="col">Schedule &amp; Timing</th>
                    <th scope="col">Training Mode</th>
                    <th scope="col">Availability</th>
                    <th scope="col" style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleBatches.map((batch) => (
                    <tr key={batch.batchId}>
                      <td>
                        <div className={styles.courseCell}>
                          {variant === 'homepage' ? (
                            <Link to={`/courses/${batch.courseSlug}/`} className={styles.courseTitleLink}>
                              {batch.courseName}
                            </Link>
                          ) : (
                            <span className={styles.primaryTitle}>{batch.batchTitle}</span>
                          )}
                          <span className={styles.secondaryMeta}>
                            {variant === 'homepage' && batch.batchTitle !== batch.courseName
                              ? batch.batchTitle
                              : batch.duration || batch.labEnvironment || batch.batchId}
                          </span>
                          {batch.trainerName && (
                            <span className={styles.secondaryMeta}>
                              <User size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                              Mentor: {batch.trainerName}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className={styles.primaryTitle}>{batch.startDateLabel}</div>
                        {batch.duration && variant === 'homepage' && (
                          <div className={styles.secondaryMeta}>{batch.duration}</div>
                        )}
                      </td>
                      <td>
                        <div className={styles.inlineMetaRow}>
                          <span>{batch.days || 'Flexible Schedule'}</span>
                        </div>
                        {batch.timing && (
                          <div className={styles.secondaryMeta}>
                            <Clock size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                            {batch.timing}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={getModeBadgeClass(batch.deliveryMode)}>
                          <Monitor size={12} aria-hidden="true" />
                          <span>{batch.deliveryMode || 'Classroom & Live Online'}</span>
                        </span>
                        {batch.labEnvironment && (
                          <div className={styles.secondaryMeta} style={{ marginTop: 4 }}>
                            {batch.labEnvironment}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={`${styles.statusBadge} ${getStatusBadgeClass(batch)}`}>
                          <span className={styles.statusDot} aria-hidden="true" />
                          <span>{batch.availabilityStatus}</span>
                        </span>
                        {batch.seatInformation &&
                          batch.seatInformation.toLowerCase() !== batch.availabilityStatus.toLowerCase() && (
                            <div className={styles.secondaryMeta} style={{ marginTop: 4 }}>
                              {batch.seatInformation}
                            </div>
                          )}
                      </td>
                      <td style={{ textAlign: 'right' }}>{renderAction(batch)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Stack */}
            <div className={styles.mobileCardsList}>
              {visibleBatches.map((batch) => (
                <article key={batch.batchId} className={styles.mobileCard}>
                  <div className={styles.mobileCardHeader}>
                    <div className={styles.courseCell}>
                      {variant === 'homepage' ? (
                        <Link to={`/courses/${batch.courseSlug}/`} className={styles.courseTitleLink}>
                          {batch.courseName}
                        </Link>
                      ) : (
                        <span className={styles.primaryTitle}>{batch.batchTitle}</span>
                      )}
                      {batch.batchTitle && batch.batchTitle !== batch.courseName && (
                        <span className={styles.secondaryMeta}>{batch.batchTitle}</span>
                      )}
                    </div>
                    <span className={`${styles.statusBadge} ${getStatusBadgeClass(batch)}`}>
                      <span className={styles.statusDot} aria-hidden="true" />
                      <span>{batch.availabilityStatus}</span>
                    </span>
                  </div>

                  <div className={styles.mobileMetaGrid}>
                    <div className={styles.mobileMetaCell}>
                      <span className={styles.mobileMetaLabel}>Start Date</span>
                      <span className={styles.mobileMetaVal}>{batch.startDateLabel}</span>
                    </div>
                    <div className={styles.mobileMetaCell}>
                      <span className={styles.mobileMetaLabel}>Schedule</span>
                      <span className={styles.mobileMetaVal}>{batch.days || 'Flexible Schedule'}</span>
                    </div>
                    <div className={styles.mobileMetaCell}>
                      <span className={styles.mobileMetaLabel}>Timing</span>
                      <span className={styles.mobileMetaVal}>{batch.timing || 'TBA with Admissions'}</span>
                    </div>
                    <div className={styles.mobileMetaCell}>
                      <span className={styles.mobileMetaLabel}>Mode</span>
                      <span className={styles.mobileMetaVal}>{batch.deliveryMode || 'Online / Classroom'}</span>
                    </div>
                    {batch.duration && (
                      <div className={styles.mobileMetaCell}>
                        <span className={styles.mobileMetaLabel}>Duration</span>
                        <span className={styles.mobileMetaVal}>{batch.duration}</span>
                      </div>
                    )}
                    {batch.trainerName && (
                      <div className={styles.mobileMetaCell}>
                        <span className={styles.mobileMetaLabel}>Trainer</span>
                        <span className={styles.mobileMetaVal}>{batch.trainerName}</span>
                      </div>
                    )}
                  </div>

                  {renderAction(batch, true)}
                </article>
              ))}
            </div>
          </>
        )}

        <div className={styles.feedMetaFooter}>
          <span>
            Live schedule synced from Google Sheets (auto-refreshes every 5 minutes
            {lastUpdatedIso ? ` • Last checked ${new Date(lastUpdatedIso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}` : ''}
            ).
          </span>
          <button
            type="button"
            className={styles.refreshTriggerBtn}
            onClick={() => void refresh()}
            aria-label="Refresh batch schedule"
          >
            <RefreshCw size={12} aria-hidden="true" />
            <span>Refresh Schedule</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BatchSchedule;
