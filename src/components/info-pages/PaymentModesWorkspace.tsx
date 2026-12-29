import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  CreditCard,
  DollarSign,
  ExternalLink,
  FileText,
  Globe,
  Landmark,
  Lock,
  Mail,
  Phone,
  QrCode,
  Receipt,
  Scale,
  Shield,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import styles from './PaymentModesWorkspace.module.css';

const GOVERNANCE_TABS = [
  { label: 'Privacy Policy', href: '/privacy-policy/', slug: 'privacy-policy', icon: Shield },
  { label: 'Terms of Use', href: '/terms-and-policies/', slug: 'terms-and-policies', icon: Scale },
  { label: 'Payment & Refund Policy', href: '/refund-policy/', slug: 'refund-policy', icon: Receipt },
  { label: 'Payment Modes', href: '/payment-modes/', slug: 'payment-modes', icon: Landmark }
];

const BANK_DETAILS = [
  { key: 'accName', label: 'Account Holder Name', value: 'I-Medita Learning Solutions Private Limited', copyable: true },
  { key: 'bankName', label: 'Bank Name', value: 'Kotak Mahindra Bank', copyable: false },
  { key: 'accNum', label: 'Current Account Number', value: '9612002464', copyable: true },
  { key: 'ifsc', label: 'IFSC Code (NEFT / RTGS / IMPS)', value: 'KKBK0001767', copyable: true },
  { key: 'swift', label: 'SWIFT Code (International Wire)', value: 'KKBKINBB', copyable: true },
  { key: 'branch', label: 'Branch Location', value: 'Baner Road, Baner, Pune', copyable: false }
];

const PAYMENT_CHANNELS = [
  {
    badge: 'Instant Domestic',
    title: 'Credit & Debit Cards (Razorpay)',
    desc: 'Visa, Mastercard, and domestic RuPay supported securely through our authorized online checkout.',
    actionLabel: 'Open INR Card Checkout',
    href: 'https://pages.razorpay.com/imedita-5',
    external: true,
    icon: CreditCard
  },
  {
    badge: 'Scan & Pay',
    title: 'UPI & Payment Wallets',
    desc: 'Instant scan-and-pay official merchant UPI QR and major Indian digital wallets.',
    actionLabel: 'Open Official UPI QR PDF',
    href: 'https://s3.ap-south-1.amazonaws.com/imedita.com/payment/ICICI-AG-TRN.pdf',
    external: true,
    icon: QrCode
  },
  {
    badge: 'Global USD',
    title: 'PayPal & International Cards',
    desc: 'Dedicated INR international card and USD global checkout portals for overseas trainees.',
    actionLabel: 'Open USD Payment Portal',
    href: 'https://pages.razorpay.com/imedita-int-2026',
    external: true,
    icon: Globe
  },
  {
    badge: 'B2B Enterprise',
    title: 'Corporate Purchase Orders (PO)',
    desc: 'Organizations sponsoring teams can email official Purchase Orders to info@imedita.com for B2B invoicing.',
    actionLabel: 'Email PO to info@imedita.com',
    href: 'mailto:info@imedita.com?subject=Corporate%20Purchase%20Order%20Inquiry',
    external: true,
    icon: FileText
  },
  {
    badge: 'Offline / Campus',
    title: 'Cheques & Demand Drafts',
    desc: 'Accepted directly at the Baner, Pune center payable to I-Medita Learning Solutions Private Limited.',
    actionLabel: 'View Campus Contact',
    href: '/contact/',
    external: false,
    icon: Landmark
  },
  {
    badge: 'Flexible Plans',
    title: 'Net Banking & No-Cost EMI',
    desc: 'Domestic internet banking and eligible No-Cost EMI options available on the official Razorpay INR gateway.',
    actionLabel: 'Check Gateway Options',
    href: '/myfees/',
    external: false,
    icon: Smartphone
  }
];

