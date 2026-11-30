import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  Network, 
  ShieldCheck, 
  Users, 
  Server, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Activity,
  Play
} from 'lucide-react';
import styles from './AboutEcosystemBuilder.module.css';

/**
 * MADE GOOD INSPIRED: Scroll to Rebuild the I-Medita Ecosystem
 * Visual Concept: "An Evolving Isometric Technology Academy"
 * 
 * Features:
 * - 480vh scroll track with a pinned 100vh sticky viewport
 * - 6 progressive architectural stages (Stage 00 to Stage 05)
 * - Cohesive architectural cutaway of the I-Medita Technology Academy in Baner, Pune
 * - Real photographic cutaway at every stage
 * - Dash stepper progress bar with direct click jumping
 */
export function AboutEcosystemBuilder({ onOpenDemo }) {
  const [activeStage, setActiveStage] = useState(0);
  const trackRef = useRef(null);

  const stages = [
    {
      number: '00',
      id: 'foundation',
      fig: 'FIG. 00 · ARCHITECTURAL BLUEPRINT',
      title: 'Where Technology Meets Expertise',
      headlineItalic: 'The Foundation Blueprint.',
      description: 'An environment designed to transform technology knowledge into practical professional skills. Discover the architectural blueprint of Maharashtra’s premier technology academy in Baner, Pune.',
      tags: ['Architectural Cutaway', 'Floor Plan', '5,000+ Sq. Ft.', 'EIA-310-D Standards'],
      featureText: 'Clean blueprint foundation with dedicated wings for Enterprise Networking, Cybersecurity Operations, and 24x7 Student Labs.',
      photo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg',
      photoCaption: 'Architectural Blueprint · Baner Pune Facility'
    },
    {
      number: '01',
      id: 'networking',
      fig: 'FIG. 01 · ENTERPRISE NETWORKING WING',
      title: 'Built Around Real Technology',
      headlineItalic: 'Spine-Leaf & Multi-Vendor Racks.',
      description: 'Explore the world of enterprise networking through structured professional training and hands-on learning. Physical routers, switches, and high-density 42U rack enclosures.',
      tags: ['Cisco CCNA (200-301)', 'CCNP Enterprise', 'CCIE EI v1.1', 'Cisco SD-WAN'],
      featureText: 'Line-rate Cisco Nexus 9300-FX3 switches, ISR 4451-X enterprise routers, and Catalyst 3850 PoE+ stacks.',
      photo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg',
      photoCaption: 'Physical Cisco Hardware Pods In Rack'
    },
    {
      number: '02',
      id: 'security',
      fig: 'FIG. 02 · CYBERSECURITY OPERATIONS WING',
      title: 'Understanding Security',
      headlineItalic: 'From the Inside Out.',
      description: 'The cybersecurity environment progressively illuminates inside the academy. Security infrastructure, multi-vendor firewalls, and real-world perimeter protection.',
      tags: ['Palo Alto PCNSE', 'Fortinet NSE 4/7', 'Check Point CCSE', 'EC-Council CEH'],
      featureText: 'Palo Alto PA-3220 HA clusters with Layer 7 App-ID inspection, WildFire zero-day cloud sandboxing, and stateful failovers.',
      photo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg',
      photoCaption: 'Palo Alto & Check Point Security Farm'
    },
    {
      number: '03',
      id: 'mentorship',
      fig: 'FIG. 03 · CCIE MENTORSHIP THEATER',
      title: 'Learn From Industry Experts',
      headlineItalic: 'Dual & Triple CCIE Architects.',
      description: 'Reveal the instructor and learning environment. Dual-screen teaching amphitheater, live topology whiteboards, and personal guidance from certified enterprise network architects.',
      tags: ['Saurabh Yadav (CCIE #46962)', 'Baldev Singh (CCIE #37094)', 'Praveen Mishra (CCIE #43614)'],
      featureText: 'Direct mentorship from working architects with 15+ years of live production datacenter engineering experience.',
      photo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg',
      photoCaption: 'CCIE Mentorship & Live Topology Session'
    },
    {
      number: '04',
      id: 'laboratory',
      fig: 'FIG. 04 · 24/7 PRACTICAL HARDWARE LAB',
      title: 'Practice Beyond the Classroom',
      headlineItalic: 'Verified 24×7 Hardware Access.',
      description: 'Reveal the complete practical laboratory environment. Real Cisco hardware, physical fiber patch bays, zero packet tracer simulators, and round-the-clock student workstations.',
      tags: ['24x7 Lab Access', 'Zero Simulators', 'Physical Patching', 'Dedicated Remote Pods'],
      featureText: 'Students configure true CLI syntax directly on physical devices in Baner, Pune or via remote hardware console pods.',
      photo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_64.jpg',
      photoCaption: 'Late Evening 24/7 Hands-on Lab Practice'
    },
    {
      number: '05',
      id: 'ecosystem',
      fig: 'FIG. 05 · COMPLETE ENTERPRISE ECOSYSTEM',
      title: 'One Ecosystem.',
      headlineItalic: 'Multiple Technology Paths.',
      description: 'Complete the architectural transformation. Networking, cybersecurity, cloud infrastructure, and network automation unite into one coherent, live enterprise technology academy.',
      tags: ['AWS / Azure Cloud', 'Python Automation', 'Cisco DevNet', '10,000+ Alumni'],
      featureText: 'Every network drawing ends in live production hardware. Over 10,000 alumni powering global networks across 20+ countries.',
      photo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_66.jpg',
      photoCaption: 'Completed Academy · Baner, Pune'
    }
  ];

  // Scroll scrubbing listener
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const trackHeight = rect.height - window.innerHeight;
      if (trackHeight <= 0) return;

      const scrolled = -rect.top;
      const rawProgress = Math.min(Math.max(scrolled / trackHeight, 0), 1);
      
      // Map progress to 0..5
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
      aria-label="Scroll to Rebuild the I-Medita Technology Academy"
    >
      {/* Sticky 100vh Viewport */}
      <div className={styles.stickyViewport}>
        
        {/* Architectural Background Grid */}
        <div className={styles.blueprintGrid} aria-hidden="true" />

        {/* Top Metadata Bar */}
        <div className={styles.topMetaBar}>
          <div className={styles.metaBreadcrumb}>
            <span className={styles.metaDot} />
            <span>I-MEDITA ACADEMY · BANER, PUNE · 18.5590° N, 73.7788° E</span>
          </div>
          <div className={styles.metaCue}>
            <Compass size={13} />
            <span>SCROLL TO REBUILD THE ACADEMY · STAGE {current.number} / 05</span>
          </div>
        </div>

        {/* Main Stage Grid */}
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
                <em>{current.headlineItalic}</em>
              </h2>
            </div>

            <p className={styles.stageDescription}>{current.description}</p>

            {/* Badges / Tech Tags */}
            <div className={styles.techTagsRow}>
              {current.tags.map((tag, idx) => (
                <span key={idx} className={styles.techTag}>{tag}</span>
              ))}
            </div>

            {/* Key Feature Callout */}
            <div className={styles.featureCallout}>
              <CheckCircle2 size={16} className={styles.featureIcon} />
              <span className={styles.featureText}>{current.featureText}</span>
            </div>

          </div>

          {/* RIGHT: Evolving Isometric Technology Academy Canvas */}
          <div className={styles.canvasColumn}>
            <div className={styles.architecturalFrame}>
              
              {/* Frame Technical Header */}
              <div className={styles.frameHeader}>
                <span>AXONOMETRIC CUTAWAY · DWG: IMD-ACADEMY-SEC-{current.number}</span>
                <div className={styles.frameStatus}>
                  <span className={styles.liveDot} />
                  <span>ONLINE 24/7 · BANER LAB</span>
                </div>
              </div>

              {/* Viewport with Isometric SVG Cutaway */}
              <div className={styles.svgViewport}>
                <svg 
                  className={styles.academySvg} 
                  viewBox="0 0 700 520" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Isometric Ground Base Plate */}
                  <polygon 
                    points="350,490 650,320 350,150 50,320" 
                    fill="#f4f1ea" 
                    stroke="#cbd5e1" 
                    strokeWidth="1.5" 
                  />
                  <polygon 
                    points="50,320 350,490 350,510 50,340" 
                    fill="#e5e0d5" 
                    stroke="#94a3b8" 
                    strokeWidth="1.2" 
                  />
                  <polygon 
                    points="350,490 650,320 650,340 350,510" 
                    fill="#dad4c7" 
                    stroke="#94a3b8" 
                    strokeWidth="1.2" 
                  />

                  {/* Grid Lines on Floor */}
                  <g stroke="#cbd5e1" strokeWidth="0.8" opacity="0.6">
                    <line x1="200" y1="235" x2="500" y2="405" />
                    <line x1="125" y1="278" x2="425" y2="448" />
                    <line x1="200" y1="405" x2="500" y2="235" />
                    <line x1="275" y1="448" x2="575" y2="278" />
                  </g>

                  {/* Outer Architectural Glass & Steel Structural Columns */}
                  <g stroke="#64748b" strokeWidth="1.2">
                    {/* Perimeter Columns */}
                    <line x1="50" y1="320" x2="50" y2="180" strokeDasharray="3 3" opacity="0.5" />
                    <line x1="650" y1="320" x2="650" y2="180" strokeDasharray="3 3" opacity="0.5" />
                    <line x1="350" y1="150" x2="350" y2="30" strokeDasharray="3 3" opacity="0.5" />
                    <line x1="350" y1="490" x2="350" y2="350" stroke="#0f172a" />
                  </g>

                  {/* ============================================================== */}
                  {/* ROOM 1: ENTERPRISE NETWORKING WING (North-West Room)          */}
                  {/* Reveals in Stage 01+                                         */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 1 ? "1" : "0.25"} 
                    style={{ transition: 'opacity 0.6s ease, transform 0.6s ease' }}
                  >
                    {/* Room Floor Boundary */}
                    <polygon 
                      points="200,235 350,150 240,215 90,298" 
                      fill={activeStage >= 1 ? "#e0f2fe" : "#f1efe9"} 
                      stroke={activeStage >= 1 ? "#0284c7" : "#cbd5e1"} 
                      strokeWidth="1" 
                    />
                    
                    {/* 42U Server Rack Enclosures in Networking Wing */}
                    <g transform="translate(140, 230)">
                      {/* Rack 01 */}
                      <path d="M0,40 L0,-40 L25,-55 L25,25 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
                      <path d="M25,-55 L70,-30 L70,50 L25,25 Z" fill="#334155" stroke="#0f172a" strokeWidth="1" />
                      <polygon points="0,-40 45,-65 70,-30 25,-55" fill="#475569" stroke="#0f172a" strokeWidth="1" />
                      
                      {/* Rack Glowing LEDs */}
                      {activeStage >= 1 && (
                        <g>
                          <circle cx="35" cy="-20" r="2" fill="#22c55e" />
                          <circle cx="45" cy="-15" r="2" fill="#38bdf8" />
                          <circle cx="35" cy="0" r="2" fill="#22c55e" />
                          <circle cx="45" cy="5" r="2" fill="#22c55e" />
                          <circle cx="35" cy="20" r="2" fill="#38bdf8" />
                          {/* Cisco Nexus label */}
                          <text x="30" y="-35" fill="#ffffff" fontSize="7" fontFamily="monospace" fontWeight="bold">NEXUS 9300</text>
                        </g>
                      )}
                    </g>

                    {/* Overhead Fiber Cable Tray */}
                    {activeStage >= 1 && (
                      <path 
                        d="M210,195 L270,230 L350,185" 
                        stroke="#0284c7" 
                        strokeWidth="2" 
                        strokeDasharray="4 2" 
                        fill="none" 
                      />
                    )}

                    <text x="110" y="290" fill="#0284c7" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      WING A: NETWORKING LAB
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* ROOM 2: CYBERSECURITY OPERATIONS WING (North-East Room)        */}
                  {/* Reveals in Stage 02+                                         */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 2 ? "1" : "0.25"} 
                    style={{ transition: 'opacity 0.6s ease, transform 0.6s ease' }}
                  >
                    {/* Room Floor Boundary */}
                    <polygon 
                      points="350,150 500,235 390,298 240,215" 
                      fill={activeStage >= 2 ? "#ffedd5" : "#f1efe9"} 
                      stroke={activeStage >= 2 ? "#ea580c" : "#cbd5e1"} 
                      strokeWidth="1" 
                    />

                    {/* Palo Alto NGFW Appliance Enclosure */}
                    <g transform="translate(360, 190)">
                      <path d="M0,35 L0,-25 L20,-35 L20,25 Z" fill="#7c2d12" stroke="#9a3412" strokeWidth="1" />
                      <path d="M20,-35 L60,-15 L60,45 L20,25 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="1" />
                      <polygon points="0,-25 40,-45 60,-15 20,-35" fill="#c2410c" stroke="#9a3412" strokeWidth="1" />
                      
                      {activeStage >= 2 && (
                        <g>
                          <circle cx="28" cy="-10" r="2.5" fill="#22c55e" />
                          <circle cx="36" cy="-6" r="2.5" fill="#facc15" />
                          <circle cx="44" cy="-2" r="2.5" fill="#22c55e" />
                          <text x="25" y="-20" fill="#ffffff" fontSize="7" fontFamily="monospace" fontWeight="bold">PALO ALTO HA</text>
                        </g>
                      )}
                    </g>

                    {/* Threat Radar Ring */}
                    {activeStage >= 2 && (
                      <ellipse cx="400" cy="240" rx="35" ry="18" fill="none" stroke="#ea580c" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
                    )}

                    <text x="390" y="270" fill="#ea580c" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      WING B: CYBERSECURITY SOC
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* ROOM 3: CCIE MENTORSHIP THEATER (South-East Room)             */}
                  {/* Reveals in Stage 03+                                         */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 3 ? "1" : "0.25"} 
                    style={{ transition: 'opacity 0.6s ease, transform 0.6s ease' }}
                  >
                    {/* Room Floor Boundary */}
                    <polygon 
                      points="350,490 500,405 610,342 460,425" 
                      fill={activeStage >= 3 ? "#ecfdf5" : "#f1efe9"} 
                      stroke={activeStage >= 3 ? "#10b981" : "#cbd5e1"} 
                      strokeWidth="1" 
                    />

                    {/* Lecture Auditorium Display Board & Instructor Podium */}
                    <g transform="translate(480, 320)">
                      {/* Big Display Screen */}
                      <polygon points="0,0 70,-40 70,-100 0,-60" fill="#064e3b" stroke="#047857" strokeWidth="1" />
                      {activeStage >= 3 && (
                        <g>
                          <line x1="10" y1="-50" x2="60" y2="-80" stroke="#34d399" strokeWidth="1.5" />
                          <circle cx="35" cy="-65" r="4" fill="#6ee7b7" />
                          <text x="12" y="-20" fill="#ffffff" fontSize="6.5" fontFamily="monospace">CCIE TOPOLOGY</text>
                        </g>
                      )}
                      {/* Instructor Podium */}
                      <polygon points="20,10 40,-2 40,20 20,32" fill="#047857" stroke="#065f46" strokeWidth="1" />
                    </g>

                    <text x="470" y="440" fill="#10b981" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      WING C: CCIE MENTORSHIP
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* ROOM 4: 24/7 STUDENT PRACTICE LAB (South-West Room)            */}
                  {/* Reveals in Stage 04+                                         */}
                  {/* ============================================================== */}
                  <g 
                    opacity={activeStage >= 4 ? "1" : "0.25"} 
                    style={{ transition: 'opacity 0.6s ease, transform 0.6s ease' }}
                  >
                    {/* Room Floor Boundary */}
                    <polygon 
                      points="200,405 350,490 200,405 90,342" 
                      fill={activeStage >= 4 ? "#eff6ff" : "#f1efe9"} 
                      stroke={activeStage >= 4 ? "#3b82f6" : "#cbd5e1"} 
                      strokeWidth="1" 
                    />

                    {/* Student Console Workstations */}
                    <g transform="translate(160, 370)">
                      {/* Pod Desk 01 */}
                      <polygon points="0,0 40,-22 65,-8 25,14" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1" />
                      <polygon points="0,0 25,14 25,28 0,14" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1" />
                      <polygon points="25,14 65,-8 65,6 25,28" fill="#1e40af" stroke="#172554" strokeWidth="1" />

                      {/* Monitor Screen */}
                      <polygon points="15,-10 30,-18 30,-35 15,-27" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                      {activeStage >= 4 && (
                        <circle cx="22" cy="-22" r="2" fill="#22c55e" />
                      )}
                    </g>

                    <text x="120" y="415" fill="#3b82f6" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      WING D: 24/7 STUDENT PODS
                    </text>
                  </g>

                  {/* ============================================================== */}
                  {/* STAGE 05 CLIMAX: INTERCONNECTED ECOSYSTEM PULSE BEAMS          */}
                  {/* ============================================================== */}
                  {activeStage >= 5 && (
                    <g stroke="#0b63e5" strokeWidth="2" strokeDasharray="4 3" opacity="0.9">
                      {/* Central Convergence Hub */}
                      <circle cx="350" cy="320" r="14" fill="#0b63e5" fillOpacity="0.15" stroke="#0b63e5" strokeWidth="2" />
                      <circle cx="350" cy="320" r="5" fill="#0b63e5" />
                      
                      {/* Beams connecting all 4 wings */}
                      <line x1="200" y1="230" x2="350" y2="320" />
                      <line x1="420" y1="220" x2="350" y2="320" stroke="#ea580c" />
                      <line x1="510" y1="350" x2="350" y2="320" stroke="#10b981" />
                      <line x1="200" y1="390" x2="350" y2="320" stroke="#3b82f6" />
                    </g>
                  )}

                  {/* Central Dimensional Callout */}
                  <line x1="50" y1="340" x2="350" y2="510" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="170" y="450" fill="#64748b" fontSize="8" fontFamily="monospace">
                    5,000+ SQ. FT. DATACENTER ACADEMY
                  </text>
                </svg>

                {/* Made Good Signature: Corner Photo Cutaway with FIG. Label */}
                <div className={styles.cornerPhotoCutaway}>
                  <div className={styles.cutawayImgWrapper}>
                    <img 
                      src={current.photo} 
                      alt={current.photoCaption} 
                      className={styles.cutawayImg} 
                    />
                  </div>
                  <div className={styles.cutawayMeta}>
                    <span className={styles.cutawayFig}>{current.fig}</span>
                    <span className={styles.cutawayCaption}>{current.photoCaption}</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Bottom Stepper Bar (Made Good Dash Segments) */}
        <div className={styles.bottomStepperBar}>
          <div className={styles.stepperTracks}>
            {stages.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => jumpToStage(idx)}
                className={`${styles.stepBtn} ${idx === activeStage ? styles.stepBtnActive : ''} ${idx < activeStage ? styles.stepBtnPassed : ''}`}
                aria-label={`Jump to ${st.fig}`}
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
