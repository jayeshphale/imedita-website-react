import React from 'react';
import {
  ArrowDown,
  Award,
  CheckCircle2,
  ShieldCheck,
  Tag,
  Ticket
} from 'lucide-react';
import { BlogBreadcrumbs } from '../blog-common/BlogBreadcrumbs';
import { VoucherPageData } from '../../types/voucher';
import { VoucherEnquiryForm } from './VoucherEnquiryForm';
import styles from './VoucherPage.module.css';

interface VoucherHeroProps {
  voucher: VoucherPageData;
  onScrollToDetails: () => void;
}

export function VoucherHero({ voucher, onScrollToDetails }: VoucherHeroProps) {
  const breadcrumbItems =
    voucher.kind === 'vouchers-hub'
      ? [{ label: 'Exam Vouchers' }]
      : voucher.kind === 'vendor-category'
        ? [{ label: 'Exam Vouchers', href: '/vouchers/' }, { label: voucher.shortTitle }]
        : [
            { label: 'Exam Vouchers', href: '/vouchers/' },
            { label: `${voucher.vendor} Vouchers`, href: voucher.vendorCategoryUrl },
            { label: voucher.shortTitle }
          ];

  return (
    <section className={styles.heroSection} aria-labelledby="voucher-main-heading">
      <div className={styles.heroGlowOrb} aria-hidden="true" />
      <div className={styles.heroGridOverlay} aria-hidden="true" />

      <div className={styles.heroContainer}>
        <div className={styles.breadcrumbWrap}>
          <BlogBreadcrumbs items={breadcrumbItems} />
        </div>

        <div className={styles.heroSplitGrid}>
          {/* Left Column: Certification Voucher Identification & Value Props */}
          <div>
            <div className={styles.badgeCluster}>
              <span className={styles.vendorBadge}>
                <Ticket size={14} aria-hidden="true" />
                <span>
                  {voucher.vendor === 'All Vendors'
                    ? 'Authorized Multi-Vendor Desk'
                    : `${voucher.vendor} Exam Voucher`}
                </span>
              </span>

              {voucher.discountBadge && (
                <span className={styles.discountBadge}>
                  <Tag size={13} aria-hidden="true" />
                  <span>{voucher.discountBadge}</span>
                </span>
              )}

              {voucher.examCode && (
                <span className={styles.examCodeChip}>
                  <Award size={13} aria-hidden="true" />
                  <span>Exam: {voucher.examCode}</span>
                </span>
              )}
            </div>

            <h1 id="voucher-main-heading" className={styles.heroTitle}>
              {voucher.h1}
            </h1>

            <p className={styles.heroTagline}>{voucher.tagline}</p>

            {voucher.highlights.length > 0 && (
              <ul className={styles.heroHighlightsGrid}>
                {voucher.highlights.slice(0, 4).map((hl, idx) => (
                  <li key={idx} className={styles.heroHighlightItem}>
                    <CheckCircle2
                      size={16}
                      className={styles.heroCheckIcon}
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className={styles.heroCtaRow}>
              <a href="#voucher-hero-enquiry-form" className={styles.btnPrimary}>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Enquire Now</span>
              </a>

              <button
                type="button"
                onClick={onScrollToDetails}
                className={styles.btnSecondary}
              >
                <span>
                  {voucher.kind === 'exam-voucher'
                    ? 'Explore Voucher Details'
                    : 'Browse All Exam Vouchers'}
                </span>
                <ArrowDown size={15} aria-hidden="true" />
              </button>
            </div>

            {voucher.heroImage?.src && (
              <div className={styles.heroThumbStrip}>
                <img
                  src={voucher.heroImage.src}
                  alt={voucher.heroImage.alt || voucher.h1}
                  className={styles.heroThumbImg}
                  loading="eager"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div>
                  <div className={styles.heroThumbLabel}>{voucher.shortTitle}</div>
                  <div className={styles.heroThumbSub}>
                    {voucher.hasVerifiedPrice && voucher.listedPrice
                      ? `Listed Rate: ${voucher.listedPrice}`
                      : 'Request Latest Voucher Price · Email Delivery'}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Hero Conversion Enquiry Form */}
          <div>
            <VoucherEnquiryForm
              voucherName={voucher.shortTitle}
              examCode={voucher.examCode}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
