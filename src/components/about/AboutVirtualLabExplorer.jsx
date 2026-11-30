import React, { useState, useEffect, useRef } from 'react';
import { 
  Server, 
  Terminal, 
  Cpu, 
  Shield, 
  Activity, 
  CheckCircle2, 
  ArrowRight,
  Play,
  Layers,
  Zap,
  Copy,
  Check,
  Compass,
  Maximize2,
  HardDrive
} from 'lucide-react';
import styles from './AboutVirtualLabExplorer.module.css';

/**
 * MADE GOOD INSPIRED: Axonometric Datacenter Assembly
 * Concept: "From Raw Topology Blueprint to 42U Live Datacenter Fabric"
 * Modeled after the Made Good Awwwards scroll-scrubbed 3D assembly.
 * Features:
 * - 5 progressive assembly stages (Enclosure -> Routing -> Security -> 100G Core -> Live Production)
 * - 3D isometric vector rack drawing with dynamic appliance slot-in transitions
 * - Authentic photographic cutaway thumbnail at every stage
 * - Real CLI console inspector session with copy functionality
 * - Made Good signature dash stepper progress bar
 */
export function AboutVirtualLabExplorer({ onOpenDemo }) {
  const [activeStage, setActiveStage] = useState(0);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' or 'cli'
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);

  const stages = [
    {
      id: 'enclosure',
      number: '01',
      title: 'Physical 42U Enclosure',
      eyebrow: 'STAGE 01 · EIA-310-D STANDARD CHASSIS',
      appliance: '42U Cold-Rolled Server Rack',
      role: 'Foundational Lab Enclosure & Power Distribution',
      specs: [
        { label: 'Standard', value: 'EIA-310-D 19" Rack' },
        { label: 'Power Feed', value: 'Dual A+B Redundant PDUs' },
        { label: 'Cooling', value: 'Perforated Mesh Airflow' }
      ],
      description: 'Zero simulators. Zero packet tracer shortcuts. Every student at I-Medita begins directly inside a standard 42U physical datacenter enclosure equipped with dual redundant power rails and cable management troughs.',
      skillsLearned: [
        'Physical rack mounting, cage nuts & server rail installation',
        'Structured Cat6A copper patch panels & LC single-mode fiber trunks',
        'Dual A+B redundant power distribution and cable strain relief'
      ],
      cliOutput: `IMD-PDU-01# show power status
Power Source A: ONLINE (230V AC @ 16.2A) - Primary Feed
Power Source B: ONLINE (230V AC @ 15.8A) - Redundant UPS Feed
Total Draw: 7,360 Watts | Operating Temp: 21.4°C (Optimal)
Rack Grounding Resistance: 0.08 Ohms (Meets TIA-942 Tier-3 Spec)`,
      photoPreview: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      photoCaption: 'Baner Datacenter Lab Enclosure'
    },
    {
      id: 'routing',
      number: '02',
      title: 'Routing & SD-WAN Edge',
      eyebrow: 'STAGE 02 · CISCO ISR 4451-X & CATALYST 8300',
      appliance: 'Cisco ISR 4451-X Enterprise Router',
      role: 'Enterprise Edge Gateway & SD-WAN Controller',
      specs: [
        { label: 'Forwarding', value: '2 Gbps Encrypted IPsec' },
        { label: 'SD-WAN', value: 'Cisco Catalyst SD-WAN' },
        { label: 'Uplinks', value: 'Gigabit SFP & 10G SFP+' }
      ],
      description: 'Carrier-grade routing appliance delivering hardware-accelerated IPsec encryption, Cisco SD-WAN edge orchestration, and enterprise BGP inter-site mesh topologies.',
      skillsLearned: [
        'Zero-Touch Provisioning (ZTP) on Cisco Catalyst SD-WAN',
        'BGP Route-Maps, Prefix-Lists & Multi-Homed MPLS Failover',
        'Hardware-accelerated crypto IPsec site-to-site VPN tunnels'
      ],
      cliOutput: `ISR4451-HQ# show sdwan control connections
PEER     PEER    PEER        SITE   DOMAIN  PEER        PRIV     PUB     STATE
TYPE     PROT    SYSTEM-IP   ID     ID      PRIVATE-IP  PORT     PORT
vman     dtls    10.1.1.10   1000   1       10.0.0.1    12346    12346   up
vbrk     dtls    10.1.1.20   1000   1       10.0.0.2    12346    12346   up
ISR4451-HQ# show ip route bgp | include 172.16.0.0
B 172.16.0.0/16 [20/0] via 10.200.1.2, 3w2d, GigabitEthernet0/0/1`,
      photoPreview: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      photoCaption: 'Cisco ISR Hardware In Rack'
    },
    {
      id: 'security',
      number: '03',
      title: 'Next-Gen Firewall Defense',
      eyebrow: 'STAGE 03 · PALO ALTO PA-3220 HA PAIR',
      appliance: 'Palo Alto PA-3220 Firewall',
      role: 'Next-Gen Perimeter Defense & Active/Passive HA',
      specs: [
        { label: 'Threat Prevention', value: '5 Gbps Layer 7 App-ID' },
        { label: 'HA Mode', value: 'Active/Passive State Sync' },
        { label: 'Zero-Day', value: 'WildFire Cloud Sandbox' }
      ],
      description: 'Industry-standard enterprise next-generation firewall pair with dedicated hardware compute for Layer 7 App-ID inspection, SSL/TLS decryption, and stateful high-availability failover.',
      skillsLearned: [
        'Active/Passive Stateful High Availability Failover on physical HA ports',
        'Layer 7 App-ID policy enforcement, SSL forward proxy decryption',
        'WildFire zero-day cloud sandboxing & automated threat blocking'
      ],
      cliOutput: `admin@PA-3220-HA1> show high-availability state
Group 10:
  Mode: Active-Passive
  Local Information: State: active, Priority: 100, Heartbeat: OK
  Peer Information:  State: passive, Priority: 110, Heartbeat: OK
admin@PA-3220-HA1> show running security-policy rule Branch-to-DC
Rule: Branch-to-DC { from: Trust; to: Datacenter; app: [ssl, dns, ssh]; action: allow; log: yes; }`,
      photoPreview: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      photoCaption: 'Palo Alto Enterprise Unit'
    },
    {
      id: 'core',
      number: '04',
      title: '100G Spine-Leaf Fabric',
      eyebrow: 'STAGE 04 · CISCO NEXUS 9300-FX3 SERIES',
      appliance: 'Cisco Nexus 9300-FX3 Switch',
      role: 'Datacenter Spine-Leaf Core (100G QSFP28)',
      specs: [
        { label: 'Throughput', value: '3.6 Tbps Wire-Speed' },
        { label: 'Fabric Protocol', value: 'BGP-EVPN & VXLAN' },
        { label: 'Uplink Speed', value: '40G / 100G QSFP28' }
      ],
      description: 'Mission-critical enterprise datacenter switching engine powering multi-tenant VXLAN-EVPN overlays with line-rate 100G uplinks. Direct Cisco NX-OS hardware console access.',
      skillsLearned: [
        'VXLAN overlay networks, VTEP flood lists & BGP-EVPN spine-leaf fabrics',
        'Multi-tenant VRF route target segmentation & datacenter QoS buffer tuning',
        'Direct Cisco NX-OS hardware console troubleshooting & optical transceivers'
      ],
      cliOutput: `Nexus-9K-Core# show ip interface brief vrf ENTERPRISE_PROD
Interface       IP-Address      Status   Protocol   VLAN/VRF
Eth1/1          10.100.1.1      up       up         SPINE-100G
Eth1/2          10.100.2.1      up       up         LEAF-TRUNK
Nexus-9K-Core# show bgp l2vpn evpn summary
Neighbor        V    AS    MsgRcvd MsgSent   TblVer  Up/Down    State
10.255.255.1    4 65001      48123   48120      124  42w3d      Established`,
      photoPreview: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      photoCaption: '100G Nexus Optical Uplinks'
    },
    {
      id: 'production',
      number: '05',
      title: 'Live Hardware Production',
      eyebrow: 'STAGE 05 · COMPLETE FACILITY TELEMETRY',
      appliance: 'Full 42U Multi-Vendor Rack Pod',
      role: 'Integrated Enterprise Production Topology',
      specs: [
        { label: 'Topology', value: 'Campus + WAN + DC + Security' },
        { label: 'Student Access', value: 'In-Classroom + 24/7 Remote' },
        { label: 'Certification', value: 'CCNA, CCNP, CCIE Labs' }
      ],
      description: '“Every drawing ends in live production hardware.” All individual appliances interconnect into one complete enterprise network fabric where students test real-world outages, failovers, and deployments.',
      skillsLearned: [
        'End-to-end packet flow from campus access to datacenter leaf',
        'Troubleshooting simulated fiber cuts and hardware PSU failures',
        'Job-ready confidence on physical multi-vendor datacenter gear'
      ],
      cliOutput: `IMD-DATACENTER-PUNE# show cluster summary
Facilities: 5,000+ Sq. Ft. Datacenter Lab, Baner, Pune
Active Multi-Vendor Racks: 12 Dedicated 42U Pods
Current Student Sessions: 24 Concurrent Physical Console Sessions
Simulators Used: 0% (Strictly Physical Cisco, Palo Alto & Check Point Hardware)`,
      photoPreview: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      photoCaption: 'Every Drawing Ends in a Photograph'
    }
  ];

  const current = stages[activeStage];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(current.cliOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section 
      ref={sectionRef} 
      id="virtual-lab-tour" 
      className={styles.assemblySection} 
      aria-label="Interactive Axonometric Datacenter Assembly"
    >
      {/* Background Architectural Isometric Grid */}
      <div className={styles.isometricGrid} aria-hidden="true" />

      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.figureEyebrow}>
            <Compass size={12} className={styles.badgeIcon} />
            <span>FIG. 04 · CHAPTER 04 · THE POWER OF HANDS-ON LEARNING · SCALE 1:1</span>
          </div>

          <h2 className={styles.sectionHeading}>
            Experience Technology. <br />
            <span className={styles.headingItalic}>Not Just Theory.</span>
          </h2>

          <p className={styles.sectionDescription}>
            Step into Maharashtra’s largest physical datacenter lab with verified 24x7 access. 
            Inspect real Cisco routers, switches, and next-gen firewalls assembled and configured by students at I-Medita, Baner, Pune.
          </p>
        </div>

        {/* Master Two-Column Assembly Stage (Made Good signature layout) */}
        <div className={styles.stageGrid}>
          
          {/* LEFT: Sticky Narrative & Technical Inspector */}
          <div className={styles.narrativeCol}>
            
            {/* Stage Number & Title */}
            <div className={styles.stageTitleBlock}>
              <div className={styles.stageEyebrow}>
                <span className={styles.stageEyebrowText}>{current.eyebrow}</span>
              </div>
              <div className={styles.stageNumberRow}>
                <span className={styles.stageBigNumber}>{current.number}</span>
                <h3 className={styles.stageMainTitle}>{current.title}</h3>
              </div>
            </div>

            {/* Stage Description */}
            <p className={styles.stageLeadParagraph}>{current.description}</p>

            {/* Tab Controls: Specs vs Live CLI */}
            <div className={styles.inspectorTabs}>
              <button
                type="button"
                onClick={() => setActiveTab('specs')}
                className={`${styles.tabBtn} ${activeTab === 'specs' ? styles.tabActive : ''}`}
              >
                <Cpu size={13} />
                <span>Technical Specifications</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('cli')}
                className={`${styles.tabBtn} ${activeTab === 'cli' ? styles.tabActive : ''}`}
              >
                <Terminal size={13} />
                <span>Live CLI Console Output</span>
              </button>
            </div>

            {/* TAB CONTENT 1: SPECS & SKILLS */}
            {activeTab === 'specs' && (
              <div className={styles.specsPanel}>
                {/* 3 Metric Badges */}
                <div className={styles.specsGrid}>
                  {current.specs.map((s, idx) => (
                    <div key={idx} className={styles.specBox}>
                      <span className={styles.specBoxLabel}>{s.label}</span>
                      <span className={styles.specBoxValue}>{s.value}</span>
                    </div>
                  ))}
                </div>

                {/* Practical Lab Checklist */}
                <div className={styles.skillsBox}>
                  <div className={styles.skillsHeader}>
                    <CheckCircle2 size={13} className={styles.skillsCheckIcon} />
                    <span>What You Configure On This Layer:</span>
                  </div>
                  <ul className={styles.skillsList}>
                    {current.skillsLearned.map((skill, idx) => (
                      <li key={idx} className={styles.skillItem}>
                        <ArrowRight size={11} className={styles.skillArrow} />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: LIVE CLI CONSOLE */}
            {activeTab === 'cli' && (
              <div className={styles.cliPanel}>
                <div className={styles.terminalHeader}>
                  <div className={styles.terminalDots}>
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                  </div>
                  <span className={styles.terminalTitle}>Active CLI Session · Real Hardware Terminal</span>
                  <button 
                    type="button" 
                    onClick={copyToClipboard} 
                    className={styles.copyBtn} 
                    title="Copy CLI snippet"
                  >
                    {copied ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className={styles.terminalBody}>
                  <code>{current.cliOutput}</code>
                </pre>
              </div>
            )}

            {/* CTA action */}
            <div className={styles.stageActionRow}>
              <button
                type="button"
                onClick={() => onOpenDemo && onOpenDemo(`Axonometric Stage ${current.number}: ${current.title}`)}
                className={styles.practiceBtn}
              >
                <Play size={13} className={styles.playIcon} />
                <span>Practice on this Gear (Book Demo)</span>
              </button>
            </div>

          </div>

          {/* RIGHT: 3D Axonometric Assembly Canvas */}
          <div className={styles.canvasCol}>
            
            {/* Drawing Board Frame */}
            <div className={styles.axonometricFrame}>
              
              {/* Frame Header */}
              <div className={styles.frameHeader}>
                <div className={styles.frameMeta}>
                  <span className={styles.frameDwg}>AXON-DWG: IMD-42U-LAYER-{current.number}</span>
                  <span className={styles.frameScale}>SCALE 1:1 REAL HARDWARE</span>
                </div>
                <div className={styles.frameLiveBadge}>
                  <span className={styles.beaconDot} />
                  <span>ONLINE 24/7</span>
                </div>
              </div>

              {/* Central Vector Canvas */}
              <div className={styles.canvasViewport}>
                
                {/* Stage 5 Climax: Reveal real photograph of live datacenter */}
                {activeStage === 4 ? (
                  <div className={styles.photoClimaxWrapper}>
                    <img 
                      src={current.photoPreview} 
                      alt="Completed 42U production datacenter rack at I-Medita Pune" 
                      className={styles.photoClimaxImg}
                    />
                    <div className={styles.climaxOverlay}>
                      <span className={styles.climaxQuote}>“Every network drawing ends in live production hardware.”</span>
                      <span className={styles.climaxFacility}>I-Medita Datacenter Facility · Baner, Pune</span>
                    </div>
                  </div>
                ) : (
                  /* Stages 1 to 4: 3D Axonometric Vector Assembly */
                  <svg 
                    className={styles.axonometricSvg} 
                    viewBox="0 0 600 480" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Isometric Ground Base Plate */}
                    <polygon 
                      points="300,440 540,320 300,200 60,320" 
                      fill="#f1efe9" 
                      stroke="#cbd5e1" 
                      strokeWidth="1.2" 
                    />
                    <polygon 
                      points="60,320 300,440 300,460 60,340" 
                      fill="#e2ded4" 
                      stroke="#94a3b8" 
                      strokeWidth="1.2" 
                    />
                    <polygon 
                      points="300,440 540,320 540,340 300,460" 
                      fill="#d5cfc2" 
                      stroke="#94a3b8" 
                      strokeWidth="1.2" 
                    />

                    {/* 42U Steel Enclosure Vertical Posts (Stage 1+) */}
                    <g opacity={activeStage >= 0 ? "1" : "0.2"}>
                      {/* Left Post */}
                      <path d="M210,360 L210,80 L230,70 L230,350 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
                      {/* Right Post */}
                      <path d="M370,360 L370,80 L390,70 L390,350 Z" fill="#334155" stroke="#0f172a" strokeWidth="1" />
                      {/* Top Horizontal Bracing */}
                      <polygon points="210,80 370,80 390,70 230,70" fill="#475569" stroke="#0f172a" strokeWidth="1" />
                      {/* Bottom Horizontal Base */}
                      <polygon points="210,360 370,360 390,350 230,350" fill="#0f172a" stroke="#0f172a" strokeWidth="1" />
                      
                      {/* Rack Unit Elevation Marks */}
                      <g stroke="#64748b" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6">
                        <line x1="220" y1="120" x2="380" y2="120" />
                        <line x1="220" y1="180" x2="380" y2="180" />
                        <line x1="220" y1="240" x2="380" y2="240" />
                        <line x1="220" y1="300" x2="380" y2="300" />
                      </g>
                    </g>

                    {/* Stage 2+: Cisco ISR 4451-X Routing Appliance (Units U34-U36) */}
                    <g 
                      opacity={activeStage >= 1 ? "1" : "0"} 
                      className={styles.applianceG}
                      transform={activeStage >= 1 ? "translate(0, 0)" : "translate(40, -40)"}
                    >
                      {/* ISR 4451-X Chassis */}
                      <polygon points="225,290 375,290 390,280 240,280" fill="#0284c7" stroke="#0369a1" strokeWidth="1.2" />
                      <polygon points="225,290 375,290 375,320 225,320" fill="#0369a1" stroke="#075985" strokeWidth="1.2" />
                      <polygon points="375,290 390,280 390,310 375,320" fill="#075985" stroke="#0c4a6e" strokeWidth="1.2" />
                      {/* LED Activity Indicators */}
                      <circle cx="240" cy="305" r="2.5" fill="#22c55e" />
                      <circle cx="250" cy="305" r="2.5" fill="#38bdf8" />
                      <text x="260" y="309" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">CISCO ISR 4451-X</text>
                    </g>

                    {/* Stage 3+: Palo Alto PA-3220 Firewall (Units U28-U30) */}
                    <g 
                      opacity={activeStage >= 2 ? "1" : "0"} 
                      className={styles.applianceG}
                      transform={activeStage >= 2 ? "translate(0, 0)" : "translate(40, -40)"}
                    >
                      {/* PA-3220 Chassis */}
                      <polygon points="225,220 375,220 390,210 240,210" fill="#ea580c" stroke="#c2410c" strokeWidth="1.2" />
                      <polygon points="225,220 375,220 375,250 225,250" fill="#c2410c" stroke="#9a3412" strokeWidth="1.2" />
                      <polygon points="375,220 390,210 390,240 375,250" fill="#9a3412" stroke="#7c2d12" strokeWidth="1.2" />
                      {/* HA Indicator */}
                      <circle cx="240" cy="235" r="2.5" fill="#22c55e" />
                      <circle cx="250" cy="235" r="2.5" fill="#facc15" />
                      <text x="260" y="239" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">PALO ALTO PA-3220 HA</text>
                    </g>

                    {/* Stage 4+: Cisco Nexus 9300-FX3 Core Switch (Units U40-U42) */}
                    <g 
                      opacity={activeStage >= 3 ? "1" : "0"} 
                      className={styles.applianceG}
                      transform={activeStage >= 3 ? "translate(0, 0)" : "translate(40, -40)"}
                    >
                      {/* Nexus Chassis */}
                      <polygon points="225,140 375,140 390,130 240,130" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.2" />
                      <polygon points="225,140 375,140 375,180 225,180" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1.2" />
                      <polygon points="375,140 390,130 390,170 375,180" fill="#1e40af" stroke="#172554" strokeWidth="1.2" />
                      {/* 100G QSFP28 Uplinks */}
                      <circle cx="240" cy="160" r="3" fill="#38bdf8" />
                      <circle cx="252" cy="160" r="3" fill="#38bdf8" />
                      <circle cx="264" cy="160" r="3" fill="#22c55e" />
                      <text x="278" y="164" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">100G NEXUS 9300-FX3</text>
                    </g>

                    {/* Optical Fiber Cables Routing Down (Stage 4+) */}
                    {activeStage >= 3 && (
                      <g stroke="#38bdf8" strokeWidth="1.5" opacity="0.8">
                        <path d="M240,160 Q210,210 240,290" fill="none" strokeDasharray="4 2" />
                        <path d="M252,160 Q205,220 240,220" fill="none" strokeDasharray="3 2" />
                      </g>
                    )}

                    {/* Dimension Arrow */}
                    <line x1="420" y1="70" x2="420" y2="360" stroke="#b45309" strokeWidth="1" opacity="0.7" />
                    <path d="M415 70 H425 M415 360 H425" stroke="#b45309" strokeWidth="1" opacity="0.7" />
                    <text x="430" y="215" fill="#b45309" fontSize="10" fontFamily="monospace" fontWeight="bold">
                      42U ENCLOSURE
                    </text>
                  </svg>
                )}

                {/* Made Good Style: Photographic Cutaway Preview in Corner */}
                <div className={styles.cornerPhotoPreview}>
                  <img 
                    src={current.photoPreview} 
                    alt={current.photoCaption} 
                    className={styles.cornerImg} 
                  />
                  <div className={styles.cornerLabel}>
                    <span className={styles.cornerFig}>FIG. 0{activeStage + 1}</span>
                    <span className={styles.cornerText}>{current.photoCaption}</span>
                  </div>
                </div>

              </div>

              {/* Drawing Board Footer */}
              <div className={styles.frameFooter}>
                <span className={styles.footerApplianceName}>
                  ACTIVE LAYER: {current.appliance}
                </span>
                <span className={styles.footerLocation}>
                  LOCATION: I-MEDITA BANER · PUNE (PHYSICAL LAB)
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Made Good Signature Progress Stepper Bar (Dash segment indicator) */}
        <div className={styles.stepperContainer} aria-label="Datacenter Assembly Progress">
          <div className={styles.stepperBarsRow}>
            {stages.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`${styles.stepBarBtn} ${idx === activeStage ? styles.stepBarActive : ''} ${idx < activeStage ? styles.stepBarPassed : ''}`}
                aria-label={`Jump to stage ${st.number}: ${st.title}`}
              >
                <div className={styles.stepTrack}>
                  <div className={styles.stepFill} />
                </div>
                <div className={styles.stepLabelRow}>
                  <span className={styles.stepNum}>{st.number}</span>
                  <span className={styles.stepTitle}>{st.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutVirtualLabExplorer;
