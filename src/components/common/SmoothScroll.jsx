import React, { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    let animationFrameId = null;

    const startLenis = () => {
      if (lenis || motionQuery.matches) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false, // Keep native gesture scroll on touch devices to avoid input latency
        touchMultiplier: 2,
      });

      window.__lenis = lenis;

      function raf(time) {
        if (!lenis) return;
        lenis.raf(time);
        animationFrameId = requestAnimationFrame(raf);
      }

      animationFrameId = requestAnimationFrame(raf);
    };

    const stopLenis = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      window.__lenis = null;
    };

    // Smooth navigation for all in-page hash links (#batches, #reviews, #courses, etc.)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(targetElement, { offset: -80 });
          } else {
            targetElement.scrollIntoView({ behavior: motionQuery.matches ? 'auto' : 'smooth' });
          }
        }
      }
    };

    const handleMotionChange = (e) => {
      if (e.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    startLenis();
    document.addEventListener('click', handleAnchorClick);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('click', handleAnchorClick);
      stopLenis();
    };
  }, []);

  return <>{children}</>;
}

