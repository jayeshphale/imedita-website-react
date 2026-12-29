import React from 'react';
import {
  Sparkles,
  Calendar,
  ArrowRight,
  Server,
  Award,
  Clock,
  Briefcase,
  Star
} from 'lucide-react';
import { ContactEnquiryForm } from './ContactEnquiryForm';
import styles from './ContactFormSection.module.css';

const DEMO_PERKS = [
  {
    icon: Server,
    title: 'Physical Cisco Racks',
    desc: 'Live CLI on Nexus 9000, ISR routers & firewalls.'
  },
  {
    icon: Award,
    title: 'CCIE Architects',
    desc: 'Learn directly from dual & triple CCIE mentors.'
  },
  {
    icon: Clock,
    title: 'Flexible Batches',
    desc: 'Weekend & weekday slots with lifetime backup.'
  },
  {
    icon: Briefcase,
    title: 'Placement Cell',
    desc: 'Mock interviews & corporate hiring drives.'
  }
];

export function ContactFormSection({ onOpenDemo }) {
  return (
    <section className={styles.section} id="contact-form" aria-labelledby="contact-form-heading">
      <div className={styles.container}>
        {/* Main 2-Column Split Layout */}
        <div className={styles.formSplitGrid}>
          {/* LEFT COLUMN: CONTACT & ADMISSIONS ENQUIRY FORM */}
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <div className={styles.kickerRow}>
                <span className={styles.admissionsKicker}>Admissions Desk</span>
                <span className={styles.responseTimeBadge}>
                  <Clock size={12} />
                  <span>Prompt Response Guarantee</span>
                </span>
              </div>
              <h2 id="contact-form-heading" className={styles.formHeading}>
                Get in Touch With Us
              </h2>
              <p className={styles.formSubtext}>
                Have questions about courses, certifications, or lab slots? Send us a message and our education mentor will connect with you.
              </p>
            </div>

            <ContactEnquiryForm
              formType="contact"
              sourceUrl="https://www.imedita.com/contact/"
              submitLabel="Send Message"
              submittingLabel="Sending Message..."
            />
          </div>

          {/* RIGHT COLUMN: PROMOTIONAL DEMO CARD ("Experience I-Medita Before You Enroll") */}
          <div className={styles.promoCard}>
            <div className={styles.promoAmbient} aria-hidden="true" />

            <div className={styles.promoInner}>
              <div className={styles.promoHeaderWrap}>
                <div className={styles.promoEyebrow}>
                  <Sparkles size={13} className={styles.promoSparkle} />
                  <span>Zero Obligation Practical Demo</span>
                </div>

                <h3 className={styles.promoHeading}>
                  Experience I-Medita Before You Enroll
                </h3>
                <p className={styles.promoDesc}>
                  Start with a FREE classroom or online demo. Inspect our physical Cisco hardware racks and get your career roadmap reviewed by a CCIE architect.
                </p>
              </div>

              <div className={styles.photoContainer}>
                <img
                  src="https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/06/10071301/imedita_72.jpg"
                  alt="I-Medita interactive classroom session with CCIE instructors"
                  className={styles.campusImg}
                  loading="lazy"
                />
                <div className={styles.photoOverlayBadge}>
                  <span className={styles.photoDot} />
                  <span>Interactive Smart Classrooms &amp; Live Cisco Racks</span>
                </div>
              </div>

              <div className={styles.perksGrid}>
                {DEMO_PERKS.map((perk, idx) => {
                  const Icon = perk.icon;
                  return (
                    <div key={idx} className={styles.perkCard}>
                      <div className={styles.perkIconBox}>
                        <Icon size={16} />
                      </div>
                      <div className={styles.perkText}>
                        <h4 className={styles.perkTitle}>{perk.title}</h4>
                        <p className={styles.perkDesc}>{perk.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={styles.promoFooter}>
                <div className={styles.reviewSnippet}>
                  <div className={styles.reviewStars}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#F59E0B" className={styles.starIcon} />
                    ))}
                  </div>
                  <span className={styles.reviewScore}>4.8/5</span>
                  <span className={styles.reviewCount}>(2,000+ Google Reviews)</span>
                </div>

                <button
                  type="button"
                  onClick={() => (onOpenDemo ? onOpenDemo('Experience I-Medita Demo Card') : null)}
                  className={styles.registerDemoBtn}
                >
                  <Calendar size={18} />
                  <span>Register for Free Demo</span>
                  <ArrowRight size={16} className={styles.promoArrow} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactFormSection;
