import React, { useState, useEffect } from 'react';
import { ArrowUp, Check, ChevronDown, ChevronRight, Compass } from 'lucide-react';
import styles from './TableOfContents.module.css';

const RING_RADIUS = 10;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function TableOfContents({ items = [], activeId = '' }) {
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [currentActiveId, setCurrentActiveId] = useState(activeId || items[0]?.id || '');

  // Viewport scroll-spy to track active chapter while scrolling
  useEffect(() => {
    if (!items.length || typeof window === 'undefined') return undefined;

    let rafId = 0;
    const evaluateScrollPosition = () => {
      rafId = 0;
      const isMobile = window.innerWidth <= 1024;
      const targetThreshold = isMobile ? 140 : 165;
      let active = items[0]?.id;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= targetThreshold) {
            active = item.id;
          }
        }
      }

      setCurrentActiveId(active);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateScrollPosition);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    evaluateScrollPosition();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;

    setCurrentActiveId(id);

    const isMobile = window.innerWidth <= 1024;
    const navbarOffset = isMobile ? 124 : 138;

    if (window.__lenis) {
      window.__lenis.scrollTo(element, { offset: -navbarOffset });
    } else {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - navbarOffset;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }

    setIsOpenMobile(false);
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const total = items.length;
  const resolvedIdx = items.findIndex((item) => item.id === currentActiveId);
  const activeIndex = resolvedIdx >= 0 ? resolvedIdx : 0;
  const progressFraction = total > 0 ? (activeIndex + 1) / total : 0;
  const dashOffset = RING_CIRCUMFERENCE * (1 - progressFraction);
  const activeLabel = items[activeIndex]?.title || 'Section overview';
  const stepPadded = String(activeIndex + 1).padStart(2, '0');
  const totalPadded = String(total).padStart(2, '0');

  return (
    <nav className={styles.tocWrapper} aria-label="Table of Contents">
      {/* Mobile Interactive Obsidian Chapter Trigger */}
      <button
        type="button"
        className={styles.mobileToggleBtn}
        onClick={() => setIsOpenMobile(!isOpenMobile)}
        aria-expanded={isOpenMobile}
        aria-controls="toc-list"
      >
        <span className={styles.mobileToggleLeft}>
          <span className={styles.mobileIndexPill} aria-hidden="true">
            {stepPadded}/{totalPadded}
          </span>
          <span className={styles.mobileTextStack}>
            <span className={styles.mobileToggleLabel}>Table of Contents</span>
            <span className={styles.mobileActivePreview}>{activeLabel}</span>
          </span>
        </span>
        <ChevronDown
          size={17}
          className={`${styles.chevron} ${isOpenMobile ? styles.chevronOpen : ''}`}
          aria-hidden="true"
        />
      </button>

      {/* Desktop & Mobile Stepped Chapter Card */}
      <div
        id="toc-list"
        className={`${styles.tocCard} ${isOpenMobile ? styles.tocCardMobileOpen : ''}`}
      >
        {/* Obsidian Command Header with Live SVG Progress Ring */}
        <div className={styles.tocHeaderStage}>
          <div className={styles.tocHeaderTop}>
            <div className={styles.headerMetaCol}>
              <span className={styles.headerEyebrow}>
                <Compass size={11} aria-hidden="true" />
                <span>Guide outline</span>
              </span>
              <span className={styles.tocTitle}>Table of Contents</span>
            </div>

            <div className={styles.progressBadge} aria-label={`Section ${activeIndex + 1} of ${total}`}>
              <svg className={styles.ringSvg} width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
                <circle className={styles.ringTrack} cx="13" cy="13" r={RING_RADIUS} />
                <circle
                  className={styles.ringFill}
                  cx="13"
                  cy="13"
                  r={RING_RADIUS}
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <span className={styles.ringCount}>
                {stepPadded}/{totalPadded}
              </span>
            </div>
          </div>

          <div className={styles.headerProgressRail} aria-hidden="true">
            <div
              className={styles.headerProgressFill}
              style={{ transform: `scaleX(${progressFraction.toFixed(3)})` }}
            />
          </div>
        </div>

        {/* Connected Stepped Chapter List */}
        <div className={styles.tocBody}>
          <ol className={styles.tocList}>
            {items.map((item, index) => {
              const isActive = currentActiveId === item.id;
              const isCompleted = index < activeIndex;
              const levelClass = item.level === 3 ? styles.tocSubItem : styles.tocMainItem;
              const numLabel = String(index + 1).padStart(2, '0');

              return (
                <li key={item.id} className={`${styles.tocItem} ${levelClass}`}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`${styles.tocLink} ${isActive ? styles.tocLinkActive : ''} ${
                      isCompleted ? styles.tocLinkCompleted : ''
                    }`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span className={styles.stepNode} aria-hidden="true">
                      {isCompleted ? <Check size={11} strokeWidth={3} /> : numLabel}
                    </span>
                    <span className={styles.itemText}>{item.title}</span>
                    <ChevronRight
                      size={13}
                      className={`${styles.activeArrow} ${isActive ? styles.activeArrowVisible : ''}`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Footer Utility Row */}
        <div className={styles.tocFooter}>
          <span className={styles.tocFooterStatus}>
            Chapter {stepPadded} of {totalPadded}
          </span>
          <button type="button" onClick={scrollToTop} className={styles.backTopBtn}>
            <ArrowUp size={12} aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default TableOfContents;
