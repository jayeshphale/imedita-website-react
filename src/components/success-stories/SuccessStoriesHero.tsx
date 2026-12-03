import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, MessageSquare } from 'lucide-react';
import type { StudentStory } from '../../types/successStory';
import styles from './SuccessStories.module.css';

interface SuccessStoriesHeroProps {
  heroStories: StudentStory[];
  totalStoriesCount: number;
  reviewRating: string;
  reviewCount: string;
  onTalkToExpert: () => void;
}

export function SuccessStoriesHero({
  heroStories,
  totalStoriesCount,
  reviewRating,
  reviewCount,
  onTalkToExpert,
}: SuccessStoriesHeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const leadStory = heroStories[0]; // Mihir Modi — Tata Communications
  const secondaryStory = heroStories[1]; // Shreya Harinkhede — CompuCom
  const thirdStory = heroStories[2]; // Ashwin Yewale — Tata Communications
  const avatarStack = heroStories.slice(2, 5);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: Number(relX.toFixed(3)), y: Number(relY.toFixed(3)) });
  };

  return (
    <section
      className={styles.heroSection}
      aria-labelledby="success-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
    >
      <div className={styles.heroGridBackdrop} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.heroInner}>
          {/* Editorial Lead Copy */}
          <div className={styles.heroCopy}>
            <span className={styles.editorialEyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              REAL PEOPLE. EXTRAORDINARY JOURNEYS.
            </span>

            <h1 id="success-hero-heading" className={styles.heroTitle}>
              Celebrating Success Stories
              <em className={styles.heroSerifEmphasis}>That Inspire.</em>
            </h1>

            <p className={styles.heroLead}>
              Step inside the authentic career journeys of I-Medita alumni—from first-attempt CCIE
              and cybersecurity certifications to enterprise network engineering roles across global
              teams.
            </p>

            <div className={styles.heroActions}>
              <Link to="/course-category/job-guarantee-courses/" className={styles.primaryBtn}>
                <span>Explore Our Courses</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" onClick={onTalkToExpert} className={styles.secondaryLightBtn}>
                <MessageSquare size={16} aria-hidden="true" />
                <span>Talk to a Training Expert</span>
              </button>
            </div>

            <div className={styles.heroMetricStrip} aria-label="Verified program highlights">
              <div className={styles.heroMetricItem}>
                <span className={styles.heroMetricNum}>{reviewRating} / 5</span>
                <span className={styles.heroMetricLabel}>{reviewCount}</span>
              </div>
              <div className={styles.heroMetricItem}>
                <span className={styles.heroMetricNum}>{totalStoriesCount}</span>
                <span className={styles.heroMetricLabel}>Verified Alumni Stories</span>
              </div>
              <div className={styles.heroMetricItem}>
                <span className={styles.heroMetricNum}>8 Partners</span>
                <span className={styles.heroMetricLabel}>Authorized Vendor Tracks</span>
              </div>
            </div>
          </div>

          {/* Clean Asymmetric Editorial Portrait Composition */}
          <div
            className={styles.heroEditorialGrid}
            style={
              {
                '--px': parallax.x,
                '--py': parallax.y,
              } as React.CSSProperties
            }
            aria-label="Featured alumni editorial portraits"
          >
            {leadStory && (
              <article className={styles.editorialPortraitLead}>
                <div className={styles.editorialPortraitHalo}>
                  <img
                    src={leadStory.avatarUrl}
                    alt={leadStory.name}
                    loading="eager"
                    decoding="async"
                    className={styles.editorialPortraitImg}
                  />
                </div>
                <span className={styles.collageCaptionTag}>Featured Alumni Story</span>
                <h2 className={styles.editorialCardName}>{leadStory.name}</h2>
                <span className={styles.editorialEmployerChip}>{leadStory.badgeLabel}</span>
                <blockquote className={styles.editorialMicroQuote}>“{leadStory.quote}”</blockquote>
              </article>
            )}

            <div className={styles.editorialSideStack}>
              {secondaryStory && (
                <article className={styles.editorialSideCard}>
                  <img
                    src={secondaryStory.avatarUrl}
                    alt={secondaryStory.name}
                    loading="eager"
                    decoding="async"
                    className={styles.editorialSideAvatar}
                  />
                  <div>
                    <h3 className={styles.editorialSideName}>{secondaryStory.name}</h3>
                    <p className={styles.editorialSideMeta}>{secondaryStory.badgeLabel}</p>
                    <p className={styles.editorialSideExcerpt}>{secondaryStory.quote}</p>
                  </div>
                </article>
              )}

              {thirdStory && (
                <article className={styles.editorialSideCardSecondary}>
                  <img
                    src={thirdStory.avatarUrl}
                    alt={thirdStory.name}
                    loading="eager"
                    decoding="async"
                    className={styles.editorialSideAvatar}
                  />
                  <div>
                    <h3 className={styles.editorialSideName}>{thirdStory.name}</h3>
                    <p className={styles.editorialSideMeta}>{thirdStory.badgeLabel}</p>
                    <p className={styles.editorialSideExcerpt}>{thirdStory.quote}</p>
                  </div>
                </article>
              )}

              <div className={styles.collagePortraitPill}>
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
                <a href="#featured-spotlights" className={styles.collageJumpLink}>
                  <span className={styles.collageJumpTitle}>
                    Explore 9 Featured Placements{' '}
                    <ArrowDown size={13} style={{ verticalAlign: 'middle' }} />
                  </span>
                  <span className={styles.collageJumpSub}>
                    Interactive spotlight below
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
