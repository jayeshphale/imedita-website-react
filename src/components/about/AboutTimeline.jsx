import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Server, 
  ShieldCheck, 
  Cpu, 
  Award, 
  Flag,
  Sparkles
} from 'lucide-react';
import styles from './AboutTimeline.module.css';

/**
 * OUR 10-YEAR EVOLUTION TIMELINE (2014 - 2024)
 * Authentic Brand Milestone Chronicle:
 * - 2014: Founding in Baner Pune & First Physical Cisco Rack
 * - 2016: 24×7 Open Lab Access Revolution
 * - 2018: Multi-Vendor Cyber Security SOC Expansion
 * - 2021: SD-WAN & NetDevOps Automation Integration
 * - 2024: A Decade of Trust & 10,000+ Alumni Milestone
 */
export function AboutTimeline() {
  const [activeStage, setActiveStage] = useState(0);

  const milestones = [
    {
      year: '2014',
      badge: 'FOUNDING GENESIS',
      title: 'Founding in Baner, Pune & First Physical Cisco Rack',
      subtitle: 'The rejection of software simulators and creation of a hands-on sanctuary',
      icon: Flag,
      description: 'Certified CCIE network architects observed the failure of theoretical computer training across India. They founded I-Medita in Baner, Pune with a strict mandate: zero packet simulators. They imported physical Cisco routers and Catalyst switches, launching our very first hands-on batch.',
      metric: 'Batch 01 · 100% Real Hardware',
      tags: ['Cisco 2900 Routers', 'Catalyst 3750 Switches', 'Baner Road Campus']
    },
    {
      year: '2016',
      badge: 'OPEN LAB REVOLUTION',
      title: 'Introduction of the 24×7 Open Laboratory Access Policy',
      subtitle: 'Eliminating artificial hourly practice quotas for students',
      icon: Server,
      description: 'Understanding that true networking muscle memory cannot be rushed or metered, I-Medita eliminated daily practice time limits. We instituted our signature 24×7 open lab policy, allowing students to configure, reboot, and troubleshoot physical racks at any hour of the day or night.',
      metric: 'Round-the-Clock Lab Access',
      tags: ['24×7 Physical Console Access', 'Remote Terminal Pods', 'Unlimited Practice']
    },
    {
      year: '2018',
      badge: 'SECURITY EXPANSION',
      title: 'Multi-Vendor Next-Gen Cyber Security SOC Launch',
      subtitle: 'Integrating enterprise firewall clusters and threat defense',
      icon: ShieldCheck,
      description: 'As cyber threats grew exponentially, I-Medita expanded beyond core routing and switching. We established a dedicated cybersecurity wing equipped with physical Palo Alto PA-3200 appliances, Check Point gateways, and Fortinet FortiGate appliances for live Layer 7 inspection practice.',
      metric: 'Multi-Vendor NGFW Lab Online',
      tags: ['Palo Alto PA-3220', 'Check Point Quantum', 'Layer 7 Threat Defense']
    },
    {
      year: '2021',
      badge: 'AUTOMATION ERA',
      title: 'Enterprise SD-WAN & NetDevOps Automation Integration',
      subtitle: 'Pioneering programmable networks, Python & Ansible',
      icon: Cpu,
      description: 'Anticipating the enterprise shift to software-defined networks, we modernized our datacenter to include Cisco SD-WAN controllers (vManage, vSmart, vBond) and integrated Python network automation, Netmiko scripts, and Ansible infrastructure-as-code into all advanced tracks.',
      metric: 'Cisco SD-WAN & Python Orchestration',
      tags: ['Cisco vManage', 'Python Netmiko', 'Ansible Network Playbooks']
    },
    {
      year: '2024',
      badge: 'A DECADE OF EXCELLENCE',
      title: 'A Decade of Trust, 5,000+ Sq. Ft. Datacenter & Global Alumni',
      subtitle: 'Celebrating 10+ continuous years of real engineering mastery',
      icon: Award,
      description: 'A decade after our founding, I-Medita stands as Maharashtra’s largest physical Cisco datacenter training academy. Operating across 5,000+ sq. ft. of laboratory space in Baner, Pune, our 10,000+ alumni now build, secure, and manage the critical backbones of top enterprise organizations worldwide.',
      metric: '10+ Years · 10,000+ Alumni Worldwide',
      tags: ['5,000+ Sq. Ft. Lab Farm', '59+ Enterprise Partners', 'Dual & Triple CCIE Faculty']
    }
  ];

  return (
    <section 
      className={styles.timelineSection} 
      id="milestones-timeline" 
      aria-label="Our 10-Year Evolution"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <Calendar size={13} />
            <span>DECADE OF GROWTH · 2014 TO PRESENT</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Ten Years of Unbroken Commitment <br />
            <span className={styles.gradientAccent}>To Real Engineering Mastery.</span>
          </h2>

          <p className={styles.sectionDescription}>
            From a single leased rack in Baner, Pune to Maharashtra's largest physical datacenter academy. 
            Explore the key milestones that established our institutional trust over the past decade.
          </p>
        </div>

        {/* Interactive Year Selector Tabs */}
        <div className={styles.yearTabsRow}>
          {milestones.map((m, idx) => (
            <button
              key={m.year}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`${styles.yearTabBtn} ${activeStage === idx ? styles.yearTabActive : ''}`}
            >
              <span className={styles.tabYear}>{m.year}</span>
              <span className={styles.tabLabel}>{m.badge}</span>
            </button>
          ))}
        </div>

        {/* Active Milestone Card */}
        <div className={`${styles.milestoneDisplayCard} scroll-reveal`}>
          {(() => {
            const current = milestones[activeStage];
            const Icon = current.icon;
            return (
              <div className={styles.milestoneContentGrid} key={current.year}>
                
                {/* Left Year Banner */}
                <div className={styles.yearCol}>
                  <div className={styles.hugeYearDisplay}>{current.year}</div>
                  <div className={styles.stageIndicator}>
                    <Icon size={20} className={styles.stageIcon} />
                    <span>MILESTONE {String(activeStage + 1).padStart(2, '0')} OF 05</span>
                  </div>
                  <div className={styles.metricCallout}>
                    <Sparkles size={14} color="#0066ff" />
                    <strong>{current.metric}</strong>
                  </div>
                </div>

                {/* Right Narrative */}
                <div className={styles.narrativeCol}>
                  <div className={styles.badgeRow}>
                    <span className={styles.yearBadge}>{current.badge}</span>
                    <span className={styles.puneHeritageTag}>Baner, Pune Campus</span>
                  </div>

                  <h3 className={styles.milestoneHeading}>{current.title}</h3>
                  <p className={styles.milestoneSubtitle}>{current.subtitle}</p>

                  <p className={styles.milestoneDesc}>{current.description}</p>

                  {/* Technology Tags */}
                  <div className={styles.tagsRow}>
                    {current.tags.map((tag, tIdx) => (
                      <span key={tIdx} className={styles.techTag}>
                        <CheckCircle2 size={12} className={styles.tagCheck} />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Navigation dots */}
                  <div className={styles.timelineNavControls}>
                    <div className={styles.dotsRow}>
                      {milestones.map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setActiveStage(dotIdx)}
                          className={`${styles.dotBtn} ${activeStage === dotIdx ? styles.dotActive : ''}`}
                          aria-label={`Jump to ${milestones[dotIdx].year}`}
                        />
                      ))}
                    </div>

                    <div className={styles.prevNextBtns}>
                      <button
                        type="button"
                        disabled={activeStage === 0}
                        onClick={() => setActiveStage(p => Math.max(0, p - 1))}
                        className={styles.prevNextBtn}
                      >
                        Previous Milestone
                      </button>
                      <button
                        type="button"
                        disabled={activeStage === milestones.length - 1}
                        onClick={() => setActiveStage(p => Math.min(milestones.length - 1, p + 1))}
                        className={`${styles.prevNextBtn} ${styles.btnNext}`}
                      >
                        Next Milestone
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            );
          })()}
        </div>

      </div>
    </section>
  );
}

export default AboutTimeline;

