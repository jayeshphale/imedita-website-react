import React, { useState, useEffect, useRef } from 'react';
import saurabhImg from '../../assets/trainers/saurabh-yadav.webp';
import baldevImg from '../../assets/trainers/baldev-singh.webp';
import sudhanshuImg from '../../assets/trainers/sudhanshu-bhat.webp';
import surendraImg from '../../assets/trainers/surendra-singh.webp';

/**
 * Interactive layered trainer portrait stage for Hero Slide 1.
 * Positions each authentic extracted transparent trainer layer in its exact
 * original composition coordinates with independent hover, tap, and keyboard focus.
 */
const HERO_TRAINERS = [
  {
    id: 'saurabh-yadav',
    name: 'Saurabh Yadav',
    credential: 'Triple CCIE #46962',
    designation: 'SD-WAN & Enterprise Core',
    image: saurabhImg,
    zIndex: 2,
    box: { left: '1.904%', top: '16.089%', width: '29.15%', height: '83.911%' },
    // Clean upper hit box matching visible silhouette without stealing neighbor foreground
    hit: { left: '3%', top: '16%', width: '23.5%', height: '84%' },
    tooltipAlign: 'left',
  },
  {
    id: 'baldev-singh',
    name: 'Baldev Singh',
    credential: 'CCIE Security #37094',
    designation: 'Network Security & Palo Alto',
    image: baldevImg,
    zIndex: 4,
    box: { left: '26.221%', top: '11.111%', width: '32.08%', height: '88.889%' },
    hit: { left: '26.5%', top: '11%', width: '29.5%', height: '89%' },
    tooltipAlign: 'center',
  },
  {
    id: 'sudhanshu-bhat',
    name: 'Sudhanshu Bhat',
    credential: 'CCIE #41212 · AWS & PCNSE',
    designation: 'Cloud Networking & Security',
    image: sudhanshuImg,
    zIndex: 3,
    box: { left: '52.783%', top: '14.141%', width: '27.441%', height: '85.859%' },
    hit: { left: '56%', top: '14%', width: '20.5%', height: '86%' },
    tooltipAlign: 'center',
  },
  {
    id: 'surendra-singh',
    name: 'Surendra Singh',
    credential: 'CCIE EI #60346',
    designation: 'Enterprise Routing & SD-WAN',
    image: surendraImg,
    zIndex: 2,
    box: { left: '74.17%', top: '15.801%', width: '24.756%', height: '84.199%' },
    hit: { left: '76.5%', top: '15.5%', width: '22.5%', height: '84.5%' },
    tooltipAlign: 'right',
  },
];

export function HeroTrainersStage({ onInteractionChange }) {
  const [activeId, setActiveId] = useState(null);
  const stageRef = useRef(null);

  // Inform HeroSlider to pause/resume autoplay whenever a trainer is active
  useEffect(() => {
    onInteractionChange?.(activeId !== null);
  }, [activeId, onInteractionChange]);

  // Clear selection when tapping outside on touch/mobile devices or pressing Escape
  useEffect(() => {
    if (!activeId) return;

    const handlePointerDownOutside = (e) => {
      if (stageRef.current && !stageRef.current.contains(e.target)) {
        setActiveId(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveId(null);
      }
    };

    document.addEventListener('pointerdown', handlePointerDownOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeId]);

  const handleMouseLeaveStage = () => {
    setActiveId(null);
  };

  const handleStageBlur = (e) => {
    if (stageRef.current && !stageRef.current.contains(e.relatedTarget)) {
      setActiveId(null);
    }
  };

  const handleActivate = (id) => {
    setActiveId(id);
  };

  const handleTapToggle = (id, e) => {
    // On coarse touch devices, allow tapping same trainer to toggle off or switch cleanly
    if (e && e.nativeEvent && e.nativeEvent.pointerType === 'touch') {
      setActiveId((prev) => (prev === id ? null : id));
      return;
    }
    setActiveId((prev) => (prev === id ? null : id));
  };

  const activeTrainer = HERO_TRAINERS.find((t) => t.id === activeId) || null;

  return (
    <div
      ref={stageRef}
      className={`hero-trainers-stage ${activeId ? 'has-active' : ''}`}
      onMouseLeave={handleMouseLeaveStage}
      onBlur={handleStageBlur}
      role="group"
      aria-label="I-Medita Core CCIE Instructors — hover, focus, or tap a trainer to view credentials"
    >
      {/* Independent Cutout Image Layers (Preserves Exact Group Proportions) */}
      {HERO_TRAINERS.map((trainer) => {
        const isActive = activeId === trainer.id;
        const isDimmed = activeId !== null && !isActive;

        return (
          <div
            key={trainer.id}
            className={`hero-trainer-layer ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
            style={{
              left: trainer.box.left,
              top: trainer.box.top,
              width: trainer.box.width,
              height: trainer.box.height,
              '--base-z': trainer.zIndex,
            }}
            aria-hidden="true"
          >
            <img
              src={trainer.image}
              alt=""
              className="hero-trainer-layer-img"
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />
          </div>
        );
      })}

      {/* Accessible Interactive Hit Regions (Mouse Hover, Touch Tap & Keyboard Focus) */}
      {HERO_TRAINERS.map((trainer) => {
        const isActive = activeId === trainer.id;
        return (
          <button
            key={`${trainer.id}-trigger`}
            type="button"
            className={`hero-trainer-trigger ${isActive ? 'is-active' : ''}`}
            style={{
              left: trainer.hit.left,
              top: trainer.hit.top,
              width: trainer.hit.width,
              height: trainer.hit.height,
              zIndex: isActive ? 32 : 22 + trainer.zIndex,
            }}
            aria-label={`${trainer.name}, ${trainer.credential} — ${trainer.designation}`}
            aria-pressed={isActive}
            onMouseEnter={() => handleActivate(trainer.id)}
            onFocus={() => handleActivate(trainer.id)}
            onClick={(e) => handleTapToggle(trainer.id, e)}
          />
        );
      })}

      {/* Compact Editorial Credential Tooltip anchored cleanly near the active trainer */}
      {activeTrainer && (
        <div
          key={activeTrainer.id}
          className={`hero-trainer-tooltip align-${activeTrainer.tooltipAlign}`}
          style={{
            left: `calc(${activeTrainer.hit.left} + (${activeTrainer.hit.width} / 2))`,
          }}
          role="status"
          aria-live="polite"
        >
          <div className="hero-trainer-tooltip-header">
            <span className="hero-trainer-tooltip-dot" aria-hidden="true" />
            <span className="hero-trainer-tooltip-cred">{activeTrainer.credential}</span>
          </div>
          <div className="hero-trainer-tooltip-name">{activeTrainer.name}</div>
          <div className="hero-trainer-tooltip-role">{activeTrainer.designation}</div>
        </div>
      )}
    </div>
  );
}
