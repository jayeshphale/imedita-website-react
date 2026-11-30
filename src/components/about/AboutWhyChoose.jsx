import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Server, 
  Users, 
  Clock, 
  ShieldCheck, 
  Check, 
  X, 
  ArrowRight,
  Compass,
  Cpu,
  Award,
  CheckCircle2
} from 'lucide-react';
import styles from './AboutWhyChoose.module.css';

/**
 * THE I-MEDITA ADVANTAGE & COMPARISON MATRIX WITH ANIMATIONS
 * Matching Existing I-Medita Design System:
 * - Plus Jakarta Sans Bold Editorial
 * - Vivid I-Medita Blue + Slate-50 Background
 * - Staggered card reveals & interactive view switching
 */
export function AboutWhyChoose({ onOpenDemo }) {
  const [activeTab, setActiveTab] = useState('imedita'); // 'imedita' | 'comparison'

  const cards = [
    {
      id: 'infrastructure',
      number: '01',
      title: 'Maharashtra’s Largest Physical Cisco Lab',
      subtitle: 'Zero Packet Simulators Guaranteed',
      icon: Server,
      color: 'blue',
      description: 'We invest heavily in physical enterprise datacenter racks loaded with genuine Cisco Nexus 9000, Catalyst 9300 switches, ISR 4000 edge routers, and multi-vendor Palo Alto firewalls.',
      highlights: [
        'Real Cat6A & LC optical fiber patching practice',
        'Physical console access via RS-232 & USB terminals',
        'Direct encounter with live hardware error codes & link outages'
      ]
    },
    {
      id: 'faculty',
      number: '02',
      title: 'Direct Mentorship by CCIE Working Architects',
      subtitle: 'Dual & Triple CCIE Certified Mentors',
      icon: Award,
      color: 'indigo',
      description: 'Learn directly from veterans like Baldev Singh (CCIE #37094) and Saurabh Yadav (Triple CCIE #46962) with 15+ years of production experience architecting complex enterprise backbones.',
      highlights: [
        'Publicly verifiable Cisco CCIE badge numbers',
        'Actual production outage case studies and topologies',
        'No junior or theoretical slide-reading trainers'
      ]
    },
    {
      id: 'access',
      number: '03',
      title: '24×7 Practical Laboratory Access',
      subtitle: 'Unlimited Practice Round the Clock',
      icon: Clock,
      color: 'emerald',
      description: 'Mastery demands muscle memory. We keep our Baner, Pune physical laboratory open 24 hours a day, supported by high-speed remote hardware console pods accessible from anywhere.',
      highlights: [
        'Physical classroom lab seats available anytime in Pune',
        'Dedicated remote low-latency hardware rack pods',
        'Zero artificial limits on practice hours or topology reboots'
      ]
    },
    {
      id: 'placements',
      number: '04',
      title: 'Job-Oriented Rigor & Enterprise Placement',
      subtitle: 'Enterprise Career Acceleration',
      icon: ShieldCheck,
      color: 'amber',
      description: 'Our training goes far beyond passing a multiple-choice exam. We prepare engineers for grueling L2/L3 technical interview rounds, packet trace reviews, and live whiteboard topology challenges.',
      highlights: [
        'Strictly aligned with official Cisco exam blueprints',
        'Real-world enterprise network design projects',
        'Rigorous technical mock interviews & resume review'
      ]
    }
  ];

  const comparisonData = [
    {
      feature: 'Lab Infrastructure',
      imedita: 'Maharashtra’s Largest Physical Lab with Cisco Nexus 9000, ISR 4331 & Palo Alto Hardware',
      others: 'Software packet simulators (Packet Tracer / GNS3) with limited commands & frequent crashes'
    },
    {
      feature: 'Trainer Credentials',
      imedita: 'Dual & Triple CCIE Certified working network architects with 10+ to 15+ years experience',
      others: 'Generic non-certified instructors without production network troubleshooting experience'
    },
    {
      feature: 'Lab Practice Hours',
      imedita: '24×7 Unlimited Access: Physical classroom racks in Pune + remote online hardware pods',
      others: 'Strict 1–2 hours per day on shared local computer lab setups'
    },
    {
      feature: 'Curriculum Depth',
      imedita: 'Official Cisco Blueprints + Enterprise SD-WAN, Python Automation & Multi-Vendor Firewalls',
      others: 'Outdated slides focusing solely on passing multiple-choice questions'
    },
    {
      feature: 'Placement Pipeline',
      imedita: 'Dedicated placement cell, CCIE mock technical interviews, resume building & direct drives',
      others: 'Course completion certificate provided without active recruiter connections'
    }
  ];

  return (
    <section className={styles.whySection} aria-label="Why Professionals Choose I-Medita">
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={`${styles.header} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <Compass size={12} className={styles.badgeIcon} />
            <span>THE ZERO-SIMULATOR STANDARD · PHYSICAL HARDWARE VS SIMULATORS</span>
          </div>

          <h2 className={styles.sectionHeading}>
            Why Professionals Choose I-Medita <br />
            <span className={styles.gradientAccent}>The Decisive Architectural Difference.</span>
          </h2>

          <p className={styles.sectionDescription}>
            We combine high-density enterprise physical hardware infrastructure with elite certified 
            mentorship to deliver a learning experience that converts conceptual knowledge into production-ready confidence.
          </p>

          {/* Creative Interactive View Switcher */}
          <div className={styles.viewSwitcher}>
            <button
              type="button"
              className={`${styles.switchBtn} ${activeTab === 'imedita' ? styles.switchActive : ''}`}
              onClick={() => setActiveTab('imedita')}
            >
              <Cpu size={15} />
              <span>4 Pillars of Excellence</span>
            </button>
            <button
              type="button"
              className={`${styles.switchBtn} ${activeTab === 'comparison' ? styles.switchActive : ''}`}
              onClick={() => setActiveTab('comparison')}
            >
              <ShieldCheck size={15} />
              <span>Real Labs vs Simulators (Comparison)</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: 4 Core Pillars Grid */}
        {activeTab === 'imedita' && (
          <div className={`${styles.cardsGrid} scroll-stagger-cards ${styles.viewFadeIn}`}>
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.id} className={`${styles.card} ${styles['theme_' + card.color]}`}>
                  
                  <div className={styles.cardHeader}>
                    <div className={styles.iconBox}>
                      <Icon size={24} className={styles.icon} />
                    </div>
                    <span className={styles.cardNumber}>{card.number}</span>
                  </div>

                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <div className={styles.cardSubtitle}>{card.subtitle}</div>
                    <p className={styles.cardDescription}>{card.description}</p>
                  </div>

                  <div className={styles.highlightsList}>
                    {card.highlights.map((h, i) => (
                      <div key={i} className={styles.highlightItem}>
                        <CheckCircle2 size={15} className={styles.checkIcon} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className={styles.cardBorderAccent} aria-hidden="true" />
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 2: Interactive Real Labs vs Simulators Comparison Matrix */}
        {activeTab === 'comparison' && (
          <div className={`${styles.comparisonTableWrapper} ${styles.viewFadeIn}`}>
            <div className={styles.comparisonHeaderRow}>
              <div className={styles.colFeature}>Training Feature</div>
              <div className={styles.colImedita}>
                <span className={styles.brandTag}>● I-MEDITA EDGE</span>
                <h4>Real Physical Cisco Labs</h4>
              </div>
              <div className={styles.colOthers}>
                <span className={styles.othersTag}>ORDINARY INSTITUTES</span>
                <h4>Software Simulators</h4>
              </div>
            </div>

            <div className={styles.comparisonBody}>
              {comparisonData.map((row, idx) => (
                <div key={idx} className={styles.comparisonRow} style={{ animationDelay: `${idx * 0.08}s` }}>
                  <div className={styles.rowFeatureName}>
                    <strong>{row.feature}</strong>
                  </div>
                  <div className={styles.rowImeditaCol}>
                    <div className={styles.statusIconGreen}>
                      <Check size={14} />
                    </div>
                    <span>{row.imedita}</span>
                  </div>
                  <div className={styles.rowOthersCol}>
                    <div className={styles.statusIconRed}>
                      <X size={14} />
                    </div>
                    <span>{row.others}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive CTA strip */}
        <div className={`${styles.bottomBar} scroll-reveal`}>
          <div className={styles.bottomContent}>
            <h4 className={styles.bottomTitle}>Ready to experience the I-Medita difference firsthand?</h4>
            <p className={styles.bottomSubtitle}>Join a free live classroom or online interactive session before making any commitment.</p>
          </div>
          <div className={styles.bottomActions}>
            <button 
              type="button" 
              onClick={() => onOpenDemo && onOpenDemo('Why Choose I-Medita Section')}
              className={styles.demoBtn}
            >
              <span>Book a Free Demo Class</span>
              <ArrowRight size={15} />
            </button>
            <Link to="/courses/ccna-training" className={styles.coursesBtn}>
              View Courses
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutWhyChoose;
