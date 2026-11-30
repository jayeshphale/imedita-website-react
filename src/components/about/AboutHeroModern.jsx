import React, { useState, useRef } from 'react';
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
  Layers,
  Activity,
  Zap
} from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import styles from './AboutHeroModern.module.css';

/**
 * MODERN PROFESSIONAL ABOUT HERO WITH RICH ANIMATIONS
 * - Hardware-accelerated 3D interactive perspective tilt on mouse move
 * - Physics-based continuous floating motion on telemetry badges
 * - Viewport-triggered animated count-up numbers for institutional proof
 * - Animated glowing fiber optic edge beam & pulsing live activity beacons
 */
export function AboutHeroModern({ onOpenDemo }) {
  const [yearsCount, yearsRef] = useCountUp(10, 1400);
  const [sqftCount, sqftRef] = useCountUp(5000, 1600);

  // 3D Interactive Parallax on Hero Visual Frame
  const visualRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (e) => {
    if (!visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      transition: 'transform 0.12s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
    });
  };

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
      
      {/* Background Animated Atmosphere */}
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.ambientGlowSecondary} aria-hidden="true" />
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

        {/* Hero Grid: Left Narrative + Right Interactive 3D Composition */}
        <div className={styles.heroGrid}>
          
          {/* Left Column: Narrative & Actions */}
          <div className={`${styles.contentCol} scroll-header`}>
            
            {/* Eyebrow Badge with subtle pulse */}
            <div className={styles.eyebrowBadge}>
              <span className={styles.eyebrowPulseDot} />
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

          {/* Right Column: Multi-Layered 3D Animated Visual Composition */}
          <div className={styles.visualCol}>
            <div 
              className={styles.visualFrame}
              ref={visualRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={tiltStyle}
            >
              
              {/* Animated Glowing Fiber Beam Perimeter */}
              <div className={styles.fiberLaserBeam} aria-hidden="true" />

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

              {/* Floating Badge 1: Live Datacenter Beacon (Top-Left, Animated Float) */}
              <div className={styles.floatingBeaconBadge}>
                <span className={styles.beaconDot} />
                <div className={styles.beaconText}>
                  <div className={styles.beaconHeader}>
                    <strong>Physical Datacenter Lab</strong>
                    <span className={styles.liveTag}>LIVE</span>
                  </div>
                  <span>Baner, Pune · Active 24×7</span>
                </div>
              </div>

              {/* Floating Badge 2: CCIE Mentors Card (Bottom-Left, Animated Float) */}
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

              {/* Floating Badge 3: 0% Simulators Callout (Bottom-Right, Animated Float) */}
              <div className={styles.floatingHardwareBadge}>
                <div className={styles.hardwareIconWrap}>
                  <Server size={18} />
                </div>
                <div className={styles.hardwareText}>
                  <div className={styles.hardwareHeader}>
                    <strong>0% Simulators</strong>
                    <Zap size={11} className={styles.zapIcon} />
                  </div>
                  <span>Cisco Nexus, ISR &amp; Palo Alto</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Institutional Proof Strip with Animated Number Count-Up */}
        <div className={`${styles.proofStrip} scroll-reveal`}>
          
          <div className={styles.proofItem} ref={yearsRef}>
            <div className={styles.proofStat}>
              <span className={styles.statNumber}>{yearsCount}</span>
              <span className={styles.statSuffix}>+</span>
            </div>
            <div className={styles.proofLabel}>
              <strong>Years of Excellence</strong>
              <span>Founded in 2014 in Pune</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem} ref={sqftRef}>
            <div className={styles.proofStat}>
              <span className={styles.statNumber}>{sqftCount.toLocaleString()}</span>
              <span className={styles.statSuffix}>+</span>
            </div>
            <div className={styles.proofLabel}>
              <strong>Sq. Ft. Datacenter Lab</strong>
              <span>Maharashtra’s largest rack farm</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>
              <span className={styles.statNumber}>100%</span>
            </div>
            <div className={styles.proofLabel}>
              <strong>Real Hardware Promise</strong>
              <span>Zero virtual simulators</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>
              <span className={styles.statNumber}>24×7</span>
              <span className={styles.livePulseDot} />
            </div>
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
