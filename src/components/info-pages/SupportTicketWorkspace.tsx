import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PlayCircle,
  Send,
  Server,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import type { InfoPageConfig } from '../../types/infoPage';
import { EnquirySubmissionResult, submitEnquiry } from '../../utils/enquiryClient';
import { getTurnstileSiteKey, TurnstileWidget } from '../contact/TurnstileWidget';
import styles from './SupportTicketWorkspace.module.css';

interface SupportTicketWorkspaceProps {
  page: InfoPageConfig;
}

interface SupportCategoryItem {
  id: string;
  label: string;
  slaHint: string;
  summary: string;
  placeholder: string;
  icon: React.ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
}

const SUPPORT_CATEGORIES: SupportCategoryItem[] = [
  {
    id: 'Lab & Rack Access',
    label: 'Lab & Rack Access',
    slaHint: 'Rack Engineers',
    summary: 'Physical Cisco rack login, VPN access, Eve-NG pods & terminal issues.',
    placeholder: 'Mention your batch name, rack/pod number, and any error shown when connecting...',
    icon: Server
  },
  {
    id: 'LMS / Video Recordings',
    label: 'LMS / Video Recordings',
    slaHint: 'Portal Operations',
    summary: 'LMS login reset, recorded session availability, workbooks & lab PDFs.',
    placeholder: 'Share your registered LMS email, course name, and missing session date/module...',
    icon: PlayCircle
  },
  {
    id: 'Batch Schedule / Doubt',
    label: 'Batch Schedule / Doubt',
    slaHint: 'Academic Coordinators',
    summary: 'Weekday/weekend shift requests, backup classes & trainer doubt slots.',
    placeholder: 'Share your current batch code, preferred timing window, and coordinator query...',
    icon: Clock
  },
  {
    id: 'Fee Receipt / Billing',
    label: 'Fee Receipt / Billing',
    slaHint: 'Accounts & Admissions',
    summary: 'System-generated receipts, payment verification, GST/billing clarifications.',
    placeholder: 'Include payment date, Razorpay/UTR reference ID, and registered student name...',
    icon: FileText
  },
  {
    id: 'Other Technical Query',
    label: 'Other Technical Query',
    slaHint: 'Student Support Desk',
    summary: 'Certification vouchers, international desk support or general inquiries.',
    placeholder: 'Describe your question clearly along with your registered phone or email...',
    icon: Headphones
  }
];

const SELF_CHECK_FAQS = [
  {
    q: 'Did not see a reply from @imedita.com in your inbox?',
    a: 'Check Spam/Promotions folders and look for imeditaindia@gmail.com — I-Medita’s verified alternate email used when corporate mail filters block external domains.'
  },
  {
    q: 'Need a copy of your fee payment receipt?',
    a: 'I-Medita issues system-generated receipts for confirmed fee payments (no physical signature required). Mention your payment date and transaction reference in your ticket.'
  },
  {
    q: 'What are official support desk hours?',
    a: 'Our Pune headquarters & live operations desk operates Monday–Saturday, 10:00 AM to 07:00 PM IST. Email/form tickets are reviewed within 24–48 business hours.'
  },
  {
    q: 'Looking to complete fee payment or review refund rules?',
    a: 'Use the official Online Payment Gateway (/myfees/) or Kotak Bank NEFT details (/payment-modes/), and review the Payment & Refund Policy (/refund-policy/).'
  }
];

