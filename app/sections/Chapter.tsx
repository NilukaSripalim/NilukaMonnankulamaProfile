'use client'

import { useEffect, useState } from 'react'
import { stageFrames, stages } from '../../data/stages'
import { activeSectionIndex, stageState } from './motion'

/** Bottom-left caption naming the stage (01 / 04 Meet Niluka …) for the section in view. */
export default function Chapter() {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    let section = 0
    let raf = 0
    const update = () => {
      raf = 0
      section = activeSectionIndex(section)
      stageState.current = section
      setStage(stageFrames[section].stage)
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
    <div className="chapter" aria-hidden="true">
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
