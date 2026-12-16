import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Ticket } from 'lucide-react';
import { VoucherPageData } from '../types/voucher';
import {
  getVoucherManifestByPath,
  loadVoucherPage,
  VOUCHER_MANIFEST
} from '../data/vouchers/manifest';
import { VoucherPostTemplate } from '../components/voucher-system/VoucherPostTemplate';
import { SsrPreloadContext } from '../context/SsrPreloadContext';
import { PRELOADED_VOUCHER_PAGES } from '../routeRegistry';
import { upsertMeta } from '../utils/seoHelpers';
import styles from '../components/voucher-system/VoucherPage.module.css';

interface VoucherPageProps {
  explicitPath?: string;
}

export function VoucherPage({ explicitPath }: VoucherPageProps) {
  const location = useLocation();
  const params = useParams<{ voucherSlug?: string }>();
  const ssrPreload = useContext(SsrPreloadContext);

  const normalizedLookupPath = explicitPath
    ? explicitPath
    : params.voucherSlug
      ? `/${location.pathname.startsWith('/vouchers/') ? 'vouchers' : 'voucher'}/${params.voucherSlug}/`
      : location.pathname;

  const manifestEntry = getVoucherManifestByPath(normalizedLookupPath);

  const [loadedState, setLoadedState] = useState<{
    slug: string;
    data: VoucherPageData | null;
    error: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;
    if (!manifestEntry) {
      document.title = 'Exam Voucher Not Found | I-Medita';
      upsertMeta('name', 'robots', 'noindex, nofollow');
      return undefined;
    }

    loadVoucherPage(manifestEntry.slug)
      .then((data) => {
        if (!active) return;
        setLoadedState({ slug: manifestEntry.slug, data, error: false });
      })
      .catch(() => {
        if (!active) return;
        setLoadedState({ slug: manifestEntry.slug, data: null, error: true });
      });

    return () => {
      active = false;
    };
  }, [manifestEntry]);

  const preloadedVoucher =
    (manifestEntry &&
      (PRELOADED_VOUCHER_PAGES as Record<string, VoucherPageData>)[manifestEntry.slug]) ||
    (manifestEntry && ssrPreload?.voucherData?.slug === manifestEntry.slug
      ? ssrPreload.voucherData
      : null);

  const voucherData =
    (manifestEntry && loadedState?.slug === manifestEntry.slug && !loadedState.error
      ? loadedState.data
      : null) || preloadedVoucher;
  const loadError = Boolean(
    manifestEntry && loadedState?.slug === manifestEntry.slug && loadedState.error
  );
  const loading = Boolean(
    manifestEntry && !voucherData && loadedState?.slug !== manifestEntry.slug
  );

  if (!manifestEntry || loadError) {
    return (
      <div className={styles.pageWrapper}>
        <div
          style={{
            maxWidth: 680,
            margin: '4rem auto',
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            background: '#f8fafc',
            border: '1.5px solid #e2e8f0',
            borderRadius: 16
          }}
        >
          <div className={styles.vendorBadge} style={{ marginBottom: '0.85rem', color: '#0c6bf5', background: '#eff6ff', borderColor: '#bfdbfe' }}>
            <Ticket size={14} aria-hidden="true" />
            <span>404 — Voucher Page Not Found</span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem' }}>
            We couldn&apos;t find that certification voucher page
          </h1>
          <p style={{ color: '#475569', margin: '0 0 1.5rem', lineHeight: 1.6 }}>
            Browse all {VOUCHER_MANIFEST.length - 1} Cisco, CompTIA, EC-Council, AWS, and Fortinet exam voucher options on our voucher hub.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <Link to="/vouchers/" className={styles.btnPrimary}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Browse All Exam Vouchers</span>
            </Link>
            <Link to="/courses/ccna-training/" className={styles.btnSecondary} style={{ color: '#0f172a', borderColor: '#cbd5e1', background: '#fff' }}>
              <span>Explore Certification Courses</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading || !voucherData) {
    return (
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          aria-label="Loading voucher details"
          style={{
            width: '36px',
            height: '36px',
            border: '3px solid #e2e8f0',
            borderTopColor: '#0c6bf5',
            borderRadius: '50%',
            animation: 'spin 0.7s linear infinite'
          }}
        />
      </div>
    );
  }

  return <VoucherPostTemplate voucher={voucherData} />;
}

export default VoucherPage;
