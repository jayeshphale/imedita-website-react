import React from 'react';
import { Link } from 'react-router-dom';
import type { PartnerLogoItem } from '../../types/successStory';
import styles from './SuccessStories.module.css';

interface PartnerLogosProps {
  partners: PartnerLogoItem[];
}

export function PartnerLogos({ partners }: PartnerLogosProps) {
  return (
    <div aria-labelledby="authorized-partners-heading">
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <h3
          id="authorized-partners-heading"
          style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0b2149' }}
        >
          Authorized Vendor &amp; Certification Partners
        </h3>
        <span style={{ fontSize: '0.86rem', color: '#64748b' }}>
          Official vendor training ecosystems represented by our graduates
        </span>
      </div>

      <div className={styles.partnersGrid}>
        {partners.map((partner) =>
          partner.linkTo ? (
            <Link
              key={partner.id}
              to={partner.linkTo}
              className={styles.partnerCard}
              title={`Explore ${partner.name} training programs`}
            >
              <img
                src={partner.imageUrl}
                alt={`${partner.name} Partner`}
                loading="lazy"
                decoding="async"
                className={styles.partnerImg}
              />
            </Link>
          ) : (
            <div key={partner.id} className={styles.partnerCard}>
              <img
                src={partner.imageUrl}
                alt={`${partner.name} Partner`}
                loading="lazy"
                decoding="async"
                className={styles.partnerImg}
              />
            </div>
          )
        )}
      </div>
    </div>
  );
}
