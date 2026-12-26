'use client'

import { useEffect } from 'react'

/** Scroll reveals and gentle parallax for elements marked with data-reveal / data-parallax. */
export default function Effects() {
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-shown', '')
          reveal.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const watch = (root: ParentNode) => root.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => reveal.observe(el))
    watch(document)
    // Elements added later (conditional content, or a hot reload during development) must be revealed too,
    // otherwise they stay hidden at opacity 0.
    const added = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return
          if (node.matches('[data-reveal]:not([data-shown])')) reveal.observe(node)
          watch(node)
        })
      }
    })
    added.observe(document.body, { childList: true, subtree: true })

    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      for (const el of parallax) {
        const section = el.closest('section') ?? el
        const r = section.getBoundingClientRect()
        const offset = (r.top + r.height / 2 - vh / 2) / vh
        el.style.setProperty('--py', `${(offset * -40).toFixed(1)}px`)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      update()
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    return () => {
      reveal.disconnect()
      added.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return null
}
