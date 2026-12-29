import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  User
} from 'lucide-react';
import { EnquiryPayload, EnquirySubmissionResult, submitEnquiry } from '../../utils/enquiryClient';
import { getTurnstileSiteKey, TurnstileWidget } from './TurnstileWidget';
import styles from './ContactFormSection.module.css';

const CONTACT_COUNTRY_CODES = [
  { code: '+91', country: 'IN', label: '+91 (India)' },
  { code: '+1', country: 'US/CA', label: '+1 (USA/Canada)' },
  { code: '+44', country: 'UK', label: '+44 (UK)' },
  { code: '+971', country: 'UAE', label: '+971 (UAE)' },
  { code: '+65', country: 'SG', label: '+65 (Singapore)' },
  { code: '+61', country: 'AU', label: '+61 (Australia)' },
  { code: '+49', country: 'DE', label: '+49 (Germany)' },
  { code: '+966', country: 'SA', label: '+966 (Saudi Arabia)' },
  { code: '+27', country: 'ZA', label: '+27 (South Africa)' }
] as const;

const CONTACT_TRAINING_PROGRAMS = [
  'Cisco CCNA (200-301) & Network Security',
  'Cisco CCNP Enterprise (ENCOR 350-401 + ENARSI 300-410)',
  'Cisco CCNP Security (SCOR 350-701 + SNCF/SVPN)',
  'Cisco CCIE Enterprise Infrastructure (v1.1 Practical Lab)',
  'Palo Alto Networks PCNSA / PCNSE Firewall Security',
  'AWS Certified Solutions Architect & Cloud Networking',
  'Python Network Automation & DevNet Associate',
  'Custom Corporate Team Upskilling Track'
] as const;

export type ContactLearningMode =
  | 'Classroom (Pune Center)'
  | 'Online Live Interactive'
  | 'Corporate Training';

export interface ContactEnquiryFormProps {
  defaultCourse?: string;
  defaultMode?: ContactLearningMode;
  defaultMessage?: string;
  formType?: EnquiryPayload['formType'];
  sourceUrl?: string;
  submitLabel?: string;
  submittingLabel?: string;
  resetLabel?: string;
  messagePlaceholder?: string;
  trustText?: string;
  compact?: boolean;
  onSuccessReset?: () => void;
  onSubmittedChange?: (submitted: boolean, result: EnquirySubmissionResult | null, name: string) => void;
  onLiveValuesChange?: (values: {
    name: string;
    program: string;
    learningMode: ContactLearningMode;
  }) => void;
}

const MODE_OPTIONS: Array<{
  id: ContactLearningMode;
  label: string;
  compactLabel: string;
  icon: typeof MapPin;
}> = [
  { id: 'Classroom (Pune Center)', label: 'Classroom (Pune)', compactLabel: 'Classroom', icon: MapPin },
  { id: 'Online Live Interactive', label: 'Online Live', compactLabel: 'Online Live', icon: Laptop },
  { id: 'Corporate Training', label: 'Corporate', compactLabel: 'Corporate', icon: Building2 }
];

