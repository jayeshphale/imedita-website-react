import React, { useRef, useEffect } from 'react';
import { Camera } from 'lucide-react';
import styles from './CampusLife.module.css';

const galleryItems = [
  {
    id: "lab-racks",
    title: "Cisco Physical Rack Infrastructure",
    category: "Hardware Labs",
    image: "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg"
  },
  {
    id: "classroom-session",
    title: "Interactive CCIE Architecture Lectures",
    category: "Smart Classrooms",
    image: "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg"
  },
  {
    id: "firewall-pods",
    title: "Dedicated Palo Alto & Check Point Pods",
    category: "Multi-Vendor Security",
    image: "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_66.jpg"
  },
  {
    id: "student-collaboration",
    title: "Peer Topology Debugging & Mock Labs",
    category: "Collaborative Culture",
    image: "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_69.jpg"
  },
  {
    id: "switching-fabric",
    title: "Catalyst 9300 & Nexus Fabric Pods",
    category: "Datacenter Fabrics",
    image: "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg"
  },
  {
    id: "mock-lab-terminal",
    title: "8-Hour CCIE Mock Lab Simulation Pods",
    category: "Exam Simulation",
    image: "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg"
  }
];

export function CampusLife({
  customHeading = undefined,
  customSubtext = undefined,
  surface = 'white'
} = {}) {
  const outerWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let ticking = false;

    const resetTransform = () => {
      if (trackRef.current) {
        trackRef.current.style.transform = 'none';
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(0)';
      }
    };

    // Mutate compositor transforms directly without 60fps React re-renders
    const handleScroll = () => {
      if (motionQuery.matches || window.innerWidth < 768) {
        resetTransform();
        return;
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          ticking = false;
          if (motionQuery.matches || window.innerWidth < 768 || !outerWrapperRef.current || !trackRef.current) {
            resetTransform();
            return;
          }

          const rect = outerWrapperRef.current.getBoundingClientRect();
          const scrollableDistance = outerWrapperRef.current.offsetHeight - window.innerHeight;

          if (scrollableDistance > 0) {
            const currentScroll = -rect.top;
            const progress = Math.min(Math.max(currentScroll / scrollableDistance, 0), 1);

            const maxTrackTranslation = Math.max(
              0,
              trackRef.current.scrollWidth - window.innerWidth
            );

            trackRef.current.style.transform = `translate3d(-${progress * maxTrackTranslation}px, 0, 0)`;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${progress})`;
            }
          }
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    motionQuery.addEventListener('change', handleScroll);

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      motionQuery.removeEventListener('change', handleScroll);
    };
  }, []);

  return (
    <section
      ref={outerWrapperRef}
      className={`${styles.campusOuterWrapper} ${surface === 'muted' ? styles.surfaceMuted : ''}`}
      data-surface={surface}
      id="campus"
    >
      <span id="gallery" style={{ display: 'block', position: 'relative', top: '-80px', visibility: 'hidden' }} />
      <div className={`${styles.stickyFrame} ${surface === 'muted' ? styles.surfaceMuted : ''}`}>
        
        {/* Header Block with Standard Lateral Padding */}
        <div className={styles.sectionContainer}>
          <div className={`${styles.headerBlock} scroll-header`}>
            <div className={styles.eyebrowBadge}>
              <Camera size={14} aria-hidden="true" />
              <span>Campus & Lab Facilities</span>
            </div>
            <h2 className={styles.sectionHeading}>
              {customHeading || 'Experience Our Datacenter & Lab Life'}
            </h2>
            <p className={styles.sectionSubtext}>
              {customSubtext ||
                'A firsthand look at our enterprise hardware racks, immersive smart classrooms, and collaborative engineering culture in Pune.'}
            </p>

            {/* Desktop Visual Progress Indicator */}
            <div className={styles.progressBarWrapper}>
              <div 
                ref={progressBarRef}
                className={styles.progressBarFill}
              ></div>
            </div>
          </div>
        </div>

        {/* Track Stage - Full-Bleed with Zero Starting & Ending Dead Space */}
        <div className={`${styles.trackContainer} scroll-reveal`}>
          <div
            ref={trackRef}
            className={styles.horizontalTrack}
          >
            {galleryItems.map((item, idx) => (
              <div key={item.id} className={styles.imageCard}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.cardImg}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className={styles.cardVignette}>
                  <span className={styles.categoryPill}>{item.category}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export { CampusLife as CampusLifeSection };
export default CampusLife;
