import React, { useState, useEffect, useRef } from 'react';
import { 
  Server, 
  Shield, 
  Monitor, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  MapPin,
  Cpu,
  Layers,
  ChevronRight,
  Radio,
  Zap,
  Info
} from 'lucide-react';
import styles from './AboutFacilityTour.module.css';

/**
 * INTERACTIVE DATACENTER & ACADEMY FACILITY SHOWCASE WITH RICH ANIMATIONS
 * - Interactive Pulsing Hotspots on Hardware Racks with popover specs
 * - Smooth Auto-Play Progress Bar with hover pause
 * - Hardware-accelerated image fade/scale transitions on tab change
 * - Live server rack traffic blinkers (Tx/Rx, 100G, STP status)
 * - Staggered technical specs & hands-on checklist reveals
 */
export function AboutFacilityTour({ onOpenDemo }) {
  const [activeZone, setActiveZone] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const zones = [
    {
      id: 'racks',
      num: '01',
      title: '42U Physical Cisco Datacenter Racks',
      subtitle: 'Spine-Leaf Nexus & Enterprise Edge Routing',
      icon: Server,
      tag: 'ZONE 01 · DATACENTER HARDWARE CORE',
      status: 'Active Live Racks · Baner, Pune',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      description: 'Zero simulators. Engineering students cable, power, and configure live 42U cold-rolled server racks featuring Cisco Nexus 9300 100G spine-leaf switches, ISR 4451-X edge routers, and Cat6A/LC single-mode fiber patch bays.',
      specs: [
        { label: 'Switching Fabric', value: 'Cisco Nexus 9300 & Catalyst 9300' },
        { label: 'Edge Routing', value: 'Cisco ISR 4451-X with SD-WAN' },
        { label: 'Cabling Infrastructure', value: 'Cat6A Copper + LC Optical Fiber' },
        { label: 'Power Redundancy', value: 'Dual A+B Feed 16A Industrial PDUs' }
      ],
      skills: [
        'Physical cable patching, transceiver handling & link diagnostics',
        'Cisco NX-OS & IOS-XE command-line configuration from scratch',
        'Enterprise OSPF, BGP multi-homing & Cisco SD-WAN orchestration'
      ],
      hotspots: [
        { id: 'h1', x: 28, y: 32, title: 'Cisco Nexus 9300 Spine', desc: '100G wire-speed spine-leaf switching fabric' },
        { id: 'h2', x: 74, y: 55, title: 'Edge Routing & Firewalls', desc: 'Palo Alto PA-3220 & Cisco ISR 4451-X SD-WAN' },
        { id: 'h3', x: 48, y: 82, title: 'Fiber Patch Array', desc: 'Single-mode LC optical transceivers & Cat6A bays' }
      ]
    },
    {
      id: 'cybersecurity',
      num: '02',
      title: 'Next-Gen Cybersecurity SOC & Firewalls',
      subtitle: 'Multi-Vendor Perimeter Defense Lab',
      icon: Shield,
      tag: 'ZONE 02 · CYBERSECURITY OPERATIONS',
      status: 'High-Availability Threat Cluster',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_64.jpg',
      description: 'Dedicated enterprise security wing equipped with active-passive clusters of Palo Alto PA-3220 next-generation firewalls, Check Point Quantum gateways, and Fortinet FortiGate appliances for live threat inspection.',
      specs: [
        { label: 'Firewall Appliances', value: 'Palo Alto PA-3220 & Check Point' },
        { label: 'Inspection Mode', value: 'Layer 7 App-ID & User-ID Policies' },
        { label: 'Zero-Day Sandboxing', value: 'Palo Alto WildFire Cloud Analysis' },
        { label: 'HA Configuration', value: 'Active/Passive Stateful Sync Links' }
      ],
      skills: [
        'Configuring active-passive stateful firewall failover clusters',
        'Creating Layer 7 App-ID, SSL decryption & URL filtering rules',
        'Analyzing zero-day malware attacks and intrusion prevention logs'
      ],
      hotspots: [
        { id: 'h4', x: 38, y: 35, title: 'Palo Alto PA-3220 HA', desc: 'Active/Passive stateful cluster with WildFire' },
        { id: 'h5', x: 65, y: 65, title: 'FortiGate Security Fabric', desc: 'Hardware-accelerated deep packet inspection' }
      ]
    },
    {
      id: 'classrooms',
      num: '03',
      title: 'CCIE Mentorship Amphitheaters',
      subtitle: 'Interactive Smart Classrooms & Theaters',
      icon: Monitor,
      tag: 'ZONE 03 · INTERACTIVE LEARNING SPACES',
      status: 'Acoustically Balanced Lecture Hall',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_66.jpg',
      description: 'Spacious, acoustically engineered training amphitheaters featuring dual 4K interactive projection screens. Every student seat is wired with direct serial console feeds connected to live datacenter hardware racks.',
      specs: [
        { label: 'Display Technology', value: 'Dual 4K Interactive Topology Projection' },
        { label: 'Console Connectivity', value: 'Direct RS-232 & USB Console Links' },
        { label: 'Seating Design', value: 'Ergonomic Acoustic Tiered Desks' },
        { label: 'Mentorship Mode', value: 'Interactive Q&A with CCIE Architects' }
      ],
      skills: [
        'Real-time network topology design and architectural whiteboard reviews',
        'Live group troubleshooting of simulated enterprise outages',
        'Interactive question-and-answer sessions with Dual and Triple CCIE mentors'
      ],
      hotspots: [
        { id: 'h6', x: 50, y: 38, title: '4K Projection Canvas', desc: 'Live architectural topologies & packet traces' },
        { id: 'h7', x: 30, y: 75, title: 'Student Console Desks', desc: 'Direct wired hardware rack terminal feeds' }
      ]
    },
    {
      id: 'console-pods',
      num: '04',
      title: '24×7 Practical Console Pods',
      subtitle: 'Unlimited Hardware Practice Any Time',
      icon: Clock,
      tag: 'ZONE 04 · 24×7 LAB ACCESS',
      status: 'Online 24 Hours / 7 Days a Week',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_65.jpg',
      description: 'Learning does not stop when lecture hours end. I-Medita provides round-the-clock physical access to the Baner academy lab, backed by dedicated low-latency remote hardware pods accessible from anywhere.',
      specs: [
        { label: 'Physical Access', value: '24×7 Open Lab in Baner, Pune' },
        { label: 'Remote Connectivity', value: 'Dedicated Low-Latency Hardware Pods' },
        { label: 'Lab Support', value: 'Technical Lab Assistants on Duty' },
        { label: 'Topology Slotting', value: 'Flexible Multi-Hour Practice Slots' }
      ],
      skills: [
        'Configuring complex multi-protocol routing topologies at your own pace',
        'Stress-testing failover and convergence times without time restrictions',
        'Mastering hands-on CCNA, CCNP, and CCIE lab exam scenarios'
      ],
      hotspots: [
        { id: 'h8', x: 45, y: 50, title: '24×7 Hardware Console', desc: 'Direct serial terminal connection to physical routers' }
      ]
    }
  ];

  // Optional subtle auto-advance every 8 seconds when not paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveZone((prev) => (prev + 1) % zones.length);
      setActiveHotspot(null);
    }, 9000);
    return () => clearInterval(interval);
  }, [isPaused, zones.length]);

  const current = zones[activeZone];

  return (
    <section 
      className={styles.tourSection} 
      id="facility-tour" 
      aria-label="Inside Maharashtra's Premier Cisco Datacenter Lab"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.container}>
        
        {/* Section Header with Scroll Reveal */}
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <span className={styles.eyebrowPulse} />
            <Sparkles size={13} />
            <span>INTERACTIVE ACADEMY TOUR · BANER, PUNE</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Inside Maharashtra’s Premier <br />
            <span className={styles.gradientAccent}>Cisco Datacenter Lab.</span>
          </h2>

          <p className={styles.sectionDescription}>
            Explore the four dedicated wings of our Baner, Pune academy. 
            From 42U physical server racks to next-gen security firewalls, see the real enterprise 
            hardware where your skills are forged.
          </p>
        </div>

        {/* Zone Selector Tabs (Pill Navigation with Progress Animation) */}
        <div className={styles.zoneTabsRow}>
          {zones.map((zone, idx) => {
            const Icon = zone.icon;
            const isActive = activeZone === idx;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => {
                  setActiveZone(idx);
                  setActiveHotspot(null);
                }}
                className={`${styles.zoneTabBtn} ${isActive ? styles.zoneTabBtnActive : ''}`}
                title={`View ${zone.title}`}
              >
                <Icon size={16} className={styles.tabIcon} />
                <span className={styles.tabTitle}>{zone.title}</span>
                {isActive && (
                  <span 
                    className={`${styles.tabProgressBar} ${isPaused ? styles.tabProgressPaused : ''}`} 
                    aria-hidden="true" 
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Zone Display Card */}
        <div className={`${styles.zoneDisplayCard} scroll-reveal`}>
          <div className={styles.zoneGrid}>
            
            {/* Left: Real High-Resolution Facility Photograph with Interactive Hotspots */}
            <div className={styles.visualCol} key={activeZone}>
              <div className={styles.imageWrapper}>
                <img 
                  src={current.image} 
                  alt={current.title} 
                  className={styles.facilityImg} 
                  loading="eager"
                />
                <div className={styles.imgVignette} />

                {/* Interactive Pulsing Hotspots */}
                {current.hotspots && current.hotspots.map((h) => {
                  const isHotspotActive = activeHotspot === h.id;
                  return (
                    <div 
                      key={h.id} 
                      className={styles.hotspotContainer}
                      style={{ top: `${h.y}%`, left: `${h.x}%` }}
                      onMouseEnter={() => setActiveHotspot(h.id)}
                      onMouseLeave={() => setActiveHotspot(null)}
                    >
                      <button 
                        type="button"
                        className={`${styles.hotspotTrigger} ${isHotspotActive ? styles.hotspotTriggerActive : ''}`}
                        aria-label={h.title}
                      >
                        <span className={styles.hotspotPing} />
                        <span className={styles.hotspotCore} />
                      </button>

                      {isHotspotActive && (
                        <div className={styles.hotspotTooltip}>
                          <strong>{h.title}</strong>
                          <span>{h.desc}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {/* Live Server Traffic Telemetry Badge */}
                <div className={styles.statusBadge}>
                  <div className={styles.serverLeds}>
                    <span className={styles.ledGreen} title="Port Traffic: Active" />
                    <span className={styles.ledBlue} title="Backbone: 100G Sync" />
                    <span className={styles.ledOrange} title="HA Status: Normal" />
                  </div>
                  <span>{current.status}</span>
                </div>

                {/* Location Pill */}
                <div className={styles.locationPill}>
                  <MapPin size={13} className={styles.pinIcon} />
                  <span>I-Medita Academy · 3rd Floor, Baner Road, Pune</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Specifications & Skills */}
            <div className={styles.detailsCol}>
              
              <div className={styles.zoneEyebrow}>
                <span>{current.tag}</span>
              </div>

              <h3 className={styles.zoneHeading}>{current.title}</h3>
              <p className={styles.zoneSubheadline}>{current.subtitle}</p>

              <p className={styles.zoneDesc}>{current.description}</p>

              {/* Hardware Specifications 2x2 Grid with Staggered Entrance */}
              <div className={styles.specsGrid} key={`specs-${activeZone}`}>
                {current.specs.map((spec, i) => (
                  <div key={i} className={styles.specBox} style={{ animationDelay: `${i * 0.08}s` }}>
                    <span className={styles.specLabel}>{spec.label}</span>
                    <strong className={styles.specValue}>{spec.value}</strong>
                  </div>
                ))}
              </div>

              {/* What Students Practice Here */}
              <div className={styles.skillsSection}>
                <span className={styles.skillsHeader}>Hands-On Practice in This Zone:</span>
                <ul className={styles.skillsList}>
                  {current.skills.map((skill, sIdx) => (
                    <li key={sIdx} className={styles.skillItem}>
                      <CheckCircle2 size={15} className={styles.skillCheck} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Action */}
              <div className={styles.zoneActionRow}>
                <button 
                  type="button" 
                  onClick={() => onOpenDemo && onOpenDemo(`Facility Tour: ${current.title}`)}
                  className={styles.scheduleTourBtn}
                >
                  <span>Book In-Person Campus Tour</span>
                  <ArrowRight size={15} className={styles.btnArrow} />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutFacilityTour;
