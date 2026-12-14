import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Layers, Server } from 'lucide-react';
import { computeScrubTimeline } from '../../utils/scrollScrubMath';
import styles from './CinematicLabShowcase.module.css';

interface CinematicLabShowcaseProps {
  onOpenDemo?: (courseName?: string) => void;
}

interface LabChapter {
  id: string;
  label: string;
  stepTitle: string;
  heading: string;
  description: string;
  specs: string[];
  still: string;
  stillMobile: string;
  clip: string;
  clipMobile: string;
  ctaCourse: string;
}

const LAB_CHAPTERS: LabChapter[] = [
  {
    id: 'datacenter-core',
    label: 'Data Center Core',
    stepTitle: 'Scene 01 of 02 — Data Center Architecture',
    heading: 'Train on Real Enterprise Infrastructure Topologies',
    description:
      'Step inside I-Medita’s hardware core featuring physical Cisco routers, Catalyst L3 switches, SD-WAN controllers, and hybrid AWS cloud interconnections.',
    specs: [
      'Cisco 4331 & 4451 ISR Routers',
      'Catalyst 9200 / 9300 Switching',
      'SD-WAN vManage & vSmart Pods',
      'Hybrid AWS VPC & Peering Drills'
    ],
    still: '/assets/cinematic/still_tech_world.webp',
    stillMobile: '/assets/cinematic/still_tech_world-m.webp',
    clip: '/assets/cinematic/dive_tech_world.mp4',
    clipMobile: '/assets/cinematic/dive_tech_world-m.mp4',
    ctaCourse: 'CCNA & CCNP Live Hardware Labs'
  },
  {
    id: 'networking-lab',
    label: 'Physical Cisco Rack Lab',
    stepTitle: 'Scene 02 of 02 — 24/7 Hardware Rack Pods',
    heading: 'Master Routing, Firewalls & Troubleshooting Hands-On',
    description:
      'Practice live failover clusters, multi-vendor perimeter defense across Palo Alto and FortiGate firewalls, and 8-hour CCIE mock lab drills from anywhere.',
    specs: [
      'Physical Dual-Stack CCIE Racks',
      'Palo Alto, FortiGate & Check Point',
      'EVE-NG Pro Xeon Dedicated Pods',
      '24/7 Remote Console Lab Access'
    ],
    still: '/assets/cinematic/still_networking_lab.webp',
    stillMobile: '/assets/cinematic/still_networking_lab-m.webp',
    clip: '/assets/cinematic/dive_networking_lab.mp4',
    clipMobile: '/assets/cinematic/dive_networking_lab-m.mp4',
    ctaCourse: '24/7 Physical Rack & Multi-Vendor Lab Access'
  }
];

interface ScrubSegment {
  kind: 'dive' | 'conn';
  chapterIndex: number;
  weight: number;
  linger: number;
  still: string;
  stillMobile: string;
  clip: string;
  clipMobile: string;
}

const SEGMENTS: ScrubSegment[] = [
  {
    kind: 'dive',
    chapterIndex: 0,
    weight: 1.5,
    linger: 0.45,
    still: LAB_CHAPTERS[0].still,
    stillMobile: LAB_CHAPTERS[0].stillMobile,
    clip: LAB_CHAPTERS[0].clip,
    clipMobile: LAB_CHAPTERS[0].clipMobile
  },
  {
    kind: 'conn',
    chapterIndex: 1,
    weight: 1.0,
    linger: 0,
    still: LAB_CHAPTERS[1].still,
    stillMobile: LAB_CHAPTERS[1].stillMobile,
    clip: '/assets/cinematic/conn_1.mp4',
    clipMobile: '/assets/cinematic/conn_1-m.mp4'
  },
  {
    kind: 'dive',
    chapterIndex: 1,
    weight: 1.8,
    linger: 0.45,
    still: LAB_CHAPTERS[1].still,
    stillMobile: LAB_CHAPTERS[1].stillMobile,
    clip: LAB_CHAPTERS[1].clip,
    clipMobile: LAB_CHAPTERS[1].clipMobile
  }
];