export function SupportTicketWorkspace({ page }: SupportTicketWorkspaceProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(SUPPORT_CATEGORIES[0].id);
  const [priority, setPriority] = useState<'Standard (24–48h)' | 'Urgent — Active Batch Today'>(
    'Standard (24–48h)'
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [batchCode, setBatchCode] = useState('');
  const [notes, setNotes] = useState('');
  const [companyTrap, setCompanyTrap] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<EnquirySubmissionResult | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeCategoryObj =
    SUPPORT_CATEGORIES.find((c) => c.id === selectedCategory) || SUPPORT_CATEGORIES[0];

  const handleSelectCategory = (catId: string, scrollOnMobile = false) => {
    setSelectedCategory(catId);
    if (scrollOnMobile && typeof window !== 'undefined' && window.innerWidth <= 960) {
      document.getElementById('enquiry-desk')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (companyTrap.trim().length > 0) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanBatch = batchCode.trim();
    const cleanNotes = notes.trim();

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
      setErrorMsg('Please enter your registered email address.');
      return;
    }
    if (cleanNotes.length < 6) {
      setErrorMsg('Please briefly describe your issue (minimum 6 characters) so engineers can assist.');
      return;
    }
    if (getTurnstileSiteKey() && !captchaToken) {
      setErrorMsg('Please complete the security verification check.');
      return;
    }

    const formattedMessage = [
      `[Topic: ${selectedCategory}]`,
      `[Priority: ${priority}]`,
      cleanBatch ? `[Batch / Course: ${cleanBatch}]` : '',
      cleanNotes
    ]
      .filter(Boolean)
      .join(' ');

    setIsSubmitting(true);
    try {
      const digitsOnly = cleanPhone.replace(/\D/g, '');
      const formattedPhone = cleanPhone.startsWith('+')
        ? `+${digitsOnly}`
        : digitsOnly;
      const res = await submitEnquiry({
        formType: 'contact',
        name: cleanName,
        phone: formattedPhone,
        email: cleanEmail,
        course: cleanBatch ? `${page.h1} (${cleanBatch})` : page.h1,
        mode: 'Online Live Interactive',
        message: formattedMessage,
        sourceUrl:
          typeof window !== 'undefined'
            ? window.location.href
            : 'https://www.imedita.com/submit-support-ticket/',
        companyTrap,
        ...(captchaToken ? { captchaToken } : {})
      });
      setCaptchaReset((c) => c + 1);
      if (!res.persisted && res.httpStatus && res.httpStatus >= 400 && res.httpStatus < 500) {
        setErrorMsg(res.statusMessage);
        return;
      }
      setSubmitResult(res);
    } catch {
      setErrorMsg('Network error submitting your ticket. Please retry or email info@imedita.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.workspaceRoot}>
      {/* =====================================================================
          1. SLA RESOLUTION WORKFLOW STRIP
          ===================================================================== */}
      <section className={styles.slaStrip} aria-label="Support Ticket Resolution Workflow">
        <div className={styles.container}>
          <div className={styles.slaStepsGrid}>
            <div className={styles.slaStepCard}>
              <span className={styles.slaStepNum}>01</span>
              <div className={styles.slaStepBody}>
                <strong>Log Ticket &amp; Category</strong>
                <span>Select your support department and share registered batch details.</span>
              </div>
            </div>
            <div className={styles.slaStepCard}>
              <span className={styles.slaStepNum}>02</span>
              <div className={styles.slaStepBody}>
                <strong>Engineer / Ops Assignment</strong>
                <span>Routed directly to rack lab engineers, LMS ops, or admissions accounts.</span>
              </div>
            </div>
            <div className={styles.slaStepCard}>
              <span className={styles.slaStepNum}>03</span>
              <div className={styles.slaStepBody}>
                <strong>Confirmed 24–48h Update</strong>
                <span>Receive resolution confirmation via WhatsApp or official email desk.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. MAIN 2-COLUMN INTERACTIVE SUPPORT WORKSPACE
          ===================================================================== */}
      <section className={styles.mainSection} aria-label="Interactive Support Ticket Desk">
        <div className={styles.container}>
          <div className={styles.workspaceGrid}>
            {/* LEFT COLUMN: GUIDED TOPIC CARDS + GUIDELINES + SELF-CHECK FAQ */}
            <div className={styles.guideColumn}>
              {/* Department / Category Selector */}
              <div className={styles.panelCard}>
                <div className={styles.panelHeaderRow}>
                  <span className={styles.panelEyebrow}>
                    <Sparkles size={13} aria-hidden="true" />
                    <span>Step 1 — Select Department</span>
                  </span>
                  <h2 className={styles.panelHeading}>What Do You Need Help With?</h2>
                  <p className={styles.panelLead}>
                    Tap an issue category below to pre-route your ticket to the matching I-Medita
                    operations team.
                  </p>
                </div>

                <div className={styles.categoryTilesGrid} role="radiogroup" aria-label="Support department">
                  {SUPPORT_CATEGORIES.map((cat) => {
                    const IconComp = cat.icon;
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`${styles.categoryTile} ${
                          active ? styles.categoryTileActive : ''
                        }`}
                        onClick={() => handleSelectCategory(cat.id, true)}
                      >
                        <div className={styles.categoryTileTop}>
                          <span className={styles.categoryIconBox}>
                            <IconComp size={18} aria-hidden={true} />
                          </span>
                          <span className={styles.categorySlaTag}>{cat.slaHint}</span>
                        </div>
                        <strong className={styles.categoryTitle}>{cat.label}</strong>
                        <span className={styles.categorySummary}>{cat.summary}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ticket Processing Guidelines (Preserves all `page.sections` prose cleanly) */}
              {page.sections.map((section, idx) => (
                <div key={section.id} id={section.id} className={styles.panelCard}>
                  <div className={styles.guidelineHeader}>
                    <span className={styles.guidelineNum}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className={styles.panelHeading}>{section.heading}</h2>
                  </div>
                  <div className={styles.guidelineBody}>
                    {section.paragraphs?.map((p, pIdx) => (
                      <p key={pIdx} className={styles.guidelinePara}>
                        {p}
                      </p>
                    ))}
                    <ul className={styles.checklist}>
                      <li>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>Use the same email &amp; phone number provided during enrollment.</span>
                      </li>
                      <li>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>Include your batch code or course track for faster rack/LMS lookup.</span>
                      </li>
                      <li>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>Save the confirmation Reference ID shown right after submission.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              ))}

              {/* Instant Self-Help Accordion */}
              <div className={styles.panelCard}>
                <div className={styles.panelHeaderRow}>
                  <span className={styles.panelEyebrow}>
                    <ShieldCheck size={13} aria-hidden="true" />
                    <span>Instant Checks</span>
                  </span>
                  <h2 className={styles.panelHeading}>Quick Answers Before Submitting</h2>
                </div>

                <div className={styles.faqList}>
                  {SELF_CHECK_FAQS.map((item, i) => {
                    const isOpen = openFaqIdx === i;
                    return (
                      <div
                        key={item.q}
                        className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                      >
                        <button
                          type="button"
                          className={styles.faqTrigger}
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : i)}
                        >
                          <span>{item.q}</span>
                          <ChevronDown size={16} className={styles.faqChevron} aria-hidden="true" />
                        </button>
                        {isOpen && <p className={styles.faqAnswer}>{item.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: ELEVATED INTERACTIVE TICKET INTAKE FORM (FIRST ON MOBILE) */}
            <aside className={styles.formColumn} id="enquiry-desk">
              <div className={styles.ticketCard}>
                <div className={styles.ticketHeader}>
                  <div className={styles.ticketHeaderTop}>
                    <span className={styles.ticketLivePill}>
                      <span className={styles.liveDot} aria-hidden="true" />
                      <span>Active Desk • 24–48h SLA</span>
                    </span>
                    <span className={styles.ticketTopicBadge}>{activeCategoryObj.label}</span>
                  </div>
                  <h2 className={styles.ticketTitle}>
                    {page.enquiryFormTitle || 'Create Support Ticket'}
                  </h2>
                  <p className={styles.ticketSubtitle}>
                    {page.enquiryFormSubtitle ||
                      'Describe your lab, LMS, fee receipt, or scheduling query below. You will receive a confirmed reference ID upon submission.'}
                  </p>
                </div>

                <div className={styles.ticketBody}>
                  {submitResult ? (
                    <div
                      className={
                        submitResult.persisted ? styles.successBox : styles.fallbackBox
                      }
                      role="status"
                      aria-live="polite"
                    >
                      <div className={styles.statusHead}>
                        <CheckCircle2 size={20} aria-hidden="true" />
                        <strong>
                          {submitResult.persisted
                            ? 'Support Ticket Recorded!'
                            : 'CRM Not Connected — Send Directly'}
                        </strong>
                      </div>
                      {submitResult.referenceId && (
                        <div className={styles.refIdPill}>
                          <span>Reference ID:</span>
                          <code>{submitResult.referenceId}</code>
                        </div>
                      )}
                      <p className={styles.statusText}>{submitResult.statusMessage}</p>

                      {!submitResult.persisted && (
                        <div className={styles.fallbackButtons}>
                          <a
                            href={submitResult.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.whatsappBtn}
                          >
                            <MessageSquare size={15} aria-hidden="true" />
                            <span>Send Ticket on WhatsApp</span>
                          </a>
                          <a href={submitResult.mailtoUrl} className={styles.emailBtn}>
                            <Mail size={15} aria-hidden="true" />
                            <span>Send via Email</span>
                          </a>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setSubmitResult(null)}
                        className={styles.resetTicketBtn}
                      >
                        Create another support ticket
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate>
                      {/* Anti-spam honeypot */}
                      <div className={styles.honeypotField} aria-hidden="true">
                        <label htmlFor="support-company-trap">Company Website</label>
                        <input
                          id="support-company-trap"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={companyTrap}
                          onChange={(e) => setCompanyTrap(e.target.value)}
                        />
                      </div>

                      {/* Synced Quick Topic Pills inside form */}
                      <div className={styles.formField}>
                        <span className={styles.fieldLabel}>Support Category</span>
                        <div className={styles.compactTopicsRow}>
                          {SUPPORT_CATEGORIES.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              className={`${styles.compactTopicChip} ${
                                selectedCategory === cat.id ? styles.compactTopicChipActive : ''
                              }`}
                              onClick={() => setSelectedCategory(cat.id)}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Priority Level */}
                      <div className={styles.formField}>
                        <span className={styles.fieldLabel}>Urgency Level</span>
                        <div className={styles.priorityGrid} role="radiogroup" aria-label="Urgency level">
                          {(
                            ['Standard (24–48h)', 'Urgent — Active Batch Today'] as const
                          ).map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              role="radio"
                              aria-checked={priority === lvl}
                              className={`${styles.priorityChip} ${
                                priority === lvl ? styles.priorityChipActive : ''
                              }`}
                              onClick={() => setPriority(lvl)}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>

                      {errorMsg && (
                        <div className={styles.errorBox} role="alert">
                          {errorMsg}
                        </div>
                      )}

                      {/* 2-Column Responsive Grid */}
                      <div className={styles.inputsTwoCol}>
                        <div className={styles.formField}>
                          <label htmlFor="ticket-name" className={styles.fieldLabel}>
                            Full Name *
                          </label>
                          <input
                            id="ticket-name"
                            type="text"
                            required
                            className={styles.inputControl}
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>

                        <div className={styles.formField}>
                          <label htmlFor="ticket-phone" className={styles.fieldLabel}>
                            Phone / WhatsApp *
                          </label>
                          <input
                            id="ticket-phone"
                            type="tel"
                            required
                            className={styles.inputControl}
                            placeholder="+91 98XXXXXXXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className={styles.inputsTwoCol}>
                        <div className={styles.formField}>
                          <label htmlFor="ticket-email" className={styles.fieldLabel}>
                            Registered Email *
                          </label>
                          <input
                            id="ticket-email"
                            type="email"
                            required
                            className={styles.inputControl}
                            placeholder="student@domain.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>

                        <div className={styles.formField}>
                          <label htmlFor="ticket-batch" className={styles.fieldLabel}>
                            Course / Batch Code
                          </label>
                          <input
                            id="ticket-batch"
                            type="text"
                            className={styles.inputControl}
                            placeholder="e.g. CCNA Weekend / IMP-008"
                            value={batchCode}
                            onChange={(e) => setBatchCode(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className={styles.formField}>
                        <label htmlFor="ticket-notes" className={styles.fieldLabel}>
                          Issue Description *
                        </label>
                        <textarea
                          id="ticket-notes"
                          rows={4}
                          required
                          className={styles.textareaControl}
                          placeholder={activeCategoryObj.placeholder}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>

                      {getTurnstileSiteKey() && (
                        <TurnstileWidget
                          size="compact"
                          resetSignal={captchaReset}
                          onTokenChange={setCaptchaToken}
                        />
                      )}

                      <button type="submit" disabled={isSubmitting} className={styles.submitTicketBtn}>
                        <Send size={15} aria-hidden="true" />
                        <span>{isSubmitting ? 'Creating Ticket...' : 'Create Support Ticket'}</span>
                      </button>

                      <div className={styles.ticketCardFooter}>
                        <a href="tel:+918750004411" className={styles.cardFooterLink}>
                          <Phone size={13} aria-hidden="true" />
                          <span>+91 87500 04411</span>
                        </a>
                        <a href="mailto:info@imedita.com" className={styles.cardFooterLink}>
                          <Mail size={13} aria-hidden="true" />
                          <span>info@imedita.com</span>
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DIRECT ESCALATION & HELPFUL STUDENT PORTALS BAND
          ===================================================================== */}
      <section className={styles.channelsBand} aria-label="Direct Support Channels and Links">
        <div className={styles.container}>
          <div className={styles.channelsGrid}>
            <div className={styles.channelCard}>
              <span className={styles.channelIcon}>
                <Phone size={18} aria-hidden="true" />
              </span>
              <h3 className={styles.channelTitle}>Phone &amp; WhatsApp Desk</h3>
              <p className={styles.channelDesc}>
                Urgent lab outage during live batch hours (Mon–Sat, 10:00 AM – 07:00 PM IST).
              </p>
              <a href="tel:+918750004411" className={styles.channelLink}>
                <span>Call +91 87500 04411</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className={styles.channelCard}>
              <span className={styles.channelIcon}>
                <Mail size={18} aria-hidden="true" />
              </span>
              <h3 className={styles.channelTitle}>Official Support Mailboxes</h3>
              <p className={styles.channelDesc}>
                Send screenshots, payment receipts, or batch transfer requests directly to ops.
              </p>
              <a href="mailto:info@imedita.com" className={styles.channelLink}>
                <span>info@imedita.com</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className={styles.channelCard}>
              <span className={styles.channelIcon}>
                <MapPin size={18} aria-hidden="true" />
              </span>
              <h3 className={styles.channelTitle}>Pune Campus &amp; Self-Service</h3>
              <p className={styles.channelDesc}>
                2nd/3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune – 411045.
              </p>
              <div className={styles.channelQuickLinks}>
                <Link to="/frequently-asked-questions/" className={styles.channelMiniLink}>
                  FAQs
                </Link>
                <Link to="/myfees/" className={styles.channelMiniLink}>
                  Fee Gateway
                </Link>
                <Link to="/refund-policy/" className={styles.channelMiniLink}>
                  Fee Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
