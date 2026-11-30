import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Users, 
  ChevronRight, 
  Home, 
  Award, 
  Server, 
  CheckCircle2,
  Play,
  Layers,
  Activity,
  ShieldCheck,
  Globe2,
  Cpu,
  Radio,
  MapPin
} from 'lucide-react';
import styles from './AboutHero.module.css';

/**
 * REIMAGINED: Premium Corporate About Hero
 * Features:
 * - Enterprise Headline: "Empowering Professionals. Building Tomorrow's Technology Leaders."
 * - Interactive 3-Stage Visual Showcase (Datacenter Lab, CCIE Mentorship, 24/7 Global Remote Access)
 * - Layered glassmorphic telemetry cards with real hardware status
 * - Professional floating ambient particles and subtle tech grid
 * - Instant scroll navigation to Key Sections (Virtual Lab, CCIE Faculty, Demo)
 */
export function AboutHero({ onOpenDemo }) {
  const [activeView, setActiveView] = useState('datacenter');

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

  const showcaseViews = {
    datacenter: {
      id: 'datacenter',
      tabLabel: 'Datacenter Lab',
      tabIcon: Server,
      badge: 'MAHARASHTRA’S #1 CISCO LAB',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg',
      imageAlt: 'Physical Cisco and Multi-Vendor Hardware Racks in Baner, Pune',
      cardTop: {
        icon: Cpu,
        title: '42U Enterprise Racks',
        desc: 'Cisco Nexus 9K, ISR 4451, Palo Alto PA-3220',
        status: 'LIVE HARDWARE'
      },
      cardBottom: {
        icon: Activity,
        title: '100% Zero-Simulator Policy',
        desc: 'Direct serial & SSH CLI console access in Pune'
      }
    },
    mentorship: {
      id: 'mentorship',
      tabLabel: 'CCIE Mentorship',
      tabIcon: Award,
      badge: 'DUAL & TRIPLE CCIE FACULTY',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg',
      imageAlt: 'Interactive CCIE Guided Hands-on Classroom Mentorship',
      cardTop: {
        icon: Award,
        title: 'Elite Working Architects',
        desc: 'Saurabh Yadav #46962, Baldev Singh #37094',
        status: 'ACTIVE BATCHES'
      },
      cardBottom: {
        icon: Users,
        title: '15+ Years Avg. Experience',
        desc: 'Real enterprise incident scenarios, not textbook theory'
      }
    },
    remote: {
      id: 'remote',
      tabLabel: 'Global 24/7 Pods',
      tabIcon: Globe2,
      badge: 'WORLDWIDE REMOTE ACCESS',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg',
      imageAlt: 'Low-latency bare-metal remote lab pods connecting to Pune datacenter',
      cardTop: {
        icon: Globe2,
        title: '20+ Countries Connected',
        desc: 'Dedicated individual pods with <30ms latency',
        status: 'ONLINE 24/7'
      },
      cardBottom: {
        icon: ShieldCheck,
        title: 'Round-the-Clock Lab Access',
        desc: 'Practice anytime from home on real Pune hardware'
      }
    }
  };

  const currentView = showcaseViews[activeView];

  return (
    <section className={styles.heroSection} aria-label="About I-Medita Corporate Hero">
      {/* Background Atmosphere: Subtle Corporate Grid & Professional Ambient Particles */}
      <div className={styles.subtleGrid} aria-hidden="true" />
      <div className={styles.auroraGlow} aria-hidden="true" />
      
      {/* Professional Ambient Particles */}
      <div className={styles.ambientAtmosphere} aria-hidden="true">
        <div className={`${styles.glowOrb} ${styles.glowOrb1}`} />
        <div className={`${styles.glowOrb} ${styles.glowOrb2}`} />

        <div className={`${styles.techParticle} ${styles.particle1}`} />
        <div className={`${styles.techParticle} ${styles.particle2}`} />
        <div className={`${styles.techParticle} ${styles.particle3}`} />
        <div className={`${styles.techParticle} ${styles.particle4}`} />
      </div>

      <div className={styles.container}>
        {/* Breadcrumb Navigation */}
        <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
          <ol className={styles.breadcrumbList}>
            <li className={styles.breadcrumbItem}>
              <Link to="/" className={styles.breadcrumbLink} title="Home">
                <Home size={13} className={styles.homeIcon} />
                <span>Home</span>
              </Link>
            </li>
            <li className={styles.breadcrumbItem}>
              <ChevronRight size={13} className={styles.breadcrumbChevron} aria-hidden="true" />
              <span className={styles.breadcrumbCurrent} aria-current="page">
                About Us
              </span>
            </li>
          </ol>
        </nav>

        {/* Two-Column Corporate Layout */}
        <div className={styles.heroGrid}>
          
          {/* LEFT COLUMN: Mission, Headline & Action Trio */}
          <div className={styles.leftCol}>
            
            {/* Small Eyebrow Label with Pulsing Dot */}
            <div className={styles.eyebrowBadge}>
              <span className={styles.badgePulseDot} aria-hidden="true" />
              <Sparkles size={13} className={styles.badgeIcon} />
              <span className={styles.badgeText}>ABOUT I-MEDITA • EST. 2014</span>
            </div>

            {/* Main Headline */}
            <h1 className={styles.mainHeadline}>
              Empowering Professionals.{' '}
              <span className={styles.gradientAccent}>Building Tomorrow's Technology Leaders.</span>
            </h1>

            {/* Supporting Description */}
            <p className={styles.description}>
              At I-Medita, we bridge the gap between classroom theory and mission-critical enterprise engineering. 
              Learn directly on Maharashtra's largest physical multi-vendor datacenter lab under the mentorship of dual 
              and triple CCIE certified architects.
            </p>

            {/* CTA Action Group */}
            <div className={styles.actionGroup}>
              <button 
                type="button"
                onClick={() => scrollToSection('virtual-lab-tour')}
                className={styles.primaryBtn}
                title="Inspect our physical Cisco hardware racks in the interactive lab tour"
              >
                <Server size={16} />
                <span>Explore Our Programs</span>
                <ArrowRight size={15} className={styles.btnArrow} />
              </button>

              <button 
                type="button"
                onClick={() => scrollToSection('expert-trainers')}
                className={styles.secondaryBtn}
                title="Meet our certified dual and triple CCIE network architects"
              >
                <Award size={16} />
                <span>Meet Our Experts</span>
              </button>

              <button 
                type="button"
                onClick={() => onOpenDemo && onOpenDemo('About Us Hero')}
                className={styles.demoBtn}
                title="Book a free live classroom or online demo session"
              >
                <Play size={13} className={styles.playIcon} />
                <span>Book Free Demo</span>
              </button>
            </div>

            {/* Institutional Trust Highlights Strip */}
            <div className={styles.trustStrip}>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustIcon} />
                <span>10+ Years Legacy (2014–2026)</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustIcon} />
                <span>10,000+ Certified Alumni</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustIcon} />
                <span>4.9/5 Rating (11.2K+ Reviews)</span>
              </div>
              <div className={styles.trustDivider}>•</div>
              <div className={styles.trustItem}>
                <CheckCircle2 size={15} className={styles.trustIcon} />
                <span>100% Zero-Simulator Guarantee</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Multi-View Stage */}
          <div className={styles.rightCol}>
            
            {/* View Switcher Tabs */}
            <div className={styles.stageSwitcher}>
              {Object.values(showcaseViews).map((view) => {
                const Icon = view.tabIcon;
                const isActive = activeView === view.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveView(view.id)}
                    className={`${styles.switcherTab} ${isActive ? styles.switcherActive : ''}`}
                    aria-pressed={isActive}
                  >
                    <Icon size={14} className={styles.switcherIcon} />
                    <span>{view.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Visual Stage Container */}
            <div className={styles.stageWindow}>
              
              {/* Photo Display with Dark Gradient Overlay */}
              <div className={styles.stageImageWrapper}>
                <img 
                  key={currentView.image}
                  src={currentView.image} 
                  alt={currentView.imageAlt} 
                  className={styles.stageImage}
                  loading="eager"
                />
                <div className={styles.stageGradient} />

                {/* Top Badge Overlay */}
                <div className={styles.stageTopBadge}>
                  <Radio size={12} className={styles.stageRadioIcon} />
                  <span>{currentView.badge}</span>
                </div>

                {/* Floating Glass Card 1 (Top Right) */}
                <div className={styles.floatGlassTop}>
                  <div className={styles.floatGlassHeader}>
                    <div className={styles.floatGlassIconBox}>
                      <currentView.cardTop.icon size={15} />
                    </div>
                    <div className={styles.floatGlassMeta}>
                      <span className={styles.floatGlassTitle}>{currentView.cardTop.title}</span>
                      <span className={styles.floatGlassDesc}>{currentView.cardTop.desc}</span>
                    </div>
                  </div>
                  {currentView.cardTop.status && (
                    <div className={styles.floatGlassStatus}>
                      <span className={styles.greenPulseDot} />
                      <span>{currentView.cardTop.status}</span>
                    </div>
                  )}
                </div>

                {/* Floating Glass Card 2 (Bottom Left) */}
                <div className={styles.floatGlassBottom}>
                  <div className={styles.floatGlassIconBoxBlue}>
                    <currentView.cardBottom.icon size={15} />
                  </div>
                  <div className={styles.floatGlassMeta}>
                    <span className={styles.floatGlassTitle}>{currentView.cardBottom.title}</span>
                    <span className={styles.floatGlassDesc}>{currentView.cardBottom.desc}</span>
                  </div>
                </div>

              </div>

              {/* Bottom Caption Bar */}
              <div className={styles.stageFooter}>
                <div className={styles.locationMeta}>
                  <MapPin size={13} className={styles.pinIcon} />
                  <span>Aditi Samruddhi Building, Baner Road, Pune</span>
                </div>
                <button 
                  type="button" 
                  onClick={() => scrollToSection('virtual-lab-tour')}
                  className={styles.exploreLabLink}
                >
                  <span>Inspect Hardware Racks</span>
                  <ArrowRight size={12} />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutHero;
