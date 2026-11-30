import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  ArrowRight, 
  PhoneCall, 
  MessageSquare, 
  CheckCircle2, 
  Star,
  MapPin
} from 'lucide-react';
import styles from './AboutClosingStory.module.css';

/**
 * MADE GOOD INSPIRED: ABOUT CLOSING STORY & CAREER LAUNCHPAD
 * Headline: "Build Your Future in Technology."
 * Supporting copy: "Discover professional training, expert guidance and practical learning experiences at I-Medita."
 * 
 * Features:
 * - Architectural deep navy enclosure (#0e1724) on warm linen background
 * - Clear contact channels (direct admissions desk + instant WhatsApp)
 * - Established trust signals (zero unverified claims)
 */
export function AboutClosingStory({ onOpenDemo }) {
  return (
    <section 
      className={styles.closingSection} 
      aria-label="Build Your Future in Technology"
    >
      <div className={styles.container}>
        <div className={`${styles.navyEnclosure} scroll-reveal`}>
          
          <div className={styles.glowOrb} aria-hidden="true" />

          <div className={styles.contentGrid}>
            
            {/* Left Narrative */}
            <div className={styles.narrativeCol}>
              <div className={styles.figureEyebrow}>
                <Compass size={13} />
                <span>FINAL BRAND CHAPTER · YOUR TECHNOLOGY CAREER LAUNCHPAD</span>
              </div>

              <h2 className={styles.heading}>
                Build Your Future <br />
                <span className={styles.gradientAccent}>In Technology.</span>
              </h2>

              <p className={styles.description}>
                Discover professional training, expert guidance and practical learning experiences at I-Medita. 
                Whether building foundational networking knowledge or mastering multi-cloud security, 
                our physical datacenter laboratories in Baner, Pune are ready for you.
              </p>

              {/* Action Buttons */}
              <div className={styles.actionRow}>
                <Link 
                  to="/courses" 
                  className={styles.primaryBtn}
                  title="Explore Cisco and Cyber Security training programs"
                >
                  <span>Explore Training Programs</span>
                  <ArrowRight size={16} />
                </Link>

                <button 
                  type="button" 
                  onClick={() => onOpenDemo && onOpenDemo('About Us Closing Story')}
                  className={styles.expertBtn}
                  title="Talk to a CCIE mentor or training advisor"
                >
                  <PhoneCall size={16} />
                  <span>Talk to an Expert</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className={styles.trustStrip}>
                <div className={styles.trustItem}>
                  <CheckCircle2 size={14} className={styles.checkIcon} />
                  <span>100% Free Demo Session</span>
                </div>
                <span>•</span>
                <div className={styles.trustItem}>
                  <CheckCircle2 size={14} className={styles.checkIcon} />
                  <span>Direct CCIE Architect Q&amp;A</span>
                </div>
                <span>•</span>
                <div className={styles.trustItem}>
                  <CheckCircle2 size={14} className={styles.checkIcon} />
                  <span>Physical Cisco Lab Tour in Pune</span>
                </div>
              </div>
            </div>

            {/* Right Admissions Counselor Card */}
            <div className={styles.counselorCard}>
              <div className={styles.counselorHeader}>
                <div className={styles.ratingRow}>
                  <Star size={13} fill="#facc15" />
                  <span>PREMIER CISCO &amp; SECURITY TRAINING ACADEMY</span>
                </div>
                <h3 className={styles.counselorTitle}>Connect with an Advisor</h3>
                <p className={styles.counselorDesc}>
                  Need guidance on course curriculum, upcoming batch schedules, or fee plans? Our certified education counselors are here to help.
                </p>
              </div>

              <div className={styles.counselorChannels}>
                <a 
                  href="tel:+918750004411" 
                  className={styles.callCta}
                  title="Call Admissions Desk"
                >
                  <div className={styles.channelIconWrap}>
                    <PhoneCall size={18} />
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>Direct Admissions Desk</span>
                    <span className={styles.channelValue}>+91 8750004411</span>
                  </div>
                </a>

                <a 
                  href="https://wa.me/918750004411?text=Hi%20I-Medita,%20I%20want%20to%20learn%20more%20about%20your%20networking%20and%20cybersecurity%20training." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.waCta}
                  title="Chat on WhatsApp"
                >
                  <div className={styles.channelIconWrap}>
                    <MessageSquare size={18} />
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>Instant WhatsApp Support</span>
                    <span className={styles.channelValue}>Chat with Counselor</span>
                  </div>
                </a>
              </div>

              <div className={styles.campusAddressSnippet}>
                <MapPin size={15} />
                <span>3rd Floor, Aditi Samruddhi Building, Baner Road, Baner, Pune</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutClosingStory;
