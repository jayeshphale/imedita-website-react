import React from 'react';
import { Server, Calendar, ShieldCheck, Star, Sparkles } from 'lucide-react';
import { ContactEnquiryForm } from '../contact/ContactEnquiryForm';
import { HubSpotEmbedForm } from './HubSpotEmbedForm';
import styles from './DemoRequestSection.module.css';

const PERKS = [
  {
    icon: Server,
    title: 'Real Physical Hardware Labs',
    desc: 'Get direct CLI exposure on Cisco Nexus switches, ISR routers, Palo Alto, Fortinet & Check Point firewalls.'
  },
  {
    icon: Calendar,
    title: 'Flexible Demo Scheduling',
    desc: 'Choose weekday evening or weekend morning slots that fit your professional workday without conflict.'
  },
  {
    icon: ShieldCheck,
    title: '100% Zero-Spam Assurance',
    desc: 'We value your privacy. Your contact details are strictly used to coordinate your requested lab demo session.'
  }
];

export function DemoRequestSection({ selectedCourse = '', useHubSpotEmbed = false }) {
  return (
    <section className={styles.demoSection} id="request-demo" aria-label="Request For Demo">
      <span
        id="contact"
        style={{ display: 'block', position: 'relative', top: '-80px', visibility: 'hidden' }}
      />
      {/* 40px Engineering Blueprint Grid Mesh */}
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.orbitRingBg} aria-hidden="true" />
      <span className={styles.dotCyan} aria-hidden="true" />
      <span className={styles.dotBlue} aria-hidden="true" />

      {/* Left Vector Curves (Enterprise Blueprint Lines) */}
      <svg
        className={styles.bgVectorCurves}
        viewBox="0 0 500 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M-80,60 C120,130 200,320 160,620" strokeWidth="1.2" />
        <path d="M-30,10 C180,180 280,380 220,640" strokeWidth="0.8" strokeDasharray="5 5" />
        <path d="M10,-40 C240,210 330,440 280,670" strokeWidth="0.6" />
      </svg>

      <div className={styles.sectionContainer}>
        <div className={styles.splitGrid}>
          {/* LEFT COLUMN: VALUE PROPOSITIONS & LAB DEMO PERKS */}
          <div className={`${styles.leftCol} scroll-reveal-left`}>
            <div className={styles.leftColContent}>
              <div className={styles.eyebrowBadge}>
                <Sparkles size={13} className={styles.eyebrowIcon} />
                <span>EXPERIENCE I-MEDITA EXCELLENCE</span>
              </div>

              <h2 className={styles.mainHeading}>
                Experience Our Lab Infrastructure with a{' '}
                <span className={styles.headingHighlight}>Free Live Demo</span>
              </h2>

              <p className={styles.subtext}>
                Book an interactive one-on-one demo session with our senior certified instructors.
                Explore our physical hardware racks, walk through modern topologies, and see why
                18,000+ engineers trust I-MEDITA.
              </p>

              <div className={`${styles.perksList} scroll-stagger-cards`}>
                {PERKS.map((perk, idx) => {
                  const IconComponent = perk.icon;
                  return (
                    <div key={idx} className={styles.perkItem}>
                      <div className={styles.perkIconWrapper}>
                        <IconComponent size={18} strokeWidth={2.2} />
                      </div>
                      <div className={styles.perkContent}>
                        <h3 className={styles.perkTitle}>{perk.title}</h3>
                        <p className={styles.perkDesc}>{perk.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.trustProofStrip}>
              <div className={styles.ratingBox}>
                <span>4.9 / 5.0</span>
                <div className={styles.ratingStars} aria-label="5 star rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="#F59E0B" stroke="#F59E0B" />
                  ))}
                </div>
              </div>
              <div className={styles.ratingText}>
                Trusted across 2,000+ Verified Google Reviews (4.8/5)
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: UNIFIED CONTACT & DEMO REQUEST FORM CARD */}
          <div className={`${styles.formCard} scroll-reveal-right`}>
            <div className={styles.formHeader}>
              <h3 className={styles.formTitle}>REQUEST FOR DEMO</h3>
              <p className={styles.formSubtitle}>
                Fill in your details below to schedule your personalized live demo session.
              </p>
            </div>

            {useHubSpotEmbed ? (
              <HubSpotEmbedForm
                portalId="5585301"
                formId="a0591ce1-04aa-40da-9b68-19210fe939d4"
                region="na2"
              />
            ) : (
              <ContactEnquiryForm
                compact
                formType="contact"
                defaultCourse={selectedCourse || ''}
                submitLabel="Submit Request for Demo"
                submittingLabel="Submitting Request..."
                resetLabel="Book Another Demo"
                messagePlaceholder="Specify course demo interest, city/country, or questions..."
                trustText="Your privacy is protected. We will never share or sell your details."
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DemoRequestSection;
