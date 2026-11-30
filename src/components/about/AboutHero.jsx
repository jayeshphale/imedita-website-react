import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowUpRight, 
  ArrowRight, 
  Users, 
  ChevronRight, 
  Home, 
  Award, 
  Server, 
  CheckCircle2,
  Play,
  ShieldCheck,
  Activity,
  Cpu,
  MapPin
} from 'lucide-react';
import styles from './AboutHero.module.css';

/**
 * GRAND CORPORATE ABOUT HERO
 * Matches the website's signature Deep Obsidian Tech Design System:
 * - Deep Obsidian Slate Canvas (#0b0f19)
 * - Atmospheric Radial Aurora Glow & Concentric Rotating Orbit Rings
 * - Monumental Two-Tone Headline with Vivid Cyan-Blue Highlights
 * - Commanding Visual Showcase with Real I-Medita Datacenter Infrastructure
 * - Layered Floating Glass Telemetry Badges & Floating Tech Particles
 * - Instant Scroll Actions to Virtual Lab, CCIE Mentors, & Free Demo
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
      
      {/* 1. ATMOSPHERIC BACKGROUND GRAPHICS & VECTOR ORBITS */}
      <div className={styles.radialGlow} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.orbitInner} aria-hidden="true" />
      <div className={styles.orbitOuter} aria-hidden="true" />

      {/* Floating Glowing Tech Dots */}
      <div className={styles.ambientDots} aria-hidden="true">
        <span className={`${styles.glowingDot} ${styles.dotBlue}`} />
        <span className={`${styles.glowingDot} ${styles.dotCyan}`} />
        <span className={`${styles.glowingDot} ${styles.dotEmerald}`} />
      </div>

      <div className={styles.container}>
        
        {/* Breadcrumb Navigation (Subtle Translucent Pill) */}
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

        {/* Two-Column Grid */}
        <div className={styles.heroGrid}>
          
          {/* LEFT COLUMN: Monumental Typography & Authoritative Identity */}
          <div className={styles.contentCol}>
            
            {/* Pill Eyebrow Badge */}
            <div className={styles.eyebrowBadge}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <Sparkles size={13} className={styles.badgeIcon} />
              <span className={styles.badgeText}>ABOUT I-MEDITA • EST. 2014</span>
            </div>

            {/* Monumental Two-Tone Headline */}
            <h1 className={styles.headline}>
              EMPOWERING PROFESSIONALS. <br />
              <span className={styles.headlineHighlight}>BUILDING TOMORROW'S</span> <br />
              TECHNOLOGY LEADERS.
            </h1>

            {/* Supporting Corporate Mission Description */}
            <p className={styles.description}>
              At I-Medita, we bridge the gap between classroom theory and mission-critical enterprise engineering. 
              Train directly on Maharashtra's largest physical multi-vendor datacenter lab under the mentorship 
              of dual and triple CCIE certified architects.
            </p>

            {/* Primary Action Button Trio */}
            <div className={styles.ctaRow}>
              <button 
                type="button"
                onClick={() => scrollToSection('virtual-lab-tour')}
                className={styles.primaryBtn}
                title="Inspect our physical Cisco hardware racks in the interactive lab tour"
              >
                <span>Explore Training Programs</span>
                <ArrowUpRight size={17} className={styles.btnIcon} />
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
                <span>Book Free Demo</span>
              </button>
            </div>

            {/* Trust Marker Strip */}
            <div className={styles.trustStrip}>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>10+ Years Legacy (2014–2026)</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>10,000+ Certified Alumni</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>4.9/5 Rating (11.2K+ Reviews)</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustCheckIcon} />
                <span>100% Zero-Simulator Policy</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Cinematic Visual Showcase & Floating Glass Telemetry */}
          <div className={styles.visualCol}>
            
            {/* Ambient Halo behind visual */}
            <div className={styles.visualHalo} aria-hidden="true" />

            {/* Master Visual Frame */}
            <div className={styles.visualCard}>
              
              {/* High-Resolution Physical Lab & Datacenter Imagery */}
              <div className={styles.imageContainer}>
                <img 
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg" 
                  alt="I-Medita Cisco Datacenter Lab & Training Batch in Baner, Pune" 
                  className={styles.labImage}
                  loading="eager"
                />
                
                {/* Cinematic Vignette Overlay */}
                <div className={styles.imageOverlay} />

                {/* Top Left Status Badge */}
                <div className={styles.statusBadgeLive}>
                  <span className={styles.liveGreenDot} />
                  <span>MAHARASHTRA'S #1 CISCO LAB • BANER, PUNE</span>
                </div>

                {/* Floating Glass Telemetry Card 1 (Top Right) */}
                <div className={styles.floatCardTop}>
                  <div className={styles.floatCardHeader}>
                    <div className={styles.floatIconBoxCyan}>
                      <Cpu size={16} />
                    </div>
                    <div>
                      <h4 className={styles.floatCardTitle}>42U Physical Racks</h4>
                      <p className={styles.floatCardSub}>Nexus 9K, ISR 4451, Palo Alto PA-3220</p>
                    </div>
                  </div>
                  <div className={styles.hardwareOnlineTag}>
                    <Activity size={12} className={styles.activityPulse} />
                    <span>24/7 DEDICATED HARDWARE CONSOLE</span>
                  </div>
                </div>

                {/* Floating Glass Telemetry Card 2 (Bottom Left) */}
                <div className={styles.floatCardBottom}>
                  <div className={styles.floatIconBoxBlue}>
                    <Award size={18} />
                  </div>
                  <div className={styles.floatCardContent}>
                    <h4 className={styles.floatCardTitle}>Dual &amp; Triple CCIE Mentors</h4>
                    <p className={styles.floatCardSub}>15+ Yrs Industry Experience • Real Topologies</p>
                  </div>
                </div>

              </div>

              {/* Bottom Telemetry Bar */}
              <div className={styles.visualFooter}>
                <div className={styles.locationTag}>
                  <MapPin size={13} className={styles.pinIcon} />
                  <span>3rd Floor, Aditi Samruddhi Building, Baner Road, Pune</span>
                </div>
                
                <button 
                  type="button" 
                  onClick={() => scrollToSection('virtual-lab-tour')}
                  className={styles.tourLinkBtn}
                >
                  <span>Inspect Hardware Pods</span>
                  <ArrowRight size={13} />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutHero;
