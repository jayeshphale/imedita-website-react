import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  User,
  X
} from 'lucide-react';
import { submitEnquiry } from '../../utils/enquiryClient';
import styles from './DemoBookingModal.module.css';

const DEFAULT_COURSES = [
  'Cisco CCNA (200-301) & Enterprise Security',
  'CCNP Enterprise (ENCOR + ENARSI)',
  'CCNP Security & Cisco Firepower',
  'Multi-Track Job Guarantee Network Engineer',
  'Cyber Security Job Guarantee Track',
  'Palo Alto Networks Firewall (PCNSA / PCNSE)',
  'Fortinet FortiGate Firewall (NSE 4-7)',
  'Check Point Quantum Security (CCSA / CCSE)',
  'EC-Council CEH v13 (Certified Ethical Hacker)',
  'Cisco SD-WAN (ENSDWI) & SD-Access',
  'Red Hat Ansible Network Automation',
  'AWS Solutions Architect & Advanced Networking'
];

const COUNTRY_CODES = ['+91', '+1', '+44', '+971', '+65', '+61', '+49', '+966'];

export const DemoBookingModal = ({ isOpen, onClose, preselectedCourse = '' }) => {
  const coursesOptions = useMemo(() => {
    const trimmed = typeof preselectedCourse === 'string' ? preselectedCourse.trim() : '';
    if (!trimmed) return DEFAULT_COURSES;
    const exactMatch = DEFAULT_COURSES.find((c) => c.toLowerCase() === trimmed.toLowerCase());
    if (exactMatch) return DEFAULT_COURSES;
    return [trimmed, ...DEFAULT_COURSES];
  }, [preselectedCourse]);

  const [selectedCourseOverride, setSelectedCourseOverride] = useState(null);
  const [mode, setMode] = useState('classroom');
  const [batchPref, setBatchPref] = useState('Weekday Batch');
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const course =
    selectedCourseOverride ??
    ((typeof preselectedCourse === 'string' && preselectedCourse.trim()) || DEFAULT_COURSES[0]);

  const handleCloseModal = useCallback(() => {
    setSelectedCourseOverride(null);
    setFormError('');
    setSubmitted(false);
    onClose();
  }, [onClose]);

  // Lock body scroll & close cleanly on Escape key while open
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanDigits.length < 7) {
      setFormError('Please enter a valid mobile / WhatsApp number.');
      return;
    }
    setFormError('');
    setSubmitting(true);
    const result = await submitEnquiry({
      formType: 'demo_modal',
      name: cleanName,
      email: email.trim(),
      phone: `${countryCode} ${phone.trim()}`,
      course,
      mode: mode === 'classroom' ? `Classroom (${batchPref})` : `Live Online (${batchPref})`,
      sourceUrl: typeof window !== 'undefined' ? window.location.href : 'https://www.imedita.com/'
    });
    setSubmitResult(result);
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitResult(null);
    setSelectedCourseOverride(null);
    setName('');
    setPhone('');
    setEmail('');
    setFormError('');
    onClose();
  };

  const modeLabel = mode === 'classroom' ? 'Classroom (Baner, Pune)' : 'Live Online + 24×7 Lab';
  const whatsappUrl = `https://wa.me/918750004411?text=${encodeURIComponent(
    `Hi I-Medita Team! I booked a Free Demo Pass.\nName: ${name}\nCourse: ${course}\nMode: ${modeLabel}\nBatch: ${batchPref}\nPhone: ${countryCode} ${phone}`
  )}`;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if (submitted) handleReset();
          else handleCloseModal();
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
                {submitted ? (submitResult?.persisted ? 'Received' : 'Ready to Send') : 'Instant Preview'}
              </span>
            </div>
            <div className={styles.passRows}>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Track</span>
                <span className={styles.passVal} title={course}>
                  {course}
                </span>
              </div>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Format</span>
                <span className={styles.passVal}>{modeLabel}</span>
              </div>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Schedule</span>
                <span className={styles.passVal}>{batchPref}</span>
              </div>
              <div className={styles.passRow}>
                <span className={styles.passKey}>Attendee</span>
                <span className={styles.passVal}>{name.trim() || 'Your Name'}</span>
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

        {/* Right Interactive Booking Form / Confirmation */}
        <div className={styles.rightPanel}>
          <div className={styles.headerRow}>
            <div>
              <h3 id="demo-modal-title" className={styles.modalTitle}>
                {submitted
                  ? submitResult?.persisted
                    ? 'Demo Request Received!'
                    : 'Complete Your Demo Request'
                  : 'Book Your Free Practical Demo'}
              </h3>
              <p className={styles.modalSubtitle}>
                {submitted
                  ? submitResult?.persisted
                    ? 'Counselor & lab orientation details are ready below.'
                    : 'CRM storage is inactive here — send your pre-filled details via WhatsApp or Email below.'
                  : 'Fill in your details below — takes less than 20 seconds.'}
              </p>
            </div>
            <button
              type="button"
              onClick={submitted ? handleReset : handleCloseModal}
              className={`${styles.closeBtn} ${styles.closeBtnFloatingMobile}`}
              aria-label="Close booking dialog"
            >
              <X size={18} />
            </button>
          </div>

          {submitted ? (
            <div className={styles.successWrap}>
              <div className={styles.successBadge} aria-hidden="true">
                <CheckCircle2 size={34} />
              </div>
              <h4 className={styles.successTitle}>
                {submitResult?.persisted ? `Demo Request Received, ${name.trim()}!` : `CRM Not Connected — Send Manually`}
              </h4>
              <p className={styles.successSub}>
                {submitResult?.persisted ? (
                  <>
                    Your demo request for <strong>{course}</strong> has been saved
                    {submitResult.referenceId ? ` (Ref: ${submitResult.referenceId})` : ''}. Lab and batch details will be shared via WhatsApp/Call at{' '}
                    <strong>{countryCode} {phone}</strong>.
                  </>
                ) : (
                  <>
                    Hi <strong>{name.trim()}</strong>, automatic CRM submission is not connected in this preview so your details for{' '}
                    <strong>{course}</strong> were not stored remotely. Click WhatsApp or Email below to send directly to Admissions (+91 87500 04411):
                  </>
                )}
              </p>

              <div className={styles.ticketBox}>
                <div className={styles.ticketLine}>
                  <Calendar size={16} color="#0b63e5" aria-hidden="true" />
                  <span>Preferred Schedule: {batchPref}</span>
                </div>
                <div className={styles.ticketLine}>
                  <MapPin size={16} color="#0b63e5" aria-hidden="true" />
                  <span>
                    {mode === 'classroom'
                      ? '2nd Floor, Aditi Samruddhi, Baner Road, Pune'
                      : 'Live Interactive Zoom + 24×7 Remote Rack Lab'}
                  </span>
                </div>
              </div>

              <div className={styles.successActions}>
                <a
                  href={submitResult?.whatsappUrl || whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                {submitResult?.mailtoUrl && (
                  <a href={submitResult.mailtoUrl} className={styles.doneBtn} style={{ textDecoration: 'none', textAlign: 'center' }}>
                    Send via Email
                  </a>
                )}
                <button type="button" onClick={handleReset} className={styles.doneBtn}>
                  Done, Back to Page
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.fieldGroup}>
                <label htmlFor="demo-course-select" className={styles.fieldLabel}>
                  Course or Program Interest
                </label>
                <div className={styles.inputShell}>
                  <span className={styles.inputIcon} aria-hidden="true">
                    <Sparkles size={15} />
                  </span>
                  <select
                    id="demo-course-select"
                    value={course}
                    onChange={(e) => setSelectedCourseOverride(e.target.value)}
                    className={styles.selectInput}
                  >
                    {coursesOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Training Mode</span>
                <div className={styles.modeGrid} role="group" aria-label="Select training mode">
                  <button
                    type="button"
                    onClick={() => setMode('classroom')}
                    aria-pressed={mode === 'classroom'}
                    className={`${styles.modeCard} ${mode === 'classroom' ? styles.modeCardActive : ''}`}
                  >
                    <span className={styles.modeIconBox} aria-hidden="true">
                      <Building2 size={16} />
                    </span>
                    <span>
                      <span className={styles.modeTitle}>Classroom</span>
                      <span className={styles.modeSub}>Baner, Pune Campus</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('online')}
                    aria-pressed={mode === 'online'}
                    className={`${styles.modeCard} ${mode === 'online' ? styles.modeCardActive : ''}`}
                  >
                    <span className={styles.modeIconBox} aria-hidden="true">
                      <Laptop size={16} />
                    </span>
                    <span>
                      <span className={styles.modeTitle}>Live Online</span>
                      <span className={styles.modeSub}>Instructor + 24×7 Lab</span>
                    </span>
                  </button>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Preferred Batch Timing</span>
                <div className={styles.batchPills} role="group" aria-label="Batch preference">
                  {['Weekday Batch', 'Weekend Batch', '1-on-1 Fast Track'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setBatchPref(slot)}
                      aria-pressed={batchPref === slot}
                      className={`${styles.batchPill} ${batchPref === slot ? styles.batchPillActive : ''}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="demo-name-input" className={styles.fieldLabel}>
                  Full Name
                </label>
                <div className={styles.inputShell}>
                  <span className={styles.inputIcon} aria-hidden="true">
                    <User size={15} />
                  </span>
                  <input
                    id="demo-name-input"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={styles.textInput}
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="demo-phone-input" className={styles.fieldLabel}>
                  Mobile Number / WhatsApp
                </label>
                <div className={styles.phoneRow}>
                  <select
                    aria-label="Country dial code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className={styles.countrySelect}
                  >
                    {COUNTRY_CODES.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                  <div className={styles.inputShell}>
                    <span className={styles.inputIcon} aria-hidden="true">
                      <Phone size={15} />
                    </span>
                    <input
                      id="demo-phone-input"
                      type="tel"
                      placeholder="e.g. 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className={styles.textInput}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="demo-email-input" className={styles.fieldLabel}>
                  <span>Email Address (for Syllabus PDF)</span>
                  <span className={styles.optionalHint}>Optional</span>
                </label>
                <div className={styles.inputShell}>
                  <span className={styles.inputIcon} aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <input
                    id="demo-email-input"
                    type="email"
                    placeholder="e.g. rahul@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.textInput}
                  />
                </div>
              </div>

              {formError && (
                <p className={styles.errorMsg} role="alert">
                  {formError}
                </p>
              )}

              <button type="submit" className={styles.submitBtn} disabled={submitting}>
                <span>{submitting ? 'Preparing Request...' : 'Request Free Demo Pass'}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>

              <div className={styles.trustFoot}>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>100% Free Practical Session • Zero Spam Assurance</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
