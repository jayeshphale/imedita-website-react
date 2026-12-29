import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  Headphones,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Printer,
  Receipt,
  Scale,
  Search,
  Shield,
  ShieldCheck,
  X
} from 'lucide-react';
import type { InfoPageConfig } from '../../types/infoPage';
import styles from './LegalTrustWorkspace.module.css';

interface LegalTrustWorkspaceProps {
  page: InfoPageConfig;
}

const GOVERNANCE_TABS = [
  { label: 'Privacy Policy', href: '/privacy-policy/', slug: 'privacy-policy', icon: Shield },
  { label: 'Terms of Use', href: '/terms-and-policies/', slug: 'terms-and-policies', icon: Scale },
  { label: 'Payment & Refund Policy', href: '/refund-policy/', slug: 'refund-policy', icon: Receipt },
  { label: 'Payment Modes', href: '/payment-modes/', slug: 'payment-modes', icon: Landmark }
];

interface HighlightCard {
  badge: string;
  title: string;
  detail: string;
}

const PAGE_HIGHLIGHTS: Record<string, HighlightCard[]> = {
  'privacy-policy': [
    {
      badge: '01 • Collection',
      title: 'Transparent Data Scope',
      detail: 'Contact, demographic, account & gateway-processed billing details only.'
    },
    {
      badge: '02 • Purpose',
      title: 'Service & Lab Delivery',
      detail: 'Used to run live classes, lab access, consulting & student support.'
    },
    {
      badge: '03 • Safeguard',
      title: 'Under-13 Protection',
      detail: 'No intentional collection of personal data from children under age 13.'
    },
    {
      badge: '04 • Control',
      title: 'Your Privacy Rights',
      detail: 'Access, update, delete data or opt out of promotional emails anytime.'
    }
  ],
  'terms-and-policies': [
    {
      badge: '01 • Eligibility',
      title: '18+ or Authorized Org',
      detail: 'Users must be 18+ years old or authorized organizational representatives.'
    },
    {
      badge: '02 • Ownership',
      title: 'Intellectual Property',
      detail: 'All training content, graphics, logos & materials belong to I-MEDITA.'
    },
    {
      badge: '03 • Conduct',
      title: 'No Unauthorized Scraping',
      detail: 'Automated scraping, disruption & unauthorized site access are prohibited.'
    },
    {
      badge: '04 • Jurisdiction',
      title: 'Pune Legal Venue',
      detail: 'Governed by the laws of India with exclusive courts in Pune, Maharashtra.'
    }
  ],
  'refund-policy': [
    {
      badge: '01 • Admission',
      title: 'Advance Fee Settlement',
      detail: 'Batch admission is confirmed only after receipt of agreed fee payment.'
    },
    {
      badge: '02 • Policy Rule',
      title: 'Strict No-Refund Terms',
      detail: 'Fees once paid are non-refundable & non-transferable under any condition.'
    },
    {
      badge: '03 • Documentation',
      title: 'System Fee Receipts',
      detail: 'Official system-generated receipts issued; no manual signature required.'
    },
    {
      badge: '04 • Jurisdiction',
      title: 'Pune Court Authority',
      detail: 'Any fee or enrollment dispute is subject to Pune, Maharashtra jurisdiction.'
    }
  ]
};

function renderParagraphWithLinks(text: string): React.ReactNode {
  const privacyToken = '(/privacy-policy/)';
  if (text.includes(privacyToken)) {
    const parts = text.split(privacyToken);
    return (
      <>
        {parts[0]}
        <Link to="/privacy-policy/" className={styles.inlineDocLink}>
          Privacy Policy (/privacy-policy/)
        </Link>
        {parts.slice(1).join(privacyToken)}
      </>
    );
  }
  return text;
}

