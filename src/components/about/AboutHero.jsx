import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Users, 
  ChevronRight, 
  Home, 
  Award, 
  Server, 
  CheckCircle2,
  Play,
  ShieldCheck,
  Star,
  Activity,
  Layers,
  MapPin,
  Cpu,
  BadgeCheck
} from 'lucide-react';
import styles from './AboutHero.module.css';

/**
 * REFINED MODERN PROFESSIONAL ABOUT HERO
 * Designed to feel like a true enterprise hero section:
 * - Expansive proportions with generous breathing room
 * - Modern typography with clean Title Case and vivid royal blue gradient
 * - Large, cinematic physical hardware lab visual (Baner, Pune) with glassmorphic telemetry
 * - Integrated 4-pillar institutional metrics dock at the base of the hero
 * - Subtle ambient tech lighting, floating bubbles, and radar pulses
 */
export function AboutHero({ onOpenDemo }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -70 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className={styles.heroSection} aria-label="About I-Medita Corporate Hero">
      
      {/* Ambient Modern Atmosphere */}
      <div className={styles.meshGlow} aria-hidden="true" />
      <div className={styles.blueprintGrid} aria-hidden="true" />

      {/* Floating Ambient Tech Bubbles (Requested by user) */}
      <div className={styles.ambientAtmosphere} aria-hidden="true">
        <div className={`${styles.glowOrb} ${styles.glowOrb1}`} />
        <div className={`${styles.glowOrb} ${styles.glowOrb2}`} />
        <div className={`${styles.techBubble} ${styles.bubble1}`} />
        <div className={`${styles.techBubble} ${styles.bubble2}`} />
        <div className={`${styles.techBubble} ${styles.bubble3}`} />
        <div className={`${styles.radarPulse} ${styles.pulseLeft}`}>
          <span className={styles.pulseRing} />
        </div>
        <div className={`${styles.radarPulse} ${styles.pulseRight}`}>
          <span className={styles.pulseRing} />
        </div>
      </div>

      <div className={styles.container}>
        
        {/* Breadcrumb Navigation */}
        <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
          <ol className={styles.breadcrumbList}>
            <li className={styles.breadcrumbItem}>
              <Link to="/" className={styles.breadcrumbLink} title="Home">
                <Home size={13} className={styles.homeIcon} />
                <span>Home</span>
              </Link>
            </li>
            <li className={styles.breadcrumbItem}>
              <ChevronRight size={13} className={styles.breadcrumbChevron} aria-hidden="true" />
              <span className={styles.breadcrumbCurrent} aria-current="page">
                About Us
              </span>
            </li>
          </ol>
        </nav>

        {/* Primary Two-Column Hero Stage */}
        <div className={styles.heroMainStage}>
          
          {/* LEFT: Authoritative Brand Headline & CTAs */}
          <div className={styles.contentCol}>
            
            {/* Chic Eyebrow Badge */}
            <div className={styles.eyebrowBadge}>
              <span className={styles.beaconDot} aria-hidden="true" />
              <Sparkles size={13} className={styles.badgeIcon} />
              <span className={styles.badgeText}>ABOUT I-MEDITA • EST. 2014</span>
            </div>

            {/* Expansive Headline */}
            <h1 className={styles.headline}>
              Empowering Professionals.{' '}
              <span className={styles.headlineHighlight}>
                Building Tomorrow's Technology Leaders.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className={styles.description}>
              At I-Medita, we bridge the gap between classroom theory and mission-critical enterprise engineering. 
              Train directly on Maharashtra's largest physical multi-vendor datacenter lab under the personal mentorship 
              of dual and triple CCIE certified network architects.
            </p>

            {/* Action Trio */}
            <div className={styles.actionGroup}>
              <button 
                type="button"
                onClick={() => scrollToSection('virtual-lab-tour')}
                className={styles.primaryBtn}
                title="Explore our physical Cisco hardware racks in the interactive lab tour"
              >
                <span>Explore Training Programs</span>
                <ArrowRight size={16} className={styles.btnArrow} />
              </button>

              <button 
                type="button"
                onClick={() => scrollToSection('expert-trainers')}
                className={styles.secondaryBtn}
                title="Meet our certified dual and triple CCIE network architects"
              >
                <Award size={16} className={styles.secondaryIcon} />
                <span>Meet Our Experts</span>
              </button>

              <button 
                type="button"
                onClick={() => onOpenDemo && onOpenDemo('About Us Hero')}
                className={styles.demoBtn}
                title="Book a free live classroom or online demo session"
              >
                <Play size={13} className={styles.playIcon} />
                <span>Book a Free Demo</span>
              </button>
            </div>

            {/* Micro Trust Checklist */}
            <div className={styles.microTrustList}>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>Maharashtra's #1 Cisco Lab</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>Dual &amp; Triple CCIE Mentors</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>100% Zero-Simulator Policy</span>
              </div>
            </div>

          </div>

          {/* RIGHT: Expansive Cinematic Visual Showcase */}
          <div className={styles.visualCol}>
            
            {/* Visual Frame */}
            <div className={styles.cinematicCard}>
              
              {/* Header Bar */}
              <div className={styles.cardHeaderBar}>
                <div className={styles.windowControls}>
                  <span className={`${styles.controlDot} ${styles.dotRed}`} />
                  <span className={`${styles.controlDot} ${styles.dotYellow}`} />
                  <span className={`${styles.controlDot} ${styles.dotGreen}`} />
                </div>
                <div className={styles.headerLabel}>
                  <Server size={12} className={styles.serverIcon} />
                  <span>I-MEDITA DATACENTER LAB • BANER, PUNE</span>
                </div>
                <div className={styles.statusLivePill}>
                  <span className={styles.livePulseDot} />
                  <span>LIVE HARDWARE</span>
                </div>
              </div>

              {/* Main Photo (Student Engineer inside 42U Cisco Rack) */}
              <div className={styles.photoContainer}>
                <img 
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg" 
                  alt="Student engineer configuring physical Cisco datacenter rack at I-Medita Baner Pune" 
                  className={styles.heroPhoto}
                  loading="eager"
                  fetchPriority="high"
                />
                
                {/* Subtle vignette gradient */}
                <div className={styles.photoGradientOverlay} />

                {/* Overlaid Facility Location Tag */}
                <div className={styles.locationTag}>
                  <MapPin size={12} className={styles.mapPinIcon} />
                  <span>5,000+ Sq. Ft. Datacenter Facility • Baner Road, Pune</span>
                </div>
              </div>

              {/* FLOATING GLASS BADGE 1: 10+ Years Training Excellence (Top Right) */}
              <div className={styles.floatingBadgeTop}>
                <div className={styles.badgeIconBoxGold}>
                  <Award size={18} />
                </div>
                <div className={styles.badgeMeta}>
                  <span className={styles.badgeMetaTitle}>10+ Years</span>
                  <span className={styles.badgeMetaSub}>Training Excellence</span>
                </div>
              </div>

              {/* FLOATING GLASS BADGE 2: 10,000+ Alumni (Bottom Left) */}
              <div className={styles.floatingBadgeBottom}>
                <div className={styles.badgeIconBoxBlue}>
                  <Users size={18} />
                </div>
                <div className={styles.badgeMeta}>
                  <span className={styles.badgeMetaTitle}>10,000+ Alumni</span>
                  <span className={styles.badgeMetaSub}>Placed at Cisco, Orange &amp; TCS</span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* INTEGRATED INSTITUTIONAL TELEMETRY STRIP (Anchors the Hero) */}
        <div className={styles.heroTelemetryDock}>
          <div className={styles.telemetryGrid}>
            
            <div className={styles.telemetryCard}>
              <div className={styles.telemetryIconBox}>
                <Award size={18} />
              </div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryValue}>10+ Years</span>
                <span className={styles.telemetryLabel}>Institutional Legacy (Est. 2014)</span>
              </div>
            </div>

            <div className={styles.telemetryCard}>
              <div className={styles.telemetryIconBox}>
                <Users size={18} />
              </div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryValue}>10,000+</span>
                <span className={styles.telemetryLabel}>Certified Network Engineers</span>
              </div>
            </div>

            <div className={styles.telemetryCard}>
              <div className={styles.telemetryIconBox}>
                <Star size={18} fill="#f59e0b" color="#f59e0b" />
              </div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryValue}>4.9 / 5.0</span>
                <span className={styles.telemetryLabel}>11,200+ Verified Public Reviews</span>
              </div>
            </div>

            <div className={styles.telemetryCard}>
              <div className={styles.telemetryIconBox}>
                <ShieldCheck size={18} />
              </div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryValue}>100% Physical</span>
                <span className={styles.telemetryLabel}>Zero-Simulator Policy Guarantee</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutHero;
