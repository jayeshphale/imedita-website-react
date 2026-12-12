import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  Layers,
  ListChecks,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Tag,
  Ticket
} from 'lucide-react';
import { VoucherPageData } from '../../types/voucher';
import { CourseStickyNav } from '../navigation/CourseStickyNav';
import { TableOfContents } from '../blog-common/TableOfContents';
import { FAQAccordion } from '../blog-common/FAQAccordion';
import { BlogBlockRenderer } from '../blog-system/BlogBlockRenderer';
import { VoucherHero } from './VoucherHero';
import { VoucherEnquiryForm } from './VoucherEnquiryForm';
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

export function VoucherPostTemplate({ voucher }: VoucherPostTemplateProps) {
  const [vendorFilter, setVendorFilter] = useState<string>('All');
  const tocHeadings = useMemo(() => {
    const items = [
      { id: 'voucher-overview', title: 'Voucher Overview' }
    ];
    if (voucher.childVouchers.length > 0) {
      items.push({ id: 'vendor-catalog', title: `${voucher.vendor} Vouchers Catalog` });
    }
    const h2s = voucher.blocks
      .filter((b): b is Extract<typeof b, { type: 'heading' }> => b.type === 'heading' && b.level === 2)
      .slice(0, 10)
      .map((h) => ({ id: h.id, title: h.text }));
    items.push(...h2s);
    items.push(
      { id: 'voucher-pricing', title: 'Voucher Pricing & Enquiry' },
      { id: 'whats-included', title: "What's Included" },
      { id: 'how-to-redeem', title: 'How to Purchase & Redeem' },
      { id: 'related-vouchers', title: 'Related Vouchers & Courses' }
    );
    if (voucher.faqs.length > 0) {
      items.push({ id: 'faqs', title: 'Frequently Asked Questions' });
    }
    return items;
  }, [voucher]);

  const [activeId, setActiveId] = useState(tocHeadings[0]?.id || 'voucher-overview');

  // Dynamic Head SEO Metadata + Verified JSON-LD Structured Data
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

    // Emit Product + Offer schema ONLY when an authentic numeric INR price is verified on the page
    const numericInrMatch = voucher.listedPrice?.match(/₹\s*([\d,]+)/);
    if (voucher.kind === 'exam-voucher' && voucher.hasVerifiedPrice && numericInrMatch) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: voucher.h1,
        description: voucher.metaDescription,
        ...(voucher.heroImage?.src ? { image: voucher.heroImage.src } : {}),
        brand: {
          '@type': 'Brand',
          name: voucher.vendor
        },
        ...(voucher.examCode ? { sku: voucher.examCode } : {}),
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          price: numericInrMatch[1].replace(/,/g, ''),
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

    const scriptId = 'voucher-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = safeJsonLd(schemas);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(scriptId);
      if (existing?.parentNode) existing.parentNode.removeChild(existing);
    };
  }, [voucher]);

  useEffect(() => {
    const ids = tocHeadings.map((t) => t.id);
    if (!ids.length || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const ent of entries) {
          if (ent.isIntersecting) setActiveId(ent.target.id);
        }
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [tocHeadings]);

  const scrollToForm = () => {
    const el = document.getElementById('voucher-hero-enquiry-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToDetails = () => {
    const targetId = voucher.childVouchers.length > 0 ? 'vendor-catalog' : 'exam-details';
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const stickyNavItems = useMemo(() => {
    const items = [
      { id: 'voucher-overview', label: 'Overview', icon: Layers },
      ...(voucher.childVouchers.length > 0
        ? [{ id: 'vendor-catalog', label: 'Vouchers', icon: Ticket }]
        : []),
      { id: 'exam-details', label: 'Exam Details', icon: BookOpen },
      { id: 'voucher-pricing', label: 'Pricing', icon: Tag },
      { id: 'how-to-redeem', label: 'How to Redeem', icon: Compass },
      { id: 'related-vouchers', label: 'Related', icon: Award }
    ];
    if (voucher.faqs.length > 0) {
      items.push({ id: 'faqs', label: 'FAQs', icon: HelpCircle });
    }
    return items;
  }, [voucher]);

  const filteredCatalog = useMemo(() => {
    if (voucher.kind !== 'vouchers-hub' || vendorFilter === 'All') return voucher.childVouchers;
    return voucher.childVouchers.filter((c) => c.vendor === vendorFilter);
  }, [voucher.kind, voucher.childVouchers, vendorFilter]);

  return (
    <div className={styles.pageWrapper}>
      {/* SECTION 01: PREMIUM HERO WITH ENQUIRY FORM */}
      <VoucherHero voucher={voucher} onScrollToDetails={scrollToDetails} />

      {/* STICKY SUB-NAVIGATION BAR */}
      <CourseStickyNav
        items={stickyNavItems}
        courseTitle={voucher.examCode ? `${voucher.shortTitle} (${voucher.examCode})` : voucher.shortTitle}
        onOpenDemo={scrollToForm}
      />

      {/* SECTION 02: VOUCHER OVERVIEW & AEO QUICK ANSWER (WHITE BAND) */}
      <section id="voucher-overview" className={styles.bandWhite} aria-labelledby="overview-heading">
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeaderRow}>
            <span className={styles.sectionEyebrow}>VOUCHER SNAPSHOT</span>
            <h2 id="overview-heading" className={styles.sectionHeading}>
              {voucher.shortTitle} Overview &amp; Key Specifications
            </h2>
          </div>

          {voucher.overviewFacts.length > 0 && (
            <div className={styles.factsGrid}>
              {voucher.overviewFacts.map((fact, idx) => (
                <div key={idx} className={styles.factCard}>
                  <span className={styles.factLabel}>{fact.label}</span>
                  <span className={styles.factValue}>{fact.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className={styles.quickAnswerBox}>
            <div className={styles.quickAnswerLabel}>Direct Summary</div>
            <p className={styles.quickAnswerText}>{voucher.quickAnswer}</p>
          </div>
        </div>
      </section>

      {/* SECTION 03A: VENDOR / HUB VOUCHER DISCOVERY CATALOG (MUTED BAND) */}
      {voucher.childVouchers.length > 0 && (
        <section id="vendor-catalog" className={styles.bandMuted} aria-labelledby="catalog-heading">
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeaderRow}>
              <span className={styles.sectionEyebrow}>VERIFIED EXAM VOUCHERS</span>
              <h2 id="catalog-heading" className={styles.sectionHeading}>
                {voucher.kind === 'vouchers-hub'
                  ? 'Explore All Certification Exam Vouchers by Vendor'
                  : `Available ${voucher.vendor} Exam Vouchers`}
              </h2>
              <p className={styles.sectionSubtext}>
                Select any certification track below to inspect full exam details, eligibility, redemption steps, and request current institutional pricing.
              </p>
            </div>

            {voucher.kind === 'vouchers-hub' && (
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
                    {tab === 'All' ? `All Vouchers (${voucher.childVouchers.length})` : tab}
                  </button>
                ))}
              </div>
            )}

            <div className={styles.catalogGrid}>
              {filteredCatalog.map((item) => (
                <article key={item.slug} className={styles.voucherCard}>
                  {item.image && (
                    <div className={styles.voucherCardMedia}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className={styles.voucherCardImg}
                        loading="lazy"
                      />
                      {item.discountBadge && (
                        <span className={styles.voucherCardDiscount}>{item.discountBadge}</span>
                      )}
                    </div>
                  )}
                  <div className={styles.voucherCardBody}>
                    <div className={styles.voucherCardMeta}>
                      <span>{item.vendor}</span>
                      {item.examCode && (
                        <span className={styles.voucherCardCode}>{item.examCode}</span>
                      )}
                    </div>
                    <h3 className={styles.voucherCardTitle}>{item.shortTitle}</h3>
                    <p className={styles.voucherCardTagline}>{item.tagline}</p>
                    <div className={styles.voucherCardFooter}>
                      <div>
                        <span className={styles.voucherCardPrice}>
                          {item.listedPrice || 'Request Latest Price'}
                        </span>
                        {item.originalPrice && (
                          <span className={styles.voucherCardStrike}>{item.originalPrice}</span>
                        )}
                      </div>
                      <Link to={item.url} className={styles.voucherCardLink}>
                        <span>View Voucher</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 03B: COMPLETE ORIGINAL EXAM DETAILS & EDITORIAL CONTENT */}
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
            <aside className={styles.stickySidebar} aria-label="Voucher navigation">
              <TableOfContents items={tocHeadings} activeId={activeId} />

              <div className={styles.sidebarPriceCard}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: '#38bdf8',
                    marginBottom: '0.35rem'
                  }}
                >
                  OFFICIAL VOUCHER QUOTE
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.45rem' }}>
                  {voucher.hasVerifiedPrice && voucher.listedPrice
                    ? voucher.listedPrice
                    : 'Request Latest Voucher Price'}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5, margin: '0 0 0.85rem' }}>
                  Single-use authorized code with email delivery and booking guidance.
                </p>
                <button
                  type="button"
                  onClick={scrollToForm}
                  className={styles.btnPrimary}
                  style={{ width: '100%', padding: '0.65rem 1rem', fontSize: '0.84rem' }}
                >
                  <span>Get Voucher Price</span>
                </button>
              </div>
            </aside>

            <div style={{ minWidth: 0 }}>
              <div className={styles.sectionHeaderRow}>
                <span className={styles.sectionEyebrow}>COMPLETE CERTIFICATION GUIDE</span>
                <h2 id="exam-details-heading" className={styles.sectionHeading}>
                  {voucher.shortTitle} — Exam Details, Scope &amp; Conditions
                </h2>
              </div>

              <BlogBlockRenderer blocks={voucher.blocks} articleType="cost-guide" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: TRANSPARENT VOUCHER PRICING & CONVERSION SECTION */}
      <section
        id="voucher-pricing"
        className={voucher.childVouchers.length > 0 ? styles.bandMuted : styles.bandWhite}
        aria-labelledby="pricing-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.pricingBanner}>
            <div style={{ maxWidth: 640 }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#38bdf8'
                }}
              >
                INSTITUTIONAL VOUCHER DESK
              </span>
              <h2
                id="pricing-heading"
                style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)', fontWeight: 800, margin: '0.35rem 0 0.2rem', color: '#ffffff' }}
              >
                {voucher.hasVerifiedPrice && voucher.listedPrice
                  ? `${voucher.shortTitle} Indicative Pricing`
                  : 'Request Latest Voucher Price'}
              </h2>
              <div className={styles.pricingValue}>
                {voucher.hasVerifiedPrice && voucher.listedPrice
                  ? `${voucher.listedPrice} ${voucher.discountBadge ? `(${voucher.discountBadge})` : ''}`
                  : voucher.discountBadge
                    ? `${voucher.discountBadge} · Quote Confirmed on Enquiry`
                    : 'Current Regional Rate Confirmed on Enquiry'}
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                {voucher.pricingNote}
              </p>
            </div>

            <div className={styles.pricingActions}>
              <a href="#voucher-footer-enquiry-form" className={styles.btnPrimary}>
                <Tag size={16} aria-hidden="true" />
                <span>Get Voucher Price</span>
              </a>
              <a
                href={`https://wa.me/918750004411?text=${encodeURIComponent(`Hi I-Medita, please share the latest price and validity for ${voucher.shortTitle}${voucher.examCode ? ` (${voucher.examCode})` : ''}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Contact Our Team</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 & 06: WHAT'S INCLUDED + ELIGIBILITY REQUIREMENTS */}
      <section
        id="whats-included"
        className={voucher.childVouchers.length > 0 ? styles.bandWhite : styles.bandMuted}
        aria-labelledby="included-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeaderRow}>
            <span className={styles.sectionEyebrow}>DELIVERABLES &amp; PREREQUISITES</span>
            <h2 id="included-heading" className={styles.sectionHeading}>
              What&apos;s Included &amp; Eligibility Requirements
            </h2>
          </div>

          <div className={styles.cardsGrid3}>
            {voucher.whatsIncluded.map((point, idx) => (
              <div key={idx} className={styles.featureCard}>
                <div className={styles.iconBox}>
                  <CheckCircle2 size={20} aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 750, margin: 0, color: '#0f172a' }}>
                  Voucher Benefit {idx + 1}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  {point}
                </p>
              </div>
            ))}
          </div>

          {voucher.eligibilityPoints.length > 0 && (
            <div style={{ marginTop: '1.75rem' }} className={styles.quickAnswerBox}>
              <div className={styles.quickAnswerLabel}>Exam Eligibility &amp; Prerequisites</div>
              <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.25rem', color: '#1e293b', lineHeight: 1.7 }}>
                {voucher.eligibilityPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 07 & 08: STEP-BY-STEP HOW TO PURCHASE / REDEEM + WHY I-MEDITA */}
      <section
        id="how-to-redeem"
        className={voucher.childVouchers.length > 0 ? styles.bandMuted : styles.bandWhite}
        aria-labelledby="redeem-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeaderRow}>
            <span className={styles.sectionEyebrow}>SIMPLE REDEMPTION WORKFLOW</span>
            <h2 id="redeem-heading" className={styles.sectionHeading}>
              How to Purchase &amp; Redeem Your {voucher.vendor === 'All Vendors' ? 'Exam' : voucher.vendor} Voucher
            </h2>
          </div>

          <div className={styles.cardsGrid4}>
            {voucher.redemptionSteps.map((step, idx) => (
              <div key={idx} className={styles.featureCard}>
                <span className={styles.stepNumberBadge}>{idx + 1}</span>
                <p style={{ fontSize: '0.89rem', color: '#334155', lineHeight: 1.6, margin: 0 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <div className={styles.sectionHeaderRow}>
              <span className={styles.sectionEyebrow}>TRUSTED TRAINING ECOSYSTEM</span>
              <h2 className={styles.sectionHeading}>Why Candidates Choose I-Medita for Vouchers</h2>
            </div>

            <div className={styles.cardsGrid4}>
              {[
                {
                  title: 'Genuine Institutional Vouchers',
                  desc: '100% authentic, single-use exam voucher codes issued strictly for authorized test registration portals.'
                },
                {
                  title: 'Dedicated Booking Guidance',
                  desc: 'Clear assistance on exam scheduling, Pearson VUE / vendor portal redemption, and test-day checklist.'
                },
                {
                  title: 'Training + Voucher Alignment',
                  desc: 'Integrated preparation options spanning Cisco, CompTIA, EC-Council, and AWS hands-on lab programs.'
                },
                {
                  title: 'Direct Support Desk',
                  desc: 'Responsive guidance for individual learners as well as institutional & corporate bulk voucher requests.'
                }
              ].map((card, i) => (
                <div key={i} className={styles.featureCard}>
                  <div className={styles.iconBox}>
                    <ShieldCheck size={20} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '0.98rem', fontWeight: 750, margin: 0, color: '#0f172a' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.58, margin: 0 }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: RELATED VOUCHERS & TRAINING COURSES */}
      <section
        id="related-vouchers"
        className={voucher.childVouchers.length > 0 ? styles.bandWhite : styles.bandMuted}
        aria-labelledby="related-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeaderRow}>
            <span className={styles.sectionEyebrow}>NEXT STEPS &amp; RELATED EXAMS</span>
            <h2 id="related-heading" className={styles.sectionHeading}>
              Related Exam Vouchers &amp; Certification Training
            </h2>
          </div>

          {voucher.relatedVouchers.length > 0 && (
            <div className={styles.cardsGrid3} style={{ marginBottom: '2rem' }}>
              {voucher.relatedVouchers.map((rv) => (
                <Link key={rv.url} to={rv.url} className={styles.relatedLinkCard}>
                  <div>
                    <span className={styles.voucherCardCode}>{rv.badge}</span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: '0.5rem 0 0.35rem' }}>
                      {rv.title}
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5, margin: 0 }}>
                      {rv.desc}
                    </p>
                  </div>
                  <span className={styles.voucherCardLink}>
                    <span>Explore Voucher</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {voucher.relatedCoursesAndGuides.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem' }}>
                Prepare for This Exam with I-Medita Training &amp; Guides
              </h3>
              <div className={styles.cardsGrid3}>
                {voucher.relatedCoursesAndGuides.map((rc) => (
                  <Link key={rc.url} to={rc.url} className={styles.relatedLinkCard}>
                    <div>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: '#059669',
                          background: '#ecfdf5',
                          padding: '0.18rem 0.55rem',
                          borderRadius: 9999
                        }}
                      >
                        <Sparkles size={11} aria-hidden="true" />
                        {rc.badge}
                      </span>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', margin: '0.5rem 0 0.35rem' }}>
                        {rc.title}
                      </h4>
                      <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5, margin: 0 }}>
                        {rc.desc}
                      </p>
                    </div>
                    <span className={styles.voucherCardLink}>
                      <span>View Program</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 10: CERTIFICATION-SPECIFIC FAQS */}
      {voucher.faqs.length > 0 && (
        <section
          id="faqs"
          className={voucher.childVouchers.length > 0 ? styles.bandMuted : styles.bandWhite}
          aria-labelledby="voucher-faq-heading"
        >
          <div className={styles.sectionInner} style={{ maxWidth: 920 }}>
            <div className={styles.sectionHeaderRow}>
              <span className={styles.sectionEyebrow}>ANSWERS TO COMMON QUESTIONS</span>
              <h2 id="voucher-faq-heading" className={styles.sectionHeading}>
                Frequently Asked Questions — {voucher.shortTitle}
              </h2>
            </div>

            <FAQAccordion items={voucher.faqs} />
          </div>
        </section>
      )}

      {/* SECTION 11: FINAL CONVERSION CTA (DARK NAVY BAND) */}
      <section id="voucher-final-cta" className={styles.bandDark} aria-labelledby="final-cta-heading">
        <div className={styles.sectionInner}>
          <div className={styles.heroSplitGrid}>
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#38bdf8',
                  marginBottom: '0.6rem'
                }}
              >
                <ListChecks size={15} aria-hidden="true" />
                <span>READY TO SCHEDULE YOUR EXAM?</span>
              </span>
              <h2
                id="final-cta-heading"
                style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2.05rem)', fontWeight: 800, color: '#ffffff', margin: '0 0 0.85rem', lineHeight: 1.25 }}
              >
                Get Latest {voucher.shortTitle} Price &amp; Validity Details
              </h2>
              <p style={{ fontSize: '0.96rem', color: '#cbd5e1', lineHeight: 1.65, margin: '0 0 1.35rem', maxWidth: '58ch' }}>
                Submit your details to receive current regional pricing, voucher validity dates, and official booking guidance directly from I-Medita&apos;s certification support desk.
              </p>

              <div className={styles.pricingActions}>
                <a href="tel:+918750004411" className={styles.btnSecondary}>
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>Call +91 87500 04411</span>
                </a>
                <a
                  href={`https://wa.me/918750004411?text=${encodeURIComponent(`Hi I-Medita, I would like to enquire about the ${voucher.shortTitle}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp Admissions</span>
                </a>
              </div>
            </div>

            <div>
              <VoucherEnquiryForm
                voucherName={voucher.shortTitle}
                examCode={voucher.examCode}
                formId="voucher-footer-enquiry-form"
                formType="voucher_cta"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE STICKY CONVERSION BAR (<=767px) */}
      <div className={styles.mobileStickyBar} aria-label="Quick voucher actions">
        <button
          type="button"
          onClick={scrollToForm}
          className={styles.btnPrimary}
          style={{ padding: '0.62rem 0.75rem', fontSize: '0.82rem' }}
        >
          <Tag size={14} aria-hidden="true" />
          <span>Get Voucher Price</span>
        </button>
        <a
          href={`https://wa.me/918750004411?text=${encodeURIComponent(`Hi I-Medita, please share pricing for ${voucher.shortTitle}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnSecondary}
          style={{ padding: '0.62rem 0.75rem', fontSize: '0.82rem', background: '#16a34a', borderColor: '#16a34a' }}
        >
          <MessageCircle size={14} aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </div>
  );
}
