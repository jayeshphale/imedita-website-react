import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  MapPin, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import styles from './AboutWalkthrough.module.css';

/**
 * MADE GOOD INSPIRED: DOCUMENTARY WALKTHROUGH
 * Headline: "A Closer Look at How Learning Happens"
 * 
 * Features:
 * - 480vh scroll track with a pinned 100vh cinematic ink screen
 * - 6 structured photographic moments with 100% verified I-Medita photos
 * - Concise, editorial content directly matching each photograph
 * - Reversible scroll with smooth transitions and dash progress indicators
 */
export function AboutWalkthrough() {
  const [activeFrame, setActiveFrame] = useState(0);
  const trackRef = useRef(null);

  const frames = [
    {
      number: '01',
      id: 'environment',
      tag: '01 · THE LEARNING ENVIRONMENT',
      title: 'An Environment Built for Focus',
      subtitle: 'Smart Classrooms & Interactive Theaters',
      description: 'Acoustically balanced lecture rooms equipped with dual 4K interactive projection. Every student desk features direct terminal feeds to live datacenter racks for instantaneous concept validation.',
      location: 'Main Training Theater · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_66.jpg',
      takeaways: [
        'Dual-display interactive topology mapping during every theory module',
        'Direct console connectivity linking student desks to hardware racks',
        'Distraction-free ergonomic seating designed for immersive deep work'
      ]
    },
    {
      number: '02',
      id: 'experts',
      tag: '02 · LEARN FROM INDUSTRY EXPERTS',
      title: 'Guidance from Working Architects',
      subtitle: 'Dual & Triple CCIE Certified Mentorship',
      description: 'Learn directly from enterprise network architects who bring 15+ years of production engineering into the classroom. Publicly verified Cisco CCIE credentials (#46962, #43614, #37094).',
      location: 'Central Infrastructure Training Desk · Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_69.jpg',
      takeaways: [
        'Active CCIE instructors with carrier-grade production experience',
        'Dissection of live enterprise network outages and troubleshooting case studies',
        'Direct personal mentorship for rigorous 8-hour practical lab examinations'
      ]
    },
    {
      number: '03',
      id: 'hands-on',
      tag: '03 · HANDS-ON PRACTICAL TRAINING',
      title: 'Technology Is Best Learned by Doing',
      subtitle: 'Physical Hardware Patching & Real Fiber Optics',
      description: 'Zero packet tracer simulators. Students physically terminate Cat6A patch cables, route single-mode LC optical transceivers, and configure live Cisco routers and switches from day one.',
      location: 'Physical Hardware Engineering Bay · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      takeaways: [
        'Tactile hardware cabling: LC fiber, twinax copper, and RJ45 patch bays',
        'Real-world physical troubleshooting: PSU swaps, port faults, and optic errors',
        'Building muscle memory for high-pressure enterprise datacenter environments'
      ]
    },
    {
      number: '04',
      id: 'infrastructure',
      tag: '04 · ENTERPRISE INFRASTRUCTURE',
      title: 'Multi-Vendor Datacenter Pods',
      subtitle: 'Cisco Nexus, ISR 4451, Palo Alto & Check Point',
      description: 'No scaled-down consumer routers. Engineering students configure the exact multi-vendor equipment deployed inside Tier-1 telecommunications backbones and enterprise data centers.',
      location: 'Core Datacenter Farm · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_64.jpg',
      takeaways: [
        'Cisco Nexus 9300 series spine-leaf switches with line-rate 100G uplinks',
        'Palo Alto PA-3220 firewalls configured for Active/Passive high availability',
        'Dedicated 42U cold-rolled server racks with dual redundant PDU power feeds'
      ]
    },
    {
      number: '05',
      id: 'access',
      tag: '05 · 24X7 LABORATORY ACCESS',
      title: 'Keep Learning Beyond Class Hours',
      subtitle: 'Unrestricted Classroom & Remote Console Pods',
      description: 'True networking mastery requires unmetered lab time. Students practice on physical racks in Baner, Pune with verified 24×7 access, supported by low-latency remote hardware pods.',
      location: '24/7 Practical Lab Workstations · Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_65.jpg',
      takeaways: [
        'Round-the-clock physical facility access in Baner for deep lab work',
        'Low-latency remote console sessions for practice from home anytime',
        'Dedicated topology workbooks with step-by-step verification commands'
      ]
    },
    {
      number: '06',
      id: 'growth',
      tag: '06 · PROFESSIONAL DEVELOPMENT',
      title: 'Build Skills for the Real World',
      subtitle: 'From Classroom Foundations to Certified Professional',
      description: 'Transforming technical passion into measurable career capability. Our graduating cohorts earn global Cisco credentials and join an established network of industry professionals.',
      location: 'Graduation & Certification Showcase · Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_67.jpg',
      takeaways: [
        'Official Cisco certification preparation for CCNA, CCNP, and CCIE tracks',
        'Mock technical interviews conducted by certified enterprise network architects',
        'Lifelong connection to India’s premier network engineering community'
      ]
    }
  ];

  // Scroll listener for frame progression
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
      aria-label="A Closer Look at How Learning Happens"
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

        {/* Main Stage Grid (Featured Photo + Editorial Story Inset) */}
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
              {current.takeaways.map((item, idx) => (
                <li key={idx} className={styles.storyHighlightItem}>
                  <span className={styles.highlightBullet} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Navigation Controls */}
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
                aria-label={`Jump to moment ${fr.number}`}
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
