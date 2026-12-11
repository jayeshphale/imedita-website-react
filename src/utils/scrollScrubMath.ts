/**
 * Pure mathematical scroll-scrub primitives derived from lets-scroll (`scrub-engine.js`),
 * engineered with deterministic boundary clamping for GPU-composited timeline mapping.
 */

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function smoothstep(x: number): number {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

/**
 * Monotone cubic scroll->time remap so the camera slows near mid-scene copy peaks
 * while keeping boundary frames f(0)=0 and f(1)=1 untouched for seamless video joins.
 */
export function lingerEase(x: number, linger: number): number {
  const t = clamp(x);
  const L = clamp(linger, 0, 0.85);
  const c = t - 0.5;
  return clamp((1 - L) * t + L * (4 * c * c * c + 0.5));
}

export interface ScrubSegmentInput {
  weight: number;
  linger?: number;
}

export interface ScrubSegmentFrame {
  index: number;
  localProgress: number;
  easedTarget: number;
  opacity: number;
  isNearActive: boolean;
}

/**
 * Computes normalized segment progress, crossfade opacity, and active scene index
 * for an ordered sequence of weighted scroll segments within a 0..1 track progress.
 */
export function computeScrubTimeline(
  trackProgress: number,
  segments: ScrubSegmentInput[],
  fadeWidth = 0.08
): { activeIndex: number; frames: ScrubSegmentFrame[] } {
  const p = clamp(trackProgress);
  const totalWeight = segments.reduce((sum, seg) => sum + Math.max(0.01, seg.weight), 0);
  if (totalWeight <= 0 || segments.length === 0) {
    return { activeIndex: 0, frames: [] };
  }

  let cursor = 0;
  let activeIndex = 0;

  const bounds = segments.map((seg, idx) => {
    const span = Math.max(0.01, seg.weight) / totalWeight;
    const start = cursor;
    const end = idx === segments.length - 1 ? 1 : cursor + span;
    cursor = end;
    if (p >= start) activeIndex = idx;
    return { start, end, linger: seg.linger ?? 0 };
  });

  const fade = Math.max(0.005, fadeWidth);
  const frames: ScrubSegmentFrame[] = bounds.map((b, idx) => {
    const span = Math.max(0.0001, b.end - b.start);
    const localProgress = clamp((p - b.start) / span);
    const easedTarget = b.linger ? lingerEase(localProgress, b.linger) : localProgress;
    let outside = 0;
    if (p < b.start) outside = b.start - p;
    else if (p > b.end) outside = p - b.end;
    const opacity = smoothstep(1 - outside / fade);
    const isNearActive = outside <= span + fade;
    return { index: idx, localProgress, easedTarget, opacity, isNearActive };
  });

  return { activeIndex, frames };
}
