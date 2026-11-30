import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  CheckCircle2 
} from 'lucide-react';
import styles from './AboutEcosystemBuilder.module.css';

/**
 * MADE GOOD INSPIRED: SCROLL TO BUILD THE I-MEDITA ECOSYSTEM
 * Visual Concept: "An Evolving Isometric Technology Academy"
 * 
 * Features:
 * - 480vh scroll track with a pinned 100vh sticky viewport
 * - 6 progressive architectural stages (Stage 00 to Stage 05)
 * - Rich architectural cutaway visualization of the I-Medita Academy (Baner, Pune)
 * - 68% viewport visual dominance with minimal empty space
 * - Dash stepper progress bar with direct click navigation
 */
export function AboutEcosystemBuilder({ onOpenDemo }) {
  const [activeStage, setActiveStage] = useState(0);
  const trackRef = useRef(null);

  const stages = [
    {
      number: '00',
      id: 'blueprint',
      fig: 'STAGE 00 · ARCHITECTURAL BLUEPRINT',
      title: 'Where Technology Meets Expertise',
      headlineItalic: 'The Foundation Blueprint.',
      description: 'An environment designed to transform technology knowledge into practical professional skills. Explore the architectural blueprint of Maharashtra’s premier technology academy in Baner, Pune.',
      tags: ['CAD Floor Plan', '5,000+ Sq. Ft.', 'EIA-310-D Standards', 'Zoned Infrastructure'],
      featureText: 'Precision architectural plan featuring dedicated wings for datacenter racks, cybersecurity operations, lecture theaters, and 24x7 student pods.'
    },
    {
      number: '01',
      id: 'architecture',
      fig: 'STAGE 01 · BUILDING ARCHITECTURE',
      title: 'An Environment Built',
      headlineItalic: 'For Technical Mastery.',
      description: 'Structural steel columns, acoustic interior partitions, and raised-floor cable raceways rise on the foundation. Every room is engineered for collaborative hardware engineering.',
      tags: ['Raised Access Floors', 'Acoustic Partitions', 'Overhead Cable Trays', 'Dual Redundant Power'],
      featureText: 'Perimeter glass curtain walls with zoned interior partitions isolating high-heat server pods from quiet lecture amphitheaters.'
    },
    {
      number: '02',
      id: 'networking',
      fig: 'STAGE 02 · ENTERPRISE NETWORKING CORE',
      title: 'Built Around Real Technology',
      headlineItalic: 'Physical Cisco Hardware Racks.',
      description: 'Physical 42U cold-rolled server racks, line-rate Cisco Nexus 9300 100G spine-leaf switches, ISR 4451-X edge routers, and structured single-mode optical fiber patch bays.',
      tags: ['Cisco CCNA (200-301)', 'CCNP Enterprise', 'CCIE EI v1.1', 'Cisco SD-WAN'],
      featureText: 'Students configure true Cisco NX-OS and IOS-XE syntax directly on physical appliances with zero packet tracer shortcuts.'
    },
    {
      number: '03',
      id: 'security',
      fig: 'STAGE 03 · CYBERSECURITY OPERATIONS',
      title: 'Understanding Security',
      headlineItalic: 'From the Inside Out.',
      description: 'The cybersecurity operations wing illuminates. Dedicated high-availability clusters of Palo Alto PA-3220 next-gen firewalls, Check Point Quantum gateways, and real-time threat monitoring.',
      tags: ['Palo Alto PCNSE', 'Fortinet NSE 4/7', 'Check Point CCSE', 'EC-Council CEH'],
      featureText: 'Active-passive stateful failover sync links, Layer 7 App-ID inspection policies, and WildFire zero-day malware sandboxing.'
    },
    {
      number: '04',
      id: 'learning',
      fig: 'STAGE 04 · EXPERT LEARNING SPACES',
      title: 'Practice Beyond the Classroom',
      headlineItalic: 'Mentorship & 24×7 Student Pods.',
      description: 'The CCIE mentorship amphitheater and round-the-clock student workstations come to life. Dual interactive 4K topology screens, presenter podiums, and dedicated serial console links.',
      tags: ['CCIE Mentorship', '24x7 Lab Access', 'Physical Console Pods', 'Multi-Screen Lecture Hall'],
      featureText: 'Round-the-clock physical classroom lab access in Baner, Pune, backed by dedicated low-latency remote hardware pods.'
    },
    {
      number: '05',
      id: 'ecosystem',
      fig: 'STAGE 05 · COMPLETE ACADEMY',
      title: 'One Ecosystem.',
      headlineItalic: 'Multiple Technology Paths.',
      description: 'The complete technology learning ecosystem is revealed. Enterprise networking, cybersecurity, cloud infrastructure, and network automation unite into one coherent living academy.',
      tags: ['Unified Academy', 'Multi-Vendor Labs', 'Zero Simulators', 'Baner, Pune'],
      featureText: 'Every network blueprint ends in live production hardware. Complete facility online 24×7 for engineering excellence.'
    }
  ];

  // Scroll listener for smooth stage scrubbing
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const trackHeight = rect.height - window.innerHeight;
      if (trackHeight <= 0) return;

      const scrolled = -rect.top;
      const rawProgress = Math.min(Math.max(scrolled / trackHeight, 0), 1);
      
      const stageIndex = Math.min(Math.floor(rawProgress * 6), 5);
      setActiveStage(stageIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpToStage = (idx) => {
    if (!trackRef.current) return;
    const trackTop = trackRef.current.offsetTop;
    const trackHeight = trackRef.current.offsetHeight - window.innerHeight;
    const targetScroll = trackTop + (idx / 5.5) * trackHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const current = stages[activeStage];

  return (
    <section 
      ref={trackRef} 
      id="scroll-to-build" 
      className={styles.scrollTrack} 
      aria-label="Scroll to Build the I-Medita Technology Academy"
    >
      <div className={styles.stickyViewport}>
        
        {/* Architectural Drafting Grid */}
        <div className={styles.draftingGrid} aria-hidden="true" />

        {/* Top Header Bar */}
        <div className={styles.topMetaBar}>
          <div className={styles.metaBreadcrumb}>
            <span className={styles.beaconDot} />
            <span>I-MEDITA TECHNOLOGY ACADEMY · BANER, PUNE · 18.5590° N, 73.7788° E</span>
          </div>
          <div className={styles.metaCue}>
            <Compass size={13} />
            <span>SCROLL TO REBUILD THE ACADEMY · STAGE {current.number} / 05</span>
          </div>
        </div>

        {/* Main Stage Grid (32% Left Editorial + 68% Right Architectural Canvas) */}
        <div className={styles.stageContentGrid}>
          
          {/* LEFT: Synchronized Editorial Content */}
          <div className={styles.editorialColumn}>
            
            <div className={styles.stageEyebrow}>
              <Compass size={13} />
              <span>{current.fig}</span>
            </div>

            <div className={styles.stageNumeralRow}>
              <span className={styles.stageNumeral}>{current.number}</span>
              <h2 className={styles.stageTitle}>
                {current.title} <br />
                <span className={styles.titleGradient}>{current.headlineItalic}</span>
              </h2>
            </div>

            <p className={styles.stageDescription}>{current.description}</p>

            <div className={styles.techTagsRow}>
              {current.tags.map((tag, idx) => (
                <span key={idx} className={styles.techTag}>{tag}</span>
              ))}
            </div>

            <div className={styles.featureCallout}>
              <CheckCircle2 size={16} className={styles.featureIcon} />
              <span className={styles.featureText}>{current.featureText}</span>
            </div>

          </div>

          {/* RIGHT: Sophisticated Architectural Cutaway Visualization (68% width) */}
          <div className={styles.canvasColumn}>
            <div className={styles.architecturalFrame}>
              
              {/* Technical Drawing Header */}
              <div className={styles.frameHeader}>
                <span>AXONOMETRIC CUTAWAY · DWG: IMD-ACADEMY-SEC-{current.number} · SCALE 1:50</span>
                <div className={styles.frameStatus}>
                  <span className={styles.liveIndicatorDot} />
                  <span>FACILITY ONLINE 24/7 · BANER, PUNE</span>
                </div>
              </div>

              {/* Viewport with Detailed Isometric SVG Academy */}
              <div className={styles.svgViewport}>
                <svg 
                  className={styles.academySvg} 
                  viewBox="0 0 760 540" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Architectural Linear Gradients for Clean Tech Realism */}
                    <linearGradient id="concreteFloor" x1="380" y1="145" x2="380" y2="505" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#f1f5f9" />
                    </linearGradient>

                    <linearGradient id="wallGlass" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0066ff" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.04" />
                    </linearGradient>

                    <linearGradient id="rackMetal" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                  </defs>

                  {/* ============================================================== */}
                  {/* BASE: 3D ISOMETRIC CONCRETE FOUNDATION SLAB (Stages 00+)       */}
                  {/* ============================================================== */}
                  {/* Ground Shadow */}
                  <polygon 
                    points="380,520 730,335 380,155 30,335" 
                    fill="#000000" 
                    opacity="0.06" 
                  />

                  {/* Top Slab Surface */}
                  <polygon 
                    points="380,505 710,325 380,145 50,325" 
                    fill="url(#concreteFloor)" 
                    stroke="#cbd5e1" 
                    strokeWidth="1.5" 
                  />

                  {/* Slab Front-Left Edge */}
                  <polygon 
                    points="50,325 380,505 380,525 50,345" 
                    fill="#d9d4c7" 
                    stroke="#94a3b8" 
                    strokeWidth="1.2" 
                  />

                  {/* Slab Front-Right Edge */}
                  <polygon 
                    points="380,505 710,325 710,345 380,525" 
                    fill="#cdc6b7" 
                    stroke="#94a3b8" 
                    strokeWidth="1.2" 
                  />

                  {/* Precision Drafting Grid on Ground Slab */}
                  <g stroke="#cbd5e1" strokeWidth="0.8" opacity="0.65">
                    <line x1="215" y1="235" x2="545" y2="415" />
                    <line x1="132" y1="280" x2="462" y2="460" />
                    <line x1="297" y1="190" x2="627" y2="370" />
                    <line x1="215" y1="415" x2="545" y2="235" />
                    <line x1="132" y1="370" x2="462" y2="190" />
                    <line x1="297" y1="460" x2="627" y2="280" />
                  </g>

                  {/* Central Atrium & Room Dividing Axis Lines */}
                  <g stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" opacity="0.7">
                    <line x1="380" y1="145" x2="380" y2="505" />
                    <line x1="50" y1="325" x2="710" y2="325" />
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 00: CAD BLUEPRINT FOUNDATION LINEWORK                     */}
                  {/* ============================================================== */}
                  <g opacity={activeStage === 0 ? "1" : "0.3"} style={{ transition: 'opacity 0.5s ease' }}>
                    {/* Dimension Arrows */}
                    <line x1="40" y1="340" x2="370" y2="520" stroke="#0b63e5" strokeWidth="1" opacity="0.8" />
                    <text x="160" y="445" fill="#0b63e5" fontSize="8" fontFamily="monospace" fontWeight="bold">
                      DIM: 48.5m [EAST-WEST AXIS]
                    </text>
                    
                    <line x1="390" y1="520" x2="720" y2="340" stroke="#0b63e5" strokeWidth="1" opacity="0.8" />
                    <text x="520" y="445" fill="#0b63e5" fontSize="8" fontFamily="monospace" fontWeight="bold">
                      DIM: 36.2m [NORTH-SOUTH AXIS]
                    </text>

                    {/* Room Boundary Blueprint Footprints */}
                    <polygon points="215,235 380,145 270,210 105,300" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />
                    <polygon points="380,145 545,235 435,300 270,210" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />
                    <polygon points="380,505 545,415 655,350 490,440" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />
                    <polygon points="215,415 380,505 270,440 105,350" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />

                    <text x="140" y="270" fill="#64748b" fontSize="8" fontFamily="monospace">ZONE A: DATACENTER</text>
                    <text x="410" y="225" fill="#64748b" fontSize="8" fontFamily="monospace">ZONE B: CYBERSECURITY</text>
                    <text x="480" y="410" fill="#64748b" fontSize="8" fontFamily="monospace">ZONE C: CCIE THEATER</text>
                    <text x="160" y="390" fill="#64748b" fontSize="8" fontFamily="monospace">ZONE D: 24/7 LABS</text>
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 01+: ARCHITECTURAL STRUCTURE & GLASS WALLS               */}
                  {/* ============================================================== */}
                  <g opacity={activeStage >= 1 ? "1" : "0"} style={{ transition: 'opacity 0.6s ease' }}>
                    {/* Perimeter Structural Steel I-Columns */}
                    <g stroke="#334155" strokeWidth="1.5">
                      <line x1="50" y1="325" x2="50" y2="175" />
                      <line x1="710" y1="325" x2="710" y2="175" />
                      <line x1="380" y1="145" x2="380" y2="30" />
                      <line x1="380" y1="505" x2="380" y2="355" stroke="#0f172a" strokeWidth="2" />
                      
                      {/* Intermediate Structural Columns */}
                      <line x1="215" y1="235" x2="215" y2="110" opacity="0.6" strokeDasharray="3 3" />
                      <line x1="545" y1="235" x2="545" y2="110" opacity="0.6" strokeDasharray="3 3" />
                      <line x1="215" y1="415" x2="215" y2="285" />
                      <line x1="545" y1="415" x2="545" y2="285" />
                    </g>

                    {/* Exterior Glass Curtain Facade (Transparent Sheer) */}
                    <polygon 
                      points="50,325 380,505 380,355 50,175" 
                      fill="url(#wallGlass)" 
                      stroke="#94a3b8" 
                      strokeWidth="1" 
                    />
                    <polygon 
                      points="380,505 710,325 710,175 380,355" 
                      fill="url(#wallGlass)" 
                      stroke="#94a3b8" 
                      strokeWidth="1" 
                    />

                    {/* Interior Wall Cutaways (Revealing Inside) */}
                    <path d="M380,355 L380,470 L240,390 L240,285" stroke="#475569" strokeWidth="1.2" fill="none" />
                    <path d="M380,355 L380,470 L520,390 L520,285" stroke="#475569" strokeWidth="1.2" fill="none" />
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 02+: WING A — ENTERPRISE NETWORKING CORE (West Wing)      */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 2 ? "1" : "0"} 
                    style={{ transition: 'opacity 0.6s ease' }}
                  >
                    {/* Floor Area Tone */}
                    <polygon points="215,235 380,145 270,210 105,300" fill="#e0f2fe" opacity="0.6" />

                    {/* 42U Server Rack 01 (Detailed Spine-Leaf Rack) */}
                    <g transform="translate(145, 230)">
                      {/* Left Side Panel */}
                      <path d="M0,50 L0,-45 L30,-62 L30,33 Z" fill="url(#rackMetal)" stroke="#0f172a" strokeWidth="1.2" />
                      {/* Front Perforated Mesh Door */}
                      <path d="M30,-62 L85,-32 L85,60 L30,33 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
                      {/* Roof Plate */}
                      <polygon points="0,-45 55,-77 85,-32 30,-62" fill="#475569" stroke="#0f172a" strokeWidth="1.2" />
                      
                      {/* Cisco Nexus 9300 Switch (U40-U42) */}
                      <polygon points="34,-25 80,-1 80,15 34,-9" fill="#0284c7" stroke="#0369a1" strokeWidth="1" />
                      <circle cx="44" cy="-14" r="2" fill="#22c55e" />
                      <circle cx="52" cy="-10" r="2" fill="#38bdf8" />
                      <circle cx="60" cy="-6" r="2" fill="#38bdf8" />
                      <circle cx="68" cy="-2" r="2" fill="#22c55e" />
                      <text x="40" y="8" fill="#ffffff" fontSize="6.5" fontFamily="monospace" fontWeight="bold">NEXUS 9300</text>

                      {/* Cisco ISR 4451 Router (U32-U34) */}
                      <polygon points="34,16 80,40 80,54 34,30" fill="#0369a1" stroke="#075985" strokeWidth="1" />
                      <circle cx="44" cy="26" r="2" fill="#22c55e" />
                      <circle cx="52" cy="30" r="2" fill="#22c55e" />
                      <text x="40" y="48" fill="#ffffff" fontSize="6" fontFamily="monospace">ISR 4451-X</text>
                    </g>

                    {/* 42U Server Rack 02 (Campus Distribution Stack) */}
                    <g transform="translate(205, 195)">
                      <path d="M0,45 L0,-40 L25,-55 L25,30 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.2" />
                      <path d="M25,-55 L75,-27 L75,55 L25,30 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
                      <polygon points="0,-40 50,-68 75,-27 25,-55" fill="#475569" stroke="#0f172a" strokeWidth="1.2" />

                      {/* Catalyst 3850 PoE+ Stack */}
                      <polygon points="28,-18 70,5 70,18 28,-5" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1" />
                      <circle cx="38" cy="-8" r="1.8" fill="#22c55e" />
                      <circle cx="46" cy="-4" r="1.8" fill="#22c55e" />
                      <circle cx="54" cy="0" r="1.8" fill="#facc15" />
                    </g>

                    {/* Overhead Yellow Fiber Raceway Tray */}
                    <path 
                      d="M210,195 L275,232 L350,190" 
                      stroke="#facc15" 
                      strokeWidth="3" 
                      fill="none" 
                    />
                    <path 
                      d="M210,195 L275,232 L350,190" 
                      stroke="#0284c7" 
                      strokeWidth="1.2" 
                      strokeDasharray="4 2" 
                      fill="none" 
                    />

                    <text x="125" y="300" fill="#0284c7" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      ENTERPRISE NETWORKING CORE
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 03+: WING B — CYBERSECURITY OPERATIONS (North Wing)      */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 3 ? "1" : "0"} 
                    style={{ transition: 'opacity 0.6s ease' }}
                  >
                    {/* Floor Area Tone */}
                    <polygon points="380,145 545,235 435,300 270,210" fill="#ffedd5" opacity="0.65" />

                    {/* Glass Security Partitions */}
                    <polygon points="290,220 405,285 405,230 290,165" fill="#ea580c" opacity="0.08" stroke="#ea580c" strokeWidth="1" />

                    {/* Palo Alto PA-3220 HA Pair Appliance */}
                    <g transform="translate(390, 185)">
                      <path d="M0,40 L0,-30 L25,-45 L25,25 Z" fill="#7c2d12" stroke="#9a3412" strokeWidth="1.2" />
                      <path d="M25,-45 L75,-17 L75,52 L25,25 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="1.2" />
                      <polygon points="0,-30 50,-58 75,-17 25,-45" fill="#c2410c" stroke="#9a3412" strokeWidth="1.2" />

                      {/* Palo Alto Faceplate */}
                      <circle cx="36" cy="-8" r="2" fill="#22c55e" />
                      <circle cx="44" cy="-4" r="2" fill="#facc15" />
                      <circle cx="52" cy="0" r="2" fill="#22c55e" />
                      <text x="32" y="15" fill="#ffffff" fontSize="7" fontFamily="monospace" fontWeight="bold">PA-3220 HA</text>
                      <text x="32" y="27" fill="#fde047" fontSize="5.5" fontFamily="monospace">ACTIVE/PASSIVE</text>
                    </g>

                    {/* Security Radar Pulse Rings */}
                    <ellipse cx="430" cy="245" rx="42" ry="22" fill="none" stroke="#ea580c" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.8" />
                    <ellipse cx="430" cy="245" rx="22" ry="11" fill="none" stroke="#ea580c" strokeWidth="1" opacity="0.5" />

                    <text x="410" y="275" fill="#ea580c" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      CYBERSECURITY SOC &amp; NGFW
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 04+: WINGS C & D — CCIE THEATER & 24/7 STUDENT PODS      */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 4 ? "1" : "0"} 
                    style={{ transition: 'opacity 0.6s ease' }}
                  >
                    {/* WING C: CCIE MENTORSHIP THEATER (East Wing) */}
                    <polygon points="380,505 545,415 655,350 490,440" fill="#ecfdf5" opacity="0.65" />

                    {/* Stepped Lecture Seating Tiers */}
                    <g transform="translate(500, 360)">
                      {/* Tier 1 */}
                      <polygon points="0,20 60,-15 75,-7 15,28" fill="#10b981" opacity="0.3" stroke="#059669" strokeWidth="1" />
                      {/* Tier 2 */}
                      <polygon points="20,10 80,-25 95,-17 35,18" fill="#10b981" opacity="0.4" stroke="#059669" strokeWidth="1" />
                    </g>

                    {/* Dual 4K Interactive Presentation Display Boards */}
                    <g transform="translate(520, 305)">
                      <polygon points="0,25 75,-18 75,-65 0,-22" fill="#064e3b" stroke="#047857" strokeWidth="1.5" />
                      <line x1="12" y1="-10" x2="65" y2="-40" stroke="#34d399" strokeWidth="1.5" />
                      <circle cx="38" cy="-25" r="3.5" fill="#6ee7b7" />
                      <text x="8" y="10" fill="#ffffff" fontSize="6.5" fontFamily="monospace">CCIE TOPOLOGY</text>
                    </g>

                    {/* Presenter Podium */}
                    <polygon points="485,380 505,368 505,395 485,407" fill="#047857" stroke="#065f46" strokeWidth="1" />
                    <text x="510" y="445" fill="#10b981" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      CCIE MENTORSHIP THEATER
                    </text>

                    {/* WING D: 24/7 PRACTICAL STUDENT CONSOLE LAB (South Wing) */}
                    <polygon points="215,415 380,505 270,440 105,350" fill="#eff6ff" opacity="0.65" />

                    {/* Student Configuration Pod Desks with Dual Monitors */}
                    <g transform="translate(180, 375)">
                      {/* Pod Desk 01 */}
                      <polygon points="0,0 45,-25 75,-8 30,17" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.2" />
                      <polygon points="0,0 30,17 30,32 0,15" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1" />
                      <polygon points="30,17 75,-8 75,7 30,32" fill="#1e40af" stroke="#172554" strokeWidth="1" />

                      {/* Dual Monitor Displays */}
                      <polygon points="18,-12 36,-22 36,-42 18,-32" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                      <polygon points="40, -1 58,-11 58,-31 40,-21" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                      <circle cx="27" cy="-27" r="1.5" fill="#22c55e" />
                      <circle cx="49" cy="-16" r="1.5" fill="#22c55e" />
                    </g>

                    <text x="135" y="425" fill="#3b82f6" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      24×7 STUDENT CONSOLE PODS
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 05+: COMPLETE ACADEMY & CONVERGENCE BEAMS               */}
                  {/* ============================================================== */}
                  {activeStage >= 5 && (
                    <g>
                      {/* Central Data Convergence Core Hub */}
                      <circle cx="380" cy="325" r="16" fill="#0b63e5" fillOpacity="0.15" stroke="#0b63e5" strokeWidth="2" />
                      <circle cx="380" cy="325" r="6" fill="#0b63e5" />
                      <circle cx="380" cy="325" r="2.5" fill="#ffffff" />

                      {/* Optical Pulse Beams Interconnecting All 4 Wings */}
                      <g stroke="#0b63e5" strokeWidth="2.5" strokeDasharray="5 3" opacity="0.9">
                        <line x1="210" y1="230" x2="380" y2="325" />
                        <line x1="450" y1="220" x2="380" y2="325" stroke="#ea580c" />
                        <line x1="550" y1="360" x2="380" y2="325" stroke="#10b981" />
                        <line x1="225" y1="395" x2="380" y2="325" stroke="#3b82f6" />
                      </g>

                      {/* Academy Badge Tag */}
                      <rect x="290" y="30" width="180" height="26" rx="4" fill="#182026" stroke="#0b63e5" strokeWidth="1" />
                      <text x="380" y="47" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                        I-MEDITA TECHNOLOGY ACADEMY
                      </text>
                    </g>
                  )}
                </svg>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Stepper Progress Bar */}
        <div className={styles.bottomStepperBar}>
          <div className={styles.stepperTracks}>
            {stages.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => jumpToStage(idx)}
                className={`${styles.stepBtn} ${idx === activeStage ? styles.stepBtnActive : ''} ${idx < activeStage ? styles.stepBtnPassed : ''}`}
                aria-label={`Jump to stage ${st.number}`}
              >
                <div className={styles.stepProgressTrack}>
                  <div className={styles.stepProgressFill} />
                </div>
                <div className={styles.stepInfoRow}>
                  <span>{st.number}</span>
                  <span className={styles.stepLabel}>{st.headlineItalic}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutEcosystemBuilder;
