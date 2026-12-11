import React, { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, PhoneCall, Send } from 'lucide-react';
import {
  EnquirySubmissionResult,
  submitEnquiry
} from '../../utils/enquiryClient';
import styles from './VoucherPage.module.css';

interface VoucherEnquiryFormProps {
  voucherName: string;
  examCode?: string;
  formId?: string;
  formType?: 'voucher_hero' | 'voucher_cta';
}

export function VoucherEnquiryForm({
  voucherName,
  examCode,
  formId = 'voucher-hero-enquiry-form',
  formType = 'voucher_hero'
}: VoucherEnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [voucherTopic, setVoucherTopic] = useState(
    examCode ? `${voucherName} (${examCode})` : voucherName
  );
  const [message, setMessage] = useState('');
  const [companyTrap, setCompanyTrap] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (companyTrap.trim().length > 0) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name (minimum 2 characters).');
      return;
    }
    const digits = cleanPhone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setErrorMsg('Please enter a valid 7–15 digit phone / WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address for voucher delivery details.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitEnquiry({
        formType,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        course: voucherTopic.trim() || voucherName,
        message: message.trim()
      });
      setResult(res);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id={formId} className={styles.formCard}>
      <div className={styles.formHeader}>
        <div className={styles.formEyebrow}>
          <CheckCircle2 size={13} aria-hidden="true" />
          <span>Official Exam Voucher Desk</span>
        </div>
        <h2 className={styles.formTitle}>Request Latest Voucher Price</h2>
        <p className={styles.formSubtitle}>
          Get verified regional pricing, validity window, and redemption guidance from I-Medita.
        </p>
      </div>

      {result ? (
        <div
          className={`${styles.formStatusBox} ${
            result.persisted ? styles.formStatusSuccess : styles.formStatusFallback
          }`}
          role="status"
        >
          <p style={{ margin: '0 0 0.5rem', fontWeight: 700 }}>{result.statusMessage}</p>
          {result.referenceId && (
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.78rem' }}>
              Reference ID: <strong>{result.referenceId}</strong>
            </p>
          )}
          <div className={styles.fallbackActions}>
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.fallbackBtn} ${styles.fallbackWhatsapp}`}
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
            <a href={result.mailtoUrl} className={styles.fallbackBtn}>
              <Mail size={14} aria-hidden="true" />
              <span>Send Email</span>
            </a>
            <a href="tel:+918750004411" className={styles.fallbackBtn}>
              <PhoneCall size={14} aria-hidden="true" />
              <span>Call +91 87500 04411</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setResult(null)}
            style={{
              marginTop: '0.65rem',
              background: 'none',
              border: 'none',
              padding: 0,
              color: '#0c6bf5',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Submit another voucher enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.formGrid} noValidate>
          {/* Hidden honeypot anti-spam trap */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyTrap}
            onChange={(e) => setCompanyTrap(e.target.value)}
            style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
            aria-hidden="true"
          />

          <div className={styles.formField}>
            <label htmlFor={`${formId}-name`} className={styles.formLabel}>
              Full Name *
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className={styles.formInput}
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor={`${formId}-email`} className={styles.formLabel}>
              Email Address *
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className={styles.formInput}
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor={`${formId}-phone`} className={styles.formLabel}>
              Phone / WhatsApp Number *
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className={styles.formInput}
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor={`${formId}-voucher`} className={styles.formLabel}>
              Certification Voucher
            </label>
            <input
              id={`${formId}-voucher`}
              type="text"
              value={voucherTopic}
              onChange={(e) => setVoucherTopic(e.target.value)}
              className={styles.formInput}
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor={`${formId}-msg`} className={styles.formLabel}>
              Message (Optional)
            </label>
            <textarea
              id={`${formId}-msg`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Single voucher, retake bundle, or bulk corporate order..."
              className={styles.formTextarea}
            />
          </div>

          {errorMsg && <div className={styles.formError}>{errorMsg}</div>}

          <button type="submit" disabled={isSubmitting} className={styles.formSubmitBtn}>
            <Send size={15} aria-hidden="true" />
            <span>{isSubmitting ? 'Submitting...' : 'Get Latest Voucher Price'}</span>
          </button>
        </form>
      )}
    </div>
  );
}
