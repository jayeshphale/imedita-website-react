import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Search,
  Video,
  X,
} from 'lucide-react';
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
const GRID_PAGE_SIZE = 12;

const VIDEO_TRACK_FILTERS = [
  'All Videos',
  'Multi-Track JGP',
  'CCIE & Enterprise',
  'Cyber Security & Firewalls',
  'CCNA & Alumni Reviews',
] as const;

type VideoTrackFilter = (typeof VIDEO_TRACK_FILTERS)[number];

function matchesTrackFilter(video: VideoTestimonial, filter: VideoTrackFilter): boolean {
  if (filter === 'All Videos') return true;
  const hay = `${video.trackLabel} ${video.title} ${video.outcomeLabel || ''}`.toLowerCase();
  if (filter === 'Multi-Track JGP') {
    return hay.includes('jgp') || hay.includes('multi-track') || hay.includes('job guarantee');
  }
  if (filter === 'CCIE & Enterprise') {
    return hay.includes('ccie') || hay.includes('ccnp') || hay.includes('sd-wan');
  }
  if (filter === 'Cyber Security & Firewalls') {
    return (
      hay.includes('cyber') ||
      hay.includes('ceh') ||
      hay.includes('firewall') ||
      hay.includes('security') ||
      hay.includes('palo alto') ||
      hay.includes('fortinet') ||
      hay.includes('checkpoint')
    );
  }
  return hay.includes('ccna') || hay.includes('networking') || hay.includes('cloud');
}

