'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FINE_POINTER } from './motion'

export interface FlipItem {
  url: string
  label: string
  title: string
  summary: string
  topics: string
  /** Optional square thumbnail on the card front. */
  image?: string
}

/** Cards that flip on hover; on touch, the first tap flips and the second follows the link. */
export default function FlipCards({ items, cta }: { items: FlipItem[]; cta: string }) {
  const [flipped, setFlipped] = useState<number | null>(null)

  useEffect(() => {
    if (flipped === null) return
    const close = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest('.flip')) setFlipped(null)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [flipped])

  return (
    <div className="projects">
      {items.map((item, i) => (
        <a
          key={item.title}
          className={`flip${flipped === i ? ' flipped' : ''}`}
          data-reveal={i % 2 ? '1' : ''}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            if (window.matchMedia(FINE_POINTER).matches || flipped === i) return
            e.preventDefault()
            setFlipped(i)
          }}
        >
          <div className="flip-inner">
            <div className="face front">
              {item.image && <Image className="cover" src={item.image} alt="" width={80} height={80} />}
              <div className="front-text">
                <span className="num">{item.label}</span>
                <h3>{item.title}</h3>
                <span className="flip-hint">
                  <span className="h-hover">Hover for summary</span>
                  <span className="h-tap">Tap for summary</span> ↻
                </span>
              </div>
            </div>
            <div className="face back">
              <p>{item.summary}</p>
              <div className="back-foot">
                <span className="topics">{item.topics}</span>
                <span className="tags">{cta}</span>
              </div>
            </div>
          </div>
        </a>
      ))}
    </div>
  )
}
