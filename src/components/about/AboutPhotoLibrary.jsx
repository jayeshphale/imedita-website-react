import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Maximize2, 
  X, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  LayoutGrid, 
  Columns3, 
  Layers,
  Sparkles,
  Camera
} from 'lucide-react';
import styles from './AboutPhotoLibrary.module.css';

/**
 * ARCHITECTURAL ARCHIVE · AUTHENTIC CAMPUS & LAB PHOTOGRAPHY
 * - Curated Editorial Bento & Uniform Archive Grid Modes
 * - 100% Verified S3 Photos of Real Campus Infrastructure & Training in Baner, Pune
 * - Interactive Full-screen Lightbox with Keyboard Navigation (Prev/Next/Esc)
 * - Rich Hover Glass Telemetry, Micro-Interactions & Hardware Inspection Pills
 */
export function AboutPhotoLibrary() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [layoutMode, setLayoutMode] = useState('bento'); // 'bento' | 'grid'

  const photoCollection = [
    {
      id: 'photo-72',
      title: 'Physical Cisco Hardware Cabling & Patching',
      category: 'labs-hardware',
      categoryLabel: 'Hardware Bay',
      fig: 'FIG. 01 · HARDWARE BAY',
      description: 'Engineers terminating Cat6A copper patch bays and routing single-mode optical transceivers into live Cisco Nexus and Catalyst switching fabric.',
      location: 'Datacenter Engineering Bay · Baner, Pune',
      date: 'Active Rack Session',
      equipment: 'Cisco Nexus 9300, LC Optical Fiber, 42U Racks',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg'
    },
    {
      id: 'photo-70',
      title: 'Live CLI Terminal & Hardware Troubleshooting',
      category: 'labs-247',
      categoryLabel: '24×7 Practical Console',
      fig: 'FIG. 02 · 24×7 CONSOLE',
      description: 'Direct serial terminal session on physical router consoles to configure dynamic routing protocols (OSPF/BGP) and debug link convergence in real time.',
      location: 'Practical Console Station · Pune Campus',
      date: 'Hands-on CLI Practice',
      equipment: 'Cisco IOS-XE CLI, RS-232 Serial Adapters',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg'
    },
    {
      id: 'photo-64',
      title: 'Datacenter Rack Inspection & Physical Tour',
      category: 'labs-hardware',
      categoryLabel: 'Hardware Bay',
      fig: 'FIG. 03 · DATACENTER TOUR',
      description: 'Learners inspecting multi-vendor 42U rack enclosures, spine-leaf switching nodes, industrial PDUs, and enterprise firewall clusters on campus.',
      location: 'Core Datacenter Floor · Baner, Pune',
      date: 'Academy Orientation',
      equipment: '42U Enclosures, A+B Power Feed PDUs',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_64.jpg'
    },
    {
      id: 'photo-61',
      title: 'Enterprise VoIP & IP Telephony Lab',
      category: 'labs-hardware',
      categoryLabel: 'Hardware Bay',
      fig: 'FIG. 04 · VOIP HARDWARE',
      description: 'Physical Cisco IP phone clusters, voice gateways, SIP trunks, and collaboration switching hardware configured and tested in class.',
      location: 'Collaboration Lab · Pune Campus',
      date: 'VoIP Infrastructure',
      equipment: 'Cisco IP Phones 8800 Series, Voice Gateways',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_61.jpg'
    },
    {
      id: 'photo-65',
      title: 'Hands-on Topology Configuration Workstations',
      category: 'labs-247',
      categoryLabel: '24×7 Practical Console',
      fig: 'FIG. 05 · 24×7 LAB PODS',
      description: 'Students working through enterprise topology scenarios and multi-site configuration workbooks with round-the-clock hardware access.',
      location: '24/7 Practice Lab · Baner, Pune',
      date: 'Unlimited Practice',
      equipment: 'Dual-Monitor Workstations, Serial Consoles',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_65.jpg'
    },
    {
      id: 'photo-66',
      title: 'Smart Classroom Lecture & Technical Presentation',
      category: 'classrooms',
      categoryLabel: 'Smart Classrooms',
      fig: 'FIG. 06 · TRAINING THEATER',
      description: 'Acoustically treated training amphitheater with dual 4K interactive displays and dedicated desk terminal feeds wired to live datacenter racks.',
      location: 'Main Lecture Hall · Pune Campus',
      date: 'Enterprise Theory',
      equipment: 'Dual 4K Displays, Acoustic Tiered Seating',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_66.jpg'
    },
    {
      id: 'photo-68',
      title: 'Interactive Batch Lecture & Group Session',
      category: 'classrooms',
      categoryLabel: 'Smart Classrooms',
      fig: 'FIG. 07 · BATCH LECTURE',
      description: 'Collaborative classroom session covering enterprise network design patterns, subnetting scalability, and SD-WAN controller orchestrations.',
      location: 'Classroom Theater 02 · Pune',
      date: 'Network Design Batch',
      equipment: 'Interactive Whiteboard, Group Workstations',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg'
    },
    {
      id: 'photo-69',
      title: 'Senior CCIE Architect Technical Guidance',
      category: 'mentorship',
      categoryLabel: 'CCIE Mentorship',
      fig: 'FIG. 08 · CCIE MENTORSHIP',
      description: 'One-on-one architecture review and doubt solving at the central infrastructure training desk with working CCIE-certified instructors.',
      location: 'Faculty Consultation Desk · Pune',
      date: 'Architect Guidance',
      equipment: 'Topology Review Station, Direct Guidance',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_69.jpg'
    },
    {
      id: 'photo-62',
      title: 'Interactive Doubt-Solving & Architecture Review',
      category: 'mentorship',
      categoryLabel: 'CCIE Mentorship',
      fig: 'FIG. 09 · DESIGN HUDDLE',
      description: 'Deep-dive technical session dissecting enterprise outage scenarios, active-passive firewall sync, and high-availability design.',
      location: 'Mentorship Studio · Pune',
      date: 'Topology Review',
      equipment: 'Network Architecture Analysis Desk',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_62.jpg'
    },
    {
      id: 'photo-67',
      title: 'Student Course Completion & Certification',
      category: 'activities',
      categoryLabel: 'Student Milestone',
      fig: 'FIG. 10 · CERTIFICATION',
      description: 'Graduating batch celebrating successful completion of multi-vendor networking programs with course milestone certificates.',
      location: 'Executive Seminar Room · Pune',
      date: 'Batch Graduation',
      equipment: 'Milestone Recognition & Placements',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_67.jpg'
    },
    {
      id: 'photo-71',
      title: 'Classroom Certification Milestone',
      category: 'activities',
      categoryLabel: 'Student Milestone',
      fig: 'FIG. 11 · RECOGNITION',
      description: 'Students holding certification credentials alongside peers in the main lecture auditorium after rigorous lab assessments.',
      location: 'Auditorium · Baner, Pune',
      date: 'Course Milestone',
      equipment: 'Industry Certifications, Peer Network',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg'
    },
    {
      id: 'photo-63',
      title: 'Mentorship Community & Alumni Huddle',
      category: 'activities',
      categoryLabel: 'Student Milestone',
      fig: 'FIG. 12 · COMMUNITY',
      description: 'Informal technical huddle with faculty in the academy lounge discussing industry career paths, L2/L3 interviews, and certifications.',
      location: 'Academy Lounge · Pune',
      date: 'Peer Community',
      equipment: 'Career Counseling & Alumni Network',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_63.jpg'
    }
  ];

  const filterTabs = [
    { id: 'all', label: 'All Archives', count: 12 },
    { id: 'labs-hardware', label: 'Hardware Labs', count: 3 },
    { id: 'labs-247', label: '24×7 Practical Labs', count: 2 },
    { id: 'classrooms', label: 'Smart Classrooms', count: 2 },
    { id: 'mentorship', label: 'CCIE Mentorship', count: 2 },
    { id: 'activities', label: 'Milestones & Alumni', count: 3 }
  ];

  const filteredPhotos = activeFilter === 'all'
    ? photoCollection
    : photoCollection.filter(p => p.category === activeFilter);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedPhotoIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedPhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, filteredPhotos.length]);

  const activePhoto = selectedPhotoIndex !== null ? filteredPhotos[selectedPhotoIndex] : null;

  return (
    <section 
      className={styles.librarySection} 
      id="photo-library" 
      aria-label="The I-Medita Experience Photo Library"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={`${styles.sectionHeader} scroll-header`}>
          <div className={styles.figureEyebrow}>
            <span className={styles.eyebrowPulse} />
            <Camera size={13} />
            <span>ARCHITECTURAL ARCHIVE · AUTHENTIC CAMPUS &amp; LAB PHOTOGRAPHY</span>
          </div>

          <h2 className={styles.sectionTitle}>
            Inside the I-Medita Campus. <br />
            <span className={styles.gradientAccent}>The Photographic Chronicle.</span>
          </h2>

          <p className={styles.sectionDescription}>
            An unfiltered look at daily life inside Maharashtra’s premier datacenter academy. 
            Real engineers connecting physical fiber, troubleshooting Cisco Nexus spines, and mastering 
            enterprise networking under CCIE mentorship in Baner, Pune.
          </p>
        </div>

        {/* Gallery Controls Strip: Filter Tabs + Layout Switcher */}
        <div className={styles.controlsBar}>
          
          {/* Filter Pills */}
          <div className={styles.filterRow}>
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveFilter(tab.id);
                  setSelectedPhotoIndex(null);
                }}
                className={`${styles.filterBtn} ${activeFilter === tab.id ? styles.filterBtnActive : ''}`}
              >
                <span>{tab.label}</span>
                <span className={styles.filterCountBadge}>{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Layout Mode Switcher */}
          <div className={styles.layoutSwitcher}>
            <button
              type="button"
              onClick={() => setLayoutMode('bento')}
              className={`${styles.layoutBtn} ${layoutMode === 'bento' ? styles.layoutBtnActive : ''}`}
              title="Curated Editorial Bento View"
            >
              <Columns3 size={15} />
              <span>Editorial Bento</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              className={`${styles.layoutBtn} ${layoutMode === 'grid' ? styles.layoutBtnActive : ''}`}
              title="Uniform Archive Grid"
            >
              <LayoutGrid size={15} />
              <span>Archive Grid</span>
            </button>
          </div>

        </div>

        {/* Photo Gallery Grid */}
        <div 
          className={`${styles.photoGrid} ${layoutMode === 'bento' ? styles.gridBento : styles.gridUniform} scroll-stagger-cards`}
          key={`${activeFilter}-${layoutMode}`}
        >
          {filteredPhotos.map((photo, idx) => {
            const isFeatured = layoutMode === 'bento' && (idx === 0 || idx === 7);
            return (
              <article 
                key={photo.id} 
                className={`${styles.photoCard} ${isFeatured ? styles.cardFeatured : ''}`}
                onClick={() => setSelectedPhotoIndex(idx)}
              >
                <div className={styles.photoWrapper}>
                  <img 
                    src={photo.image} 
                    alt={photo.title} 
                    className={styles.cardImg} 
                    loading="lazy"
                  />
                  <div className={styles.imgVignette} />

                  {/* Top Category Badge */}
                  <div className={styles.topBadgeRow}>
                    <span className={styles.categoryBadge}>
                      {photo.categoryLabel}
                    </span>
                    <button 
                      type="button" 
                      className={styles.expandPrompt} 
                      aria-label="Expand photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPhotoIndex(idx);
                      }}
                    >
                      <Maximize2 size={13} />
                    </button>
                  </div>

                  {/* Monospace Figure Callout Stamp */}
                  <div className={styles.cardFigBadge}>
                    <span>{photo.fig}</span>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className={styles.cardContent}>
                  <div className={styles.cardTextGroup}>
                    <h3 className={styles.cardTitle}>{photo.title}</h3>
                    <p className={styles.cardDescription}>{photo.description}</p>
                  </div>

                  {/* Meta Strip */}
                  <div className={styles.cardMetaRow}>
                    <div className={styles.cardLocation}>
                      <MapPin size={12} className={styles.locationIcon} />
                      <span>{photo.location}</span>
                    </div>
                    <span className={styles.cardDate}>{photo.date}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Fullscreen Interactive Lightbox Modal */}
      {activePhoto && (
        <div 
          className={styles.lightboxModal} 
          onClick={() => setSelectedPhotoIndex(null)} 
          role="dialog" 
          aria-modal="true"
        >
          <div 
            className={styles.lightboxContent} 
            onClick={e => e.stopPropagation()}
          >
            {/* Top Toolbar */}
            <div className={styles.lightboxToolbar}>
              <div className={styles.lightboxIndexBadge}>
                <span>ARCHIVE FRAME {String(selectedPhotoIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}</span>
              </div>
              <button 
                type="button" 
                onClick={() => setSelectedPhotoIndex(null)} 
                className={styles.closeBtn}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Main Stage with Prev/Next Navigation */}
            <div className={styles.lightboxStage}>
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
                }}
                className={`${styles.navBtn} ${styles.prevBtn}`}
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>

              <div className={styles.lightboxImgWrapper}>
                <img 
                  src={activePhoto.image} 
                  alt={activePhoto.title} 
                  className={styles.lightboxImg} 
                />
              </div>

              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
                }}
                className={`${styles.navBtn} ${styles.nextBtn}`}
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Caption Drawer */}
            <div className={styles.lightboxDetails}>
              <div className={styles.lightboxTitleBlock}>
                <span className={styles.lightboxFig}>{activePhoto.fig}</span>
                <h4 className={styles.lightboxTitle}>{activePhoto.title}</h4>
                <p className={styles.lightboxDesc}>{activePhoto.description}</p>
              </div>

              <div className={styles.lightboxMetaGrid}>
                <div className={styles.metaBox}>
                  <span className={styles.metaLabel}>Campus Location</span>
                  <strong className={styles.metaValue}>{activePhoto.location}</strong>
                </div>
                <div className={styles.metaBox}>
                  <span className={styles.metaLabel}>Verified Hardware</span>
                  <strong className={styles.metaValue}>{activePhoto.equipment}</strong>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

export default AboutPhotoLibrary;
