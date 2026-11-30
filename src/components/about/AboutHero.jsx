import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowUpRight,
  Users, 
  ChevronRight, 
  Home, 
  Award, 
  Server, 
  CheckCircle2,
  Play,
  ShieldCheck,
  Star,
  Activity,
  Layers,
  MapPin,
  Cpu,
  Eye,
  Sliders,
  Terminal,
  Compass,
  Radio,
  Search
} from 'lucide-react';
import styles from './AboutHero.module.css';

/**
 * MADE GOOD INSPIRED ARCHITECTURAL ABOUT HERO
 * Concept: "Where Network Blueprints Become Live Production Hardware"
 * Features:
 * - Architectural technical drafting canvas with isometric blueprint lines & coordinates
 * - Interactive Mode Switcher: [📐 Blueprint Wireframe] ⇄ [⚡ Live Physical Hardware]
 * - Overlaid 3D perspective wireframe schematics and FIG. 01-04 equipment callouts
 * - Editorial high-fashion typography paired with precision technical monospace metadata
 * - Interactive curriculum search chips ("Describe your career target:")
 * - Integrated 4-pillar architectural telemetry dock
 */
export function AboutHero({ onOpenDemo }) {
  // 'hybrid' (both wireframe + photo), 'blueprint' (technical wireframe), 'hardware' (full-color live photo)
  const [viewMode, setViewMode] = useState('hybrid');
  const [activeCallout, setActiveCallout] = useState('nexus');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -70 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const callouts = [
    {
      id: 'nexus',
      fig: 'FIG. 01',
      title: 'Cisco Nexus 9300-FX3',
      role: '100G Spine-Leaf Datacenter Fabric',
      spec: '3.6 Tbps Wire-Speed • VXLAN-EVPN',
      top: '22%',
      left: '74%',
      cardPlacement: 'cardLeft',
      details: 'Spine-and-leaf datacenter switching with wire-speed 100G QSFP28 uplinks. Zero simulators.'
    },
    {
      id: 'isr',
      fig: 'FIG. 02',
      title: 'Cisco ISR 4451-X',
      role: 'Enterprise SD-WAN & Edge Gateway',
      spec: '2 Gbps Encrypted IPsec • Dual PSUs',
      top: '44%',
      left: '84%',
      cardPlacement: 'cardLeft',
      details: 'Hardware-accelerated crypto routing engine running Cisco Catalyst SD-WAN controllers.'
    },
    {
      id: 'paloalto',
      fig: 'FIG. 03',
      title: 'Palo Alto PA-3220',
      role: 'Next-Gen Firewall HA Pair',
      spec: '5 Gbps Threat Prevention • Active/Passive',
      top: '68%',
      left: '78%',
      cardPlacement: 'cardLeft',
      details: 'Layer 7 App-ID inspection, WildFire zero-day cloud sandboxing & stateful failover.'
    },
    {
      id: 'patching',
      fig: 'FIG. 04',
      title: 'Structured Fiber & Console Hub',
      role: 'Multi-Vendor Datacenter Cabling',
      spec: 'Cat6A / Single-Mode LC Optical Fiber',
      top: '84%',
      left: '76%',
      cardPlacement: 'cardLeft',
      details: 'Students physically route, terminate, and test real fiber and copper console interconnects.'
    }
  ];

  const quickSearches = [
    { label: 'Cisco CCNA (200-301)', section: 'why-choose-imedita' },
    { label: 'CCNP Enterprise & SD-WAN', section: 'why-choose-imedita' },
    { label: 'Palo Alto Next-Gen Firewall', section: 'virtual-lab-tour' },
    { label: '42U Physical Rack Pods', section: 'virtual-lab-tour' },
    { label: 'Meet CCIE Instructors', section: 'expert-trainers' }
  ];

  return (
    <section className={styles.architecturalHero} aria-label="I-Medita Architectural About Hero">
      
      {/* 1. Technical Drafting Canvas Background */}
      <div className={styles.isometricGrid} aria-hidden="true" />
      <div className={styles.ambientAtmosphere} aria-hidden="true">
        <div className={styles.softGlowSphere} />
        <div className={styles.fineCrosshairs} />
      </div>

      <div className={styles.container}>
        
        {/* Top Technical Metadata Header Strip */}
        <div className={styles.topMetadataBar}>
          <div className={styles.metadataItem}>
            <span className={styles.metaKey}>PROJECT:</span>
            <span className={styles.metaVal}>I-MEDITA DATACENTER FACILITY · PUNE</span>
          </div>
          <div className={styles.metaDivider}>/</div>
          <div className={styles.metadataItem}>
            <span className={styles.metaKey}>COORDINATES:</span>
            <span className={styles.metaVal}>18.5590° N, 73.7788° E</span>
          </div>
          <div className={styles.metaDivider}>/</div>
          <div className={styles.metadataItem}>
            <span className={styles.metaKey}>INFRASTRUCTURE:</span>
            <span className={styles.metaVal}>100% PHYSICAL MULTI-VENDOR</span>
          </div>
          <div className={styles.metaDivider}>/</div>
          <div className={styles.metadataLive}>
            <span className={styles.liveGreenBeacon} />
            <span>FACILITY ONLINE 24/7</span>
          </div>
        </div>

        {/* Breadcrumb Navigation */}
        <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
          <ol className={styles.breadcrumbList}>
            <li className={styles.breadcrumbItem}>
              <Link to="/" className={styles.breadcrumbLink} title="Home">
                <Home size={12} className={styles.homeIcon} />
                <span>Home</span>
              </Link>
            </li>
            <li className={styles.breadcrumbItem}>
              <ChevronRight size={12} className={styles.breadcrumbChevron} aria-hidden="true" />
              <span className={styles.breadcrumbCurrent} aria-current="page">
                About I-Medita
              </span>
            </li>
          </ol>
        </nav>

        {/* Main Stage Grid */}
        <div className={styles.heroStageGrid}>
          
          {/* LEFT: Editorial Architectural Narrative */}
          <div className={styles.narrativeCol}>
            
            {/* Figure Tag */}
            <div className={styles.figureEyebrow}>
              <Compass size={13} className={styles.compassIcon} />
              <span>FIG. 00 · ARCHITECTURAL PROSPECTUS · EST. 2014</span>
            </div>

            {/* Monumental Editorial Headline */}
            <h1 className={styles.editorialHeadline}>
              Where Network Blueprints <br />
              <span className={styles.editorialItalic}>
                Become Live Production Hardware.
              </span>
            </h1>

            {/* Architectural Subtitle */}
            <p className={styles.leadNarrative}>
              At I-Medita, we bridge the divide between theoretical textbook slides and mission-critical 
              enterprise engineering. Step inside Maharashtra's premier physical Cisco datacenter lab in Baner, Pune—where 
              every topology is cabled, configured, and troubleshot directly on live multi-vendor hardware.
            </p>

            {/* CTA Button Trio */}
            <div className={styles.ctaRow}>
              <button 
                type="button"
                onClick={() => scrollToSection('virtual-lab-tour')}
                className={styles.architectBtnPrimary}
                title="Inspect our physical Cisco hardware racks in the interactive lab tour"
              >
                <span>Explore Training Programs</span>
                <ArrowUpRight size={16} className={styles.ctaArrow} />
              </button>

              <button 
                type="button"
                onClick={() => scrollToSection('expert-trainers')}
                className={styles.architectBtnSecondary}
                title="Meet our certified dual and triple CCIE network architects"
              >
                <Award size={15} />
                <span>Meet CCIE Architects</span>
              </button>

              <button 
                type="button"
                onClick={() => onOpenDemo && onOpenDemo('About Hero Architectural')}
                className={styles.architectBtnDemo}
                title="Book a free live classroom or online demo session"
              >
                <Play size={13} className={styles.playIcon} />
                <span>Book Free Demo</span>
              </button>
            </div>

            {/* Made Good Style: "Describe your career target" interactive query strip */}
            <div className={styles.quickQueryBox}>
              <div className={styles.quickQueryHeader}>
                <Search size={12} className={styles.searchIcon} />
                <span>Jump straight to technical specifications:</span>
              </div>
              <div className={styles.queryPillsList}>
                {quickSearches.map((qs, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSection(qs.section)}
                    className={styles.queryPillBtn}
                  >
                    <span>{qs.label}</span>
                    <ArrowRight size={11} className={styles.pillArrow} />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: Made Good Style Interactive Wireframe-to-Hardware Stage */}
          <div className={styles.interactiveStageCol}>
            
            {/* View Mode Switcher Pill */}
            <div className={styles.modeControlBar}>
              <div className={styles.modeSelector}>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`${styles.modeBtn} ${viewMode === 'blueprint' ? styles.modeActive : ''}`}
                >
                  <Compass size={13} />
                  <span>01 Blueprint Wireframe</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setViewMode('hybrid')}
                  className={`${styles.modeBtn} ${viewMode === 'hybrid' ? styles.modeActive : ''}`}
                >
                  <Layers size={13} />
                  <span>02 Architectural Hybrid</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setViewMode('hardware')}
                  className={`${styles.modeBtn} ${viewMode === 'hardware' ? styles.modeActive : ''}`}
                >
                  <Activity size={13} />
                  <span>03 Live Hardware</span>
                </button>
              </div>

              <div className={styles.scaleBadge}>
                <span>SCALE 1:1 REAL HARDWARE</span>
              </div>
            </div>

            {/* Master Drawing Board */}
            <div className={`${styles.masterDrawingBoard} ${styles[viewMode]}`}>
              
              {/* Technical Drawing Canvas Frame */}
              <div className={styles.drawingFrameHeader}>
                <div className={styles.drawingMeta}>
                  <span className={styles.dwgTitle}>DWG. NO: IMD-DC-42U-001</span>
                  <span className={styles.dwgRev}>REV. 2026.4</span>
                </div>
                <div className={styles.drawingSpecs}>
                  <span>EIA-310-D 19" STANDARD ENCLOSURE</span>
                </div>
              </div>

              {/* Central Visual Container with Morphing Wireframe / Photo */}
              <div className={styles.visualCanvasWrapper}>
                
                {/* 1. Underlying Real Photograph */}
                <img 
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg" 
                  alt="Student engineer inside 42U physical Cisco rack at I-Medita Baner Pune" 
                  className={`${styles.realPhotoLayer} ${viewMode === 'blueprint' ? styles.photoHidden : ''}`}
                  loading="eager"
                  fetchPriority="high"
                />

                {/* 2. Architectural CAD Wireframe Overlay (Made Good style fine perspective lines) */}
                <svg 
                  className={`${styles.blueprintSvgOverlay} ${viewMode === 'hardware' ? styles.svgHidden : ''}`}
                  viewBox="0 0 600 420" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Subtle Precision Registration Marks */}
                  <g opacity="0.4" stroke="currentColor">
                    {/* Top-Left */}
                    <path d="M12 24 H28 M20 16 V32" strokeWidth="1" />
                    {/* Top-Right */}
                    <path d="M572 24 H588 M580 16 V32" strokeWidth="1" />
                    {/* Bottom-Left */}
                    <path d="M12 396 H28 M20 388 V404" strokeWidth="1" />
                    {/* Bottom-Right */}
                    <path d="M572 396 H588 M580 388 V404" strokeWidth="1" />
                  </g>

                  {/* Floor Isometric Baseline Perspective */}
                  <path 
                    d="M30 400 L240 370 L570 370" 
                    stroke="currentColor" 
                    strokeWidth="0.8" 
                    strokeDasharray="3 3" 
                    opacity="0.3" 
                  />

                  {/* 42U Rack Isometric Enclosure (Clean architectural bounding box) */}
                  <g opacity="0.85">
                    {/* Front Face */}
                    <rect x="380" y="40" width="170" height="340" stroke="currentColor" strokeWidth="1" strokeDasharray="5 3" />
                    {/* Perspective Depth Projection */}
                    <line x1="380" y1="40" x2="410" y2="20" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="550" y1="40" x2="580" y2="20" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="410" y1="20" x2="580" y2="20" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                    <line x1="550" y1="380" x2="580" y2="360" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="580" y1="20" x2="580" y2="360" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                  </g>

                  {/* RU Bay Divisions (Subtle slot markers) */}
                  <g opacity="0.5" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3">
                    <line x1="385" y1="100" x2="545" y2="100" />
                    <line x1="385" y1="170" x2="545" y2="170" />
                    <line x1="385" y1="240" x2="545" y2="240" />
                    <line x1="385" y1="310" x2="545" y2="310" />
                  </g>

                  {/* Datacenter Dimension Annotation */}
                  <g opacity="0.75" stroke="#f59e0b">
                    <line x1="565" y1="40" x2="565" y2="380" strokeWidth="0.9" />
                    <path d="M560 40 H570 M560 380 H570" strokeWidth="0.9" />
                  </g>
                  <text 
                    x="565" 
                    y="210" 
                    fill="#f59e0b" 
                    fontSize="9" 
                    fontFamily="monospace" 
                    fontWeight="600" 
                    transform="rotate(-90 565 210)"
                    letterSpacing="0.8"
                  >
                    42U (2,000mm)
                  </text>
                </svg>

                {/* 3. Interactive Equipment Callout Hotspots */}
                {callouts.map((c) => {
                  const isSelected = activeCallout === c.id;
                  return (
                    <div
                      key={c.id}
                      className={`${styles.hotspotAnchor} ${isSelected ? styles.hotspotSelected : ''} ${styles[c.cardPlacement] || ''}`}
                      style={{ top: c.top, left: c.left }}
                      onMouseEnter={() => setActiveCallout(c.id)}
                      onClick={() => setActiveCallout(c.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${c.fig}: ${c.title}`}
                    >
                      <button type="button" className={styles.pinTrigger}>
                        <span className={styles.pinPulseEffect} />
                        <span className={styles.pinDot} />
                        <span className={styles.pinFigLabel}>{c.fig}</span>
                      </button>

                      {/* Tooltip Card (Made Good Technical Drawing Card Style) */}
                      <div className={styles.technicalCardTooltip}>
                        <div className={styles.cardFigHeader}>
                          <span className={styles.figBadge}>{c.fig}</span>
                          <span className={styles.specLabel}>{c.spec}</span>
                        </div>
                        <h4 className={styles.cardDeviceName}>{c.title}</h4>
                        <p className={styles.cardDeviceRole}>{c.role}</p>
                        <p className={styles.cardDeviceDesc}>{c.details}</p>
                      </div>
                    </div>
                  );
                })}

                {/* Bottom Left Architectural Location Stamp */}
                <div className={styles.drawingStampBox}>
                  <div className={styles.stampHeader}>
                    <MapPin size={11} className={styles.stampPinIcon} />
                    <span>BANER DATACENTER LAB · PUNE</span>
                  </div>
                  <span className={styles.stampSub}>5,000+ SQ. FT. PHYSICAL LAB ENCLOSURE</span>
                </div>

              </div>

              {/* Technical Drawing Footer Bar */}
              <div className={styles.drawingFooter}>
                <div className={styles.activeFigCallout}>
                  <span className={styles.calloutActiveFig}>
                    {callouts.find(c => c.id === activeCallout)?.fig}:
                  </span>
                  <span className={styles.calloutActiveName}>
                    {callouts.find(c => c.id === activeCallout)?.title}
                  </span>
                  <span className={styles.calloutActiveRole}>
                    ({callouts.find(c => c.id === activeCallout)?.role})
                  </span>
                </div>

                <button 
                  type="button"
                  onClick={() => scrollToSection('virtual-lab-tour')}
                  className={styles.inspectRackLink}
                >
                  <span>Inspect All 42U Appliances</span>
                  <ArrowRight size={12} />
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* 4. Architectural Institutional Telemetry Dock (Made Good Drafting Table Style) */}
        <div className={styles.architecturalTelemetryDock}>
          <div className={styles.telemetryGrid}>
            
            <div className={styles.telemetryItem}>
              <div className={styles.telemetryFigure}>FIG. 10+</div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryVal}>10+ Years</span>
                <span className={styles.telemetryTitle}>Training Excellence</span>
                <span className={styles.telemetryDesc}>Founded 2014 in Pune</span>
              </div>
            </div>

            <div className={styles.telemetryItem}>
              <div className={styles.telemetryFigure}>FIG. 10K</div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryVal}>10,000+</span>
                <span className={styles.telemetryTitle}>Certified Alumni</span>
                <span className={styles.telemetryDesc}>Deployed in 20+ Countries</span>
              </div>
            </div>

            <div className={styles.telemetryItem}>
              <div className={styles.telemetryFigure}>FIG. 200+</div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryVal}>200+ Colleges</span>
                <span className={styles.telemetryTitle}>Academic Workshops</span>
                <span className={styles.telemetryDesc}>50,000+ Students Mentored</span>
              </div>
            </div>

            <div className={styles.telemetryItem}>
              <div className={styles.telemetryFigure}>FIG. 4.9★</div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryVal}>4.9 / 5.0</span>
                <span className={styles.telemetryTitle}>Verified Public Rating</span>
                <span className={styles.telemetryDesc}>11,200+ Student Reviews</span>
              </div>
            </div>

            <div className={styles.telemetryItem}>
              <div className={styles.telemetryFigure}>FIG. ZERO</div>
              <div className={styles.telemetryContent}>
                <span className={styles.telemetryVal}>0% Simulators</span>
                <span className={styles.telemetryTitle}>100% Real Hardware</span>
                <span className={styles.telemetryDesc}>Physical Multi-Vendor CLI</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutHero;
