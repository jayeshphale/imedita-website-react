import React from 'react';
import { 
  Building2, 
  Globe2, 
  Briefcase,
  ShieldCheck,
  TrendingUp,
  Compass
} from 'lucide-react';
import { clientLogos } from '../../data/clientLogos';
import styles from './AboutCorporatePresence.module.css';

/**
 * MADE GOOD INSPIRED: Global Corporate Presence & Alumni Roster
 * Features:
 * - Editorial serif typography with precision monospace metadata
 * - Architectural hairline telemetry bar
 * - Seamless dual-row infinite logo marquee with eager loading (0 blank cards)
 * - Subtle grayscale-to-color interactive logo tiles
 */
export function AboutCorporatePresence() {
  // Split the 59 client logos into two balanced rows
  const midPoint = Math.ceil(clientLogos.length / 2);
  const row1 = clientLogos.slice(0, midPoint);
  const row2 = clientLogos.slice(midPoint);

  return (
    <section className={styles.corporateSection} aria-label="Global Corporate Presence and Enterprise Partners">
      {/* Background Subtle Isometric Grid */}
      <div className={styles.isometricGrid} aria-hidden="true" />

      <div className={styles.container}>
        
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.figureEyebrow}>
            <Compass size={12} className={styles.badgeIcon} />
            <span>FIG. 06 · CHAPTER 06 · SUPPORTING ENTERPRISE TECHNOLOGY TEAMS</span>
          </div>

          <h2 className={styles.sectionHeading}>
            Supporting Enterprise Technology Teams <br />
            <span className={styles.headingItalic}>Across 20+ Global Nations.</span>
          </h2>

          <p className={styles.sectionDescription}>
            From Tier-1 telecommunications carriers to Fortune 500 systems integrators, enterprise 
            engineering teams rely on I-Medita’s physical multi-vendor datacenter pods for mission-critical training.
          </p>
        </div>

        {/* Architectural Telemetry Bar */}
        <div className={styles.telemetryBar}>
          <div className={styles.telemetryItem}>
            <span className={styles.telemetryFig}>FIG. 100+</span>
            <div className={styles.telemetryBody}>
              <span className={styles.telemetryVal}>100+</span>
              <span className={styles.telemetryLabel}>Corporate Organizations</span>
            </div>
          </div>

          <div className={styles.telemetryDivider} />

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryFig}>FIG. 24/7</span>
            <div className={styles.telemetryBody}>
              <span className={styles.telemetryVal}>42U Pods</span>
              <span className={styles.telemetryLabel}>Dedicated Remote Lab Access</span>
            </div>
          </div>

          <div className={styles.telemetryDivider} />

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryFig}>FIG. MULTI</span>
            <div className={styles.telemetryBody}>
              <span className={styles.telemetryVal}>Custom</span>
              <span className={styles.telemetryLabel}>Multi-Vendor Syllabi</span>
            </div>
          </div>

          <div className={styles.telemetryDivider} />

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryFig}>FIG. GLOBAL</span>
            <div className={styles.telemetryBody}>
              <span className={styles.telemetryVal}>20+ Countries</span>
              <span className={styles.telemetryLabel}>Certified Alumni Presence</span>
            </div>
          </div>
        </div>

      </div>

      {/* Dual Row Seamless Infinite Marquee */}
      <div className={styles.marqueeContainer}>
        
        {/* Row 1: Leftward scroll */}
        <div className={styles.marqueeTrack}>
          <div className={styles.marqueeGroup}>
            {row1.map((logoUrl, idx) => (
              <div key={`r1-a-${idx}`} className={styles.logoItem}>
                <img 
                  src={logoUrl} 
                  alt="Enterprise Client Partner" 
                  className={styles.logoImg}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          {/* Duplicate for infinite seamless loop */}
          <div className={styles.marqueeGroup} aria-hidden="true">
            {row1.map((logoUrl, idx) => (
              <div key={`r1-b-${idx}`} className={styles.logoItem}>
                <img 
                  src={logoUrl} 
                  alt="Enterprise Client Partner" 
                  className={styles.logoImg}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Reverse Rightward scroll */}
        <div className={`${styles.marqueeTrack} ${styles.reverseTrack}`}>
          <div className={styles.marqueeGroup}>
            {row2.map((logoUrl, idx) => (
              <div key={`r2-a-${idx}`} className={styles.logoItem}>
                <img 
                  src={logoUrl} 
                  alt="Enterprise Client Partner" 
                  className={styles.logoImg}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          {/* Duplicate for infinite seamless loop */}
          <div className={styles.marqueeGroup} aria-hidden="true">
            {row2.map((logoUrl, idx) => (
              <div key={`r2-b-${idx}`} className={styles.logoItem}>
                <img 
                  src={logoUrl} 
                  alt="Enterprise Client Partner" 
                  className={styles.logoImg}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Fade gradients on edges */}
        <div className={styles.fadeLeft} aria-hidden="true" />
        <div className={styles.fadeRight} aria-hidden="true" />
      </div>

      {/* Assurance note */}
      <div className={styles.container}>
        <div className={styles.bottomNote}>
          <p>
            Trusted by telecom leaders (Airtel, Jio, Orange, Vodafone), IT consulting giants (Accenture, Tech Mahindra, Cognizant), and cybersecurity enterprises worldwide.
          </p>
        </div>
      </div>

    </section>
  );
}

export default AboutCorporatePresence;
