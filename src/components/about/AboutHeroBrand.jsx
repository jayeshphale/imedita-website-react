import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowDown, 
  ShieldCheck, 
  Server, 
  Award, 
  CheckCircle2, 
  Users, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Home,
  BookOpen,
  Building2,
  Zap
} from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import styles from './AboutHeroBrand.module.css';

/**
 * AUTHENTIC BRAND ABOUT HERO
 * Genuine About Us Tone:
 * - Introduces I-Medita's Identity, Origin, and Decade-Long Mission
 * - Highlights Maharashtra's Premier Baner, Pune Datacenter Academy
 * - Smooth scroll anchor to "Our Founding Story"
 * - Animated 3D Interactive Tilt & Live Proof Strip
 */
export function AboutHeroBrand({ onOpenDemo }) {
  const [yearsCount, yearsRef] = useCountUp(10, 1400);
  const [sqftCount, sqftRef] = useCountUp(5000, 1600);

  // 3D Parallax Tilt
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

  const scrollToStory = () => {
    const el = document.getElementById('origin-story');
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

        {/* Hero Grid: Brand Narrative + Layered Visual Composition */}
        <div className={styles.heroGrid}>
          
          {/* Left Column: Brand Story & Purpose */}
          <div className={`${styles.contentCol} scroll-header`}>
            
            {/* Eyebrow Badge */}
            <div className={styles.eyebrowBadge}>
              <span className={styles.eyebrowPulseDot} />
              <Building2 size={13} className={styles.eyebrowIcon} />
              <span>ABOUT I-MEDITA · ESTABLISHED 2014 IN PUNE</span>
            </div>

            {/* Main Headline */}
            <h1 className={styles.heroHeading}>
              Empowering Minds.{' '}
              <span className={styles.gradientAccent}>Architecting Real-World Futures.</span>
            </h1>

            {/* Genuine About Us Brand Narrative */}
            <p className={styles.heroSubtext}>
              For over a decade, I-Medita has stood as Maharashtra’s premier technology academy 
              for enterprise networking and cyber security. Founded in Baner, Pune on the uncompromising 
              belief that real engineering cannot be simulated, we bridge the chasm between textbook concepts 
              and production datacenters through physical hardware and direct CCIE mentorship.
            </p>

            {/* Action Buttons: Story Anchor + Campus Visit */}
            <div className={styles.actionRow}>
              <button 
                type="button" 
                onClick={scrollToStory}
                className={styles.primaryBtn}
                title="Discover the founding story of I-Medita"
              >
                <BookOpen size={16} />
                <span>Discover Our Story</span>
                <ArrowDown size={15} className={styles.btnArrowDown} />
              </button>

              <button 
                type="button" 
                onClick={() => onOpenDemo && onOpenDemo('About Us Campus Visit')}
                className={styles.secondaryBtn}
                title="Schedule an in-person visit to our Pune campus"
              >
                <MapPin size={15} className={styles.pinIcon} />
                <span>Visit Our Campus</span>
              </button>
            </div>

            {/* Micro Highlights */}
            <div className={styles.microHighlights}>
              <div className={styles.microItem}>
                <CheckCircle2 size={15} className={styles.checkIcon} />
                <span>10+ Years of Institutional Trust (Est. 2014)</span>
              </div>
              <div className={styles.microItem}>
                <CheckCircle2 size={15} className={styles.checkIcon} />
                <span>Direct Mentorship from Dual &amp; Triple CCIE Architects</span>
              </div>
              <div className={styles.microItem}>
                <CheckCircle2 size={15} className={styles.checkIcon} />
                <span>100% True Physical Cisco Hardware Racks</span>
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
              
              {/* Animated Glowing Fiber Laser Beam Perimeter */}
              <div className={styles.fiberLaserBeam} aria-hidden="true" />

              {/* Main Datacenter Lab Photo */}
              <div className={styles.mainImageWrapper}>
                <img 
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg" 
                  alt="I-Medita students configuring live Cisco hardware in Baner Pune" 
                  className={styles.mainHeroImg}
                  loading="eager"
                />
                <div className={styles.imageOverlayGradient} />
              </div>

              {/* Floating Badge 1: Heritage Beacon (Top-Left) */}
              <div className={styles.floatingBeaconBadge}>
                <span className={styles.beaconDot} />
                <div className={styles.beaconText}>
                  <div className={styles.beaconHeader}>
                    <strong>Baner, Pune Campus</strong>
                    <span className={styles.liveTag}>EST. 2014</span>
                  </div>
                  <span>Maharashtra's Largest Cisco Lab</span>
                </div>
              </div>

              {/* Floating Badge 2: CCIE Faculty Card (Bottom-Left) */}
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
                    <span>Working CCIE Mentors</span>
                  </div>
                  <span className={styles.mentorNote}>15+ Yrs Industry Experience</span>
                </div>
              </div>

              {/* Floating Badge 3: Zero Simulator Pledge (Bottom-Right) */}
              <div className={styles.floatingHardwareBadge}>
                <div className={styles.hardwareIconWrap}>
                  <Server size={18} />
                </div>
                <div className={styles.hardwareText}>
                  <div className={styles.hardwareHeader}>
                    <strong>Zero Simulators</strong>
                    <Zap size={11} className={styles.zapIcon} />
                  </div>
                  <span>True Enterprise Hardware</span>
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
              <strong>Years of Educational Trust</strong>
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
              <strong>Sq. Ft. Datacenter Campus</strong>
              <span>Equipped with 42U physical racks</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>
              <span className={styles.statNumber}>100%</span>
            </div>
            <div className={styles.proofLabel}>
              <strong>Real Hardware Standard</strong>
              <span>Zero software packet simulators</span>
            </div>
          </div>

          <div className={styles.proofDivider} />

          <div className={styles.proofItem}>
            <div className={styles.proofStat}>
              <span className={styles.statNumber}>24×7</span>
              <span className={styles.livePulseDot} />
            </div>
            <div className={styles.proofLabel}>
              <strong>Open Laboratory Access</strong>
              <span>Practice without hourly metering</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutHeroBrand;

