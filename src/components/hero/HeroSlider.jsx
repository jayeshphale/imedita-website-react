import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Award, Download, CheckCircle2, Server, Cpu } from 'lucide-react';
import { HeroTrainersStage } from './HeroTrainersStage';
import { trackLandingEvent } from '../../utils/seoHelpers';
import careerRoadmapImg from '../../assets/career-roadmap.webp';
import serverEngineerImg from '../../assets/server-datacenter-engineer.webp';
import examTeamImg from '../../assets/exam-vouchers-team.webp';

const SLIDES_DATA = [
  {
    id: 0,
    badge: {
      text: 'UPGRADE YOUR SKILLS',
      variant: 'light'
    },
    headline: (
      <>
        GET TRAINED BY <br className="hero-br-desktop" />
        <span className="hero-headline-highlight">CERTIFIED &amp;</span> <br className="hero-br-desktop" />
        <span className="hero-headline-highlight">WORLD CLASS</span> <br className="hero-br-desktop" />
        INSTRUCTORS.
      </>
    ),
    subheadline: 'Learn from top industry experts with hands-on programs designed to fast-track your career.',
    primaryCta: 'Explore Our Courses',
    primaryHref: '/courses/',
    secondaryCta: 'Talk to an Expert',
    secondaryDemoCourse: 'Course Consultation',
    secondaryIcon: null,
    imageType: 'interactive-trainers',
    altText: 'I-MEDITA Certified & World Class Cisco Instructors',
    statusBadge: {
      tag: 'ACTIVE BATCH',
      title: 'CCNA & CCNP Live Labs',
      pill: 'LIVE INSTRUCTOR LED',
      dotColor: '#10B981'
    }
  },
  {
    id: 1,
    badge: {
      text: 'CAREER ASSURED TRAINING',
      variant: 'dark',
      icon: 'medal'
    },
    headline: (
      <>
        ENROLL IN OUR <br className="hero-br-desktop" />
        <span className="hero-headline-highlight">JOB GUARANTEED PROGRAM</span> <br className="hero-br-desktop" />
        &amp; BECOME EMPLOYABLE.
      </>
    ),
    subheadline: 'Master in-demand skills through real-time industry projects, rigorous practical lab training, and complete placement assistance.',
    primaryCta: 'Explore Courses',
    primaryHref: '/course-category/job-guarantee-courses/',
    secondaryCta: 'Download Syllabus',
    secondaryDemoCourse: 'Job Guaranteed Track Syllabus',
    secondaryIcon: 'download',
    trustType: 'checkpoints',
    trustCheckpoints: [
      '100% Placement Assistance',
      'Hands-on Lab Practice'
    ],
    image: careerRoadmapImg,
    imageClass: 'hero-roadmap-graphic',
    altText: 'I-MEDITA Job Guaranteed Career Roadmap & Training',
    statusBadge: {
      tag: 'CAREER ASSURED',
      title: '100% Placement Drives',
      pill: 'TOP HIRING PARTNERS',
      dotColor: '#0066FF'
    }
  },
  {
    id: 2,
    badge: {
      text: 'ENTERPRISE IT & NETWORKING LABS',
      variant: 'light',
      icon: 'server'
    },
    headline: (
      <>
        SHAPING CAREERS, <br className="hero-br-desktop" />
        <span className="hero-headline-highlight">EMPOWERING FUTURE.</span>
      </>
    ),
    subheadline: 'Train on real enterprise server racks, Cisco routers, and modern cloud topologies with live industrial hands-on exposure.',
    primaryCta: 'Talk to Our Experts',
    primaryDemoCourse: 'Physical Rack & Lab Training',
    secondaryCta: 'View Lab Infrastructure',
    secondaryAnchor: 'labs',
    secondaryIcon: 'cpu',
    trustType: 'checkpoints',
    trustCheckpoints: [
      'Live Dedicated Server Racks',
      '24/7 Remote Lab Access'
    ],
    imageType: 'hardware-card',
    image: serverEngineerImg,
    altText: 'Network Engineer configuring Cisco server rack',
    statusBadge: {
      tag: 'HARDWARE LAB',
      title: 'Cisco & Cloud Topology',
      pill: '100% LIVE HARDWARE',
      dotColor: '#06B6D4'
    }
  },
  {
    id: 3,
    badge: {
      text: 'AUTHORIZED CERTIFICATION PARTNER',
      variant: 'light'
    },
    headline: (
      <>
        OFFICIAL DISCOUNTED <br className="hero-br-desktop" />
        <span className="hero-headline-highlight">CISCO &amp; EC-COUNCIL</span> <br className="hero-br-desktop" />
        <span className="hero-headline-highlight">EXAM VOUCHERS</span> <br className="hero-br-desktop" />
        FOR INDIA.
      </>
    ),
    subheadline: 'Genuine single-use exam vouchers for Cisco CCNA, CCNP, CEH v13, CompTIA Security+, AWS & Fortinet with fast email delivery.',
    primaryCta: 'Get Exam Vouchers',
    primaryHref: '/vouchers/',
    secondaryCta: 'Compare Vendor Vouchers',
    secondaryHref: '/voucher/cisco/',
    secondaryIcon: null,
    image: examTeamImg,
    imageClass: 'hero-exam-team-cutout',
    altText: 'Cisco & EC-Council Global Exam Certification Advisors',
    statusBadge: {
      tag: 'OFFICIAL VOUCHERS',
      title: 'Authorized Voucher Desk',
      pill: '05–20% OFFICIAL SAVINGS',
      dotColor: '#8B5CF6'
    }
  }
];

