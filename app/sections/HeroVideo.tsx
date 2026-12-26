'use client'

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './motion'

// The clip's first frame is a different shot; start (and loop back) on frame 2, the opening close-up.
const START = 2 / 24

/**
 * Video behind the hero: plays muted on a loop as soon as the page opens, with an Unmute/Mute button
 * for the voice. It scrolls away with the hero and pauses while the hero is off screen.
 */
export default function HeroVideo({ src }: { src: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    const hero = wrapRef.current?.closest('section')
    // With reduced motion the video stays hidden (see CSS) and never plays.
    if (!video || !hero || prefersReducedMotion()) return

    let inView = true
    // Pause once less than 15% of the hero is on screen (a hero just scrolled off still "touches" the top edge).
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.15
        if (inView) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: [0, 0.15] },
    )
    observer.observe(hero)

    // Loop back to the opening close-up rather than the clip's stray first frame.
    const onEnded = () => {
      video.currentTime = START
      if (inView) video.play().catch(() => {})
    }
    video.addEventListener('ended', onEnded)

    return () => {
      observer.disconnect()
      video.pause()
      video.removeEventListener('ended', onEnded)
    }
  }, [])

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !muted
    // Clicking is a user gesture, so playback with sound is allowed from here.
    if (video.paused) video.play().catch(() => {})
    setMuted(!muted)
  }

  return (
    <>
      <div className="hero-video" ref={wrapRef} aria-hidden="true">
        <video ref={videoRef} src={`${src}#t=${START.toFixed(3)}`} playsInline muted={muted} preload="auto" />
      </div>
      <button
        type="button"
        className="sound-toggle"
        aria-pressed={!muted}
        aria-label={muted ? 'Unmute video' : 'Mute video'}
        onClick={toggleSound}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
          {muted ? <path d="M16 9.5l5 5M21 9.5l-5 5" /> : <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />}
        </svg>
        <span>{muted ? 'Unmute' : 'Mute'}</span>
      </button>
    </>
  )
}
