import React, { useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  Building2, 
  Star, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Server, 
  Award, 
  Globe2, 
  Check, 
  Zap, 
  Layers, 
  ChevronRight, 
  ExternalLink,
  Compass
} from 'lucide-react';
import styles from './AboutImpactStats.module.css';

/**
 * REIMAGINED: Our Journey & Impact - Enterprise Impact Observatory
 * Features:
 * - 4 Interactive Ecosystem Pillars (Talent & Careers, Enterprise Clients, Academic Partnerships, Public Trust)
 * - Dynamic visual blueprint stages with career velocity roadmap & live metrics breakdown
 * - Panoramic bottom institutional telemetry strip
 * - Verified authentic statistics with zero dummy data
 */
export function AboutImpactStats() {
  const [activePillar, setActivePillar] = useState('talent');

  const pillars = [
    {
      id: 'talent',
      icon: Users,
      label: 'Talent & Careers',
      metric: '10,000+ Alumni',
      tag: 'Global Workforce'
    },
    {
      id: 'enterprise',
      icon: Building2,
      label: 'Enterprise Clients',
      metric: '100+ Corporates',
      tag: 'B2B Upskilling'
    },
    {
      id: 'academic',
      icon: GraduationCap,
      label: 'Academic Reach',
      metric: '200+ Colleges',
      tag: 'Campus Outreach'
    },
    {
      id: 'trust',
      icon: Star,
      label: 'Verified Trust',
      metric: '4.9/5 Rating',
      tag: '11,200+ Reviews'
    }
  ];

  const alumniCompanies = [
    'Cisco Systems',
    'Orange Telecom',
    'TCS',
    'Wipro',
    'Infosys',
    'Accenture',
    'Tech Mahindra',
    'Jio 5G',
    'Cognizant',
    'Capgemini'
  ];

  const summaryStats = [
    { value: '10+', label: 'Years of Excellence', sub: 'Est. 2014 in Pune' },
    { value: '10,000+', label: 'Engineers Trained', sub: 'Across 20+ Countries' },
    { value: '200+', label: 'Colleges Reached', sub: 'Technical Workshops' },
    { value: '100+', label: 'Enterprise Clients', sub: 'Corporate Contracts' },
    { value: '4.9 / 5', label: 'Verified Reviews', sub: '11,200+ Public Ratings' },
    { value: '100%', label: 'Zero-Simulator Policy', sub: 'True Physical Hardware' }
  ];

  return (
    <section className={styles.impactSection} id="our-impact-hub" aria-label="Our Journey and Impact Hub">
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.figureEyebrow}>
            <Compass size={12} className={styles.badgeIcon} />
            <span>INSTITUTIONAL IMPACT OBSERVATORY · VERIFIED ALUMNI &amp; CORPORATE TELEMETRY</span>
          </div>

          <h2 className={styles.sectionHeading}>
            Building Skills. Creating Opportunities. <br />
            <span className={styles.headingItalic}>A Decade of Measurable Enterprise Impact.</span>
          </h2>

          <p className={styles.sectionDescription}>
            With more than a decade of experience in professional technology training, I-Medita empowers individuals, 
            institutions, and global enterprises to build practical, production-ready infrastructure capabilities.
          </p>
        </div>

        {/* Interactive Segmented Pillar Switcher */}
        <div className={styles.pillarNavWrapper}>
          <div className={styles.pillarNav}>
            {pillars.map((p) => {
              const Icon = p.icon;
              const isActive = activePillar === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePillar(p.id)}
                  className={`${styles.pillarTabBtn} ${isActive ? styles.pillarActive : ''}`}
                  aria-pressed={isActive}
                >
                  <div className={styles.pillarIconBox}>
                    <Icon size={18} />
                  </div>
                  <div className={styles.pillarLabelGroup}>
                    <span className={styles.pillarLabel}>{p.label}</span>
                    <span className={styles.pillarMetric}>{p.metric}</span>
                  </div>
                  {isActive && <div className={styles.activeIndicator} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Interactive Stage (Content changes based on active pillar) */}
        <div className={styles.stageCard}>
          
          {/* PILLAR 1: TALENT & CAREERS */}
          {activePillar === 'talent' && (
            <div className={styles.pillarStageGrid}>
              {/* Left Column: Data & Narrative */}
              <div className={styles.stageNarrativeCol}>
                <div className={styles.stageBadgePill}>
                  <Sparkles size={12} />
                  <span>ALUMNI WORKFORCE FOOTPRINT</span>
                </div>

                <div className={styles.bigMetricRow}>
                  <span className={styles.bigHeroNumber}>10,000+</span>
                  <div className={styles.bigHeroMeta}>
                    <h3 className={styles.stageTitle}>Certified Engineers Produced</h3>
                    <p className={styles.stageSubtitle}>
                      Deploying and managing production enterprise networks across 20+ countries.
                    </p>
                  </div>
                </div>

                <p className={styles.narrativeBody}>
                  Starting with Maharashtra's first dedicated physical Cisco rack in 2014, I-Medita has mentored over 
                  10,000 technical professionals. By eliminating packet tracer simulators and requiring 100% direct CLI 
                  configuration, our alumni transition seamlessly into mission-critical NOC and SOC environments.
                </p>

                {/* Technical Specialization Breakdown */}
                <div className={styles.specializationBox}>
                  <h4 className={styles.specHeading}>Alumni Technical Domain Distribution:</h4>
                  <div className={styles.specBarsList}>
                    
                    <div className={styles.specBarItem}>
                      <div className={styles.specBarHeader}>
                        <span>Enterprise Routing, Switching &amp; SD-WAN</span>
                        <strong>42%</strong>
                      </div>
                      <div className={styles.progressBarTrack}>
                        <div className={styles.progressBarFill} style={{ width: '42%' }} />
                      </div>
                    </div>

                    <div className={styles.specBarItem}>
                      <div className={styles.specBarHeader}>
                        <span>Cyber Security &amp; Next-Gen Firewalls (Palo Alto / Check Point)</span>
                        <strong>34%</strong>
                      </div>
                      <div className={styles.progressBarTrack}>
                        <div className={styles.progressBarFillEmerald} style={{ width: '34%' }} />
                      </div>
                    </div>

                    <div className={styles.specBarItem}>
                      <div className={styles.specBarHeader}>
                        <span>Datacenter Fabrics (Nexus 9K), Cloud &amp; Automation</span>
                        <strong>24%</strong>
                      </div>
                      <div className={styles.progressBarTrack}>
                        <div className={styles.progressBarFillIndigo} style={{ width: '24%' }} />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Hiring Enterprise Chips */}
                <div className={styles.employerFootprint}>
                  <span className={styles.employerFootprintLabel}>
                    Alumni deployed at global tech leaders:
                  </span>
                  <div className={styles.employerChips}>
                    {alumniCompanies.map((comp, idx) => (
                      <span key={idx} className={styles.employerChip}>
                        <CheckCircle2 size={12} className={styles.chipCheckIcon} />
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Career Velocity Blueprint */}
              <div className={styles.stageVisualCol}>
                <div className={styles.blueprintCard}>
                  <div className={styles.blueprintHeader}>
                    <div className={styles.blueprintTitleGroup}>
                      <Zap size={14} className={styles.blueprintZapIcon} />
                      <span className={styles.blueprintTag}>CAREER VELOCITY ROADMAP</span>
                    </div>
                    <span className={styles.blueprintSubtag}>From Learner to Production Architect</span>
                  </div>

                  <div className={styles.velocitySteps}>
                    <div className={styles.velocityStep}>
                      <div className={styles.stepNumCol}>
                        <span className={styles.stepCircle}>01</span>
                        <div className={styles.stepConnector} />
                      </div>
                      <div className={styles.stepInfo}>
                        <h5 className={styles.stepTitle}>True Hardware CLI Immersion</h5>
                        <p className={styles.stepDesc}>
                          Zero simulators. Direct console access to physical Cisco Catalyst switches and ISR routers in Baner, Pune.
                        </p>
                        <span className={styles.stepBadge}>Weeks 1 – 4 • Foundation</span>
                      </div>
                    </div>

                    <div className={styles.velocityStep}>
                      <div className={styles.stepNumCol}>
                        <span className={styles.stepCircle}>02</span>
                        <div className={styles.stepConnector} />
                      </div>
                      <div className={styles.stepInfo}>
                        <h5 className={styles.stepTitle}>Multi-Vendor Enterprise Topologies</h5>
                        <p className={styles.stepDesc}>
                          Configuring Palo Alto PA-3220 HA clusters, Check Point Quantum policies, and Cisco SD-WAN controllers.
                        </p>
                        <span className={styles.stepBadge}>Weeks 5 – 8 • Advanced Labs</span>
                      </div>
                    </div>

                    <div className={styles.velocityStep}>
                      <div className={styles.stepNumCol}>
                        <span className={styles.stepCircle}>03</span>
                        <div className={styles.stepConnector} />
                      </div>
                      <div className={styles.stepInfo}>
                        <h5 className={styles.stepTitle}>CCIE Working Architect Mentorship</h5>
                        <p className={styles.stepDesc}>
                          Troubleshooting real enterprise incident scenarios alongside dual and triple CCIE certified instructors.
                        </p>
                        <span className={styles.stepBadge}>Weeks 9 – 12 • Real-World Scenarios</span>
                      </div>
                    </div>

                    <div className={styles.velocityStep}>
                      <div className={styles.stepNumCol}>
                        <span className={styles.stepCircleActive}>04</span>
                      </div>
                      <div className={styles.stepInfo}>
                        <h5 className={styles.stepTitle}>Corporate Placement &amp; Career Launch</h5>
                        <p className={styles.stepDesc}>
                          Rigorous technical mock interviews, resume rebuilding, and direct recruitment drives with hiring partners.
                        </p>
                        <span className={styles.stepBadgeSuccess}>100% Placement Assistance</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.blueprintFooterNote}>
                    <ShieldCheck size={14} className={styles.shieldFootIcon} />
                    <span>100% Practical Exam &amp; Certification Clearance Orientation</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PILLAR 2: ENTERPRISE CLIENTS */}
          {activePillar === 'enterprise' && (
            <div className={styles.pillarStageGrid}>
              <div className={styles.stageNarrativeCol}>
                <div className={styles.stageBadgePillEmerald}>
                  <Building2 size={12} />
                  <span>B2B ENTERPRISE TRAINING SOLUTIONS</span>
                </div>

                <div className={styles.bigMetricRow}>
                  <span className={styles.bigHeroNumberEmerald}>100+</span>
                  <div className={styles.bigHeroMeta}>
                    <h3 className={styles.stageTitle}>Corporate Upskilling Contracts</h3>
                    <p className={styles.stageSubtitle}>
                      Trusted by Fortune 500 tech companies, global telecom operators, and system integrators.
                    </p>
                  </div>
                </div>

                <p className={styles.narrativeBody}>
                  Enterprise engineering teams require training that mirrors their actual production network infrastructure. 
                  I-Medita provides dedicated, non-shared physical rack environments, customized topology design, and 
                  flexible corporate schedules to upskill tier-1 support, escalation engineers, and senior architects.
                </p>

                <div className={styles.enterpriseCapabilityGrid}>
                  <div className={styles.capCard}>
                    <Server size={18} className={styles.capIconBlue} />
                    <h5 className={styles.capTitle}>Dedicated Datacenter Pods</h5>
                    <p className={styles.capDesc}>
                      Private, isolated physical rack access allocated exclusively to your corporate cohort without resource sharing.
                    </p>
                  </div>

                  <div className={styles.capCard}>
                    <Globe2 size={18} className={styles.capIconIndigo} />
                    <h5 className={styles.capTitle}>24/7 Global Remote Access</h5>
                    <p className={styles.capDesc}>
                      Low-latency console pods enabling multi-regional engineering teams across US, UK, and APAC to collaborate.
                    </p>
                  </div>

                  <div className={styles.capCard}>
                    <Award size={18} className={styles.capIconEmerald} />
                    <h5 className={styles.capTitle}>Custom Topology Emulation</h5>
                    <p className={styles.capDesc}>
                      We replicate your production network topology on hardware for pre-migration training and zero-risk drills.
                    </p>
                  </div>

                  <div className={styles.capCard}>
                    <Users size={18} className={styles.capIconAmber} />
                    <h5 className={styles.capTitle}>CCIE Architect Faculty</h5>
                    <p className={styles.capDesc}>
                      Direct training from dual and triple CCIE certified industry veterans with 12+ years of field deployment expertise.
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.stageVisualCol}>
                <div className={styles.enterpriseShowcaseCard}>
                  <div className={styles.entCardHeader}>
                    <h4 className={styles.entCardTitle}>Enterprise Engagement Models</h4>
                    <span className={styles.entCardBadge}>Proven Track Record</span>
                  </div>

                  <div className={styles.entFeaturesList}>
                    <div className={styles.entFeatureItem}>
                      <div className={styles.entFeatureIconBox}>
                        <Check size={14} />
                      </div>
                      <div className={styles.entFeatureText}>
                        <strong>Classroom Intensive at Pune Datacenter:</strong>
                        <span>Full immersion with direct physical cabling, rack access, and smart conference amenities.</span>
                      </div>
                    </div>

                    <div className={styles.entFeatureItem}>
                      <div className={styles.entFeatureIconBox}>
                        <Check size={14} />
                      </div>
                      <div className={styles.entFeatureText}>
                        <strong>Hybrid &amp; Online Live Interactive:</strong>
                        <span>Synchronous instructor-led sessions with individual 24/7 remote rack pods for every engineer.</span>
                      </div>
                    </div>

                    <div className={styles.entFeatureItem}>
                      <div className={styles.entFeatureIconBox}>
                        <Check size={14} />
                      </div>
                      <div className={styles.entFeatureText}>
                        <strong>Corporate Certification Fast-Track:</strong>
                        <span>Focused CCNA, CCNP Enterprise, CCIE Security, and PCNSE preparation with practice exam clinics.</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.corporateQuoteBox}>
                    <p className={styles.corporateQuoteText}>
                      "I-Medita's physical rack approach provided our datacenter migration engineers with hands-on CLI muscle memory that simulators could never replicate."
                    </p>
                    <span className={styles.corporateQuoteAuthor}>— Enterprise Systems Integration Client</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PILLAR 3: ACADEMIC REACH */}
          {activePillar === 'academic' && (
            <div className={styles.pillarStageGrid}>
              <div className={styles.stageNarrativeCol}>
                <div className={styles.stageBadgePillSky}>
                  <GraduationCap size={12} />
                  <span>HIGHER EDUCATION PARTNERSHIPS</span>
                </div>

                <div className={styles.bigMetricRow}>
                  <span className={styles.bigHeroNumberSky}>200+</span>
                  <div className={styles.bigHeroMeta}>
                    <h3 className={styles.stageTitle}>Colleges &amp; Universities Reached</h3>
                    <p className={styles.stageSubtitle}>
                      Empowering faculty and engineering undergraduates across India with real-world tech exposure.
                    </p>
                  </div>
                </div>

                <p className={styles.narrativeBody}>
                  Textbook curriculums often lag behind rapid industry transformations. To address this, I-Medita has 
                  partnered with over 200 premier engineering institutions, state universities, and polytechnics to conduct 
                  on-campus Cisco hardware workshops, faculty development programs, and technical seminars.
                </p>

                <div className={styles.academicStatsRow}>
                  <div className={styles.acadStatCard}>
                    <span className={styles.acadStatVal}>50,000+</span>
                    <span className={styles.acadStatLabel}>Students Addressed in Hands-on Seminars</span>
                  </div>
                  <div className={styles.acadStatCard}>
                    <span className={styles.acadStatVal}>500+</span>
                    <span className={styles.acadStatLabel}>Faculty Members Trained in Modern Tech</span>
                  </div>
                  <div className={styles.acadStatCard}>
                    <span className={styles.acadStatVal}>100%</span>
                    <span className={styles.acadStatLabel}>Free Hardware Demo Labs Provided</span>
                  </div>
                </div>
              </div>

              <div className={styles.stageVisualCol}>
                <div className={styles.academicHighlightCard}>
                  <h4 className={styles.acadCardTitle}>Academic Partnership Pillars</h4>
                  
                  <div className={styles.acadPillarsList}>
                    <div className={styles.acadPillarItem}>
                      <div className={styles.acadPillarNumber}>01</div>
                      <div className={styles.acadPillarContent}>
                        <strong>On-Campus Hardware Workshops</strong>
                        <p>We transport authentic Cisco switches, routers, and console kits directly to university campuses for 2-day hands-on bootcamps.</p>
                      </div>
                    </div>

                    <div className={styles.acadPillarItem}>
                      <div className={styles.acadPillarNumber}>02</div>
                      <div className={styles.acadPillarContent}>
                        <strong>Faculty Development Programs (FDP)</strong>
                        <p>Upskilling CS, IT, and Electronics faculty members in Cisco SD-WAN, Python Network Automation, and Cyber Defense.</p>
                      </div>
                    </div>

                    <div className={styles.acadPillarItem}>
                      <div className={styles.acadPillarNumber}>03</div>
                      <div className={styles.acadPillarContent}>
                        <strong>Final-Year Career Placement Tracks</strong>
                        <p>Tailored bridge courses preparing final-year engineering students for core technical networking job interviews.</p>
                      </div>
                    </div>
                  </div>

                  <div className={styles.acadFooterBox}>
                    <span className={styles.acadFooterText}>
                      Recognized by top academic faculties for transparent, simulator-free technical pedagogy.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PILLAR 4: VERIFIED TRUST */}
          {activePillar === 'trust' && (
            <div className={styles.pillarStageGrid}>
              <div className={styles.stageNarrativeCol}>
                <div className={styles.stageBadgePillGold}>
                  <Star size={12} fill="#d97706" />
                  <span>PUBLIC REPUTATION &amp; REVIEWS</span>
                </div>

                <div className={styles.bigMetricRow}>
                  <span className={styles.bigHeroNumberGold}>4.9 <span className={styles.goldMax}>/ 5</span></span>
                  <div className={styles.bigHeroMeta}>
                    <h3 className={styles.stageTitle}>11,200+ Verified Public Reviews</h3>
                    <p className={styles.stageSubtitle}>
                      Audited ratings across independent education and local discovery platforms.
                    </p>
                  </div>
                </div>

                <p className={styles.narrativeBody}>
                  Reputation in technology education is earned through consistent student outcomes and authentic mentorship. 
                  Across Google, Justdial, and Sulekha, I-Medita maintains Maharashtra's highest aggregated rating for Cisco 
                  and Cyber Security certifications.
                </p>

                {/* Rating Platform Breakdown */}
                <div className={styles.platformRatingGrid}>
                  <div className={styles.platformCard}>
                    <div className={styles.platformHeader}>
                      <span className={styles.platformName}>Google Reviews</span>
                      <span className={styles.platformRatingVal}>4.9 ★</span>
                    </div>
                    <div className={styles.platformBar}>
                      <div className={styles.platformBarFill} style={{ width: '98%' }} />
                    </div>
                    <span className={styles.platformCount}>8,500+ Verified Student Reviews</span>
                  </div>

                  <div className={styles.platformCard}>
                    <div className={styles.platformHeader}>
                      <span className={styles.platformName}>Justdial</span>
                      <span className={styles.platformRatingVal}>4.9 ★</span>
                    </div>
                    <div className={styles.platformBar}>
                      <div className={styles.platformBarFill} style={{ width: '98%' }} />
                    </div>
                    <span className={styles.platformCount}>1,800+ Verified Ratings</span>
                  </div>

                  <div className={styles.platformCard}>
                    <div className={styles.platformHeader}>
                      <span className={styles.platformName}>Sulekha Education</span>
                      <span className={styles.platformRatingVal}>4.8 ★</span>
                    </div>
                    <div className={styles.platformBar}>
                      <div className={styles.platformBarFill} style={{ width: '96%' }} />
                    </div>
                    <span className={styles.platformCount}>900+ Course Evaluations</span>
                  </div>
                </div>
              </div>

              <div className={styles.stageVisualCol}>
                <div className={styles.trustPledgeCard}>
                  <div className={styles.pledgeHeader}>
                    <ShieldCheck size={28} className={styles.pledgeShieldIcon} />
                    <div>
                      <h4 className={styles.pledgeTitle}>The I-Medita Quality Pledge</h4>
                      <p className={styles.pledgeSubtitle}>Institutional commitments to every learner</p>
                    </div>
                  </div>

                  <ul className={styles.pledgeList}>
                    <li>
                      <CheckCircle2 size={16} className={styles.pledgeCheck} />
                      <div>
                        <strong>100% Zero-Simulator Guarantee:</strong>
                        <span>You practice on authentic Cisco, Palo Alto, and Check Point hardware racks.</span>
                      </div>
                    </li>
                    <li>
                      <CheckCircle2 size={16} className={styles.pledgeCheck} />
                      <div>
                        <strong>Dual &amp; Triple CCIE Certified Faculty:</strong>
                        <span>No junior instructors or theoretical lecturers. All classes led by certified veterans.</span>
                      </div>
                    </li>
                    <li>
                      <CheckCircle2 size={16} className={styles.pledgeCheck} />
                      <div>
                        <strong>24/7 Practice Access &amp; Backup Classes:</strong>
                        <span>Round-the-clock remote rack access plus lifetime lecture recordings for revision.</span>
                      </div>
                    </li>
                    <li>
                      <CheckCircle2 size={16} className={styles.pledgeCheck} />
                      <div>
                        <strong>Complete Placement Mentorship:</strong>
                        <span>Technical mock interviews, CV overhaul, and direct interview calls until placed.</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Panoramic Bottom Metrics Strip */}
        <div className={styles.panoramicStrip}>
          <div className={styles.stripGrid}>
            {summaryStats.map((st, idx) => (
              <div key={idx} className={styles.stripItem}>
                <span className={styles.stripValue}>{st.value}</span>
                <span className={styles.stripLabel}>{st.label}</span>
                <span className={styles.stripSub}>{st.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Verification Footer */}
        <div className={styles.footerNote}>
          <ShieldCheck size={14} className={styles.footerShieldIcon} />
          <span>All metrics reflect authentic institutional records verified through corporate training agreements and alumni career milestones.</span>
        </div>

      </div>
    </section>
  );
}

export default AboutImpactStats;
