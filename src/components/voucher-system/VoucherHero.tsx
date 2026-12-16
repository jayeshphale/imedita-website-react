import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Ticket
} from 'lucide-react';
import { BlogBreadcrumbs } from '../blog-common/BlogBreadcrumbs';
import { VoucherPageData } from '../../types/voucher';
import { VoucherEnquiryForm } from './VoucherEnquiryForm';
import { VoucherPassShowcase } from './VoucherPassShowcase';
import styles from './VoucherPage.module.css';

interface VoucherHeroProps {
  voucher: VoucherPageData;
  vendorKey: string;
  onScrollToDetails: () => void;
}

const HUB_VENDOR_DIRECTORY = [
  {
    name: 'Cisco',
    count: '2 Tracks',
    accent: '#0284c7',
    url: '/voucher/cisco/'
  },
  {
    name: 'CompTIA',
    count: '8 Tracks',
    accent: '#dc2626',
    url: '/voucher/comptia/'
  },
  {
    name: 'EC-Council',
    count: '14 Tracks',
    accent: '#047857',
    url: '/vouchers/ec-council/'
  },
  {
    name: 'AWS',
    count: '1 Track',
    accent: '#d97706',
    url: '/voucher/aws/'
  },
  {
    name: 'Fortinet NSE',
    count: 'NSE 1–8',
    accent: '#e11d48',
    url: '/voucher/buy-official-fortinet-exam-vouchers-at-discounted-prices/'
  }
];

const SHOWCASE_DECK_CARDS = [
  {
    id: 'cisco',
    vendor: 'Cisco Official Pass',
    title: 'Cisco CCNA Voucher',
    code: '200-301',
    portal: 'Pearson VUE / OnVUE',
    savings: '05–20% OFF',
    accent: '#38bdf8',
    bg: '#07192f',
    url: '/voucher/ccna-exam-voucher-discount/'
  },
  {
    id: 'comptia',
    vendor: 'CompTIA Authorized',
    title: 'CompTIA Security+ Voucher',
    code: 'SY0-701',
    portal: 'Pearson VUE / OnVUE',
    savings: '05–20% OFF',
    accent: '#f87171',
    bg: '#1f0c12',
    url: '/voucher/comptia-security-plus-exam-voucher/'
  },
  {
    id: 'ec-council',
    vendor: 'EC-Council Official',
    title: 'CEH v13 Exam Voucher',
    code: '312-50',
    portal: 'ECC EXAM / Pearson VUE',
    savings: '05–20% OFF',
    accent: '#34d399',
    bg: '#061d15',
    url: '/voucher/ceh-exam-voucher-discount/'
  }
];

const TICKER_TRACKS = [
  { label: 'Cisco CCNA', code: '200-301', accent: '#0284c7' },
  { label: 'Cisco CCNP ENCOR', code: '350-401', accent: '#0284c7' },
  { label: 'CompTIA Security+', code: 'SY0-701', accent: '#dc2626' },
  { label: 'CompTIA CySA+', code: 'CS0-003', accent: '#dc2626' },
  { label: 'EC-Council CEH v13', code: '312-50', accent: '#047857' },
  { label: 'EC-Council CND', code: '312-38', accent: '#047857' },
  { label: 'AWS Solutions Architect', code: 'SAA-C03', accent: '#d97706' },
  { label: 'Fortinet NSE Portfolio', code: 'NSE 1–8', accent: '#e11d48' }
];

function getPortalLabel(vendor: VoucherPageData['vendor']): string {
  if (vendor === 'EC-Council') return 'ECC EXAM Portal / Pearson VUE';
  if (vendor === 'All Vendors') return 'Pearson VUE & ECC Portals';
  return 'Pearson VUE / OnVUE Authorized';
}

function formatSavingsLabel(rawBadge?: string): string {
  if (!rawBadge) return 'Confirmed on Enquiry';
  return rawBadge.replace(/off/i, 'OFF').replace(/-/g, '–');
}