export const ContactEnquiryForm: React.FC<ContactEnquiryFormProps> = ({
  defaultCourse = '',
  defaultMode = 'Classroom (Pune Center)',
  defaultMessage = '',
  formType = 'contact',
  sourceUrl,
  submitLabel = 'Send Message',
  submittingLabel = 'Sending Message...',
  resetLabel = 'Submit Another Inquiry',
  messagePlaceholder = 'Tell us about your background, career goals, or any specific questions regarding batch dates, physical lab access, or fees...',
  trustText = '100% Confidential • Zero Spam Guarantee • Free Syllabus Included',
  compact = false,
  onSuccessReset,
  onSubmittedChange,
  onLiveValuesChange
}) => {
  const uid = useId();

  const programOptions = useMemo(() => {
    const trimmed = defaultCourse.trim();
    if (!trimmed) return [...CONTACT_TRAINING_PROGRAMS];
    const match = CONTACT_TRAINING_PROGRAMS.find((p) => p.toLowerCase() === trimmed.toLowerCase());
    if (match) return [...CONTACT_TRAINING_PROGRAMS];
    return [trimmed, ...CONTACT_TRAINING_PROGRAMS];
  }, [defaultCourse]);

  const initialProgram = useMemo(() => {
    const trimmed = defaultCourse.trim();
    if (!trimmed) return CONTACT_TRAINING_PROGRAMS[0];
    const match = CONTACT_TRAINING_PROGRAMS.find((p) => p.toLowerCase() === trimmed.toLowerCase());
    return match || trimmed;
  }, [defaultCourse]);

  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    countryCode: string;
    phone: string;
    program: string;
    learningMode: ContactLearningMode;
    message: string;
    companyTrap: string;
  }>({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    program: initialProgram,
    learningMode: defaultMode,
    message: defaultMessage,
    companyTrap: ''
  });

  const [prevDefaultCourse, setPrevDefaultCourse] = useState(defaultCourse);
  if (defaultCourse !== prevDefaultCourse) {
    setPrevDefaultCourse(defaultCourse);
    const trimmed = defaultCourse.trim();
    if (trimmed) {
      const match = CONTACT_TRAINING_PROGRAMS.find((p) => p.toLowerCase() === trimmed.toLowerCase());
      setFormData((prev) => ({
        ...prev,
        program: match || trimmed,
        message: prev.message.trim()
          ? prev.message
          : defaultMessage || `Interested in ${trimmed} details & upcoming demo session.`
      }));
    }
  }

  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitError, setSubmitError] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaResetSignal, setCaptchaResetSignal] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitResult, setSubmitResult] = useState<EnquirySubmissionResult | null>(null);

  useEffect(() => {
    onLiveValuesChange?.({
      name: formData.name,
      program: formData.program,
      learningMode: formData.learningMode
    });
  }, [formData.name, formData.program, formData.learningMode, onLiveValuesChange]);

  const validate = () => {
    const errs: Record<string, string> = {};
    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      errs.name = 'Full name is required';
    } else if (
      !/^[\p{L}.' -]{2,120}$/u.test(trimmedName) ||
      /https?:\/\/|www\.|\.com|\.org|\.net|graph\.org|[<>]/i.test(trimmedName)
    ) {
      errs.name = 'Please enter a valid full name using letters only (e.g. Rahul Sharma)';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    const normalizedPhoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (
      formData.countryCode === '+91'
        ? !/^[6-9]\d{9}$/.test(normalizedPhoneDigits)
        : normalizedPhoneDigits.length < 7 || normalizedPhoneDigits.length > 14
    ) {
      errs.phone =
        formData.countryCode === '+91'
          ? 'Please enter a valid 10-digit Indian mobile number'
          : 'Please enter a valid 7 to 14 digit mobile number';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please provide a brief message or question';
    } else if (formData.message.trim().length < 5) {
      errs.message = 'Message should be at least 5 characters';
    }

    if (getTurnstileSiteKey() && !captchaToken) {
      errs.captcha = 'Please complete the security verification check';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitError('');
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleModeSelect = (mode: ContactLearningMode) => {
    setFormData((prev) => ({ ...prev, learningMode: mode }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.companyTrap.trim().length > 0) return;
    if (!validate()) return;

    setSubmitError('');
    setIsSubmitting(true);
    const resolvedSourceUrl =
      sourceUrl ||
      (typeof window !== 'undefined' ? window.location.href : 'https://www.imedita.com/contact/');

    const cleanPhoneDigits = formData.phone.replace(/\D/g, '');
    const result = await submitEnquiry({
      formType,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: `${formData.countryCode} ${cleanPhoneDigits}`,
      course: formData.program,
      mode: formData.learningMode,
      message: formData.message.trim(),
      sourceUrl: resolvedSourceUrl,
      companyTrap: formData.companyTrap,
      ...(captchaToken ? { captchaToken } : {})
    });

    setIsSubmitting(false);
    setCaptchaResetSignal((c) => c + 1);

    if (
      !result.persisted &&
      result.httpStatus &&
      result.httpStatus >= 400 &&
      result.httpStatus < 500
    ) {
      setSubmitError(result.statusMessage);
      return;
    }

    setSubmitResult(result);
    setIsSubmitted(true);
    onSubmittedChange?.(true, result, formData.name.trim());
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      countryCode: '+91',
      phone: '',
      program: initialProgram,
      learningMode: defaultMode,
      message: defaultMessage,
      companyTrap: ''
    });
    setErrors({});
    setSubmitError('');
    setSubmitResult(null);
    setIsSubmitted(false);
    setCaptchaToken('');
    setCaptchaResetSignal((c) => c + 1);
    onSubmittedChange?.(false, null, '');
    onSuccessReset?.();
  };

  if (isSubmitted) {
    return (
      <div
        className={`${styles.successState} ${compact ? styles.compactSuccess : ''}`}
        role="status"
        aria-live="polite"
      >
        <div className={styles.successIconCircle}>
          <CheckCircle2 size={compact ? 30 : 36} />
        </div>
        <h3 className={styles.successTitle}>
          {submitResult?.persisted ? 'Inquiry Sent Successfully!' : 'CRM Not Connected — Send Manually'}
        </h3>
        <p className={styles.successDesc}>
          {submitResult?.persisted ? (
            <>
              Thank you, <strong>{formData.name}</strong>. Your inquiry has been logged
              {submitResult.referenceId ? ` (Ref: ${submitResult.referenceId})` : ''}. Our admissions
              mentor will follow up with you at:
            </>
          ) : (
            <>
              Thank you, <strong>{formData.name}</strong>.{' '}
              {submitResult?.statusMessage ||
                'Automated CRM storage is inactive in this preview, so your inquiry has not been saved remotely.'}{' '}
              Send your pre-filled inquiry below:
            </>
          )}
        </p>
        {!submitResult?.persisted && submitResult && (
          <div className={styles.manualFallbackActions}>
            <a
              href={submitResult.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.resetBtn} ${styles.whatsappFallbackBtn}`}
            >
              <MessageCircle size={14} />
              <span>Send via WhatsApp</span>
            </a>
            <a href={submitResult.mailtoUrl} className={`${styles.resetBtn} ${styles.emailFallbackBtn}`}>
              <Mail size={14} />
              <span>Send via Email</span>
            </a>
          </div>
        )}
        <div className={styles.successSummaryBox}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Phone:</span>
            <span className={styles.summaryValue}>
              {formData.countryCode} {formData.phone}
            </span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Email:</span>
            <span className={styles.summaryValue}>{formData.email}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Program:</span>
            <span className={styles.summaryValue}>{formData.program}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Mode:</span>
            <span className={styles.summaryValue}>{formData.learningMode}</span>
          </div>
        </div>
        <button type="button" onClick={handleReset} className={styles.resetBtn}>
          {resetLabel}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${styles.formElement} ${compact ? styles.compactForm : ''}`}
      noValidate
    >
      {/* Honeypot anti-bot field */}
      <input
        type="text"
        name="companyTrap"
        tabIndex={-1}
        autoComplete="off"
        value={formData.companyTrap}
        onChange={handleChange}
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
        aria-hidden="true"
      />

      {/* Row 1: Name & Email */}
      <div className={styles.twoColRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-name`} className={styles.fieldLabel}>
            <User size={14} className={styles.labelIcon} />
            <span>Full Name</span>
            <span className={styles.reqAsterisk}>*</span>
          </label>
          <input
            type="text"
            id={`${uid}-name`}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
            className={`${styles.inputField} ${errors.name ? styles.inputError : ''}`}
            disabled={isSubmitting}
            required
          />
          {errors.name && <span className={styles.fieldErrorText}>{errors.name}</span>}
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-email`} className={styles.fieldLabel}>
            <Mail size={14} className={styles.labelIcon} />
            <span>Email Address</span>
            <span className={styles.reqAsterisk}>*</span>
          </label>
          <input
            type="email"
            id={`${uid}-email`}
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            className={`${styles.inputField} ${errors.email ? styles.inputError : ''}`}
            disabled={isSubmitting}
            required
          />
          {errors.email && <span className={styles.fieldErrorText}>{errors.email}</span>}
        </div>
      </div>

      {/* Row 2: Phone Number with Country Code */}
      <div className={styles.fieldGroup}>
        <label htmlFor={`${uid}-phone`} className={styles.fieldLabel}>
          <Phone size={14} className={styles.labelIcon} />
          <span>Phone Number</span>
          <span className={styles.reqAsterisk}>*</span>
        </label>
        <div className={styles.phoneInputWrap}>
          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={handleChange}
            className={styles.countrySelect}
            aria-label="Country Code"
            disabled={isSubmitting}
          >
            {CONTACT_COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} ({c.country})
              </option>
            ))}
          </select>
          <input
            type="tel"
            id={`${uid}-phone`}
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter 10-digit mobile number"
            className={`${styles.inputField} ${styles.phoneInput} ${errors.phone ? styles.inputError : ''}`}
            disabled={isSubmitting}
            required
          />
        </div>
        {errors.phone && <span className={styles.fieldErrorText}>{errors.phone}</span>}
      </div>

      {/* Row 3: Interested Training Program Dropdown */}
      <div className={styles.fieldGroup}>
        <label htmlFor={`${uid}-program`} className={styles.fieldLabel}>
          <BookOpen size={14} className={styles.labelIcon} />
          <span>Interested Training Program</span>
          <span className={styles.reqAsterisk}>*</span>
        </label>
        <div className={styles.selectWrap}>
          <select
            id={`${uid}-program`}
            name="program"
            value={formData.program}
            onChange={handleChange}
            className={styles.selectField}
            disabled={isSubmitting}
          >
            {programOptions.map((prog, i) => (
              <option key={i} value={prog}>
                {prog}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 4: Preferred Learning Mode */}
      <div className={styles.fieldGroup}>
        <span className={styles.fieldLabel}>Preferred Learning Mode</span>
        <div className={styles.modeSegmentedGrid} role="radiogroup" aria-label="Preferred Learning Mode">
          {MODE_OPTIONS.map((mode) => {
            const Icon = mode.icon;
            const isSelected = formData.learningMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleModeSelect(mode.id)}
                className={`${styles.modeBtn} ${isSelected ? styles.modeBtnActive : ''}`}
                disabled={isSubmitting}
              >
                <Icon size={14} />
                <span>{compact ? mode.compactLabel : mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 5: Message */}
      <div className={styles.fieldGroup}>
        <label htmlFor={`${uid}-message`} className={styles.fieldLabel}>
          <span>Message</span>
          <span className={styles.reqAsterisk}>*</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={compact ? 2 : 3}
          placeholder={messagePlaceholder}
          className={`${styles.textareaField} ${errors.message ? styles.inputError : ''}`}
          disabled={isSubmitting}
          required
        />
        {errors.message && <span className={styles.fieldErrorText}>{errors.message}</span>}
      </div>

      {getTurnstileSiteKey() && (
        <div className={styles.fieldGroup}>
          <TurnstileWidget
            size={compact ? 'compact' : 'flexible'}
            resetSignal={captchaResetSignal}
            onTokenChange={(token) => {
              setCaptchaToken(token);
              if (token && errors.captcha) {
                setErrors((prev) => ({ ...prev, captcha: undefined }));
              }
            }}
          />
          {errors.captcha && <span className={styles.fieldErrorText}>{errors.captcha}</span>}
        </div>
      )}

      {submitError && (
        <div className={styles.submitErrorAlert} role="alert">
          {submitError}
        </div>
      )}

      {/* Submit Button */}
      <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
        {isSubmitting ? (
          <>
            <div className={styles.spinner} aria-hidden="true" />
            <span>{submittingLabel}</span>
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <Send size={16} />
          </>
        )}
      </button>

      {/* Micro-Trust Line */}
      <div className={styles.microTrust}>
        <ShieldCheck size={14} className={styles.shieldIcon} />
        <span>{trustText}</span>
      </div>
    </form>
  );
};

export default ContactEnquiryForm;