export function PaymentModesWorkspace() {
  const [copiedKey, setCopiedKey] = useState<string>('');

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const handleCopyAllBank = async () => {
    const summary = BANK_DETAILS.map((d) => `${d.label}: ${d.value}`).join('\n');
    await handleCopy('ALL_BANK', summary);
  };

  return (
    <div className={styles.paymentRoot}>
      {/* =====================================================================
          1. UNIFIED GOVERNANCE & PAYMENT NAVIGATION SWITCHER
          ===================================================================== */}
      <div className={styles.switcherBar}>
        <div className={styles.container}>
          <div className={styles.switcherInner}>
            <nav className={styles.switcherTabs} aria-label="Legal and Payment Hub">
              {GOVERNANCE_TABS.map((tab) => {
                const IconComp = tab.icon;
                const active = tab.slug === 'payment-modes';
                return (
                  <Link
                    key={tab.slug}
                    to={tab.href}
                    className={`${styles.switcherTab} ${active ? styles.switcherTabActive : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <IconComp size={15} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </nav>

            <Link to="/myfees/" className={styles.gatewayQuickLink}>
              <Lock size={14} aria-hidden="true" />
              <span>Proceed to Checkout (/myfees/)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. INTERACTIVE BANK ACCOUNT WIRE TRANSFER SHOWCASE
          ===================================================================== */}
      <section className={styles.bankSection} aria-label="Official Kotak Mahindra Bank Wire Details">
        <div className={styles.container}>
          <div className={styles.bankGrid}>
            {/* Left Visual Corporate Bank Card */}
            <div className={styles.bankVisualCard}>
              <div className={styles.bankVisualGlow} aria-hidden="true" />
              <div className={styles.bankVisualTop}>
                <span className={styles.bankVerifiedPill}>
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>Verified Corporate Current Account</span>
                </span>
                <Building2 size={24} className={styles.bankCornerIcon} aria-hidden="true" />
              </div>

              <div className={styles.bankVisualBody}>
                <span className={styles.bankEntityEyebrow}>Official Beneficiary Bank</span>
                <h2 className={styles.bankBrandTitle}>Kotak Mahindra Bank</h2>
                <p className={styles.bankHolderText}>
                  I-Medita Learning Solutions Private Limited
                </p>

                <div className={styles.bankVisualCodes}>
                  <div>
                    <span>ACCOUNT NUMBER</span>
                    <strong>9612002464</strong>
                  </div>
                  <div>
                    <span>IFSC CODE</span>
                    <strong>KKBK0001767</strong>
                  </div>
                  <div>
                    <span>SWIFT CODE</span>
                    <strong>KKBKINBB</strong>
                  </div>
                </div>
              </div>

              <div className={styles.bankVisualFooter}>
                <div className={styles.bankModesPills}>
                  <span>NEFT</span>
                  <span>RTGS</span>
                  <span>IMPS</span>
                  <span>SWIFT WIRE</span>
                </div>
                <button
                  type="button"
                  className={styles.copyAllBtn}
                  onClick={handleCopyAllBank}
                >
                  {copiedKey === 'ALL_BANK' ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>All Details Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy All Bank Details</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Structured Field-by-Field Copy Directory */}
            <div className={styles.bankSpecsPanel}>
              <div className={styles.bankSpecsHeader}>
                <span className={styles.specsEyebrow}>01 • Direct Bank Wire (INR &amp; Corporate)</span>
                <h2 className={styles.specsHeading}>NEFT / RTGS / IMPS Transfer Credentials</h2>
                <p className={styles.specsLead}>
                  Copy any verified banking credential below cleanly before initiating transfers from
                  your net-banking portal.
                </p>
              </div>

              <div className={styles.bankFieldsList}>
                {BANK_DETAILS.map((item) => {
                  const isCopied = copiedKey === item.key;
                  return (
                    <div key={item.key} className={styles.bankFieldRow}>
                      <div className={styles.bankFieldText}>
                        <span className={styles.bankFieldLabel}>{item.label}</span>
                        <strong className={styles.bankFieldVal}>{item.value}</strong>
                      </div>
                      {item.copyable && (
                        <button
                          type="button"
                          className={`${styles.copyFieldBtn} ${
                            isCopied ? styles.copyFieldBtnDone : ''
                          }`}
                          onClick={() => handleCopy(item.key, item.value)}
                          aria-label={`Copy ${item.label}`}
                        >
                          {isCopied ? (
                            <>
                              <Check size={13} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ALL 6 ACCEPTED DIGITAL, GLOBAL & CORPORATE CHANNELS
          ===================================================================== */}
      <section className={styles.channelsSection} aria-label="Accepted Digital and Corporate Payment Modes">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.specsEyebrow}>02 • Multi-Currency &amp; Enterprise Options</span>
            <h2 className={styles.channelsHeading}>
              Cards, UPI, International Checkout &amp; Purchase Orders
            </h2>
            <p className={styles.channelsSub}>
              Every payment confirmation generates a system fee receipt aligned with our published fee
              and refund terms.
            </p>
          </div>

          <div className={styles.channelsGrid}>
            {PAYMENT_CHANNELS.map((ch) => {
              const IconComp = ch.icon;
              return (
                <div key={ch.title} className={styles.channelCard}>
                  <div className={styles.channelCardTop}>
                    <span className={styles.channelIconBox}>
                      <IconComp size={20} aria-hidden="true" />
                    </span>
                    <span className={styles.channelBadge}>{ch.badge}</span>
                  </div>
                  <h3 className={styles.channelTitle}>{ch.title}</h3>
                  <p className={styles.channelDesc}>{ch.desc}</p>
                  {ch.external ? (
                    <a
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.channelAction}
                    >
                      <span>{ch.actionLabel}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link to={ch.href} className={styles.channelAction}>
                      <span>{ch.actionLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Confirmation & Policy Band */}
          <div className={styles.confirmBand}>
            <div className={styles.confirmText}>
              <span className={styles.confirmEyebrow}>After Payment Transfer</span>
              <h2 className={styles.confirmHeading}>
                Share Your UTR / Transaction Reference for Instant Batch Confirmation
              </h2>
              <p className={styles.confirmDesc}>
                Need GST invoice guidance, EMI eligibility verification, or fee receipt assistance?
                Reach our official admissions desk or read our refund terms.
              </p>
            </div>
            <div className={styles.confirmActions}>
              <Link to="/myfees/" className={styles.confirmPrimaryBtn}>
                <DollarSign size={15} aria-hidden="true" />
                <span>Open Online Fee Portal</span>
              </Link>
              <Link to="/refund-policy/" className={styles.confirmSecondaryBtn}>
                <span>Read Refund Policy</span>
              </Link>
            </div>
            <div className={styles.confirmContactBar}>
              <a href="tel:+918750004411" className={styles.confirmMetaLink}>
                <Phone size={13} aria-hidden="true" />
                <span>+91 87500 04411</span>
              </a>
              <a href="mailto:info@imedita.com" className={styles.confirmMetaLink}>
                <Mail size={13} aria-hidden="true" />
                <span>info@imedita.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

