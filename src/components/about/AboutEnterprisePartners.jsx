import React from 'react';
import { 
  Compass, 
  Building2, 
  Globe2, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-react';
import { clientLogos } from '../../data/clientLogos';
import styles from './AboutEnterprisePartners.module.css';

/**
 * MADE GOOD INSPIRED: ABOUT ENTERPRISE PARTNERS
 * Headline: "Connecting Expertise With Enterprise Technology"
 * 
 * Features:
 * - 59 verified corporate client logos in smooth dual-row infinite marquee
 * - Telemetry metrics (100+ Corporates, 20+ Countries, 42U Remote Pods)
 * - 3 Enterprise Training Capability pillars
 * - Warm linen architectural backdrop (#f7f5f0)
 */
export function AboutEnterprisePartners() {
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
        <div className={styles.sectionHeader}>
          <div className={styles.figureEyebrow}>
            <Compass size={13} />
            <span>ENTERPRISE COLLABORATION · GLOBAL ALUMNI FOOTPRINT</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Connecting Expertise <br />
            <em>With Enterprise Technology.</em>
          </h2>

          <p className={styles.sectionDescription}>
            From Tier-1 telecommunications carriers to global IT consulting enterprises, engineering teams 
            rely on I-Medita’s physical datacenter pods, customized multi-vendor syllabi, and CCIE mentorship 
            to upskill their mission-critical infrastructure workforce.
          </p>
        </div>

        {/* Telemetry Metrics Bar */}
        <div className={styles.telemetryBar}>
          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>100+</span>
            <span className={styles.telemetryLabel}>Corporate Organizations</span>
            <span className={styles.telemetrySub}>Enterprise upskilling and direct corporate hiring contracts</span>
          </div>

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>20+</span>
            <span className={styles.telemetryLabel}>Global Countries</span>
            <span className={styles.telemetrySub}>Alumni managing datacenters across US, UK, UAE, and APAC</span>
          </div>

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>42U</span>
            <span className={styles.telemetryLabel}>Dedicated Pods</span>
            <span className={styles.telemetrySub}>Round-the-clock physical & remote multi-vendor hardware labs</span>
          </div>

          <div className={styles.telemetryItem}>
            <span className={styles.telemetryNum}>0%</span>
            <span className={styles.telemetryLabel}>Simulators Used</span>
            <span className={styles.telemetrySub}>Strict policy: 100% true Cisco, Palo Alto, and Check Point CLI</span>
          </div>
        </div>

        {/* Dual-Row Infinite Logo Marquee */}
        <div className={styles.marqueeContainer} aria-label="Corporate Client Logos">
          {/* Row 1: Leftward Scroll */}
          <div className={`${styles.marqueeRow} ${styles.marqueeForward}`}>
            {[...row1, ...row1].map((logo, idx) => (
              <div key={idx} className={styles.logoCard}>
                <img 
                  src={logo} 
                  alt="Enterprise Client Logo" 
                  className={styles.logoImg} 
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          {/* Row 2: Rightward Scroll */}
          <div className={`${styles.marqueeRow} ${styles.marqueeReverse}`}>
            {[...row2, ...row2].map((logo, idx) => (
              <div key={idx} className={styles.logoCard}>
                <img 
                  src={logo} 
                  alt="Enterprise Client Logo" 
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
                We configure dedicated multi-vendor rack clusters mirroring your enterprise production environment—including Cisco SD-WAN controllers, Nexus spine-leaf fabrics, and Palo Alto perimeter firewalls.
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
                Rigorous pre- and post-training skill assessments designed by Dual & Triple CCIE architects. Engineers undergo hands-on timed hardware troubleshooting to prove operational readiness.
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
                Distributed engineering teams across multiple time zones access dedicated physical pods via secure low-latency console sessions, ensuring seamless global upskilling without travel friction.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutEnterprisePartners;