export function LegalTrustWorkspace({ page }: LegalTrustWorkspaceProps) {
  const location = useLocation();
  const [clauseQuery, setClauseQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(page.sections[0]?.id || '');
  const [copiedId, setCopiedId] = useState<string>('');

  const [prevSlug, setPrevSlug] = useState(page.slug);
  if (page.slug !== prevSlug) {
    setPrevSlug(page.slug);
    setClauseQuery('');
    setActiveId(page.sections[0]?.id || '');
    setCopiedId('');
  }

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const els = page.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: 0.05 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page.sections]);

  const highlights = PAGE_HIGHLIGHTS[page.slug] || [];

  const filteredSections = useMemo(() => {
    const q = clauseQuery.trim().toLowerCase();
    if (!q) return page.sections;
    return page.sections.filter((sec) => {
      const hay = [
        sec.heading,
        ...(sec.paragraphs || []),
        ...(sec.lists || []).flatMap((l) => l.items)
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [page.sections, clauseQuery]);

  const handleCopyLink = async (sectionId: string) => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${page.url}#${sectionId}`;
    try {
      await navigator.clipboard?.writeText(url);
      setCopiedId(sectionId);
      setTimeout(() => setCopiedId((prev) => (prev === sectionId ? '' : prev)), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <div className={styles.legalRoot}>
      {/* =====================================================================
          1. GOVERNANCE & PAYMENT PORTAL SWITCHER BAR
          ===================================================================== */}
      <div className={styles.switcherBar}>
        <div className={styles.container}>
          <div className={styles.switcherInner}>
            <div className={styles.switcherTabs} role="navigation" aria-label="Legal and Payment Hub">
              {GOVERNANCE_TABS.map((tab) => {
                const IconComp = tab.icon;
                const active =
                  page.slug === tab.slug ||
                  location.pathname.replace(/\/+$/, '') === tab.href.replace(/\/+$/, '');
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
            </div>

            <Link to="/myfees/" className={styles.gatewayQuickLink}>
              <Lock size={14} aria-hidden="true" />
              <span>Online Fee Gateway</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. AT-A-GLANCE KEY HIGHLIGHTS STRIP
          ===================================================================== */}
      {highlights.length > 0 && (
        <section className={styles.highlightsBand} aria-label="Key Policy Highlights">
          <div className={styles.container}>
            <div className={styles.highlightsGrid}>
              {highlights.map((card) => (
                <div key={card.badge} className={styles.highlightCard}>
                  <span className={styles.highlightBadge}>{card.badge}</span>
                  <h2 className={styles.highlightTitle}>{card.title}</h2>
                  <p className={styles.highlightDetail}>{card.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          3. INTERACTIVE 2-COLUMN DOCUMENT READER WORKSPACE
          ===================================================================== */}
      <section className={styles.readerSection} aria-label={`${page.h1} Document Clauses`}>
        <div className={styles.container}>
          <div className={styles.readerGrid}>
            {/* Sticky Left Sidebar */}
            <aside className={styles.sidebarCol} aria-label="Document navigation and tools">
              <div className={styles.sidebarCard}>
                <div className={styles.sidebarTop}>
                  <span className={styles.sidebarEyebrow}>
                    <FileCheck2 size={13} aria-hidden="true" />
                    <span>Clause Explorer</span>
                  </span>
                  <button
                    type="button"
                    className={styles.printBtn}
                    onClick={() => typeof window !== 'undefined' && window.print()}
                    aria-label="Print or save policy as PDF"
                  >
                    <Printer size={14} aria-hidden="true" />
                    <span>Print / PDF</span>
                  </button>
                </div>

                <div className={styles.searchBox}>
                  <Search size={14} className={styles.searchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    className={styles.searchInput}
                    placeholder="Filter clauses..."
                    value={clauseQuery}
                    onChange={(e) => setClauseQuery(e.target.value)}
                    aria-label="Search policy clauses"
                  />
                  {clauseQuery && (
                    <button
                      type="button"
                      className={styles.clearBtn}
                      onClick={() => setClauseQuery('')}
                      aria-label="Clear filter"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <nav className={styles.tocList} aria-label="Policy sections">
                  {page.sections.map((sec, idx) => {
                    const isActive = activeId === sec.id;
                    return (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className={`${styles.tocItem} ${isActive ? styles.tocItemActive : ''}`}
                      >
                        <span className={styles.tocNum}>{String(idx + 1).padStart(2, '0')}</span>
                        <span className={styles.tocLabel}>{sec.heading}</span>
                      </a>
                    );
                  })}
                </nav>

                <div className={styles.entityCard}>
                  <span className={styles.entityLabel}>
                    <Building2 size={12} aria-hidden="true" />
                    <span>Governing Entity</span>
                  </span>
                  <strong className={styles.entityName}>
                    I-MEDITA Learning Solutions Pvt. Ltd.
                  </strong>
                  <p className={styles.entityAddr}>
                    <MapPin size={13} aria-hidden="true" />
                    <span>2nd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045</span>
                  </p>
                  <a href="mailto:info@imedita.com" className={styles.entityMail}>
                    <Mail size={13} aria-hidden="true" />
                    <span>info@imedita.com</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Unified Editorial Document Sheet */}
            <div className={styles.documentCol}>
              <div className={styles.documentSheet}>
                <div className={styles.documentSheetHeader}>
                  <div>
                    <span className={styles.docBadge}>
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>Official Governance Record • {filteredSections.length} of {page.sections.length} Sections</span>
                    </span>
                  </div>
                  <span className={styles.docJurisdiction}>Jurisdiction: Pune, Maharashtra</span>
                </div>

                {filteredSections.length > 0 ? (
                  <div className={styles.clausesStack}>
                    {filteredSections.map((section) => {
                      const originalIdx = page.sections.findIndex((s) => s.id === section.id);
                      const isCopied = copiedId === section.id;
                      return (
                        <article key={section.id} id={section.id} className={styles.clauseBlock}>
                          <div className={styles.clauseTopRow}>
                            <div className={styles.clauseTitleGroup}>
                              <span className={styles.clauseNumBadge}>
                                Clause {String(originalIdx + 1).padStart(2, '0')}
                              </span>
                              <h2 className={styles.clauseHeading}>{section.heading}</h2>
                            </div>
                            <button
                              type="button"
                              className={styles.copyAnchorBtn}
                              onClick={() => handleCopyLink(section.id)}
                              title="Copy direct link to clause"
                            >
                              {isCopied ? (
                                <>
                                  <Check size={13} aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={13} aria-hidden="true" />
                                  <span>Link</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className={styles.clauseContent}>
                            {section.paragraphs?.map((para, pIdx) => {
                              const leadSplit = para.match(/^(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+)?\.?\s+[^:—–-]+[:—])\s*(.+)$/);
                              if (leadSplit) {
                                return (
                                  <div key={pIdx} className={styles.subClauseBox}>
                                    <strong className={styles.subClauseLead}>{leadSplit[1]}</strong>
                                    <p className={styles.clausePara}>
                                      {renderParagraphWithLinks(leadSplit[2])}
                                    </p>
                                  </div>
                                );
                              }
                              return (
                                <p key={pIdx} className={styles.clausePara}>
                                  {renderParagraphWithLinks(para)}
                                </p>
                              );
                            })}

                            {section.lists?.map((list, lIdx) => (
                              <ul key={lIdx} className={styles.clauseBulletList}>
                                {list.items.map((item, iIdx) => (
                                  <li key={iIdx} className={styles.clauseBulletItem}>
                                    <CheckCircle2
                                      size={15}
                                      className={styles.bulletIcon}
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className={styles.emptySearchState}>
                    <p>No clauses match “{clauseQuery}”.</p>
                    <button
                      type="button"
                      className={styles.resetBtn}
                      onClick={() => setClauseQuery('')}
                    >
                      Show All {page.sections.length} Clauses
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Support & Cross-Policy Action Strip */}
              <div className={styles.bottomCallout}>
                <div className={styles.bottomCalloutText}>
                  <span className={styles.bottomEyebrow}>Student &amp; Admissions Help</span>
                  <h2 className={styles.bottomTitle}>
                    Need Clarification on Fees, Receipts, or Privacy?
                  </h2>
                  <p className={styles.bottomDesc}>
                    Submit a direct request to our operations desk or check our payment channels
                    and frequently asked questions.
                  </p>
                </div>
                <div className={styles.bottomActions}>
                  <Link to="/submit-support-ticket/" className={styles.primaryAction}>
                    <Headphones size={15} aria-hidden="true" />
                    <span>Open Support Desk</span>
                  </Link>
                  <Link to="/payment-modes/" className={styles.secondaryAction}>
                    <span>View Payment Modes</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

