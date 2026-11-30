import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  ShieldCheck, 
  Server, 
  Award, 
  CheckCircle2, 
  Users, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Home,
  Cpu,
  Layers
} from 'lucide-react';
import styles from './AboutHeroModern.module.css';

/**
 * MODERN PROFESSIONAL ABOUT HERO
 * Matching Existing I-Medita Design System:
 * - Crisp White Canvas with subtle I-Medita Blue atmosphere
 * - Plus Jakarta Sans bold editorial typography
 * - Multi-layered high-resolution datacenter composition with live telemetry badges
 * - 4-point institutional proof strip
 */
export function AboutHeroModern({ onOpenDemo }) {
  const scrollToTour = () => {
    const el = document.getElementById('facility-tour');
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -70 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className={styles.heroSection} aria-label="About I-Medita Hero">
      
      {/* Background Atmosphere */}
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.techGrid} aria-hidden="true" />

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

        {/* Hero Grid: Left Narrative + Right Layered Datacenter Composition */}
        <div className={styles.heroGrid}>
          
          {/* Left Column: Narrative & Actions */}
          <div className={styles.contentCol}>
            
            {/* Eyebrow Badge */}
            <div className={styles.eyebrowBadge}>
              <Sparkles size={13} className={styles.eyebrowIcon} />
              <span>ABOUT I-MEDITA · ESTABLISHED 2014 IN PUNE</span>
            </div>

            {/* Main Headline */}
            <h1 className={styles.heroHeading}>
              Where Technology Curiosity Becomes{' '}
              <span className={styles.gradientAccent}>Real-World Mastery.</span>
            </h1>

            {/* Subtitle */}
            <p className={styles.heroSubtext}>
              Maharashtra’s premier Cisco networking and cyber security training academy. 
              We replace software packet simulators with 42U physical datacenter hardware racks 
              and direct mentorship from Dual and Triple CCIE certified working enterprise architects.
            </p>

            {/* Action Buttons */}
            <div className={styles.actionRow}>
              <button 
                type="button" 
                onClick={scrollToTour}
                className={styles.primaryBtn}
                title="Explore our physical datacenter facilities"
              >
                <span>Explore Our Labs</span>
                <ArrowRight size={16} className={styles.btnArrow} />
              </button>

              <button 
                type="button" 
                onClick={() => onOpenDemo && onOpenDemo('About Hero Demo')}
                className={styles.secondaryBtn}
                title="Book a free demo session"
              >
                <span>Book Free Demo</span>
              </button>
            </div>

            {/* Micro Highlights */}
            <div className={styles.microHighlights}>
              <div className={styles.microItem}>
                <CheckCircle2 size={15} className={styles.checkIcon} />
                <span>Zero Simulators (100% Real Hardware)</span>
              </div>
              <div className={styles.microItem}>
                <CheckCircle2 size={15} className={styles.checkIcon} />
                <span>Direct CCIE Architect Mentorship</span>
              </div>
              <div className={styles.microItem}>
                <CheckCircle2 size={15} className={styles.checkIcon} />
                <span>24×7 Practical Lab Access</span>
              </div>
            </div>

          </div>

          {/* Right Column: Multi-Layered Visual Composition */}
          <div className={styles.visualCol}>
            <div className={styles.visualFrame}>
              
              {/* Main Datacenter Lab Photo */}
              <div className={styles.mainImageWrapper}>
                <img 
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg" 
                  alt="Students and engineers configuring live Cisco hardware racks in Baner Pune" 
                  className={styles.mainHeroImg}
                  loading="eager"
                />
                <div className={styles.imageOverlayGradient} />
              </div>

              {/* Floating Badge 1: Live Datacenter Beacon (Top-Left) */}
              <div className={styles.floatingBeaconBadge}>
                <span className={styles.beaconDot} />
                <div className={styles.beaconText}>
                  <strong>Physical Datacenter Lab</strong>
                  <span>Baner, Pune · Active 24×7</span>
                </div>
              </div>

              {/* Floating Badge 2: CCIE Mentors Card (Bottom-Left) */}
              <div className={styles.floatingMentorBadge}>
                <div className={styles.mentorAvatars}>
                  <img 
                    src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071401/Saurabh-Yadav-imedita.svg" 
                    alt="Triple CCIE Saurabh Yadav" 
                    className={styles.avatarImg}
                  />
                  <img 
                    src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/01/10071335/Baldev-Singh-imedita-3-1.svg" 
                    alt="CCIE Baldev Singh" 
                    className={styles.avatarImg}
                  />
                </div>
                <div className={styles.mentorInfo}>
                  <div className={styles.mentorRole}>
                    <Award size={13} color="#0066ff" />
                    <span>Dual &amp; Triple CCIE Faculty</span>
                  </div>
                  <span className={styles.mentorNote}>15+ Yrs Datacenter Exp</span>
                </div>
              </div>

              {/* Floating Badge 3: 0% Simulators Callout (Bottom-Right) */}
              <div className={styles.floatingHardwareBadge}>
                <div className={styles.hardwareIconWrap}>
                  <Server size={18} />
                </div>
                <div className={styles.hardwareText}>
                  <strong>0% Simulators</strong>
                  <span>Cisco Nexus, ISR &amp; Palo Alto</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Institutional Proof Strip */}
        <div className={styles.proofStrip}>
          
          <div className={styles.proofItem}>
            <div className={styles.proofStat}>10+</div>
            <div className={styles.proofLabel}>
              <strong>Years of Excellence</strong>
              <span>Founded in 2014 in Pune</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>5,000+</div>
            <div className={styles.proofLabel}>
              <strong>Sq. Ft. Datacenter Lab</strong>
              <span>Maharashtra’s largest rack farm</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>CCIE</div>
            <div className={styles.proofLabel}>
              <strong>Working Architects</strong>
              <span>Dual &amp; Triple certified faculty</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>24×7</div>
            <div className={styles.proofLabel}>
              <strong>Laboratory Access</strong>
              <span>Physical racks + remote pods</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutHeroModern;
