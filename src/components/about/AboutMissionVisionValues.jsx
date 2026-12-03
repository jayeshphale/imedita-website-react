import React from 'react';
import { 
  Target, 
  Compass, 
  ShieldCheck, 
  Cpu, 
  Users, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  Layers
} from 'lucide-react';
import styles from './AboutMissionVisionValues.module.css';

/**
 * ABOUT MISSION, VISION & CORE VALUES
 * Authentic Brand Pillars:
 * - Clear Mission Statement: Real-world engineering readiness
 * - Inspiring Vision: India's premier infrastructure finishing school
 * - 4 Uncompromising Core Values (Physical-First, Certified Mentorship, 24/7 Access, Transparency)
 */
export function AboutMissionVisionValues() {
  const coreValues = [
    {
      num: '01',
      title: 'Physical Over Virtual',
      icon: Cpu,
      tag: 'HARDWARE INTEGRITY',
      description: 'Real hardware builds real instincts. We reject software packet simulators in favor of genuine 42U racks, live CLI terminals, and physical optical fiber cabling from Day 1.'
    },
    {
      num: '02',
      title: 'Architect Mentorship Only',
      icon: Users,
      tag: 'ELITE FACULTY',
      description: 'Only working, certified Dual & Triple CCIE architects lead our batches, bringing live production network troubleshooting and multi-vendor outage reviews into the classroom.'
    },
    {
      num: '03',
      title: '24×7 Open Lab Policy',
      icon: Clock,
      tag: 'UNLIMITED PRACTICE',
      description: 'True mastery requires unrestricted muscle memory. Our Baner, Pune physical labs and remote hardware pods remain accessible 24 hours a day, 7 days a week.'
    },
    {
      num: '04',
      title: 'Radical Transparency',
      icon: ShieldCheck,
      tag: 'VERIFIABLE ETHICS',
      description: 'Zero unverified placement claims or marketing gimmicks. Publicly verifiable CCIE certification numbers (#46962, #37094) and genuine enterprise alumni proof.'
    }
  ];

  return (
    <section 
      className={styles.mvvSection} 
      id="mission-values" 
      aria-label="Mission, Vision and Core Values"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <Compass size={13} />
            <span>CORE PHILOSOPHY · GUIDING PRINCIPLES</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Guided by Integrity, <br />
            <span className={styles.gradientAccent}>Driven by Hands-On Mastery.</span>
          </h2>

          <p className={styles.sectionDescription}>
            At I-Medita, our educational philosophy is anchored in transparency and practical rigor. 
            We believe deep engineering competence cannot be outsourced, rushed, or simulated.
          </p>
        </div>

        {/* Mission & Vision Cards (2-Column Prominent Layout) */}
        <div className={styles.missionVisionGrid}>
          
          {/* Mission Card */}
          <div className={`${styles.mvCard} ${styles.missionCard} scroll-reveal`}>
            <div className={styles.mvCardHeader}>
              <div className={styles.mvIconWrap}>
                <Compass size={24} />
              </div>
              <span className={styles.mvTag}>OUR MISSION</span>
            </div>
            <h3 className={styles.mvTitle}>Real-World Infrastructure Readiness</h3>
            <p className={styles.mvStatement}>
              To bridge the chasm between academic textbook theory and high-stakes enterprise IT infrastructure 
              by providing accessible, 24×7 physical hardware laboratories and direct mentorship 
              from industry-tested certified network architects.
            </p>
            <div className={styles.mvAccentLine} />
          </div>

          {/* Vision Card */}
          <div className={`${styles.mvCard} ${styles.visionCard} scroll-reveal`}>
            <div className={styles.mvCardHeader}>
              <div className={styles.mvIconWrap}>
                <Target size={24} />
              </div>
              <span className={styles.mvTag}>OUR VISION</span>
            </div>
            <h3 className={styles.mvTitle}>India's Premier Technical Finishing School</h3>
            <p className={styles.mvStatement}>
              To be India’s most respected and trusted academy for enterprise networking, cyber security, 
              and multi-cloud architecture, recognized globally for producing production-ready 
              engineers who troubleshoot with confidence on Day 1.
            </p>
            <div className={styles.mvAccentLine} />
          </div>

        </div>

        {/* 4 Core Values Grid */}
        <div className={styles.valuesSectionHeader}>
          <h3 className={styles.valuesTitle}>Our Four Uncompromising Core Values</h3>
          <p className={styles.valuesSubtitle}>The foundational commitments that govern every classroom, lab session, and mentorship hour at I-Medita.</p>
        </div>

        <div className={`${styles.valuesGrid} scroll-stagger-cards`}>
          {coreValues.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.num} className={styles.valueCard}>
                <div className={styles.valueCardTop}>
                  <div className={styles.valueIconBox}>
                    <Icon size={20} />
                  </div>
                  <span className={styles.valueNum}>{val.num}</span>
                </div>

                <div className={styles.valueBody}>
                  <span className={styles.valueTag}>{val.tag}</span>
                  <h4 className={styles.valueHeading}>{val.title}</h4>
                  <p className={styles.valueDesc}>{val.description}</p>
                </div>

                <div className={styles.cardHoverBorder} aria-hidden="true" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AboutMissionVisionValues;