function renderHighlightedTitle(text: string, examCode?: string) {
  if (examCode) {
    const idx = text.indexOf(examCode);
    if (idx !== -1) {
      return (
        <>
          {text.slice(0, idx)}
          <span className={styles.heroCodeHighlight}>{examCode}</span>
          {text.slice(idx + examCode.length)}
        </>
      );
    }
  }
  const suffixMatch = text.match(/^(.*?)(\s+(?:Exam Vouchers?|Discount Voucher|Vouchers?))$/i);
  if (suffixMatch && suffixMatch[1].trim().length > 4) {
    return (
      <>
        {suffixMatch[1]}
        <span className={styles.heroAccentWord}>{suffixMatch[2]}</span>
      </>
    );
  }
  return text;
}

export function VoucherHero({ voucher, vendorKey, onScrollToDetails }: VoucherHeroProps) {
  const [deckIndex, setDeckIndex] = useState(0);
  const [hoveredTrackIdx, setHoveredTrackIdx] = useState(0);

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

  const portalLabel = getPortalLabel(voucher.vendor);
  const savingsLabel = formatSavingsLabel(voucher.discountBadge);

  /* --------------------------------------------------------------------------
     ARCHETYPE A: MULTI-VENDOR STOREFRONT HUB WITH FANNED 3-PASS DECK & MARQUEE
     -------------------------------------------------------------------------- */
  if (voucher.kind === 'vouchers-hub') {
    const activeDeckCard = SHOWCASE_DECK_CARDS[deckIndex] || SHOWCASE_DECK_CARDS[0];
    return (
      <section className={styles.heroSection} aria-labelledby="voucher-main-heading">
        <div className={styles.heroGridBackdrop} aria-hidden="true" />
        <div className={styles.heroOrbitHalo} aria-hidden="true" />
        <div className={styles.heroAmbientOrb} aria-hidden="true" />
        <div className={styles.heroSecondaryOrb} aria-hidden="true" />
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbWrap}>
            <BlogBreadcrumbs items={breadcrumbItems} />
          </div>

          <div className={styles.hubCreativeGrid}>
            <div className={styles.heroEnterLeft}>
              <div className={styles.vendorTagPill}>
                <span className={styles.vendorPulseDot} aria-hidden="true" />
                <span>Authorized Multi-Vendor Desk</span>
              </div>

              <h1 id="voucher-main-heading" className={styles.heroTitle}>
                Official IT Certification <span className={styles.heroAccentWord}>Exam Vouchers</span>
              </h1>

              <p className={styles.heroTagline}>{voucher.tagline}</p>

              <div className={styles.heroCtaRow}>
                <button
                  type="button"
                  onClick={onScrollToDetails}
                  className={styles.btnPrimary}
                >
                  <span>Browse All {voucher.childVouchers.length} Vouchers</span>
                  <ArrowDown size={15} aria-hidden="true" />
                </button>
                <a href="#voucher-footer-enquiry-form" className={styles.btnGhost}>
                  <span>Request Bulk / Individual Quote</span>
                </a>
              </div>
            </div>

            {/* Interactive Fanned 3-Pass Deck Showcase */}
            <div className={`${styles.hubDeckStage} ${styles.heroEnterRight}`}>
              <div className={styles.deckSelectorRow} role="tablist" aria-label="Preview featured vendor pass">
                {SHOWCASE_DECK_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={deckIndex === idx}
                    onClick={() => setDeckIndex(idx)}
                    className={`${styles.deckPillBtn} ${deckIndex === idx ? styles.deckPillBtnActive : ''}`}
                  >
                    <span
                      className={styles.deckPillDot}
                      style={{ backgroundColor: card.accent }}
                      aria-hidden="true"
                    />
                    <span>{card.id === 'ec-council' ? 'EC-Council' : card.id.toUpperCase()}</span>
                  </button>
                ))}
              </div>

              <div className={styles.deckStackWrapper}>
                {SHOWCASE_DECK_CARDS.map((card, idx) => {
                  const rel = (idx - deckIndex + SHOWCASE_DECK_CARDS.length) % SHOWCASE_DECK_CARDS.length;
                  const slotClass =
                    rel === 0
                      ? styles.deckCardFront
                      : rel === 1
                        ? styles.deckCardMid
                        : styles.deckCardBack;
                  return (
                    <div
                      key={card.id}
                      onClick={() => setDeckIndex(idx)}
                      className={`${styles.deckPassCard} ${slotClass}`}
                      style={
                        {
                          '--deck-bg': card.bg,
                          '--deck-accent': card.accent
                        } as React.CSSProperties
                      }
                    >
                      <div className={styles.deckPassTop}>
                        <span className={styles.deckPassIssuer}>{card.vendor}</span>
                        <span className={styles.deckPassSavings}>
                          <Sparkles size={11} aria-hidden="true" />
                          <span>{card.savings}</span>
                        </span>
                      </div>
                      <div className={styles.deckPassTitle}>{card.title}</div>
                      <div className={styles.deckPassMeta}>
                        <div>
                          <span className={styles.deckMetaLabel}>Exam Code</span>
                          <span className={styles.deckMetaCode}>{card.code}</span>
                        </div>
                        <div>
                          <span className={styles.deckMetaLabel}>Portal</span>
                          <span className={styles.deckMetaVal}>{card.portal}</span>
                        </div>
                      </div>
                      <div className={styles.deckPassBottom}>
                        <span className={styles.deckPassVerify}>
                          <ShieldCheck size={13} aria-hidden="true" />
                          <span>Official Email Delivery</span>
                        </span>
                        {rel === 0 && (
                          <Link
                            to={activeDeckCard.url}
                            onClick={(e) => e.stopPropagation()}
                            className={styles.deckPassExplore}
                          >
                            <span>Inspect</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <nav className={styles.vendorStripGrid} aria-label="Certification voucher vendors">
            {HUB_VENDOR_DIRECTORY.map((vd, idx) => (
              <Link
                key={vd.url}
                to={vd.url}
                className={styles.vendorStripCard}
                style={{ '--vendor-card-accent': vd.accent, '--stagger-idx': idx } as React.CSSProperties}
              >
                <span className={styles.vendorStripHeader}>
                  <span
                    className={styles.vendorStripDot}
                    style={{ backgroundColor: vd.accent }}
                    aria-hidden="true"
                  />
                  <span className={styles.vendorStripName}>{vd.name}</span>
                  <ArrowUpRight size={14} className={styles.vendorStripArrow} aria-hidden="true" />
                </span>
                <span className={styles.vendorStripCount}>{vd.count}</span>
              </Link>
            ))}
          </nav>

          {/* Infinite Kinetic Voucher Marquee Ticker */}
          <div className={styles.marqueeStrip} aria-hidden="true">
            <div className={styles.marqueeTrack}>
              {[...TICKER_TRACKS, ...TICKER_TRACKS].map((tk, i) => (
                <div key={i} className={styles.marqueeItem}>
                  <span className={styles.marqueeDot} style={{ backgroundColor: tk.accent }} />
                  <span className={styles.marqueeName}>{tk.label}</span>
                  <span className={styles.marqueeCode}>{tk.code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------------------
     ARCHETYPE B: VENDOR STOREFRONT WITH LIVE MORPHING TRACK PREVIEW
     -------------------------------------------------------------------------- */
  if (voucher.kind === 'vendor-category') {
    const quickTracks = voucher.childVouchers.slice(0, 6);
    const activeTrack = quickTracks[hoveredTrackIdx] || quickTracks[0];
    const trackNoun = voucher.childVouchers.length === 1 ? 'Track' : 'Tracks';
    return (
      <section className={styles.heroSection} aria-labelledby="voucher-main-heading">
        <div className={styles.heroGridBackdrop} aria-hidden="true" />
        <div className={styles.heroOrbitHalo} aria-hidden="true" />
        <div className={styles.heroAmbientOrb} aria-hidden="true" />
        <div className={styles.heroSecondaryOrb} aria-hidden="true" />
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbWrap}>
            <BlogBreadcrumbs items={breadcrumbItems} />
          </div>

          <div className={styles.heroSplitGrid}>
            <div className={styles.heroEnterLeft}>
              <div className={styles.vendorTagPill}>
                <span className={styles.vendorPulseDot} aria-hidden="true" />
                <span>{voucher.vendor} Authorized Storefront</span>
              </div>

              <h1 id="voucher-main-heading" className={styles.heroTitle}>
                {renderHighlightedTitle(voucher.h1)}
              </h1>

              <p className={styles.heroTagline}>{voucher.tagline}</p>

              <dl className={styles.specLedger}>
                <div className={styles.specLedgerCell}>
                  <dt>Testing Portal</dt>
                  <dd>{portalLabel}</dd>
                </div>
                <div className={styles.specLedgerCell}>
                  <dt>Catalog Depth</dt>
                  <dd>
                    {voucher.childVouchers.length} Official {trackNoun}
                  </dd>
                </div>
                <div className={styles.specLedgerCell}>
                  <dt>Voucher Format</dt>
                  <dd>Single-Use Digital Email Code</dd>
                </div>
                <div className={styles.specLedgerCell}>
                  <dt>Billing &amp; Support</dt>
                  <dd>Individual &amp; Bulk GST Desk</dd>
                </div>
              </dl>

              <div className={styles.heroCtaRow}>
                <a href="#voucher-footer-enquiry-form" className={styles.btnPrimary}>
                  <span>Request {voucher.vendor} Quote</span>
                </a>
                <button type="button" onClick={onScrollToDetails} className={styles.btnGhost}>
                  <span>Compare All {voucher.vendor} Vouchers</span>
                  <ArrowDown size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={`${styles.vendorFinderWell} ${styles.heroEnterRight}`}
              aria-label={`${voucher.vendor} quick track directory`}
            >
              {/* Live Morphing Mini Pass Preview */}
              {activeTrack && (
                <div className={styles.vendorMorphPreview} aria-live="polite">
                  <div className={styles.morphPreviewTop}>
                    <span className={styles.morphPreviewTag}>
                      <Ticket size={13} aria-hidden="true" />
                      <span>LIVE TRACK PREVIEW</span>
                    </span>
                    <span className={styles.morphPreviewSavings}>
                      {formatSavingsLabel(activeTrack.discountBadge)}
                    </span>
                  </div>
                  <div className={styles.morphPreviewTitle}>{activeTrack.shortTitle}</div>
                  <div className={styles.morphPreviewFooter}>
                    <span className={styles.morphPreviewCode}>
                      {activeTrack.examCode || 'Official Track'}
                    </span>
                    <Link to={activeTrack.url} className={styles.morphPreviewAction}>
                      <span>{portalLabel}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}

              <div className={styles.vendorFinderHeader}>
                <h2 className={styles.vendorFinderTitle}>Select Your Exam Code</h2>
                <span className={styles.vendorFinderBadge}>Hover to preview</span>
              </div>

              <div className={styles.vendorFinderList}>
                {quickTracks.map((track, idx) => (
                  <Link
                    key={track.slug}
                    to={track.url}
                    onMouseEnter={() => setHoveredTrackIdx(idx)}
                    onFocus={() => setHoveredTrackIdx(idx)}
                    className={`${styles.vendorFinderRow} ${
                      hoveredTrackIdx === idx ? styles.vendorFinderRowFocused : ''
                    }`}
                    style={{ '--stagger-idx': idx } as React.CSSProperties}
                  >
                    <span className={styles.vendorFinderName}>{track.shortTitle}</span>
                    <span className={styles.vendorFinderAction}>
                      {track.examCode && <span className={styles.vendorFinderCode}>{track.examCode}</span>}
                      <ArrowUpRight size={14} className={styles.vendorRowArrow} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className={styles.vendorFinderFooter}>
                {voucher.childVouchers.length > 6 ? (
                  <button
                    type="button"
                    onClick={onScrollToDetails}
                    className={styles.vendorFinderFooterBtn}
                  >
                    Showing 6 of {voucher.childVouchers.length} tracks &mdash; View all &darr;
                  </button>
                ) : (
                  <span>Ordering multiple seats?</span>
                )}
                <a href="#voucher-footer-enquiry-form" className={styles.vendorFinderFooterLink}>
                  Bulk Enquiry &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------------------
     ARCHETYPE C: INDIVIDUAL EXAM VOUCHER + HOLOGRAPHIC 3D PASS ARTIFACT
     -------------------------------------------------------------------------- */
  const focusHeroQuoteForm = () => {
    const input = document.getElementById('voucher-hero-enquiry-form-name') as HTMLInputElement | null;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus({ preventScroll: true });
    }
  };

  return (
    <section
      className={styles.heroSection}
      data-vendor-hero={vendorKey}
      aria-labelledby="voucher-main-heading"
    >
      <div className={styles.heroGridBackdrop} aria-hidden="true" />
      <div className={styles.heroOrbitHalo} aria-hidden="true" />
      <div className={styles.heroAmbientOrb} aria-hidden="true" />
      <div className={styles.heroSecondaryOrb} aria-hidden="true" />
      <div className={styles.heroContainer}>
        <div className={styles.breadcrumbWrap}>
          <BlogBreadcrumbs items={breadcrumbItems} />
        </div>

        <div className={styles.heroSplitGrid}>
          <div className={styles.heroEnterLeft}>
            <div className={styles.productTagGroup}>
              <span className={styles.vendorTagPill}>
                <span className={styles.vendorPulseDot} aria-hidden="true" />
                <span>{voucher.vendor} Voucher</span>
              </span>
              {voucher.examCode && (
                <span className={styles.examCodeChip}>{voucher.examCode}</span>
              )}
            </div>

            <h1 id="voucher-main-heading" className={styles.heroTitle}>
              {renderHighlightedTitle(voucher.h1, voucher.examCode)}
            </h1>

            <p className={styles.heroTagline}>{voucher.tagline}</p>

            <VoucherPassShowcase
              vendor={voucher.vendor}
              title={voucher.shortTitle}
              examCode={voucher.examCode}
              portalLabel={portalLabel}
              savingsLabel={savingsLabel}
              rateLabel={
                voucher.hasVerifiedPrice && voucher.listedPrice
                  ? voucher.listedPrice
                  : 'Quote on Enquiry'
              }
              imageSrc={voucher.heroImage?.src}
              imageAlt={voucher.heroImage?.alt}
            />

            <ul className={styles.heroTrustRibbon} aria-label="Key voucher guarantees">
              <li>
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Digital Email Code</span>
              </li>
              <li>
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>{portalLabel}</span>
              </li>
              <li>
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>GST Billing Desk</span>
              </li>
            </ul>

            <div className={styles.heroCtaRow}>
              <button type="button" onClick={focusHeroQuoteForm} className={styles.btnPrimary}>
                <span>Get Instant {voucher.examCode || voucher.vendor} Quote</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <button type="button" onClick={onScrollToDetails} className={styles.btnGhost}>
                <span>Explore Guide &amp; Steps</span>
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={styles.heroEnterRight}>
            <VoucherEnquiryForm
              key={`hero-${voucher.slug}`}
              voucherName={voucher.shortTitle}
              examCode={voucher.examCode}
              formId="voucher-hero-enquiry-form"
              formType="voucher_hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
