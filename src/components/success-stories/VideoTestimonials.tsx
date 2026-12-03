import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Play, Video } from 'lucide-react';
import type { VideoTestimonial } from '../../types/successStory';
import type { ActiveVideoModalData } from './VideoModal';
import styles from './SuccessStories.module.css';

interface VideoTestimonialsProps {
  featuredVideos: VideoTestimonial[];
  playlistVideos: VideoTestimonial[];
  playlistUrl: string;
  onPlayVideo: (video: ActiveVideoModalData) => void;
}

const RAIL_PAGE_SIZE = 6;

export function VideoTestimonials({
  featuredVideos,
  playlistVideos,
  playlistUrl,
  onPlayVideo,
}: VideoTestimonialsProps) {
  const [activeCollection, setActiveCollection] = useState<'featured' | 'playlist'>('featured');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [railPage, setRailPage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const currentList = activeCollection === 'featured' ? featuredVideos : playlistVideos;
  const activeVideo = currentList[selectedIdx] || currentList[0];
  if (!activeVideo) return null;

  const totalRailPages = Math.ceil(currentList.length / RAIL_PAGE_SIZE);
  const railStart = railPage * RAIL_PAGE_SIZE;
  const visibleRailVideos = currentList.slice(railStart, railStart + RAIL_PAGE_SIZE);

  const openVideo = (item: VideoTestimonial) =>
    onPlayVideo({
      youtubeId: item.youtubeId,
      title: item.title,
      studentName: item.studentName,
    });

  const handleCollectionSwitch = (collection: 'featured' | 'playlist') => {
    setActiveCollection(collection);
    setSelectedIdx(0);
    setRailPage(0);
  };

  return (
    <section
      id="video-stories"
      ref={sectionRef}
      className={`${styles.editorialSectionTinted} ${styles.revealBlock} ${
        isVisible ? styles.revealVisible : ''
      }`}
      aria-labelledby="video-stories-heading"
    >
      <div className={styles.container}>
        <header className={styles.editorialHeaderRow}>
          <div>
            <span className={styles.sectionIndex}>
              <Video size={14} aria-hidden="true" />
              CHAPTER 02 · CAREER DOCUMENTARIES
            </span>
            <h2 id="video-stories-heading" className={styles.sectionHeading}>
              I-Medita Grads tell their{' '}
              <span className={styles.sectionHeadingSerif}>Career Journeys</span>
            </h2>
          </div>
          <p className={styles.sectionLead}>
            Hear unscripted alumni accounts of 24x7 rack practice, technical interviews, and career
            transitions into networking and cybersecurity roles.
          </p>
        </header>

        {/* Documentary Mode & Official Playlist Bar */}
        <div className={styles.videoCollectionBar}>
          <div className={styles.filterPills} role="tablist" aria-label="Video story collections">
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'featured'}
              onClick={() => handleCollectionSwitch('featured')}
              className={`${styles.filterPill} ${
                activeCollection === 'featured' ? styles.filterPillActive : ''
              }`}
            >
              Featured Documentaries ({featuredVideos.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'playlist'}
              onClick={() => handleCollectionSwitch('playlist')}
              className={`${styles.filterPill} ${
                activeCollection === 'playlist' ? styles.filterPillActive : ''
              }`}
            >
              Official Testimonials Playlist ({playlistVideos.length})
            </button>
          </div>

          <a
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.playlistExternalLink}
          >
            <span>Open Complete YouTube Playlist</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.cinemaLayout}>
          {/* Featured Documentary Stage */}
          <article className={styles.cinemaStage}>
            <button
              type="button"
              className={styles.cinemaStageMedia}
              onClick={() => openVideo(activeVideo)}
              aria-label={`Play featured video story from ${activeVideo.studentName}`}
            >
              <img
                key={activeVideo.id}
                src={activeVideo.thumbnailUrl}
                alt={`${activeVideo.studentName} career documentary`}
                loading="lazy"
                decoding="async"
                className={styles.cinemaStageImg}
              />
              <div className={styles.cinemaStageOverlay}>
                <span className={styles.playStagePill}>
                  <Play size={16} fill="currentColor" aria-hidden="true" />
                  <span>Watch Documentary Story</span>
                </span>
                <span className={styles.episodeTag}>
                  EPISODE {String(selectedIdx + 1).padStart(2, '0')} /{' '}
                  {String(currentList.length).padStart(2, '0')}
                </span>
              </div>
            </button>

            <div className={styles.cinemaStageFooter}>
              <div className={styles.videoMetaPills}>
                <span className={styles.videoTrackDark}>{activeVideo.trackLabel}</span>
                {activeVideo.outcomeLabel && (
                  <span className={styles.videoOutcomeDark}>{activeVideo.outcomeLabel}</span>
                )}
              </div>
              <h3 className={styles.cinemaStudentName}>{activeVideo.studentName}</h3>
              <p className={styles.cinemaEpisodeTitle}>{activeVideo.title}</p>
            </div>
          </article>

          {/* Supporting Playlist Reel with Page Controls */}
          <div className={styles.episodeRailWrap}>
            <div className={styles.episodeRail} role="list" aria-label="Graduate video episodes">
              {visibleRailVideos.map((item, localIdx) => {
                const absIdx = railStart + localIdx;
                const isSelected = absIdx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="listitem"
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={() => {
                      if (isSelected) {
                        openVideo(item);
                      } else {
                        setSelectedIdx(absIdx);
                      }
                    }}
                    className={`${styles.episodeRow} ${isSelected ? styles.episodeRowActive : ''}`}
                  >
                    <span className={styles.episodeNum}>
                      {String(absIdx + 1).padStart(2, '0')}
                    </span>

                    <div className={styles.episodeMiniThumb}>
                      <img
                        src={item.thumbnailUrl}
                        alt={item.studentName}
                        loading="lazy"
                        decoding="async"
                        className={styles.episodeMiniImg}
                      />
                    </div>

                    <div className={styles.episodeInfo}>
                      <p className={styles.episodeStudent}>{item.studentName}</p>
                      <p className={styles.episodeTrack}>
                        {item.outcomeLabel ? `${item.outcomeLabel} · ` : ''}
                        {item.trackLabel}
                      </p>
                    </div>

                    <span className={styles.episodePlayIcon} aria-hidden="true">
                      <Play size={14} fill="currentColor" />
                    </span>
                  </button>
                );
              })}
            </div>

            {totalRailPages > 1 && (
              <div className={styles.railPagerRow}>
                <span className={styles.railPageIndicator}>
                  Showing {railStart + 1}–{Math.min(railStart + RAIL_PAGE_SIZE, currentList.length)}{' '}
                  of {currentList.length} videos
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setRailPage((p) => (p - 1 + totalRailPages) % totalRailPages)}
                    className={styles.circleIconBtn}
                    style={{ width: 34, height: 34 }}
                    aria-label="Previous playlist episodes"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRailPage((p) => (p + 1) % totalRailPages)}
                    className={styles.circleIconBtn}
                    style={{ width: 34, height: 34 }}
                    aria-label="Next playlist episodes"
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
