'use client'

import { useEffect, useRef, useState } from 'react'
import { stageFrames, stages } from '../../data/stages'
import { activeSectionIndex, stageState } from './motion'

/** Bottom-left caption naming the stage (01 / 04 Meet Niluka …) for the section in view. */
export default function Chapter() {
  const [stage, setStage] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  // True while a heading, a glass card or content marked data-hides-caption is behind the caption, so the two never overlap.
  const [covered, setCovered] = useState(false)

  useEffect(() => {
    let section = 0
    let raf = 0
    const update = () => {
      raf = 0
      section = activeSectionIndex(section)
      stageState.current = section
      setStage(stageFrames[section].stage)
      const box = ref.current?.getBoundingClientRect()
      setCovered(
        !!box &&
          Array.from(document.querySelectorAll('[data-hides-caption], .block-head, .about-grid, .glass:not(.term)')).some((el) => {
            const r = el.getBoundingClientRect()
            return r.top < box.bottom && r.bottom > box.top - 12
          }),
      )
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className={`chapter${covered ? ' covered' : ''}`} aria-hidden="true" ref={ref}>
      <span className="chapter-num">
        {String(stage + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}
        <span className="chapter-ticks">
          {stages.map((s, i) => (
            <i key={s.title} className={i === stage ? 'on' : undefined} />
          ))}
        </span>
      </span>
      <span className="chapter-copy" key={stage}>
        <b>{stages[stage].title}</b>
        <span>{stages[stage].text}</span>
      </span>
    </div>
  )
}
