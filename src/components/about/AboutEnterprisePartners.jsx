import React from 'react';
import { 
  Compass, 
  Cpu, 
  Globe2, 
  ShieldCheck 
} from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import { clientLogos } from '../../data/clientLogos';
import styles from './AboutEnterprisePartners.module.css';

/**
 * MADE GOOD INSPIRED: ABOUT ENTERPRISE PARTNERS WITH ANIMATIONS
 * Headline: "Connecting Expertise With Enterprise Technology"
 * 
 * Features:
 * - 4 verified institutional proof points with animated numbers
 * - 59 verified corporate logos in smooth dual-row infinite marquee with hover pause
 * - 3 enterprise training capabilities
 * - Warm linen architectural backdrop (#f7f5f0)
 */
export function AboutEnterprisePartners() {
  const [yearsCount, yearsRef] = useCountUp(10, 1400);
  const midPoint = Math.ceil(clientLogos.length / 2);
  const row1 = clientLogos.slice(0, midPoint);
  const row2 = clientLogos.slice(midPoint);

  return (
    <section 
      className={styles.partnersSection} 
      id="enterprise-partners" 
      aria-label="Connecting Expertise With Enterprise Technology"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <Compass size={13} />
            <span>ENTERPRISE COLLABORATION · ADVANCED INFRASTRUCTURE TRAINING</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Connecting Expertise <br />
            <span className={styles.gradientAccent}>With Enterprise Technology.</span>
          </h2>

          <p className={styles.sectionDescription}>
            From Tier-1 telecommunications providers to global systems integrators, enterprise engineering 
            teams rely on I-Medita’s physical datacenter pods, customized multi-vendor curricula, and 
            CCIE mentorship for advanced infrastructure skill development.
          </p>
        </div>

        {/* Established Institutional Trust Signals (Zero Unverified Claims) */}
        <div className={`${styles.telemetryBar} scroll-reveal`}>
          <div className={styles.telemetryItem} ref={yearsRef}>
            <span className={styles.telemetryNum}>{yearsCount}+</span>
            <span className={styles.telemetryLabel}>Years of Excellence</span>
            <span className={styles.telemetrySub}>Founded in 2014 in Pune with continuous physical lab investment</span>
          </div>

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>CCIE</span>
            <span className={styles.telemetryLabel}>Certified Faculty</span>
            <span className={styles.telemetrySub}>Instruction by Dual and Triple CCIE working enterprise architects</span>
          </div>

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>24×7</span>
            <span className={styles.telemetryLabel}>Laboratory Access</span>
            <span className={styles.telemetrySub}>Physical classroom hardware racks in Pune + remote console pods</span>
          </div>

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>0%</span>
            <span className={styles.telemetryLabel}>Simulators Used</span>
            <span className={styles.telemetrySub}>100% true physical Cisco routers, Nexus switches, and NGFWs</span>
          </div>
        </div>

        {/* Dual-Row Infinite Logo Marquee */}
        <div className={styles.marqueeContainer} aria-label="Corporate Organizations">
          <div className={`${styles.marqueeRow} ${styles.marqueeForward}`}>
            {[...row1, ...row1].map((logo, idx) => (
              <div key={idx} className={styles.logoCard}>
                <img 
                  src={logo} 
                  alt="Enterprise Organization Logo" 
                  className={styles.logoImg} 
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          <div className={`${styles.marqueeRow} ${styles.marqueeReverse}`}>
            {[...row2, ...row2].map((logo, idx) => (
              <div key={idx} className={styles.logoCard}>
                <img 
                  src={logo} 
                  alt="Enterprise Organization Logo" 
                  className={styles.logoImg} 
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 3 Enterprise Capability Pillars */}
        <div className={styles.capabilitiesGrid}>
          
          <div className={styles.capabilityCard}>
            <div>
              <div className={styles.capabilityHeader}>
                <Cpu size={18} className={styles.capabilityIcon} />
                <span className={styles.capabilityFig}>CAPABILITY 01</span>
              </div>
              <h3 className={styles.capabilityTitle}>Custom Datacenter Topologies</h3>
              <p className={styles.capabilityDesc}>
                We configure dedicated multi-vendor rack clusters mirroring specific enterprise production environments—including Cisco SD-WAN controllers, Nexus spine-leaf fabrics, and Palo Alto perimeter firewalls.
              </p>
            </div>
          </div>

          <div className={styles.capabilityCard}>
            <div>
              <div className={styles.capabilityHeader}>
                <ShieldCheck size={18} className={styles.capabilityIcon} />
                <span className={styles.capabilityFig}>CAPABILITY 02</span>
              </div>
              <h3 className={styles.capabilityTitle}>Corporate Benchmarking & Mock Labs</h3>
              <p className={styles.capabilityDesc}>
                Structured skill assessments designed by Dual & Triple CCIE architects. Engineers undergo hands-on timed hardware troubleshooting to validate real-world operational readiness.
              </p>
            </div>
          </div>

          <div className={styles.capabilityCard}>
            <div>
              <div className={styles.capabilityHeader}>
                <Globe2 size={18} className={styles.capabilityIcon} />
                <span className={styles.capabilityFig}>CAPABILITY 03</span>
              </div>
              <h3 className={styles.capabilityTitle}>Global Remote Hardware Access</h3>
              <p className={styles.capabilityDesc}>
                Distributed engineering teams across multiple locations access dedicated physical pods via secure low-latency console sessions, enabling consistent upskilling without travel disruption.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutEnterprisePartners;
