import React, { useState } from 'react';
import { 
  Compass, 
  Maximize2, 
  X, 
  MapPin, 
  Calendar, 
  Camera 
} from 'lucide-react';
import styles from './AboutPhotoLibrary.module.css';

/**
 * MADE GOOD INSPIRED: ABOUT PHOTO LIBRARY (THE I-MEDITA EXPERIENCE)
 * Headline: "The I-Medita Experience"
 * 
 * Features:
 * - Asymmetric editorial layout with varied aspect ratios (wide, tall, standard)
 * - 100% genuine S3 photographs from I-Medita Baner, Pune
 * - Interactive category filters & full-screen lightbox modal
 */
export function AboutPhotoLibrary() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const photoCollection = [
    {
      id: 'photo-01',
      title: 'High-Density Datacenter Rack Pods',
      category: 'racks',
      colSpan: 'cardCol8',
      aspect: 'aspectWide',
      fig: 'FIG. 01 · 42U HARDWARE RACKS',
      location: 'Baner Datacenter Lab · Pune',
      date: 'Active Session',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_71.jpg'
    },
    {
      id: 'photo-02',
      title: 'Smart Interactive Lecture Hall',
      category: 'classrooms',
      colSpan: 'cardCol4',
      aspect: 'aspectWide',
      fig: 'FIG. 02 · CLASSROOM ARCHITECTURE',
      location: 'Main Auditorium · Pune',
      date: 'CCNA & CCNP Batch',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg'
    },
    {
      id: 'photo-03',
      title: 'CCIE Architect Whiteboard & Doubt Solving',
      category: 'mentorship',
      colSpan: 'cardCol4',
      aspect: 'aspectTall',
      fig: 'FIG. 03 · MENTORSHIP HUDDLE',
      location: 'Mentorship Studio · Pune',
      date: 'Dual CCIE Session',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_70.jpg'
    },
    {
      id: 'photo-04',
      title: 'Multi-Vendor Next-Gen Firewall Cluster',
      category: 'racks',
      colSpan: 'cardCol4',
      aspect: 'aspectTall',
      fig: 'FIG. 04 · SECURITY INFRASTRUCTURE',
      location: 'Security Operations Bay',
      date: 'Palo Alto HA Setup',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_68.jpg'
    },
    {
      id: 'photo-05',
      title: 'Peer Architecture & Design Discussion',
      category: 'community',
      colSpan: 'cardCol4',
      aspect: 'aspectTall',
      fig: 'FIG. 05 · PEER COLLABORATION',
      location: 'Student Collaboration Lounge',
      date: 'Enterprise SD-WAN Review',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_69.jpg'
    },
    {
      id: 'photo-06',
      title: 'Late Evening 24×7 Practical Hardware Lab',
      category: 'labs',
      colSpan: 'cardCol6',
      aspect: 'aspectStandard',
      fig: 'FIG. 06 · UNLIMITED PRACTICE',
      location: '24/7 Student Hardware Pods',
      date: 'Console Access Pods',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071303/imedita_64.jpg'
    },
    {
      id: 'photo-07',
      title: 'Batch Milestone & Project Presentation',
      category: 'community',
      colSpan: 'cardCol6',
      aspect: 'aspectStandard',
      fig: 'FIG. 07 · INDUSTRY READINESS',
      location: 'Executive Presentation Room',
      date: 'Batch Graduation',
      image: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071302/imedita_67.jpg'
    }
  ];

  const filteredPhotos = activeFilter === 'all'
    ? photoCollection
    : photoCollection.filter(p => p.category === activeFilter);

  return (
    <section 
      className={styles.librarySection} 
      id="photo-library" 
      aria-label="The I-Medita Experience Photo Library"
    >
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.figureEyebrow}>
            <Compass size={13} />
            <span>ARCHITECTURAL PHOTOGRAPHY · DAILY LAB LIFE CHRONICLE</span>
          </div>

          <h2 className={styles.sectionTitle}>
            The I-Medita Experience <br />
            <em>A Photographic Library.</em>
          </h2>

          <p className={styles.sectionDescription}>
            An unfiltered look at daily life inside Maharashtra’s premier datacenter academy. 
            Real engineers connecting physical fiber, troubleshooting Cisco Nexus spines, and mastering 
            enterprise networking under CCIE mentorship in Baner, Pune.
          </p>
        </div>

        {/* Filter Pills */}
        <div className={styles.filterRow}>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`${styles.filterBtn} ${activeFilter === 'all' ? styles.filterBtnActive : ''}`}
          >
            All Archives ({photoCollection.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('racks')}
            className={`${styles.filterBtn} ${activeFilter === 'racks' ? styles.filterBtnActive : ''}`}
          >
            Hardware Racks
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('classrooms')}
            className={`${styles.filterBtn} ${activeFilter === 'classrooms' ? styles.filterBtnActive : ''}`}
          >
            Smart Classrooms
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('mentorship')}
            className={`${styles.filterBtn} ${activeFilter === 'mentorship' ? styles.filterBtnActive : ''}`}
          >
            CCIE Mentorship
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('labs')}
            className={`${styles.filterBtn} ${activeFilter === 'labs' ? styles.filterBtnActive : ''}`}
          >
            24×7 Labs
          </button>
        </div>

        {/* Asymmetrical Photo Grid */}
        <div className={styles.asymmGrid}>
          {filteredPhotos.map(photo => (
            <article 
              key={photo.id} 
              className={`${styles.photoItem} ${styles[photo.colSpan]}`}
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className={`${styles.photoWrapper} ${styles[photo.aspect]}`}>
                <img 
                  src={photo.image} 
                  alt={photo.title} 
                  className={styles.cardImg} 
                  loading="lazy"
                />
                <div className={styles.cardHoverOverlay}>
                  <span className={styles.zoomPill}>
                    <Maximize2 size={12} />
                    <span>View Archival Photo</span>
                  </span>
                </div>
              </div>

              <div className={styles.cardCaptionBlock}>
                <span className={styles.cardFigTag}>{photo.fig}</span>
                <h3 className={styles.cardTitle}>{photo.title}</h3>
                <div className={styles.cardMetaRow}>
                  <span>{photo.location}</span>
                  <span>{photo.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhoto && (
        <div 
          className={styles.lightboxModal} 
          onClick={() => setSelectedPhoto(null)} 
          role="dialog" 
          aria-modal="true"
        >
          <div 
            className={styles.lightboxContent} 
            onClick={e => e.stopPropagation()}
          >
            <button 
              type="button" 
              onClick={() => setSelectedPhoto(null)} 
              className={styles.lightboxCloseBtn}
              aria-label="Close photo"
            >
              <X size={18} />
            </button>

            <div className={styles.lightboxImgWrapper}>
              <img 
                src={selectedPhoto.image} 
                alt={selectedPhoto.title} 
                className={styles.lightboxImg} 
              />
            </div>

            <div className={styles.lightboxFooter}>
              <div>
                <h4 className={styles.lightboxFooterTitle}>{selectedPhoto.title}</h4>
                <div className={styles.lightboxFooterMeta}>
                  {selectedPhoto.fig} · {selectedPhoto.location}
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
