import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, MessageCircle, PhoneCall } from 'lucide-react';
import {
  EnquirySubmissionResult,
  submitEnquiry
} from '../../utils/enquiryClient';
import { getTurnstileSiteKey, TurnstileWidget } from '../contact/TurnstileWidget';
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
  formType: _formType = 'voucher_hero'
}: VoucherEnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<'single' | 'bulk'>('single');
  const [message, setMessage] = useState('');
  const [companyTrap, setCompanyTrap] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);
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
    if (getTurnstileSiteKey() && !captchaToken) {
      setErrorMsg('Please complete the security verification check.');
      return;
    }

    const trimmedMessage = message.trim();
    const orderTag =
      orderType === 'bulk' ? '[Corporate / Bulk Voucher Order (5+)] ' : '[Individual Voucher] ';
    const formattedMessage =
      trimmedMessage.length >= 5
        ? `${orderTag}${trimmedMessage}`
        : `${orderTag}Voucher quote requested for ${voucherName}.`;

    setIsSubmitting(true);
    try {
      const digitsOnly = cleanPhone.replace(/\D/g, '');
      const formattedPhone = cleanPhone.startsWith('+')
        ? `+${digitsOnly}`
        : digitsOnly;
      const res = await submitEnquiry({
        formType: 'contact',
        name: cleanName,
        email: cleanEmail,
        phone: formattedPhone,
        course: examCode ? `${voucherName} (${examCode})` : voucherName,
        mode: orderType === 'bulk' ? 'Corporate Training' : 'Online Live Interactive',
        message: formattedMessage,
        ...(captchaToken ? { captchaToken } : {})
      });
      setCaptchaReset((c) => c + 1);
      if (!res.persisted && res.httpStatus && res.httpStatus >= 400 && res.httpStatus < 500) {
        setErrorMsg(res.statusMessage);
        return;
      }
      setResult(res);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id={formId} className={styles.formCard}>
      <div className={styles.formHeader}>
        <div className={styles.formHeaderTop}>
          <h2 className={styles.formTitle}>Request Voucher Quote</h2>
          {examCode && <span className={styles.formCodeBadge}>{examCode}</span>}
        </div>
        <p className={styles.formSubtitle}>{voucherName}</p>
      </div>

      {result ? (
        <div
          className={`${styles.formStatusBox} ${
            result.persisted ? styles.formStatusSuccess : styles.formStatusFallback
          }`}
          role="status"
        >
          <p className={styles.formStatusHeading}>{result.statusMessage}</p>
          {result.referenceId && (
            <p className={styles.formStatusRef}>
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
              <span>Call Desk</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setResult(null)}
            className={styles.formResetBtn}
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.formGrid} noValidate>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyTrap}
            onChange={(e) => setCompanyTrap(e.target.value)}
            style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
            aria-hidden="true"
          />

          <div className={styles.segmentedControl} role="group" aria-label="Select voucher order type">
            <button
              type="button"
              aria-pressed={orderType === 'single'}
              onClick={() => setOrderType('single')}
              className={`${styles.segmentedBtn} ${
                orderType === 'single' ? styles.segmentedBtnActive : ''
              }`}
            >
              Single Candidate
            </button>
            <button
              type="button"
              aria-pressed={orderType === 'bulk'}
              onClick={() => setOrderType('bulk')}
              className={`${styles.segmentedBtn} ${
                orderType === 'bulk' ? styles.segmentedBtnActive : ''
              }`}
            >
              Bulk / Corporate (5+)
            </button>
          </div>

          <div className={styles.formTwoCol}>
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
                placeholder="Your full name"
                className={styles.formInput}
              />
            </div>

            <div className={styles.formField}>
              <label htmlFor={`${formId}-phone`} className={styles.formLabel}>
                Phone / WhatsApp *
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
              placeholder="name@company.com"
              className={styles.formInput}
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor={`${formId}-msg`} className={styles.formLabel}>
              {orderType === 'bulk' ? 'Team Size & Organization' : 'Preferred Exam Window (Optional)'}
            </label>
            <input
              id={`${formId}-msg`}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                orderType === 'bulk'
                  ? 'Team size (e.g. 10 seats), GST invoice notes...'
                  : 'Target exam month or country...'
              }
              className={styles.formInput}
            />
          </div>

          {getTurnstileSiteKey() && (
            <TurnstileWidget
              size="compact"
              resetSignal={captchaReset}
              onTokenChange={setCaptchaToken}
            />
          )}

          {errorMsg && (
            <div className={styles.formError} role="alert">
              {errorMsg}
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className={styles.formSubmitBtn}>
            <span>{isSubmitting ? 'Submitting quote request...' : 'Get Latest Price'}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>

          <p className={styles.formSecurityFoot}>
            <Lock size={12} aria-hidden="true" />
            <span>Authorized single-use code · Email dispatch · GST billing</span>
          </p>
        </form>
      )}
    </div>
  );
}
