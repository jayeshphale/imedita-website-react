import React, { useState } from 'react';
import {
  ArrowDown,
  ExternalLink,
  MessageSquare,
  Play,
  Star,
} from 'lucide-react';
import type { StudentStory, VideoTestimonial } from '../../types/successStory';
import type { ActiveVideoModalData } from './VideoModal';
import styles from './SuccessStories.module.css';

interface SuccessStoriesHeroProps {
  heroStories: StudentStory[];
  heroVideos: VideoTestimonial[];
  totalVideoCount: number;
  reviewRating: string;
  reviewCount: string;
  googleReviewsUrl: string;
  onPlayVideo: (video: ActiveVideoModalData) => void;
  onTalkToExpert: () => void;
}

export function SuccessStoriesHero({
  heroStories,
  heroVideos,
  totalVideoCount,
  reviewRating,
  reviewCount,
  googleReviewsUrl,
  onPlayVideo,
  onTalkToExpert,
}: SuccessStoriesHeroProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const spotlightVideos = heroVideos.slice(0, 4);
  const activeVideo = spotlightVideos[activeIdx] || spotlightVideos[0];
  const avatarStack = heroStories.slice(0, 5);

  return (
    <section className={styles.heroSection} aria-labelledby="success-hero-heading">
      <div className={styles.heroGridBackdrop} aria-hidden="true" />
      <div className={styles.heroAmbientGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.heroInner}>
          {/* Left Column — Editorial Statement, CTAs & Impact Metrics */}
          <div className={styles.heroCopy}>
            <span className={styles.editorialEyebrow}>
              <span className={styles.eyebrowPulseDot} aria-hidden="true" />
              685+ VERIFIED ALUMNI STORIES · PUNE TO GLOBAL TEAMS
            </span>

            <h1 id="success-hero-heading" className={styles.heroTitle}>
              Real Engineers.
              <span className={styles.heroSerifEmphasis}>Unstoppable Careers.</span>
            </h1>

            <p className={styles.heroLead}>
              Inside I-Medita’s alumni wall of fame—explore 685+ verified student placements,
              first-attempt CCIE breakthroughs, and {totalVideoCount}+ unscripted video reviews from
              engineers working across Cisco, Tata Communications, Wipro, and HCL.
            </p>

            <div className={styles.heroActions}>
              <a href="#complete-video-library" className={styles.primaryBtn}>
                <Play size={15} fill="currentColor" aria-hidden="true" />
                <span>Watch {totalVideoCount}+ Video Reviews</span>
              </a>
              <button
                type="button"
                onClick={onTalkToExpert}
                className={styles.secondaryLightBtn}
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>Talk to a Training Expert</span>
              </button>
            </div>

            <div className={styles.heroMetricStrip} aria-label="Verified career outcomes summary">
              <div className={styles.heroMetricCard}>
                <span className={styles.heroMetricNum}>685+</span>
                <span className={styles.heroMetricLabel}>Verified Alumni Stories</span>
              </div>

              <a href="#reviews" className={styles.heroMetricCard}>
                <span className={styles.heroMetricNum}>{reviewRating} / 5</span>
                <span className={styles.heroMetricLabel}>{reviewCount}</span>
              </a>

              <a href="#video-stories" className={styles.heroMetricCard}>
                <span className={styles.heroMetricNum}>{totalVideoCount}+</span>
                <span className={styles.heroMetricLabel}>YouTube Video Reviews</span>
              </a>
            </div>
          </div>

          {/* Right Column — Interactive Video Spotlight & Verified Outcome Bento */}
          <div className={styles.heroBentoStage} aria-label="Interactive alumni video spotlight">
            {activeVideo && (
              <div className={styles.heroVideoCard}>
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: activeVideo.youtubeId,
                      title: activeVideo.title,
                      studentName: activeVideo.studentName,
                    })
                  }
                  className={styles.heroVideoMedia}
                  aria-label={`Play success story video featuring ${activeVideo.studentName}`}
                >
                  <img
                    key={activeVideo.id}
                    src={activeVideo.thumbnailUrl}
                    alt={activeVideo.title}
                    loading="eager"
                    decoding="async"
                    className={styles.heroVideoImg}
                  />
                  <div className={styles.heroVideoOverlay}>
                    <div className={styles.heroVideoTopBadges}>
                      <span className={styles.heroLiveTag}>ALUMNI SPOTLIGHT</span>
                      {activeVideo.outcomeLabel && (
                        <span className={styles.heroOutcomeBadge}>{activeVideo.outcomeLabel}</span>
                      )}
                    </div>

                    <div className={styles.heroVideoCenterPlay}>
                      <span className={styles.heroVideoPlayBtn} aria-hidden="true">
                        <Play size={22} fill="currentColor" />
                      </span>
                      <span className={styles.heroVideoPlayHint}>Watch Alumni Story</span>
                    </div>

                    <div className={styles.heroVideoCaptionBar}>
                      <strong className={styles.heroVideoStudent}>{activeVideo.studentName}</strong>
                      <span className={styles.heroVideoTrack}>{activeVideo.trackLabel}</span>
                    </div>
                  </div>
                </button>

                {/* Switchable Alumni Tabs */}
                <div
                  className={styles.heroSpotlightTabs}
                  role="tablist"
                  aria-label="Switch featured student spotlight"
                >
                  {spotlightVideos.map((vid, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIdx(idx)}
                        className={`${styles.heroSpotlightTab} ${
                          isActive ? styles.heroSpotlightTabActive : ''
                        }`}
                      >
                        <span className={styles.heroTabName}>{vid.studentName.split(' ')[0]}</span>
                        <span className={styles.heroTabSub}>
                          {vid.outcomeLabel ? vid.outcomeLabel.replace('Placed at ', '') : vid.trackLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Micro-Bento Footer Cards */}
            <div className={styles.heroBentoRow}>
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.heroBentoTile}
              >
                <div className={styles.heroBentoStarsRow}>
                  <span className={styles.heroGoogleBadgeText}>Google</span>
                  <div className={styles.heroStarsList} aria-label="4.8 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star key={idx} size={13} fill="#f59e0b" color="#f59e0b" aria-hidden="true" />
                    ))}
                  </div>
                  <ExternalLink size={13} color="#93c5fd" aria-hidden="true" />
                </div>
                <div className={styles.heroBentoTitle}>2,000+ Verified Google Reviews</div>
                <div className={styles.heroBentoSub}>Rated {reviewRating}/5.0 by students</div>
              </a>

              <a href="#featured-spotlights" className={styles.heroBentoTile}>
                <div className={styles.collageAvatarStack}>
                  {avatarStack.map((student) => (
                    <img
                      key={student.id}
                      src={student.avatarUrl}
                      alt={student.name}
                      className={styles.collageMiniAvatar}
                    />
                  ))}
                </div>
                <div className={styles.heroBentoTitle} style={{ marginTop: 8 }}>
                  685+ Verified Placements <ArrowDown size={13} style={{ verticalAlign: 'middle' }} />
                </div>
                <div className={styles.heroBentoSub}>Explore featured alumni spotlights</div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
