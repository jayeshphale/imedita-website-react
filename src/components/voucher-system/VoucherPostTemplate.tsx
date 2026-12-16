import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpenText,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  GraduationCap,
  Hash,
  Headphones,
  Laptop,
  Layers,
  MailCheck,
  MessageCircle,
  MessageSquareQuote,
  PhoneCall,
  ReceiptText,
  Search,
  ShieldCheck,
  Sparkles,
  Ticket,
  TicketCheck,
  X
} from 'lucide-react';
import { VoucherPageData } from '../../types/voucher';
import { TableOfContents } from '../blog-common/TableOfContents';
import { FAQAccordion } from '../blog-common/FAQAccordion';
import { VoucherGuideRenderer } from './VoucherGuideRenderer';
import { parseGuideChapters } from './voucherGuideParser';
import { VoucherHero } from './VoucherHero';
import { VoucherEnquiryForm } from './VoucherEnquiryForm';
import { CampusLife } from '../campus/CampusLife';
import { AuthorizedPartnersSection } from '../partners/AuthorizedPartnersSection';
import { LogoMarquee } from '../marquee/LogoMarquee';
import {
  buildBreadcrumbListSchema,
  safeJsonLd,
  upsertCanonical,
  upsertMeta
} from '../../utils/seoHelpers';
import styles from './VoucherPage.module.css';

interface VoucherPostTemplateProps {
  voucher: VoucherPageData;
}

const DELIVERABLE_TITLES = [
  'Authorized Single-Use Voucher',
  'Testing Portal Redemption',
  'Digital Email Code Dispatch',
  'Valid Exam Window Guarantee',
  'Scheduling & Support Desk',
  'Training & Retake Flexibility'
];

const DELIVERABLE_ICONS = [
  ShieldCheck,
  Globe,
  MailCheck,
  CalendarCheck,
  Headphones,
  Building2
];

const REDEMPTION_STAGE_META = [
  {
    label: 'Request Quote',
    hint: 'Admissions Desk Response — Submit single or bulk requirement for live GST fee confirmation',
    icon: MessageSquareQuote
  },
  {
    label: 'Email Code',
    hint: 'Verified Dispatch — Receive your official single-use alphanumeric voucher directly by email',
    icon: MailCheck
  },
  {
    label: 'Select Portal',
    hint: 'Authorized Exam Scheduling — Choose online proctoring or an accredited regional test center',
    icon: Laptop
  },
  {
    label: 'Confirm Slot',
    hint: 'Zero-Card Checkout — Apply your voucher token on the payment screen to lock your exam date',
    icon: TicketCheck
  }
];

function getVendorThemeKey(vendorSlug?: string): string {
  const s = (vendorSlug || 'all').toLowerCase();
  if (s === 'cisco' || s === 'comptia' || s === 'ec-council' || s === 'aws' || s === 'fortinet') {
    return s;
  }
  return 'all';
}

function getOverviewFactIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes('code')) return Hash;
  if (l.includes('duration') || l.includes('validity')) return Clock;
  if (l.includes('delivery') || l.includes('portal') || l.includes('mode')) return Globe;
  if (l.includes('coverage') || l.includes('level')) return Layers;
  if (l.includes('body') || l.includes('vendor')) return Building2;
  return Award;
}

function getLearningPathMeta(url: string) {
  if (url.startsWith('/blog/')) {
    return {
      icon: BookOpenText,
      modeLabel: 'Exam & Cost Guide',
      ctaLabel: 'Read guide'
    };
  }
  if (url.startsWith('/course-category/')) {
    return {
      icon: Layers,
      modeLabel: 'Category Roadmap',
      ctaLabel: 'Browse tracks'
    };
  }
  return {
    icon: GraduationCap,
    modeLabel: 'Live Lab Training',
    ctaLabel: 'Explore track'
  };
}

const DECORATIVE_ASSET_RE =
  /UPST0007|shape-02-1\.png|cdn3d\.iconscout\.com|image-removebg-preview|img\.freepik\.com/i;