export function VideoTestimonials({
  featuredVideos,
  playlistVideos,
  playlistUrl,
  onPlayVideo,
}: VideoTestimonialsProps) {
  const [activeCollection, setActiveCollection] = useState<'playlist' | 'featured'>('playlist');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [railPage, setRailPage] = useState(0);

  // Full searchable playlist archive state
  const [archiveFilter, setArchiveFilter] = useState<VideoTrackFilter>('All Videos');
  const [archiveSearch, setArchiveSearch] = useState('');
  const [visibleGridCount, setVisibleGridCount] = useState(GRID_PAGE_SIZE);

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
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Combined deduplicated list so both curated featured & complete playlist videos are playable
  const allCombinedVideos = useMemo(() => {
    const seen = new Set<string>();
    const list: VideoTestimonial[] = [];
    for (const item of [...playlistVideos, ...featuredVideos]) {
      if (!seen.has(item.youtubeId)) {
        seen.add(item.youtubeId);
        list.push(item);
      }
    }
    return list;
  }, [featuredVideos, playlistVideos]);

  const currentList = activeCollection === 'playlist' ? playlistVideos : featuredVideos;
  const activeVideo = currentList[selectedIdx] || currentList[0];

  const filteredArchiveVideos = useMemo(() => {
    const q = archiveSearch.trim().toLowerCase();
    return allCombinedVideos.filter((item) => {
      if (!matchesTrackFilter(item, archiveFilter)) return false;
      if (!q) return true;
      const hay = `${item.studentName} ${item.title} ${item.trackLabel} ${
        item.outcomeLabel || ''
      }`.toLowerCase();
      return hay.includes(q);
    });
  }, [allCombinedVideos, archiveFilter, archiveSearch]);

  const visibleArchiveSlice = filteredArchiveVideos.slice(0, visibleGridCount);
  const remainingCount = Math.max(0, filteredArchiveVideos.length - visibleArchiveSlice.length);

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

  const handleCollectionSwitch = (collection: 'playlist' | 'featured') => {
    setActiveCollection(collection);
    setSelectedIdx(0);
    setRailPage(0);
  };

  return (
    <section
      id="video-stories"
      ref={sectionRef}
      className={`${styles.editorialSectionLightBlue} ${styles.revealBlock} ${
        isVisible ? styles.revealVisible : ''
      }`}
      aria-labelledby="video-stories-heading"
    >
      <div className={styles.container}>
        <header className={styles.editorialHeaderRow}>
          <div>
            <span className={styles.sectionIndex}>
              <Video size={14} aria-hidden="true" />
              CHAPTER 02 · CAREER DOCUMENTARIES &amp; YOUTUBE PLAYLIST ({allCombinedVideos.length} VIDEOS)
            </span>
            <h2 id="video-stories-heading" className={styles.sectionHeading}>
              I-Medita Grads tell their{' '}
              <span className={styles.sectionHeadingSerif}>Career Journeys</span>
            </h2>
          </div>
          <p className={styles.sectionLead}>
            Watch unscripted alumni reviews from our complete official YouTube Success Stories
            playlist—spanning CCIE milestones, Job Guarantee placements, and Cyber Security tracks.
          </p>
        </header>

        {/* Documentary Mode & Official Playlist Bar */}
        <div className={styles.videoCollectionBar}>
          <div className={styles.filterPills} role="tablist" aria-label="Video story collections">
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
          </div>

          <a
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.playlistExternalLink}
          >
            <span>Open Full YouTube Playlist ({playlistVideos.length})</span>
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
                  <span>Watch Testimonial Video</span>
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

        {/* Complete Searchable YouTube Playlist Grid (All 334+ Video Reviews) */}
        <div className={styles.videoArchiveBlock} id="complete-video-library">
          <div className={styles.videoArchiveHeader}>
            <div>
              <h3 className={styles.videoArchiveTitle}>
                Complete YouTube Video Reviews Library ({filteredArchiveVideos.length})
              </h3>
              <p className={styles.videoArchiveSub}>
                Browse every student review from our official YouTube playlist—filter by training
                track or search by student name and hiring company.
              </p>
            </div>
          </div>

          <div className={styles.filterToolbar}>
            <div className={styles.filterPills} role="tablist" aria-label="Filter YouTube video library">
              {VIDEO_TRACK_FILTERS.map((tag) => {
                const active = archiveFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setArchiveFilter(tag);
                      setVisibleGridCount(GRID_PAGE_SIZE);
                    }}
                    className={`${styles.filterPill} ${active ? styles.filterPillActive : ''}`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <div className={styles.searchWrap}>
              <Search size={15} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={archiveSearch}
                onChange={(e) => {
                  setArchiveSearch(e.target.value);
                  setVisibleGridCount(GRID_PAGE_SIZE);
                }}
                placeholder="Search 334 videos (Wipro, Tata, CCIE...)"
                aria-label="Search YouTube video testimonials"
                className={styles.searchInput}
              />
              {archiveSearch && (
                <button
                  type="button"
                  onClick={() => setArchiveSearch('')}
                  className={styles.clearSearchBtn}
                  aria-label="Clear video search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {visibleArchiveSlice.length > 0 ? (
            <>
              <div className={styles.videoArchiveGrid}>
                {visibleArchiveSlice.map((item) => (
                  <article key={item.id} className={styles.videoArchiveCard}>
                    <button
                      type="button"
                      className={styles.videoArchiveMedia}
                      onClick={() => openVideo(item)}
                      aria-label={`Play testimonial video by ${item.studentName}`}
                    >
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className={styles.videoArchiveImg}
                      />
                      <span className={styles.videoArchivePlayBadge} aria-hidden="true">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </button>

                    <div className={styles.videoArchiveBody}>
                      <div className={styles.videoArchivePills}>
                        <span className={styles.videoArchiveTrackChip}>{item.trackLabel}</span>
                        {item.outcomeLabel && (
                          <span className={styles.videoArchiveOutcomeChip}>
                            {item.outcomeLabel}
                          </span>
                        )}
                      </div>
                      <h4 className={styles.videoArchiveName}>{item.studentName}</h4>
                      <p className={styles.videoArchiveEpisodeTitle}>{item.title}</p>
                    </div>
                  </article>
                ))}
              </div>

              {remainingCount > 0 && (
                <div className={styles.loadMoreWrap} style={{ gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setVisibleGridCount((c) => c + 24)}
                    className={styles.loadMoreBtn}
                  >
                    Load 24 More Videos ({remainingCount} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleGridCount(filteredArchiveVideos.length)}
                    className={styles.playlistExternalLink}
                    style={{ padding: '12px 20px', fontSize: '0.9rem' }}
                  >
                    Show All {filteredArchiveVideos.length} Videos
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              <p style={{ color: '#475569', marginBottom: 14 }}>
                No video testimonials matched &ldquo;{archiveSearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setArchiveSearch('');
                  setArchiveFilter('All Videos');
                  setVisibleGridCount(GRID_PAGE_SIZE);
                }}
                className={styles.loadMoreBtn}
              >
                Reset Video Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
