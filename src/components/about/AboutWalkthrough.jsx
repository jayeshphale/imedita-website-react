import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  Shield, 
  Activity, 
  Server, 
  Users, 
  Clock, 
  Award 
} from 'lucide-react';
import styles from './AboutWalkthrough.module.css';

/**
 * MADE GOOD INSPIRED: SCROLL TO WALK THROUGH
 * Headline: "A Closer Look at How Learning Happens"
 * 
 * Features:
 * - 480vh scroll track with a pinned 100vh cinematic ink screen
 * - 6 structured photographic moments (Frame 01 to Frame 06)
 * - Large authentic photographs from I-Medita Baner, Pune
 * - Synchronized editorial text & interactive previous/next navigation
 * - Reversible scrolling with smooth easing
 */
export function AboutWalkthrough() {
  const [activeFrame, setActiveFrame] = useState(0);
  const trackRef = useRef(null);

  const frames = [
    {
      number: '01',
      id: 'environment',
      tag: 'FRAME 01 · TRAINING ARCHITECTURE',
      title: 'An Environment Built for Learning',
      subtitle: 'Smart Classrooms & Collaborative Pods',
      description: 'Designed around focus, collaboration, and immediate access to enterprise hardware. Every lecture hall connects directly to live rack console switches so theoretical concepts are verified instantaneously.',
      location: 'Main Lecture Hall · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      highlights: [
        'High-density acoustic classrooms with dual interactive projection',
        'Direct terminal connectivity from every student desk to physical racks',
        'Collaborative group breakout areas for architecture review sessions'
      ]
    },
    {
      number: '02',
      id: 'mentors',
      tag: 'FRAME 02 · VERIFIED FACULTY',
      title: 'Learn From People Who Know the Technology',
      subtitle: 'Dual & Triple CCIE Certified Network Architects',
      description: 'Taught exclusively by working enterprise architects who have designed, deployed, and troubleshot large-scale global networks. CCIE certification numbers are publicly verified.',
      location: 'Mentorship Studio · Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg',
      highlights: [
        'Faculty certified with active CCIE #46962, #37094, and #43614 credentials',
        'Real-world outage war stories and architectural design trade-offs',
        'One-on-one personal guidance through grueling 8-hour mock lab scenarios'
      ]
    },
    {
      number: '03',
      id: 'practice',
      tag: 'FRAME 03 · ZERO-SIMULATOR METHODOLOGY',
      title: 'Technology Is Best Learned by Doing',
      subtitle: 'Physical Hardware Patching & Real Fiber Optics',
      description: 'Zero packet simulators. Students connect physical serial consoles, terminate Cat6A patch panels, plug 10G/40G SFP transceivers, and diagnose real hardware power failures.',
      location: 'Hardware Engineering Bay · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg',
      highlights: [
        'Hands-on cabling: LC single-mode fiber, twinax copper, and RJ45 trunks',
        'Hardware-level troubleshooting: fan failures, PSU swaps, and ASIC faults',
        'Unflinching muscle memory for enterprise data center operations'
      ]
    },
    {
      number: '04',
      id: 'infrastructure',
      tag: 'FRAME 04 · ENTERPRISE GEAR',
      title: 'Explore Real Enterprise Technologies',
      subtitle: 'Cisco Nexus, ISR 4451, Palo Alto PA-3220 & Check Point',
      description: 'No scaled-down consumer routers. Learners train on the exact multi-vendor equipment deployed inside Tier-1 telecommunications providers and Fortune 500 data centers.',
      location: 'Core Datacenter Farm · Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg',
      highlights: [
        'Cisco Nexus 9300-FX3 switches delivering line-rate 100G spine-leaf fabrics',
        'Palo Alto Networks PA-3220 firewalls running Active/Passive HA synchronization',
        'Enterprise SD-WAN controllers managing hybrid MPLS and broadband overlays'
      ]
    },
    {
      number: '05',
      id: 'access',
      tag: 'FRAME 05 · ROUND-THE-CLOCK LAB',
      title: 'Keep Learning Beyond Class Hours',
      subtitle: 'Verified 24×7 Classroom & Remote Hardware Pods',
      description: 'True mastery requires unrestricted lab time. Students enjoy round-the-clock physical access to classroom racks in Baner, Pune, backed by dedicated low-latency remote hardware pods.',
      location: '24/7 Practice Pods · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_64.jpg',
      highlights: [
        'Unlimited lab hours with dedicated reservation console software',
        'Secure remote SSH access to live hardware racks from anywhere in the world',
        'Late-night doubt solving and lab assistant availability'
      ]
    },
    {
      number: '06',
      id: 'growth',
      tag: 'FRAME 06 · CAREER TRANSFORMATION',
      title: 'Build Skills for the Real World',
      subtitle: '10,000+ Alumni Powering Global Enterprise Networks',
      description: 'Transforming curiosity into career-defining technical capability. Our alumni build and secure enterprise backbones at Cisco, Orange, Vodafone, TCS, and global consulting giants.',
      location: 'Alumni Showcase · Global Deployment',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_67.jpg',
      highlights: [
        'Over 10,000 certified engineers successfully placed across 20+ countries',
        '100+ corporate hiring partners conducting direct recruitment drives',
        'Lifelong membership in India’s premier network engineering community'
      ]
    }
  ];

  // Scroll listener for smooth frame scrubbing
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const trackHeight = rect.height - window.innerHeight;
      if (trackHeight <= 0) return;

      const scrolled = -rect.top;
      const rawProgress = Math.min(Math.max(scrolled / trackHeight, 0), 1);
      
      const frameIndex = Math.min(Math.floor(rawProgress * 6), 5);
      setActiveFrame(frameIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpToFrame = (idx) => {
    if (!trackRef.current) return;
    const trackTop = trackRef.current.offsetTop;
    const trackHeight = trackRef.current.offsetHeight - window.innerHeight;
    const targetScroll = trackTop + (idx / 5.5) * trackHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const current = frames[activeFrame];

  return (
    <section 
      ref={trackRef} 
      id="scroll-to-walk" 
      className={styles.walkTrack} 
      aria-label="Scroll to Walk Through the I-Medita Learning Experience"
    >
      <div className={styles.stickyScreen}>
        
        {/* Film Backdrop Grid */}
        <div className={styles.screenBackdrop} aria-hidden="true" />

        {/* Top Header Strip */}
        <div className={styles.walkHeader}>
          <div className={styles.headerEyebrow}>
            <span className={styles.beaconDot} />
            <span>FEATURED DOCUMENTARY · A CLOSER LOOK AT HOW LEARNING HAPPENS</span>
          </div>
          <div className={styles.headerCounter}>
            <Compass size={13} />
            <span>{current.number} / 06</span>
          </div>
        </div>

        {/* Main Stage Grid (Featured Photo + Story Inset) */}
        <div className={styles.stageGrid}>
          
          {/* LEFT: Large Featured Photograph Frame */}
          <div className={styles.featuredPhotoWrapper}>
            <img 
              src={current.image} 
              alt={current.title} 
              className={styles.featuredImg} 
              loading="eager"
            />
            <div className={styles.photoVignette} aria-hidden="true" />
            <div className={styles.photoMetaTag}>{current.tag}</div>
            <div className={styles.photoLocation}>
              <MapPin size={13} />
              <span>{current.location}</span>
            </div>
          </div>

          {/* RIGHT: Synchronized Editorial Narrative Inset */}
          <div className={styles.storyColumn}>
            
            <div className={styles.storyEyebrow}>
              <span>MOMENT {current.number} · {current.subtitle}</span>
            </div>

            <h3 className={styles.storyTitle}>{current.title}</h3>

            <p className={styles.storyDescription}>{current.description}</p>

            <ul className={styles.storyHighlightsList}>
              {current.highlights.map((h, idx) => (
                <li key={idx} className={styles.storyHighlightItem}>
                  <span className={styles.highlightBullet} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Prev / Next Navigation Controls */}
            <div className={styles.storyNavRow}>
              <div className={styles.navBtnGroup}>
                <button
                  type="button"
                  onClick={() => jumpToFrame(Math.max(0, activeFrame - 1))}
                  disabled={activeFrame === 0}
                  className={styles.navArrowBtn}
                  aria-label="Previous Moment"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToFrame(Math.min(5, activeFrame + 1))}
                  disabled={activeFrame === 5}
                  className={styles.navArrowBtn}
                  aria-label="Next Moment"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <span className={styles.navCueText}>SCROLL TO PROGRESS</span>
            </div>

          </div>

        </div>

        {/* Bottom Dash Stepper Progress Bar */}
        <div className={styles.bottomStepper}>
          <div className={styles.dashSegmentsRow}>
            {frames.map((fr, idx) => (
              <button
                key={fr.id}
                type="button"
                onClick={() => jumpToFrame(idx)}
                className={`${styles.dashBtn} ${idx === activeFrame ? styles.dashActive : ''} ${idx < activeFrame ? styles.dashPassed : ''}`}
                aria-label={`Jump to ${fr.tag}`}
              >
                <div className={styles.dashTrack}>
                  <div className={styles.dashFill} />
                </div>
                <div className={styles.dashLabelRow}>
                  <span>{fr.number}</span>
                  <span className={styles.dashTitle}>{fr.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutWalkthrough;
