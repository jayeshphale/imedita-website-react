import React, { useCallback, useEffect, useState } from 'react';
import { Award, Server, ShieldCheck, X } from 'lucide-react';
import { ContactEnquiryForm } from '../contact/ContactEnquiryForm';
import styles from './DemoBookingModal.module.css';

export const DemoBookingModal = ({ isOpen, onClose, preselectedCourse = '' }) => {
  const [livePreview, setLivePreview] = useState({
    name: '',
    program: preselectedCourse?.trim() || 'Cisco CCNA (200-301) & Network Security',
    learningMode: 'Classroom (Pune Center)'
  });
  const [submittedState, setSubmittedState] = useState({
    submitted: false,
    persisted: false
  });

  const handleCloseModal = useCallback(() => {
    setSubmittedState({ submitted: false, persisted: false });
    onClose();
  }, [onClose]);

  const handleLiveValuesChange = useCallback((values) => {
    setLivePreview(values);
  }, []);

  const handleSubmittedChange = useCallback((submitted, result) => {
    setSubmittedState({
      submitted,
      persisted: Boolean(result?.persisted)
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleCloseModal]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleCloseModal();
        }
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
      >
        {/* Left Visual Blueprint & Live Interactive Demo Pass */}
        <aside className={styles.leftPanel} aria-label="Demo Session Overview">
          <div className={styles.blueprintGrid} aria-hidden="true" />
          <div className={styles.orbSky} aria-hidden="true" />
          <div className={styles.orbOrange} aria-hidden="true" />

          <div className={styles.leftTop}>
            <div className={styles.livePill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>Free 2-Hour Practical Demo</span>
            </div>
            <h2 className={styles.leftTitle}>
              Test Drive Real{' '}
              <span className={styles.leftAccent}>Hardware Racks</span> Before You Enroll
            </h2>
            <p className={styles.leftSub}>
              Experience live router, switch, and firewall labs with Senior CCIE mentors — zero fees
              or commitment required.
            </p>
          </div>

          {/* Live Dynamic Demo Pass Preview */}
          <div className={styles.livePassCard}>
            <div className={styles.passHeader}>
              <span>I-Medita Demo Pass</span>
              <span className={styles.passStatusTag}>
                {submittedState.submitted
                  ? submittedState.persisted
                    ? 'Received'
                    : 'Ready to Send'
                  : 'Instant Preview'}
              </span>
            </div>
            <div className={styles.passRows}>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Track</span>
                <span className={styles.passVal} title={livePreview.program}>
                  {livePreview.program}
                </span>
              </div>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Format</span>
                <span className={styles.passVal}>{livePreview.learningMode}</span>
              </div>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Attendee</span>
                <span className={styles.passVal}>{livePreview.name.trim() || 'Your Name'}</span>
              </div>
            </div>
          </div>

          <div className={styles.perksList}>
            <div className={styles.perkItem}>
              <span className={styles.perkIcon} aria-hidden="true">
                <Server size={14} />
              </span>
              <span>24×7 Multi-Vendor Rack &amp; Firewall CLI Demo</span>
            </div>
            <div className={styles.perkItem}>
              <span className={styles.perkIcon} aria-hidden="true">
                <Award size={14} />
              </span>
              <span>1-on-1 Roadmap with CCIE Certified Mentors</span>
            </div>
            <div className={styles.perkItem}>
              <span className={styles.perkIcon} aria-hidden="true">
                <ShieldCheck size={14} />
              </span>
              <span>Includes Syllabus PDF &amp; Placement Guide</span>
            </div>
          </div>
        </aside>

        {/* Right Interactive Booking Form (Unified Contact HubSpot Form) */}
        <div className={styles.rightPanel}>
          <div className={styles.headerRow}>
            <div>
              <h3 id="demo-modal-title" className={styles.modalTitle}>
                {submittedState.submitted
                  ? submittedState.persisted
                    ? 'Demo Request Received!'
                    : 'Complete Your Demo Request'
                  : 'Book Your Free Practical Demo'}
              </h3>
              <p className={styles.modalSubtitle}>
                {submittedState.submitted
                  ? submittedState.persisted
                    ? 'Counselor & lab orientation details are ready below.'
                    : 'CRM storage is inactive here — send your pre-filled details via WhatsApp or Email below.'
                  : 'Fill in your details below — takes less than 20 seconds.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCloseModal}
              className={`${styles.closeBtn} ${styles.closeBtnFloatingMobile}`}
              aria-label="Close booking dialog"
            >
              <X size={18} />
            </button>
          </div>

          <ContactEnquiryForm
            compact
            formType="contact"
            defaultCourse={preselectedCourse}
            submitLabel="Request Free Demo Pass"
            submittingLabel="Preparing Request..."
            resetLabel="Done, Back to Page"
            messagePlaceholder="Preferred batch timing (Weekday / Weekend) or lab questions..."
            trustText="100% Free Practical Session • Zero Spam Assurance"
            onLiveValuesChange={handleLiveValuesChange}
            onSubmittedChange={handleSubmittedChange}
            onSuccessReset={handleCloseModal}
          />
        </div>
      </div>
    </div>
  );
};
