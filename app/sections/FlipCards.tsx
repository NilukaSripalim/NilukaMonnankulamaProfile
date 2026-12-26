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
  /** Optional picture on the card front: a square thumbnail, or a wide banner in a showcase. */
  image?: string
}

/** Cards that flip on hover; on touch, the first tap flips and the second follows the link. */
export default function FlipCards({ items, cta, showcase = false }: { items: FlipItem[]; cta: string; showcase?: boolean }) {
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
    <div className={`projects${showcase ? ' showcase' : ''}`} data-hides-caption={showcase ? '' : undefined}>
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
              {item.image && <Image className="cover" src={item.image} alt="" width={showcase ? 800 : 80} height={showcase ? 400 : 80} />}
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