export function HeroSlider({ onOpenDemo }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTrainerInteracting, setIsTrainerInteracting] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const touchEndX = useRef(null);
  const touchEndY = useRef(null);

  // Auto-play interval (pauses when hovering slider or interacting with a trainer)
  useEffect(() => {
    if (isPaused || isTrainerInteracting) return;

    const timer = setInterval(() => {
      setIsTrainerInteracting(false);
      setCurrentSlide((prev) => (prev + 1) % SLIDES_DATA.length);
    }, 8000);

    return () => clearInterval(timer);
  }, [isPaused, isTrainerInteracting]);

  const goToPrev = () => {
    setIsTrainerInteracting(false);
    setCurrentSlide((prev) => (prev === 0 ? SLIDES_DATA.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setIsTrainerInteracting(false);
    setCurrentSlide((prev) => (prev + 1) % SLIDES_DATA.length);
  };

  // Keyboard accessibility (ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') {
        goToPrev();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Robust Touch Swipe Handlers for Mobile & Tablet
  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = (touchStartY.current || 0) - (touchEndY.current || 0);

    // Only swipe if horizontal swipe is dominant and > 38px
    if (Math.abs(diffX) > 38 && Math.abs(diffX) > Math.abs(diffY) * 1.25) {
      if (diffX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    touchStartY.current = null;
    touchEndY.current = null;
  };

  const slide = SLIDES_DATA[currentSlide];

  return (
    <section 
      className="hero-slider-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="I-MEDITA Hero Showcase"
    >
      {/* =========================================================================
          1. BACKGROUND GRAPHICS & VECTOR ACCENTS (RAZORPAY STYLE)
          ========================================================================= */}
      
      {/* Subtle Radial Glow behind subject */}
      <div className="hero-radial-glow" aria-hidden="true" />

      {/* Razorpay-style Concentric Orbit Rings */}
      <div className="hero-orbit-inner" aria-hidden="true" />
      <div className="hero-orbit-outer" aria-hidden="true" />

      {/* Floating Glowing Accent Spheres */}
      <span className="hero-dot-blue" aria-hidden="true" />
      <span className="hero-dot-cyan" aria-hidden="true" />
      <span className="hero-dot-teal" aria-hidden="true" />

      {/* Left Subtle Ambient Sweeps (Vector Curves) */}
      <svg
        className="hero-bg-curves"
        viewBox="0 0 500 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M-100,50 C120,120 220,320 180,650"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <path
          d="M-50,0 C200,160 300,400 240,650"
          stroke="#94A3B8"
          strokeWidth="0.8"
          strokeDasharray="4 4"
        />
        <path
          d="M0,-50 C260,200 360,460 300,680"
          stroke="#E2E8F0"
          strokeWidth="0.6"
        />
      </svg>

      {/* Full-Bleed Technical Blueprint Grid Mesh (Spans Entire Slide Background) */}
      <div className="hero-grid-overlay heroGridOverlay" aria-hidden="true" />

      {/* =========================================================================
          2. SLIDE CONTENT GRID
          ========================================================================= */}
      <div className="hero-slider-container">
        
        {/* Left Column: Copy & Actions */}
        <div className="hero-content-col" key={slide.id}>
          
          {/* Pill Badge (Light or Dark Variant with Medal or Server Icon) */}
          <div className={`hero-badge ${slide.badge.variant || 'light'}`}>
            {slide.badge.icon === 'medal' && (
              <Award className="hero-badge-medal" size={15} strokeWidth={2.5} />
            )}
            {slide.badge.icon === 'server' && (
              <Server className="hero-badge-server" size={14} strokeWidth={2.4} style={{ color: '#0284C7', marginRight: 2 }} />
            )}
            <span>{slide.badge.text}</span>
          </div>

          {/* Main Headline */}
          <h1 className="hero-headline">
            {slide.headline}
          </h1>

          {/* Subheadline */}
          <p className="hero-subheadline">
            {slide.subheadline}
          </p>

          {/* Action Buttons & Trust Marker */}
          <div className="hero-cta-row">
            {/* Primary Action Button */}
            <button
              type="button"
              className="hero-btn-primary"
              onClick={() => {
                trackLandingEvent('cta_click', { location: 'hero_primary', slide: slide.id, label: slide.primaryCta });
                if (slide.primaryHref) {
                  navigate(slide.primaryHref);
                } else {
                  onOpenDemo(slide.primaryDemoCourse || slide.primaryCta);
                }
              }}
            >
              <span>{slide.primaryCta}</span>
              <ArrowUpRight className="hero-btn-icon" aria-hidden="true" />
            </button>

            {/* Secondary Action Button */}
            <button
              type="button"
              className="hero-btn-secondary"
              onClick={() => {
                trackLandingEvent('cta_click', { location: 'hero_secondary', slide: slide.id, label: slide.secondaryCta });
                if (slide.secondaryHref) {
                  navigate(slide.secondaryHref);
                } else if (slide.secondaryAnchor) {
                  const target = document.getElementById(slide.secondaryAnchor);
                  if (target) {
                    if (window.__lenis) {
                      window.__lenis.scrollTo(target, { offset: -70 });
                    } else {
                      target.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                } else {
                  onOpenDemo(slide.secondaryDemoCourse || slide.secondaryCta);
                }
              }}
            >
              {slide.secondaryIcon === 'download' && (
                <Download size={15} strokeWidth={2.2} style={{ marginRight: 6 }} aria-hidden="true" />
              )}
              {slide.secondaryIcon === 'cpu' && (
                <Cpu size={15} strokeWidth={2.2} style={{ marginRight: 6, color: '#475569' }} aria-hidden="true" />
              )}
              <span>{slide.secondaryCta}</span>
            </button>
          </div>

          {/* Micro Trust Checkpoints (Checkmarks for Placement/Labs) */}
          {slide.trustType === 'checkpoints' && slide.trustCheckpoints && (
            <div className="hero-trust-checkpoints">
              {slide.trustCheckpoints.map((pt, i) => (
                <div key={i} className="hero-trust-check-item">
                  <CheckCircle2 className="hero-check-icon" size={17} strokeWidth={2.4} />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Right Column: Interactive Trainers Stage, Hardware Card, or Cutout */}
        <div className="hero-image-col">
          {slide.imageType === 'interactive-trainers' ? (
            <HeroTrainersStage key={slide.id} onInteractionChange={setIsTrainerInteracting} />
          ) : slide.imageType === 'hardware-card' ? (
            <div className="hero-hardware-card-wrapper">
              <div className="hero-hardware-card-frame">
                <img
                  src={slide.image}
                  alt={slide.altText}
                  className="hero-hardware-img"
                  fetchPriority={slide.id === 0 ? "high" : "auto"}
                  decoding="async"
                />
              </div>
            </div>
          ) : (
            <img
              src={slide.image}
              alt={slide.altText}
              className={slide.imageClass || 'hero-instructor-cutout'}
              fetchPriority={slide.id === 0 ? "high" : "auto"}
              decoding="async"
            />
          )}

          {/* Floating UI status pill badge (Razorpay style with gentle bobbing) */}
          {slide.statusBadge && (
            <div 
              className="hero-floating-status-badge"
              aria-label="Status Badge"
            >
              <div className="hero-floating-badge-header">
                <span 
                  className="hero-floating-pulse-dot" 
                  style={{ backgroundColor: slide.statusBadge.dotColor || '#10B981', color: slide.statusBadge.dotColor || '#10B981' }} 
                />
                <span className="hero-floating-tag">{slide.statusBadge.tag}</span>
              </div>
              <span className="hero-floating-title">{slide.statusBadge.title}</span>
              <span className="hero-floating-pill">{slide.statusBadge.pill}</span>
            </div>
          )}
        </div>

      </div>

      {/* =========================================================================
          3. SLIDER CONTROLS (FROSTED CHEVRONS & PILL PAGINATION)
          ========================================================================= */}
      
      {/* Previous Slide Chevron */}
      <button 
        type="button"
        aria-label="Previous slide"
        className="hero-nav-arrow prev"
        onClick={goToPrev}
      >
        <ChevronLeft size={22} strokeWidth={2.4} />
      </button>

      {/* Next Slide Chevron */}
      <button 
        type="button"
        aria-label="Next slide"
        className="hero-nav-arrow next"
        onClick={goToNext}
      >
        <ChevronRight size={22} strokeWidth={2.4} />
      </button>

      {/* Bottom Center Pill Pagination Indicators */}
      <div className="hero-pagination" role="tablist" aria-label="Slider Pagination">
        {SLIDES_DATA.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={currentSlide === idx}
            aria-label={`Go to slide ${idx + 1}`}
            className={`hero-dot-btn ${currentSlide === idx ? 'active' : ''}`}
            onClick={() => {
              setIsTrainerInteracting(false);
              setCurrentSlide(idx);
            }}
          />
        ))}
      </div>
    </section>
  );
}
