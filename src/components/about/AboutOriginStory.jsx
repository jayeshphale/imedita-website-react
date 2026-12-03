import React from 'react';
import { 
  Compass, 
  CheckCircle2, 
  Quote, 
  Building, 
  Calendar, 
  Award,
  Sparkles,
  Server
} from 'lucide-react';
import styles from './AboutOriginStory.module.css';

/**
 * THE I-MEDITA ORIGIN STORY
 * Authentic Founding Narrative:
 * - Why I-Medita was founded in 2014 in Baner, Pune
 * - The Problem: Outdated theory and virtual simulators failing in interviews
 * - The Solution: The "Zero Simulators" pledge and direct CCIE mentorship
 * - Architect quote callout + documentary photographic composite
 */
export function AboutOriginStory() {
  return (
    <section 
      className={styles.storySection} 
      id="origin-story" 
      aria-label="The I-Medita Founding Story"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <Compass size={13} />
            <span>OUR GENESIS · THE FOUNDING PRINCIPLE</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Born from a Simple Realization: <br />
            <span className={styles.gradientAccent}>The Real World Runs on Hardware, Not Slides.</span>
          </h2>

          <p className={styles.sectionDescription}>
            How a group of working Cisco-certified network architects challenged the status quo 
            of Indian IT education to build Maharashtra’s premier physical datacenter academy in Pune.
          </p>
        </div>

        {/* 2-Column Editorial Story Grid */}
        <div className={styles.storyGrid}>
          
          {/* Left Column: Documentary Narrative & Founder Quote */}
          <div className={styles.narrativeCol}>
            
            <div className={styles.storyParagraph}>
              <h3 className={styles.chapterTitle}>The 2014 Industry Disconnect</h3>
              <p>
                In 2014, working Cisco-certified enterprise architects in Pune observed a troubling paradox. 
                Bright engineering graduates were spending months memorizing theoretical slides and clicking 
                through virtual software packet simulators that lacked command-line parity and frequently crashed. 
                When confronted with real-world enterprise topologies, optical fiber patching, or mission-critical 
                network outages during hiring interviews, they froze.
              </p>
            </div>

            <div className={styles.storyParagraph}>
              <h3 className={styles.chapterTitle}>The "Zero Simulators" Pledge</h3>
              <p>
                Refusing to compromise, our founders made a radical decision: <strong>Zero Simulators. 100% Real Hardware.</strong> 
                Instead of renting a generic computer lab, they invested everything into establishing an enterprise datacenter 
                sanctuary in Baner, Pune. They imported physical 42U server racks, Cisco Nexus 9000 switches, 
                Cat6A patch bays, and multi-vendor Palo Alto firewalls, ensuring every student works with genuine serial consoles from Day 1.
              </p>
            </div>

            {/* Founder Architect Quote Card */}
            <div className={`${styles.quoteCard} scroll-reveal`}>
              <Quote size={28} className={styles.quoteIcon} />
              <blockquote className={styles.quoteText}>
                "We didn't set out to build another slide-reading coaching center. 
                We set out to create an engineering sanctuary where students cable, power, and configure 
                the exact same physical infrastructure that powers global banks and telecommunications backbones."
              </blockquote>
              <div className={styles.quoteAuthor}>
                <div className={styles.authorInfo}>
                  <strong>Saurabh Yadav &amp; Baldev Singh</strong>
                  <span>Founding Architects &amp; Dual/Triple CCIE Mentors (#46962, #37094)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Documentary Photography & Foundation Signals */}
          <div className={styles.visualCol}>
            <div className={`${styles.compositeFrame} scroll-reveal`}>
              
              <div className={styles.mainImageWrap}>
                <img 
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg" 
                  alt="Student configuring live Cisco terminal in Baner Pune" 
                  className={styles.compositeImg}
                  loading="lazy"
                />
                <div className={styles.imgOverlay} />

                {/* Archival Stamp */}
                <div className={styles.archivalStamp}>
                  <Calendar size={12} />
                  <span>FOUNDATION ARCHIVE · BANER, PUNE (EST. 2014)</span>
                </div>
              </div>

              {/* 3 Core Heritage Pillars */}
              <div className={styles.heritagePillars}>
                <div className={styles.pillarItem}>
                  <div className={styles.pillarIconBox}>
                    <Server size={18} />
                  </div>
                  <div className={styles.pillarText}>
                    <strong>Physical-First Mandate</strong>
                    <span>100% real routers, switches &amp; firewalls</span>
                  </div>
                </div>

                <div className={styles.pillarDivider} />

                <div className={styles.pillarItem}>
                  <div className={styles.pillarIconBox}>
                    <Award size={18} />
                  </div>
                  <div className={styles.pillarText}>
                    <strong>CCIE Mentorship Only</strong>
                    <span>Working enterprise architects teach every batch</span>
                  </div>
                </div>

                <div className={styles.pillarDivider} />

                <div className={styles.pillarItem}>
                  <div className={styles.pillarIconBox}>
                    <Building size={18} />
                  </div>
                  <div className={styles.pillarText}>
                    <strong>10,000+ Alumni Network</strong>
                    <span>Engineers serving leading tech firms worldwide</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutOriginStory;