function sanitizeVoucherBlocks(blocks: VoucherPageData['blocks']): VoucherPageData['blocks'] {
  const withoutSpacers = blocks.filter((b) => {
    if (b.type === 'image' && DECORATIVE_ASSET_RE.test(b.src || '')) {
      return false;
    }
    if (b.type === 'paragraph' && /^\s*Price:\s*[₹$]/i.test(b.text || '')) {
      return false;
    }
    if (
      b.type === 'list' &&
      b.items.length > 0 &&
      b.items.every((it) => /href=(["'])#Content-/i.test(it.html || ''))
    ) {
      return false;
    }
    return true;
  });

  // Drop orphan headings that have no non-heading content before the next equal/higher heading or end of article
  return withoutSpacers.filter((block, idx) => {
    if (block.type !== 'heading') return true;
    const isFaqStub = /\bfaq|\bfrequently asked questions\b/i.test(block.text || '');
    for (let j = idx + 1; j < withoutSpacers.length; j += 1) {
      const next = withoutSpacers[j];
      if (next.type === 'heading') {
        if (next.level <= block.level) {
          return false;
        }
        continue;
      }
      if (isFaqStub && next.type === 'image') continue;
      return true;
    }
    return false;
  });
}

export function VoucherPostTemplate({ voucher }: VoucherPostTemplateProps) {
  return <VoucherPostTemplateInner key={voucher.slug} voucher={voucher} />;
}

function VoucherPostTemplateInner({ voucher }: VoucherPostTemplateProps) {
  const [vendorFilter, setVendorFilter] = useState<string>('All');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [relatedTab, setRelatedTab] = useState<'all' | 'vouchers' | 'courses'>('all');
  const vendorKey = getVendorThemeKey(voucher.vendorSlug);

  const sanitizedBlocks = useMemo(() => sanitizeVoucherBlocks(voucher.blocks), [voucher.blocks]);

  const tocHeadings = useMemo(() => {
    return parseGuideChapters(sanitizedBlocks)
      .slice(0, 14)
      .map((ch) => ({ id: ch.id, title: ch.title }));
  }, [sanitizedBlocks]);

  const [activeId, setActiveId] = useState(tocHeadings[0]?.id || 'exam-details-heading');
  const [activeSection, setActiveSection] = useState<string>('voucher-overview');

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const prevTitle = document.title;
    const canonicalUrl = upsertCanonical(voucher.canonicalUrl);

    document.title = voucher.title;
    upsertMeta('name', 'description', voucher.metaDescription);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:type', voucher.kind === 'exam-voucher' ? 'product' : 'website');
    upsertMeta('property', 'og:title', voucher.title);
    upsertMeta('property', 'og:description', voucher.metaDescription);
    upsertMeta('property', 'og:url', canonicalUrl);
    if (voucher.heroImage?.src) {
      upsertMeta('property', 'og:image', voucher.heroImage.src);
    }
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', voucher.title);
    upsertMeta('name', 'twitter:description', voucher.metaDescription);

    const breadcrumbItems =
      voucher.kind === 'vouchers-hub'
        ? [
            { name: 'Home', url: '/' },
            { name: 'Exam Vouchers', url: '/vouchers/' }
          ]
        : voucher.kind === 'vendor-category'
          ? [
              { name: 'Home', url: '/' },
              { name: 'Exam Vouchers', url: '/vouchers/' },
              { name: voucher.shortTitle, url: voucher.canonicalUrl }
            ]
          : [
              { name: 'Home', url: '/' },
              { name: 'Exam Vouchers', url: '/vouchers/' },
              { name: `${voucher.vendor} Vouchers`, url: voucher.vendorCategoryUrl },
              { name: voucher.shortTitle, url: voucher.canonicalUrl }
            ];

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': voucher.kind === 'exam-voucher' ? 'WebPage' : 'CollectionPage',
        name: voucher.h1,
        description: voucher.metaDescription,
        url: canonicalUrl,
        ...(voucher.datePublished ? { datePublished: voucher.datePublished } : {}),
        ...(voucher.dateModified ? { dateModified: voucher.dateModified } : {}),
        ...(voucher.heroImage?.src ? { primaryImageOfPage: voucher.heroImage.src } : {}),
        publisher: {
          '@type': 'Organization',
          name: 'I-Medita Learning Solutions',
          url: 'https://www.imedita.com/',
          telephone: '+91-8750004411',
          email: 'info@imedita.com'
        }
      },
      buildBreadcrumbListSchema(breadcrumbItems)
    ];

    if (voucher.kind === 'exam-voucher' && voucher.hasVerifiedPrice && voucher.listedPrice) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: voucher.shortTitle,
        description: voucher.metaDescription,
        sku: voucher.examCode || voucher.slug,
        brand: {
          '@type': 'Brand',
          name: voucher.vendor
        },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          price: voucher.listedPrice.replace(/[^\d.]/g, ''),
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: 'I-Medita Learning Solutions'
          }
        }
      });
    }

    if (voucher.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: voucher.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      });
    }

    let scriptEl = document.getElementById('voucher-json-ld-schema') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'voucher-json-ld-schema';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = safeJsonLd(schemas);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById('voucher-json-ld-schema');
      if (existing) existing.remove();
    };
  }, [voucher]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setScrollProgress(next);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined' || tocHeadings.length === 0) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    tocHeadings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [tocHeadings]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const nodes = Array.from(document.querySelectorAll('[data-scroll-band]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute('data-band-pending');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
        el.setAttribute('data-band-pending', 'true');
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [voucher.slug]);

  const scrollToForm = () => {
    const target =
      document.getElementById('voucher-hero-enquiry-form') ||
      document.getElementById('voucher-footer-enquiry-form');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToDetails = () => {
    const targetId = voucher.childVouchers.length > 0 ? 'vendor-catalog' : 'exam-details';
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const sectionLinks = useMemo(() => {
    const items = [{ id: 'voucher-overview', label: 'Overview' }];
    if (voucher.childVouchers.length > 0) {
      items.push({ id: 'vendor-catalog', label: 'Vouchers' });
    }
    items.push(
      { id: 'exam-details', label: 'Exam guide' },
      { id: 'whats-included', label: 'Included' },
      { id: 'how-to-redeem', label: 'Redemption steps' }
    );
    if (voucher.relatedVouchers.length > 0 || voucher.relatedCoursesAndGuides.length > 0) {
      items.push({ id: 'related-vouchers', label: 'Related' });
    }
    if (voucher.faqs.length > 0) {
      items.push({ id: 'faqs', label: 'FAQs' });
    }
    return items;
  }, [voucher]);

  useEffect(() => {
    if (typeof document === 'undefined' || sectionLinks.length === 0) return undefined;
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-140px 0px -60% 0px', threshold: 0 }
    );

    sectionLinks.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) sectionObserver.observe(el);
    });

    return () => sectionObserver.disconnect();
  }, [sectionLinks]);

  const filteredCatalog = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return voucher.childVouchers.filter((c) => {
      const matchesVendor =
        voucher.kind !== 'vouchers-hub' || vendorFilter === 'All' || c.vendor === vendorFilter;
      if (!matchesVendor) return false;
      if (!q) return true;
      return (
        c.shortTitle.toLowerCase().includes(q) ||
        c.vendor.toLowerCase().includes(q) ||
        (c.examCode || '').toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
      );
    });
  }, [voucher.kind, voucher.childVouchers, vendorFilter, catalogSearch]);

  return (
    <div className={styles.pageWrapper} data-vendor={vendorKey}>
      {/* SECTION 01: SWISS EDITORIAL VOUCHER HERO */}
      <VoucherHero
        voucher={voucher}
        vendorKey={vendorKey}
        onScrollToDetails={scrollToDetails}
      />

      {/* STICKY SECTION JUMP NAVIGATION + LIVE SCROLL PROGRESS BAR */}
      <nav className={styles.sectionSubNav} aria-label="Voucher page sections">
        <div className={styles.sectionSubNavInner}>
          <div className={styles.sectionSubNavLinks}>
            {sectionLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`${styles.sectionSubNavLink} ${
                    isActive ? styles.sectionSubNavLinkActive : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <a href="#voucher-final-cta" className={styles.sectionSubNavCta}>
            Request quote &rarr;
          </a>
        </div>
        <div
          className={styles.sectionSubNavProgress}
          style={{ transform: `scaleX(${scrollProgress.toFixed(3)})` }}
          aria-hidden="true"
        />
      </nav>

      {/* SECTION 02: EDITORIAL BRIEF + HIGHLIGHTS + OBSIDIAN FACT SHEET */}
      <section
        id="voucher-overview"
        data-scroll-band
        className={styles.bandWhite}
        aria-labelledby="overview-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.overviewTopHeader}>
            <div>
              <span className={styles.sectionLabel}>At a glance</span>
              <h2 id="overview-heading" className={styles.sectionHeading}>
                {voucher.shortTitle} Overview
              </h2>
            </div>

            <div className={styles.overviewHeaderBadges}>
              <span className={styles.overviewDeskPill}>
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Authorized {voucher.vendor} Brief</span>
              </span>
              {voucher.examCode && (
                <span className={styles.overviewCodePill}>{voucher.examCode}</span>
              )}
            </div>
          </div>

          <div
            className={`${styles.overviewSplit} ${
              voucher.overviewFacts.length === 0 ? styles.overviewSplitSingle : ''
            }`}
          >
            <div className={styles.overviewEditorialCol}>
              <div className={styles.quickAnswerFrame}>
                <div className={styles.quickAnswerHeader}>
                  <span className={styles.quickAnswerIconWell} aria-hidden="true">
                    <BookOpenText size={15} />
                  </span>
                  <span className={styles.quickAnswerEyebrow}>Executive Summary</span>
                </div>
                <p className={styles.quickAnswerPlain}>{voucher.quickAnswer}</p>
              </div>

              {voucher.highlights.length > 0 && (
                <div className={styles.overviewHighlightsWrap}>
                  <span className={styles.overviewHighlightsLabel}>Key benefits included</span>
                  <ul className={styles.overviewHighlightsGrid}>
                    {voucher.highlights.slice(0, 4).map((hl, idx) => (
                      <li key={idx} className={styles.overviewHighlightTile}>
                        <CheckCircle2
                          size={15}
                          className={styles.overviewHighlightIcon}
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {voucher.overviewFacts.length > 0 && (
              <aside className={styles.overviewLedgerCard} aria-label="Exam voucher specifications">
                <div className={styles.overviewLedgerHeader}>
                  <div>
                    <span className={styles.overviewLedgerEyebrow}>Track specification</span>
                    <h3 className={styles.overviewLedgerHeading}>
                      {voucher.examCode
                        ? `Exam Spec · ${voucher.examCode}`
                        : `${voucher.vendor} Key Specs`}
                    </h3>
                  </div>
                  <span className={styles.overviewLedgerStatus}>
                    <Sparkles size={11} aria-hidden="true" />
                    <span>Verified Track</span>
                  </span>
                </div>

                <dl className={styles.overviewFactsGrid}>
                  {voucher.overviewFacts.map((fact, idx) => {
                    const FactIcon = getOverviewFactIcon(fact.label);
                    return (
                      <div key={idx} className={styles.overviewFactTile}>
                        <dt className={styles.factLabelRow}>
                          <FactIcon size={13} className={styles.factIcon} aria-hidden="true" />
                          <span>{fact.label}</span>
                        </dt>
                        <dd className={styles.factValue}>{fact.value}</dd>
                      </div>
                    );
                  })}
                </dl>

                <div className={styles.overviewLedgerFooter}>
                  <span className={styles.overviewLedgerFootNote}>
                    GST-compliant dispatch &amp; scheduling help
                  </span>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className={styles.overviewQuoteCta}
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 03A: STOREFRONT VOUCHER CATALOG */}
      {voucher.childVouchers.length > 0 && (
        <section id="vendor-catalog" data-scroll-band className={styles.bandMuted} aria-labelledby="catalog-heading">
          <div className={styles.sectionInner}>
            <div className={styles.catalogSectionHeader}>
              <div>
                <span className={styles.sectionLabel}>Catalog directory</span>
                <h2 id="catalog-heading" className={styles.sectionHeading}>
                  {voucher.kind === 'vouchers-hub'
                    ? 'All Certification Exam Vouchers'
                    : `Available ${voucher.vendor} Exam Vouchers`}
                </h2>
              </div>
              <span className={styles.catalogCountLabel}>
                Showing {filteredCatalog.length} of {voucher.childVouchers.length} tracks
              </span>
            </div>

            {voucher.kind === 'vouchers-hub' && (
              <div className={styles.catalogControlsRow}>
                <div className={styles.catalogFilterTabs} role="tablist" aria-label="Filter vouchers by vendor">
                  {['All', 'Cisco', 'CompTIA', 'EC-Council', 'AWS', 'Fortinet'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={vendorFilter === tab}
                      onClick={() => setVendorFilter(tab)}
                      className={`${styles.catalogTab} ${
                        vendorFilter === tab ? styles.catalogTabActive : ''
                      }`}
                    >
                      {tab === 'All' ? `All (${voucher.childVouchers.length})` : tab}
                    </button>
                  ))}
                </div>

                <div className={styles.catalogSearchWrap}>
                  <Search size={15} className={styles.catalogSearchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search exam code or track..."
                    aria-label="Filter certification exam vouchers"
                    className={styles.catalogSearchInput}
                  />
                  {catalogSearch.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCatalogSearch('')}
                      aria-label="Clear search query"
                      className={styles.catalogSearchClear}
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {filteredCatalog.length > 0 ? (
              <div className={styles.catalogGrid}>
                {filteredCatalog.map((item, idx) => (
                  <article
                    key={item.slug}
                    className={styles.voucherCard}
                    style={{ '--stagger-idx': idx % 9 } as React.CSSProperties}
                  >
                    <div className={styles.voucherCardTopRow}>
                      {item.image && (
                        <div className={styles.voucherCardThumb}>
                          <img
                            src={item.image}
                            alt={item.title}
                            className={styles.voucherCardThumbImg}
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className={styles.voucherCardMeta}>
                        <span className={styles.voucherCardVendor}>{item.vendor}</span>
                        {item.examCode && (
                          <span className={styles.voucherCardCode}>{item.examCode}</span>
                        )}
                      </div>
                    </div>

                    <h3 className={styles.voucherCardTitle}>{item.shortTitle}</h3>
                    <p className={styles.voucherCardTagline}>{item.tagline}</p>

                    <div className={styles.voucherCardFooter}>
                      <span className={styles.voucherCardPrice}>
                        {item.listedPrice || 'Quote on enquiry'}
                      </span>
                      <Link to={item.url} className={styles.voucherCardLink}>
                        <span>View details</span>
                        <ArrowUpRight size={14} className={styles.cardLinkArrow} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.catalogEmptyState}>
                <p>No certification tracks matched &ldquo;{catalogSearch}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => {
                    setVendorFilter('All');
                    setCatalogSearch('');
                  }}
                  className={styles.catalogEmptyReset}
                >
                  Show all {voucher.childVouchers.length} exam tracks
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 03B: EDITORIAL EXAM DETAILS GUIDE */}
      <section
        id="exam-details"
        className={voucher.childVouchers.length > 0 ? styles.bandWhite : styles.bandMuted}
        aria-labelledby="exam-details-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.mobileTocWrap}>
            <TableOfContents items={tocHeadings} activeId={activeId} />
          </div>

          <div className={styles.twoColLayout}>
            <aside className={styles.stickySidebar} aria-label="Voucher guide navigation">
              <TableOfContents items={tocHeadings} activeId={activeId} />
            </aside>

            <div className={styles.guideContentCol}>
              <div className={styles.sectionHeaderRow}>
                <span className={styles.sectionLabel}>Certification guide</span>
                <h2 id="exam-details-heading" className={styles.sectionHeading}>
                  {voucher.shortTitle} &mdash; Scope &amp; Details
                </h2>
              </div>

              <VoucherGuideRenderer
                blocks={sanitizedBlocks}
                vendor={voucher.vendor}
                onRequestQuote={scrollToForm}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: DELIVERABLES, PRICING NOTE & ELIGIBILITY */}
      {/* SECTION 04: DELIVERABLES MATRIX & OBSIDIAN ELIGIBILITY DOSSIER */}
      <section
        id="whats-included"
        data-scroll-band
        className={voucher.childVouchers.length > 0 ? styles.bandMuted : styles.bandWhite}
        aria-labelledby="included-heading"
      >
        <div className={styles.sectionInner}>
          <div id="voucher-pricing" className={styles.includedHeaderRow}>
            <div>
              <span className={styles.sectionLabel}>Deliverables &amp; eligibility</span>
              <h2 id="included-heading" className={styles.sectionHeading}>
                What Is Included
              </h2>
            </div>
            <span className={styles.includedCountPill}>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{voucher.whatsIncluded.length} Verified Deliverables</span>
            </span>
          </div>

          <div
            className={`${styles.includedSplitGrid} ${
              voucher.eligibilityPoints.length === 0 ? styles.includedSplitGridSingle : ''
            }`}
          >
            <div className={styles.checklistGrid}>
              {voucher.whatsIncluded.map((point, idx) => {
                const IconComponent = DELIVERABLE_ICONS[idx % DELIVERABLE_ICONS.length];
                return (
                  <article key={idx} className={styles.checklistItem}>
                    <div className={styles.checklistTopRow}>
                      <span className={styles.checklistIconWell} aria-hidden="true">
                        <IconComponent size={17} />
                      </span>
                      <span className={styles.checklistIndexCode}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className={styles.checklistTitle}>
                      {DELIVERABLE_TITLES[idx] || 'Official Voucher Support'}
                    </h3>
                    <p className={styles.checklistDesc}>{point}</p>
                  </article>
                );
              })}
            </div>

            {voucher.eligibilityPoints.length > 0 && (
              <aside className={styles.eligibilityCard} aria-label="Eligibility and pricing terms">
                <div className={styles.eligibilityTopBar}>
                  <span className={styles.eligibilityEyebrow}>Pre-purchase brief</span>
                  <span className={styles.eligibilityTaxTag}>GST Invoice Included</span>
                </div>

                <h3 className={styles.eligibilityHeading}>Eligibility &amp; Pricing Terms</h3>

                <ul className={styles.eligibilityList}>
                  {voucher.eligibilityPoints.map((pt, i) => (
                    <li key={i} className={styles.eligibilityListItem}>
                      <BadgeCheck
                        size={16}
                        className={styles.eligibilityCheckIcon}
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.pricingNoteDivider}>
                  <div className={styles.pricingPolicyHeader}>
                    <ReceiptText size={14} aria-hidden="true" />
                    <strong>Pricing policy</strong>
                  </div>
                  <p className={styles.pricingPolicyCopy}>{voucher.pricingNote}</p>
                </div>

                <button
                  type="button"
                  onClick={scrollToForm}
                  className={styles.eligibilityCtaBtn}
                >
                  <span>Request Exact GST Quote</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 05: INTERACTIVE OBSIDIAN 4-STEP REDEMPTION CONSOLE */}
      <section
        id="how-to-redeem"
        data-scroll-band
        className={voucher.childVouchers.length > 0 ? styles.bandWhite : styles.bandMuted}
        aria-labelledby="redeem-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.stepsHeaderRow}>
            <div>
              <span className={styles.sectionLabel}>Redemption process</span>
              <h2 id="redeem-heading" className={styles.sectionHeading}>
                How to Purchase &amp; Redeem
              </h2>
            </div>

            <div className={styles.stepsHeaderControls}>
              <button
                type="button"
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                disabled={activeStep === 0}
                aria-label="Previous redemption step"
                className={styles.stepConsoleNavBtn}
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              <span className={styles.stepsHintLabel}>
                Step {String(activeStep + 1).padStart(2, '0')} of{' '}
                {String(voucher.redemptionSteps.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveStep((prev) =>
                    Math.min(Math.max(0, voucher.redemptionSteps.length - 1), prev + 1)
                  )
                }
                disabled={activeStep >= voucher.redemptionSteps.length - 1}
                aria-label="Next redemption step"
                className={styles.stepConsoleNavBtn}
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={styles.stepsStageFrame}>
            <div className={styles.stepsRailWrap}>
              <div className={styles.stepsRailTrack} aria-hidden="true">
                <div
                  className={styles.stepsRailFill}
                  style={{
                    transform: `scaleX(${
                      voucher.redemptionSteps.length > 0
                        ? (activeStep + 1) / voucher.redemptionSteps.length
                        : 1
                    })`
                  }}
                />
              </div>

              <ol className={styles.stepsTimeline}>
                {voucher.redemptionSteps.map((step, idx) => {
                  const isReached = idx <= activeStep;
                  const isCompleted = idx < activeStep;
                  const isCurrent = idx === activeStep;
                  const stageMeta = REDEMPTION_STAGE_META[idx % REDEMPTION_STAGE_META.length];
                  const StageIcon = stageMeta.icon;

                  return (
                    <li
                      key={idx}
                      className={`${styles.stepNode} ${isCurrent ? styles.stepNodeCurrent : ''} ${
                        isReached ? styles.stepNodeReached : ''
                      }`}
                      onMouseEnter={() => setActiveStep(idx)}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-pressed={isCurrent}
                        aria-label={`Highlight step ${idx + 1}`}
                        className={styles.stepCardButton}
                      >
                        <div className={styles.stepCardHeader}>
                          <span className={styles.stepMarkerCircle} aria-hidden="true">
                            {isCompleted ? (
                              <Check size={14} strokeWidth={2.8} />
                            ) : (
                              String(idx + 1).padStart(2, '0')
                            )}
                          </span>
                          <span className={styles.stepIconChip} aria-hidden="true">
                            <StageIcon size={15} />
                          </span>
                        </div>

                        <span className={styles.stepStageName}>{stageMeta.label}</span>
                        <p className={styles.stepText}>{step}</p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {(() => {
              const currentMeta =
                REDEMPTION_STAGE_META[activeStep % REDEMPTION_STAGE_META.length];
              const CurrentStageIcon = currentMeta.icon;
              return (
                <div className={styles.stepConsoleBar}>
                  <div className={styles.stepConsoleInfo}>
                    <span className={styles.stepConsoleBadge}>
                      <CurrentStageIcon size={13} aria-hidden="true" />
                      <span>Active Stage {String(activeStep + 1).padStart(2, '0')}</span>
                    </span>
                    <p className={styles.stepConsoleHint}>{currentMeta.hint}</p>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className={styles.stepConsoleCtaBtn}
                  >
                    <span>Start Step 01 Quote</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* SECTION 06: RELATED VOUCHERS & TRAINING ECOSYSTEM EXPLORER */}
      {(voucher.relatedVouchers.length > 0 || voucher.relatedCoursesAndGuides.length > 0) && (() => {
        const hasVouchers = voucher.relatedVouchers.length > 0;
        const hasCourses = voucher.relatedCoursesAndGuides.length > 0;
        const showTabs = hasVouchers && hasCourses;
        const totalRelated = voucher.relatedVouchers.length + voucher.relatedCoursesAndGuides.length;
        const showVouchersGroup = hasVouchers && (relatedTab === 'all' || relatedTab === 'vouchers');
        const showCoursesGroup = hasCourses && (relatedTab === 'all' || relatedTab === 'courses');

        return (
          <section
            id="related-vouchers"
            data-scroll-band
            className={voucher.childVouchers.length > 0 ? styles.bandMuted : styles.bandWhite}
            aria-labelledby="related-heading"
          >
            <div className={styles.sectionInner}>
              <div className={styles.relatedHeaderRow}>
                <div>
                  <span className={styles.sectionLabel}>Next steps</span>
                  <h2 id="related-heading" className={styles.sectionHeading}>
                    Related Vouchers &amp; Courses
                  </h2>
                </div>

                {showTabs && (
                  <div
                    className={styles.relatedTabGroup}
                    role="tablist"
                    aria-label="Filter related vouchers and courses"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={relatedTab === 'all'}
                      onClick={() => setRelatedTab('all')}
                      className={`${styles.relatedTabBtn} ${
                        relatedTab === 'all' ? styles.relatedTabBtnActive : ''
                      }`}
                    >
                      All ({totalRelated})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={relatedTab === 'vouchers'}
                      onClick={() => setRelatedTab('vouchers')}
                      className={`${styles.relatedTabBtn} ${
                        relatedTab === 'vouchers' ? styles.relatedTabBtnActive : ''
                      }`}
                    >
                      Vouchers ({voucher.relatedVouchers.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={relatedTab === 'courses'}
                      onClick={() => setRelatedTab('courses')}
                      className={`${styles.relatedTabBtn} ${
                        relatedTab === 'courses' ? styles.relatedTabBtnActive : ''
                      }`}
                    >
                      Training ({voucher.relatedCoursesAndGuides.length})
                    </button>
                  </div>
                )}
              </div>

              {showVouchersGroup && (
                <div className={styles.relatedGroupBlock}>
                  <div className={styles.relatedGroupLabelRow}>
                    <span className={styles.relatedGroupEyebrow}>
                      <Ticket size={14} aria-hidden="true" />
                      <span>Related Exam Vouchers</span>
                    </span>
                    <span className={styles.relatedGroupCount}>
                      {voucher.relatedVouchers.length} voucher tracks
                    </span>
                  </div>

                  <div className={styles.relatedLinksGrid}>
                    {voucher.relatedVouchers.map((rv) => (
                      <Link key={rv.url} to={rv.url} className={styles.relatedVoucherPass}>
                        <div className={styles.relatedPassTop}>
                          <span className={styles.relatedVoucherBadge}>{rv.badge}</span>
                          <span className={styles.relatedArrowCircleDark} aria-hidden="true">
                            <ArrowUpRight size={14} />
                          </span>
                        </div>
                        <h3 className={styles.relatedVoucherTitle}>{rv.title}</h3>
                        {rv.desc && <p className={styles.relatedVoucherDesc}>{rv.desc}</p>}
                        <div className={styles.relatedVoucherFooter}>
                          <span className={styles.relatedPassMeta}>Official Registration Pass</span>
                          <span className={styles.relatedPassCta}>View pass &rarr;</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {showCoursesGroup && (
                <div
                  className={styles.relatedGroupBlock}
                  style={showVouchersGroup ? { marginTop: '1.65rem' } : undefined}
                >
                  <div className={styles.relatedGroupLabelRow}>
                    <span className={styles.relatedGroupEyebrow}>
                      <GraduationCap size={15} aria-hidden="true" />
                      <span>Recommended Training &amp; Prep Guides</span>
                    </span>
                    <span className={styles.relatedGroupCount}>
                      {voucher.relatedCoursesAndGuides.length} learning paths
                    </span>
                  </div>

                  <div className={styles.relatedLinksGrid}>
                    {voucher.relatedCoursesAndGuides.map((rc, idx) => {
                      const pathMeta = getLearningPathMeta(rc.url);
                      const PathIcon = pathMeta.icon;
                      return (
                        <Link key={rc.url} to={rc.url} className={styles.relatedCourseCard}>
                          <div className={styles.relatedCourseCap}>
                            <div className={styles.relatedCourseLeftMeta}>
                              <span className={styles.relatedCourseIconWell} aria-hidden="true">
                                <PathIcon size={15} />
                              </span>
                              <span className={styles.relatedTag}>{rc.badge}</span>
                            </div>
                            <span className={styles.relatedCoursePathIndex}>
                              Track {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>

                          <div className={styles.relatedCourseBody}>
                            <h3 className={styles.relatedTitle}>{rc.title}</h3>
                            {rc.desc && <p className={styles.relatedDesc}>{rc.desc}</p>}

                            <div className={styles.relatedCourseFooter}>
                              <span className={styles.relatedCourseModeChip}>
                                {pathMeta.modeLabel}
                              </span>
                              <span className={styles.relatedCourseActionPill}>
                                <span>{pathMeta.ctaLabel}</span>
                                <ArrowUpRight
                                  size={13}
                                  className={styles.relatedCourseActionArrow}
                                  aria-hidden="true"
                                />
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })()}

      {/* SECTION 07: CERTIFICATION FAQS */}
      {voucher.faqs.length > 0 && (
        <section
          id="faqs"
          className={voucher.childVouchers.length > 0 ? styles.bandWhite : styles.bandMuted}
          aria-labelledby="voucher-faq-heading"
        >
          <div className={styles.sectionInner} style={{ maxWidth: 840 }}>
            <div className={styles.sectionHeaderRow}>
              <span className={styles.sectionLabel}>Questions &amp; answers</span>
              <h2 id="voucher-faq-heading" className={styles.sectionHeading}>
                Frequently Asked Questions
              </h2>
            </div>

            <FAQAccordion items={voucher.faqs} defaultOpenAll />
          </div>
        </section>
      )}

      {/* SECTION 07B: CAMPUS & LAB FACILITIES, PLACEMENT ALLIANCES & ENTERPRISE RECOGNITION */}
      {(() => {
        const hasChildren = voucher.childVouchers.length > 0;
        const hasRelated =
          voucher.relatedVouchers.length > 0 || voucher.relatedCoursesAndGuides.length > 0;
        const hasFaqs = voucher.faqs.length > 0;
        const preTrustIsMuted = hasFaqs ? !hasChildren : hasRelated ? hasChildren : !hasChildren;
        const band1Surface = preTrustIsMuted ? 'white' : 'muted';
        const band2Surface = preTrustIsMuted ? 'muted' : 'white';
        const band3Surface = preTrustIsMuted ? 'white' : 'muted';
        const finalStageClass = band3Surface === 'muted' ? styles.bandWhite : styles.bandWell;

        return (
          <>
            <CampusLife surface={band1Surface} />
            <AuthorizedPartnersSection surface={band2Surface} />
            <LogoMarquee surface={band3Surface} />

            {/* SECTION 08: DRAMATIC ARCHITECTURAL CLOSING STAGE */}
            <section
              id="voucher-final-cta"
              className={finalStageClass}
              aria-labelledby="final-cta-heading"
            >
              <div className={styles.sectionInner}>
                <div className={styles.finalDarkStage}>
                  <div className={styles.finalStageGlow} aria-hidden="true" />
                  <div className={`${styles.heroSplitGrid} ${styles.finalStageContent}`}>
                    <div>
                      <div className={styles.finalStagePill}>
                        <span className={styles.vendorPulseDot} aria-hidden="true" />
                        <span>Direct Voucher Desk</span>
                      </div>
                      <h2 id="final-cta-heading" className={styles.finalStageHeading}>
                        Get Latest {voucher.shortTitle} Price &amp; Validity
                      </h2>
                      <p className={styles.finalStageCopy}>
                        Request current GST-inclusive pricing, regional exam rules, and booking assistance directly from I-Medita&apos;s certification desk.
                      </p>

                      <div className={styles.heroCtaRow}>
                        <a href="tel:+918750004411" className={styles.btnDarkOutline}>
                          <PhoneCall size={15} aria-hidden="true" />
                          <span>Call +91 87500 04411</span>
                        </a>
                        <a
                          href={`https://wa.me/918750004411?text=${encodeURIComponent(`Hi I-Medita, I would like to enquire about the ${voucher.shortTitle}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.btnPrimary}
                        >
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>WhatsApp Admissions</span>
                        </a>
                      </div>
                    </div>

                    <div>
                      <VoucherEnquiryForm
                        key={`footer-${voucher.slug}`}
                        voucherName={voucher.shortTitle}
                        examCode={voucher.examCode}
                        formId="voucher-footer-enquiry-form"
                        formType="voucher_cta"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      })()}

      {/* MOBILE STICKY BAR (<=767px) */}
      <div className={styles.mobileStickyBar} aria-label="Quick voucher actions">
        <button
          type="button"
          onClick={scrollToForm}
          className={styles.btnPrimary}
          style={{ padding: '0.62rem 0.75rem', fontSize: '0.82rem' }}
        >
          <span>Get Price</span>
        </button>
        <a
          href={`https://wa.me/918750004411?text=${encodeURIComponent(`Hi I-Medita, please share pricing for ${voucher.shortTitle}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnWhatsappMobile}
        >
          <MessageCircle size={14} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
