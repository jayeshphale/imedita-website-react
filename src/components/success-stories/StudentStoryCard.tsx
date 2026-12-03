import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import type { StudentStory } from '../../types/successStory';
import type { ActiveVideoModalData } from './VideoModal';
import styles from './SuccessStories.module.css';

interface StudentStoryCardProps {
  story: StudentStory;
  variant?: 'spread' | 'accent' | 'standard';
  onPlayVideo: (video: ActiveVideoModalData) => void;
}

export function StudentStoryCard({
  story,
  variant = 'standard',
  onPlayVideo,
}: StudentStoryCardProps) {
  const variantClass =
    variant === 'spread'
      ? styles.storyCardSpread
      : variant === 'accent'
      ? styles.storyCardAccent
      : '';

  return (
    <article className={`${styles.storyCard} ${variantClass}`}>
      <div className={styles.storyHeader}>
        <div className={styles.storyAvatarFrame}>
          <img
            src={story.avatarUrl}
            alt={story.name}
            loading="lazy"
            decoding="async"
            className={styles.storyAvatarImg}
          />
        </div>

        <div className={styles.storyIdentity}>
          <h3 className={styles.storyName}>{story.name}</h3>
          <span
            className={`${styles.storyBadgePill} ${
              story.badgeType === 'company' ? styles.storyBadgeCompany : styles.storyBadgeCert
            }`}
          >
            {story.badgeLabel}
          </span>
        </div>

        <div className={styles.storyEmblemBox} title={story.badgeLabel}>
          <img
            src={story.badgeUrl}
            alt={story.badgeLabel}
            loading="lazy"
            decoding="async"
            className={styles.storyEmblemImg}
          />
        </div>
      </div>

      <div className={styles.storyQuoteWrap}>
        {variant === 'spread' && (
          <span className={styles.quoteDecorMark} aria-hidden="true">
            “
          </span>
        )}
        <p className={styles.storyQuote}>
          {variant === 'spread' ? story.quote : `“${story.quote}”`}
        </p>
      </div>

      <div className={styles.storyFooter}>
        {story.courseLink ? (
          <Link to={story.courseLink.to} className={styles.storyCourseLink}>
            <span>{story.courseLink.label}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        ) : (
          <span />
        )}

        {story.youtubeId && (
          <button
            type="button"
            className={styles.storyVideoBtn}
            onClick={() =>
              onPlayVideo({
                youtubeId: story.youtubeId!,
                title: story.videoTitle || `${story.badgeLabel} Testimonial`,
                studentName: story.name,
              })
            }
          >
            <PlayCircle size={15} aria-hidden="true" />
            <span>Watch Video</span>
          </button>
        )}
      </div>
    </article>
  );
}
