import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import type { PartnerLogoItem } from '../../types/successStory';
import styles from './SuccessStories.module.css';

interface PartnerLogosProps {
  partners: PartnerLogoItem[];
}

type EcosystemFilter = 'All Partners' | 'Networking & Cloud' | 'Cyber Security';

const PARTNER_META: Record<string, { category: Exclude<EcosystemFilter, 'All Partners'>; role: string }> = {
  'partner-cisco': { category: 'Networking & Cloud', role: 'Authorized Networking Partner' },
  'partner-checkpoint': { category: 'Cyber Security', role: 'Check Point Security Partner' },
  'partner-microsoft': { category: 'Networking & Cloud', role: 'Microsoft Cloud Partner' },
  'partner-fortinet': { category: 'Cyber Security', role: 'Fortinet Authorized Partner' },
  'partner-cato-networks': { category: 'Networking & Cloud', role: 'SASE & SD-WAN Ecosystem' },
  'partner-ec-council': { category: 'Cyber Security', role: 'Accredited Training Center' },
  'partner-hpe': { category: 'Networking & Cloud', role: 'Solution Provider Partner' },
  'partner-sophos': { category: 'Cyber Security', role: 'Sophos Security Partner' },
};

const FILTER_TABS: EcosystemFilter[] = ['All Partners', 'Networking & Cloud', 'Cyber Security'];

export function PartnerLogos({ partners }: PartnerLogosProps) {
  const [activeFilter, setActiveFilter] = useState<EcosystemFilter>('All Partners');

  const filteredPartners = useMemo(() => {
    if (activeFilter === 'All Partners') return partners;
    return partners.filter((p) => PARTNER_META[p.id]?.category === activeFilter);
  }, [partners, activeFilter]);

  return (
    <div className={styles.partnersShowcase} aria-labelledby="authorized-partners-heading">
      <div className={styles.partnerWallFrame}>
        {/* Architectural Header Bar */}
        <div className={styles.partnerWallTopBar}>
          <div>
            <span className={styles.partnersEyebrow}>
              <ShieldCheck size={14} aria-hidden="true" />
              CERTIFIED VENDOR ALLIANCES
            </span>
            <h3 id="authorized-partners-heading" className={styles.partnersHeading}>
              Authorized Vendor &amp; Certification Partners
            </h3>
            <p className={styles.partnersSubtext}>
              Learning across leading enterprise technology ecosystems.
            </p>
          </div>

          <div className={styles.partnerFilterPills} role="tablist" aria-label="Filter vendor partners">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              const count =
                tab === 'All Partners'
                  ? partners.length
                  : partners.filter((p) => PARTNER_META[p.id]?.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`${styles.partnerFilterBtn} ${
                    active ? styles.partnerFilterBtnActive : ''
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Seamless Hairline-Divided Partner Logo Matrix */}
        <div
          className={`${styles.partnerMatrix} ${
            filteredPartners.length <= 4 ? styles.partnerMatrixFour : ''
          }`}
        >
          {filteredPartners.map((partner) => {
            const meta = PARTNER_META[partner.id];
            const cellInner = (
              <>
                <div className={styles.partnerLogoBox}>
                  <img
                    src={partner.imageUrl}
                    alt={`${partner.name} Partner`}
                    loading="eager"
                    decoding="async"
                    className={styles.partnerImg}
                  />
                </div>
                <div className={styles.partnerCellFooter}>
                  <div className={styles.partnerCellText}>
                    <span className={styles.partnerNameText}>{partner.name}</span>
                    {meta && <span className={styles.partnerRoleText}>{meta.role}</span>}
                  </div>
                  {partner.linkTo && (
                    <span className={styles.partnerLinkCue} aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  )}
                </div>
              </>
            );

            return partner.linkTo ? (
              <Link
                key={partner.id}
                to={partner.linkTo}
                className={`${styles.partnerCell} ${styles.partnerCellInteractive}`}
                title={`Explore ${partner.name} training programs`}
              >
                {cellInner}
              </Link>
            ) : (
              <div key={partner.id} className={styles.partnerCell}>
                {cellInner}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
