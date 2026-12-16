import React, { useRef, useState } from 'react';
import { ShieldCheck, Sparkles, Ticket } from 'lucide-react';
import styles from './VoucherPage.module.css';

interface VoucherPassShowcaseProps {
  vendor: string;
  title: string;
  examCode?: string;
  portalLabel: string;
  savingsLabel: string;
  rateLabel: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function VoucherPassShowcase({
  vendor,
  title,
  examCode,
  portalLabel,
  savingsLabel,
  rateLabel,
  imageSrc,
  imageAlt
}: VoucherPassShowcaseProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = ((x - 0.5) * 11).toFixed(2);
    const rotateX = ((0.5 - y) * 9).toFixed(2);
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    el.style.setProperty('--rx', `${rotateX}deg`);
    el.style.setProperty('--ry', `${rotateY}deg`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '30%');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className={styles.passStageOuter}>
      <div className={styles.passGlowBackdrop} aria-hidden="true" />
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={styles.interactivePassCard}
        aria-label={`${title} digital voucher credential card`}
      >
        <div className={styles.passHaloBorder} aria-hidden="true" />
        <div className={styles.passSheenLayer} aria-hidden="true" />

        <div className={styles.passCardTopBar}>
          <div className={styles.passBrandIdentity}>
            <div className={styles.passEmblemWell}>
              {imageSrc && !imgFailed ? (
                <img
                  src={imageSrc}
                  alt={imageAlt || title}
                  className={styles.passEmblemImg}
                  loading="eager"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <Ticket size={20} aria-hidden="true" />
              )}
            </div>
            <div className={styles.passIdentityText}>
              <span className={styles.passIssuerLine}>I-MEDITA AUTHORIZED PASS</span>
              <span className={styles.passVendorTitle}>{vendor} Official Voucher</span>
            </div>
          </div>

          <span className={styles.passSealBadge}>
            <Sparkles size={12} aria-hidden="true" />
            <span>{savingsLabel}</span>
          </span>
        </div>

        <div className={styles.passPerforation} aria-hidden="true">
          <span className={styles.passNotchLeft} />
          <span className={styles.passDashLine} />
          <span className={styles.passNotchRight} />
        </div>

        <dl className={styles.passSpecsRow}>
          <div>
            <dt>Exam Code</dt>
            <dd className={styles.passCodeMono}>{examCode || 'Official Track'}</dd>
          </div>
          <div>
            <dt>Portal</dt>
            <dd>{portalLabel}</dd>
          </div>
          <div>
            <dt>Dispatch</dt>
            <dd>Email Code</dd>
          </div>
          <div>
            <dt>Rate</dt>
            <dd>{rateLabel}</dd>
          </div>
        </dl>

        <div className={styles.passVerifiedFooter}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>Single-use authorized registration code</span>
        </div>
      </div>
    </div>
  );
}