export function CinematicLabShowcase({ onOpenDemo }: CinematicLabShowcaseProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stillRefs = useRef<(HTMLImageElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [useMobilePoster, setUseMobilePoster] = useState(false);

  const chapter = LAB_CHAPTERS[activeChapterIdx] || LAB_CHAPTERS[0];

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 860px)');
    const sync = () => setUseMobilePoster(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const smallViewportMQ = window.matchMedia('(max-width: 860px)');
    const isMobile = () => coarsePointer || smallViewportMQ.matches;

    const state = {
      loadedUrls: new Set<string>(),
      createdObjectUrls: [] as string[],
      segCur: SEGMENTS.map(() => 0),
      segTarget: SEGMENTS.map(() => 0),
      segVisible: SEGMENTS.map(() => false),
      segReady: SEGMENTS.map(() => false),
      inView: false,
      userPrimed: false,
      lastChapter: 0,
      rafId: 0
    };

    const primeVideo = (vid: HTMLVideoElement | null) => {
      if (!vid || !isMobile()) return;
      try {
        const p = vid.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            try {
              vid.pause();
            } catch {}
          }).catch(() => {});
        }
      } catch {}
    };

    const onFirstTouch = () => {
      if (state.userPrimed) return;
      state.userPrimed = true;
      videoRefs.current.forEach((v) => primeVideo(v));
    };

    window.addEventListener('pointerdown', onFirstTouch, { once: true, passive: true });
    window.addEventListener('touchstart', onFirstTouch, { once: true, passive: true });

    let cancelled = false;

    const loadSegmentVideo = (idx: number) => {
      if (reduceMotion || state.loadedUrls.has(String(idx))) return;
      state.loadedUrls.add(String(idx));
      const seg = SEGMENTS[idx];
      const clipUrl = isMobile() ? seg.clipMobile : seg.clip;

      fetch(clipUrl)
        .then((res) => (res.ok ? res.blob() : Promise.reject(new Error(`HTTP ${res.status}`))))
        .then((blob) => {
          if (cancelled) return;
          const objUrl = URL.createObjectURL(blob);
          state.createdObjectUrls.push(objUrl);
          const videoEl = videoRefs.current[idx];
          if (!videoEl) return;

          videoEl.src = objUrl;
          videoEl.addEventListener(
            'loadedmetadata',
            () => {
              state.segReady[idx] = true;
            },
            { once: true }
          );
          videoEl.addEventListener(
            'seeked',
            () => {
              layerRefs.current[idx]?.classList.add(styles.hasPaintedFrame);
            },
            { once: true }
          );
          videoEl.addEventListener(
            'loadeddata',
            () => {
              try {
                videoEl.pause();
              } catch {}
              if (state.userPrimed) primeVideo(videoEl);
            },
            { once: true }
          );
        })
        .catch(() => {
          // Keeps WebP poster seamlessly visible on offline or filtered networks
        });
    };

    const updateFromScroll = () => {
      const container = outerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const stickyHeight = window.innerHeight - (isMobile() ? 64 : 76);
      const maxTravel = Math.max(1, container.offsetHeight - Math.max(480, stickyHeight));
      const scrolled = Math.min(maxTravel, Math.max(0, -rect.top));
      const trackProgress = scrolled / maxTravel;

      const { activeIndex, frames } = computeScrubTimeline(
        trackProgress,
        SEGMENTS.map((s) => ({ weight: s.weight, linger: s.linger })),
        0.09
      );

      for (let i = 0; i < frames.length; i++) {
        const f = frames[i];
        state.segTarget[i] = f.easedTarget;
        state.segVisible[i] = f.opacity > 0.005;

        const layer = layerRefs.current[i];
        if (layer) {
          layer.style.opacity = f.opacity.toFixed(3);
          layer.style.zIndex = i === activeIndex ? '3' : f.opacity > 0.01 ? '2' : '1';
        }

        const stillEl = stillRefs.current[i];
        if (stillEl && (!state.segReady[i] || reduceMotion)) {
          const scale = reduceMotion ? 1 : 1.02 + f.localProgress * 0.12;
          stillEl.style.transform = `scale(${scale.toFixed(3)})`;
        }

        if (f.isNearActive && state.inView) {
          loadSegmentVideo(i);
        }
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${trackProgress.toFixed(4)})`;
      }

      const nextChapter = SEGMENTS[activeIndex]?.chapterIndex ?? 0;
      if (nextChapter !== state.lastChapter) {
        state.lastChapter = nextChapter;
        setActiveChapterIdx(nextChapter);
      }
    };

    // Coalesce video currentTime seeks inside rAF ONLY while #labs is near/in viewport
    const tickScrub = () => {
      if (cancelled) return;
      if (!reduceMotion && state.inView) {
        const eps = isMobile() ? 0.024 : 0.01;
        for (let i = 0; i < SEGMENTS.length; i++) {
          const vid = videoRefs.current[i];
          if (!vid || !state.segReady[i]) continue;
          if (vid.seeking) continue; // Never stack seeks on slow decoders
          if (!state.segVisible[i] && Math.abs(state.segCur[i] - state.segTarget[i]) < 0.004) {
            continue;
          }
          state.segCur[i] += (state.segTarget[i] - state.segCur[i]) * 0.22;
          const dur = vid.duration || 1;
          const nextTime = Math.min(dur * 0.996, Math.max(0, state.segCur[i] * dur));
          if (Number.isFinite(nextTime) && Math.abs(vid.currentTime - nextTime) > eps) {
            try {
              vid.currentTime = nextTime;
            } catch {}
          }
        }
        state.rafId = window.requestAnimationFrame(tickScrub);
      } else {
        state.rafId = 0;
      }
    };

    const startScrubLoopIfNeeded = () => {
      if (!reduceMotion && state.inView && !state.rafId) {
        state.rafId = window.requestAnimationFrame(tickScrub);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const anyIntersecting = entries.some((e) => e.isIntersecting);
        state.inView = anyIntersecting;
        if (anyIntersecting) {
          loadSegmentVideo(0);
          loadSegmentVideo(1);
          updateFromScroll();
          startScrubLoopIfNeeded();
        }
      },
      { rootMargin: '600px 0px' }
    );

    if (outerRef.current) io.observe(outerRef.current);

    let scrollQueued = false;
    const onScroll = () => {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(() => {
          scrollQueued = false;
          updateFromScroll();
        });
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll, { passive: true });

    return () => {
      cancelled = true;
      io.disconnect();
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateFromScroll);
      window.removeEventListener('pointerdown', onFirstTouch);
      window.removeEventListener('touchstart', onFirstTouch);
      state.createdObjectUrls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      });
    };
  }, []);

  const jumpToChapter = (chapterIndex: number) => {
    const container = outerRef.current;
    if (!container) return;
    const targetFraction = chapterIndex === 0 ? 0.14 : 0.78;
    const offsetTop = container.getBoundingClientRect().top + window.scrollY;
    const stickyHeight = window.innerHeight - (window.innerWidth <= 767 ? 64 : 76);
    const maxTravel = Math.max(1, container.offsetHeight - stickyHeight);
    const destY = offsetTop + maxTravel * targetFraction;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis && !reduceMotion) {
      window.__lenis.scrollTo(destY);
    } else {
      window.scrollTo({ top: destY, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    setActiveChapterIdx(chapterIndex);
  };

  return (
    <section
      id="labs"
      ref={outerRef}
      className={styles.labTrackWrapper}
      aria-labelledby="cinematic-lab-heading"
    >
      <div className={styles.stickyViewport}>
        {/* Scroll-Scrubbed Visual Stage (Poster -> Seek-Coalesced Video Fly-Through) */}
        <div className={styles.mediaStage} aria-hidden="true">
          {SEGMENTS.map((seg, idx) => (
            <div
              key={`${seg.kind}-${idx}`}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              className={styles.segmentLayer}
              style={{ opacity: idx === 0 ? 1 : 0 }}
            >
              <img
                ref={(el) => {
                  stillRefs.current[idx] = el;
                }}
                src={useMobilePoster ? seg.stillMobile : seg.still}
                alt=""
                loading="lazy"
                decoding="async"
                className={styles.stillImg}
              />
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                poster={useMobilePoster ? seg.stillMobile : seg.still}
                muted
                playsInline
                preload="none"
                className={styles.scrubVideo}
              />
            </div>
          ))}
        </div>

        <div className={styles.copyScrim} aria-hidden="true" />

        {/* Interactive Chapter Controls */}
        <div className={styles.topBar}>
          <div className={styles.chapterTabs} role="tablist" aria-label="Lab Fly-Through Chapters">
            {LAB_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                role="tab"
                aria-selected={activeChapterIdx === idx}
                onClick={() => jumpToChapter(idx)}
                className={`${styles.chapterTabBtn} ${
                  activeChapterIdx === idx ? styles.chapterTabActive : ''
                }`}
              >
                {chap.label}
              </button>
            ))}
          </div>

          <div className={styles.statusReadout}>
            <Server size={14} aria-hidden="true" />
            <span>Interactive Hardware Lab Fly-Through</span>
          </div>
        </div>

        {/* Active Chapter Narrative Card */}
        <div className={styles.contentContainer}>
          <div className={styles.storyCard}>
            <div className={styles.stepCounter}>
              <Layers size={14} aria-hidden="true" />
              <span>{chapter.stepTitle}</span>
            </div>

            <h2 id="cinematic-lab-heading" className={styles.storyHeading}>
              {chapter.heading}
            </h2>

            <p className={styles.storyBody}>{chapter.description}</p>

            <ul className={styles.specsGrid}>
              {chapter.specs.map((spec) => (
                <li key={spec} className={styles.specItem}>
                  <CheckCircle2 size={15} className={styles.specIcon} aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className={styles.ctaRow}>
              <a href="#courses" className={styles.primaryBtn}>
                <span>Explore Training Tracks</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenDemo && onOpenDemo(chapter.ctaCourse)}
                className={styles.secondaryBtn}
              >
                <Cpu size={16} aria-hidden="true" />
                <span>Book Free Lab Tour</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scrub Progress Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressBarRef} className={styles.progressFill} />
          </div>
          <span className={styles.scrollHintText}>Scroll to fly through lab scenes</span>
        </div>
      </div>
    </section>
  );
}

export default CinematicLabShowcase;
