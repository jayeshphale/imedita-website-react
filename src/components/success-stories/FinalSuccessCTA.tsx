import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import type { StudentStory } from '../../types/successStory';
import styles from './SuccessStories.module.css';

interface FinalSuccessCTAProps {
  alumniAvatars: StudentStory[];
  onRequestCallback: () => void;
}

export function FinalSuccessCTA({ alumniAvatars, onRequestCallback }: FinalSuccessCTAProps) {
  return (
    <section className={styles.finalCtaBand} aria-labelledby="final-success-cta-heading">
      <div className={styles.container}>
        <div className={styles.finalCtaSplit}>
          <div>
            <span className={styles.editorialEyebrow} style={{ marginBottom: 14 }}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              YOUR NEXT CHAPTER
            </span>
            <h2 id="final-success-cta-heading" className={styles.finalCtaTitle}>
              Craft your very own success story with I-Medita&apos;s{' '}
              <span className={styles.heroSerifEmphasis} style={{ display: 'inline' }}>
                job-aligned courses.
              </span>
            </h2>
            <p className={styles.finalCtaText}>
              Speak with an I-Medita academic advisor to map your certification track, dedicated
              hardware rack lab hours, and career preparation plan.
            </p>

            <div className={styles.manifestoActions} style={{ justifyContent: 'flex-start' }}>
              <button type="button" onClick={onRequestCallback} className={styles.primaryBtn}>
                <PhoneCall size={16} aria-hidden="true" />
                <span>Request a Callback</span>
              </button>
              <Link to="/contact" className={styles.secondaryLightBtn}>
                <span>Visit Contact Page</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.finalCtaPortraitCluster}>
            <div className={styles.finalAvatarTrio}>
              {alumniAvatars.slice(0, 3).map((student) => (
                <img
                  key={student.id}
                  src={student.avatarUrl}
                  alt={student.name}
                  loading="lazy"
                  className={styles.finalAvatarCircle}
                />
              ))}
            </div>
            <p className={styles.finalClusterCaption}>
              Join alumni certified across CCIE, Multi-Track JGP &amp; Cyber Security
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
