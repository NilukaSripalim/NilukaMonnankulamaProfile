import { stageFrames } from '../../data/stages'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const FINE_POINTER = '(hover: hover) and (pointer: fine)'

/** Which stage section is active; written by Chapter, read by CodeRain. */
export const stageState = { current: 0 }

/**
 * Index into stageFrames of the section at the middle of the viewport, or `fallback` when the middle
 * falls between sections.
 */
export function activeSectionIndex(fallback: number) {
  const mid = window.innerHeight / 2
  for (let i = 0; i < stageFrames.length; i++) {
    const r = document.getElementById(stageFrames[i].section)?.getBoundingClientRect()
    if (r && r.top <= mid && r.bottom > mid) return i
  }
  // Past the last section (footer) counts as the last section.
  const last = document.getElementById(stageFrames[stageFrames.length - 1].section)?.getBoundingClientRect()
  if (last && last.bottom <= mid) return stageFrames.length - 1
  return fallback
}

const NOWHERE = { x0: -1e6, x1: -1e6, y0: -1e6, y1: -1e6 }

/** Rough on-screen box around the person in the current section's picture, so the rain can avoid them. */
export function subjectBox() {
  const { section, subject } = stageFrames[stageState.current]
  const r = subject && document.getElementById(section)?.getBoundingClientRect()
  if (!subject || !r) return NOWHERE
  return { x0: r.left + subject.x0 * r.width, x1: r.left + subject.x1 * r.width, y0: r.top + subject.y0 * r.height, y1: r.bottom }
}
