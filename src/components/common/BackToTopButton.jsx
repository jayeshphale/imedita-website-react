import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import styles from './BackToTopButton.module.css';

const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Floating global Back-to-Top button with subtle scroll progress ring.
 * Synchronizes with Lenis smooth scrolling and native browser scroll.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;

      setVisible(scrollTop > 360);
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (window.__lenis && !prefersReducedMotion) {
      window.__lenis.scrollTo(0, { duration: 0.65, force: true });
    } else if (window.__lenis && prefersReducedMotion) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      className={`${styles.backToTopBtn} ${visible ? styles.isVisible : ''}`}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg className={styles.progressSvg} viewBox="0 0 46 46" aria-hidden="true">
        <circle className={styles.progressTrack} cx="23" cy="23" r={RING_RADIUS} />
        <circle
          className={styles.progressRing}
          cx="23"
          cy="23"
          r={RING_RADIUS}
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span className={styles.innerCore} aria-hidden="true">
        <ArrowUp size={18} strokeWidth={2.4} />
      </span>
    </button>
  );
}

export default BackToTopButton;
