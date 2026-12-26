'use client'

import { useEffect, useRef } from 'react'
import { prefersReducedMotion, subjectBox } from './motion'

const GLYPHS = '{}[]<>/=;:$#*+&|!?✓'
const TOKENS = [
  'expect()', 'toBeVisible()', 'await page.goto()', 'cy.get()', 'describe(', 'it(', 'beforeEach',
  '200 OK', '401', 'PASS', '✓ passed', 'retries: 2', 'npx playwright test', 'newman run', 'assert',
  'fixture', 'locator', 'OAuth2', 'OIDC', 'SAML', 'JWT', 'OWASP ZAP', 'docker', 'CI', 'git push',
  'workers: 8', 'trace: on', 'snapshot', 'mock()', 'contract', 'flaky? no.', '0 failed',
]

type Box = { x0: number; x1: number; y0: number; y1: number }

/** 1 far from the box, fading to `inside` when within it. */
function falloff(x: number, y: number, b: Box, edge: number, inside: number) {
  const d = Math.min(x - b.x0, b.x1 - x, y - b.y0, b.y1 - y)
  if (d <= -edge) return 1
  if (d >= 0) return inside
  return inside + (-d / edge) * (1 - inside)
}

/** Binary rain plus drifting test-code tokens, kept away from text and the person in frame. */
export default function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || prefersReducedMotion()) return
    const trail = document.createElement('canvas')
    const tctx = trail.getContext('2d')
    if (!tctx) return

    const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'monospace'
    const font = (px: number) => `${px}px ${mono}, ui-monospace, monospace`
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const stepMs = 33

    let w = 0
    let h = 0
    let cell = 12
    let columns: { y: number; speed: number; bright: boolean }[] = []
    let floaters: ReturnType<typeof spawn>[] = []
    let boxes: Box[] = []
    let boxesDirty = true
    let stopped = false
    let raf = 0
    let acc = 0
    let steps = 0
    let clock = 0
    let sinceDraw = 0
    let last = performance.now()
    let lastScroll = window.scrollY
    let speedAvg = 0

    const blockers = Array.from(document.querySelectorAll(
        '.side, .block-head, .about-grid, .diagrams, .glass, .projects, #contact h2, #contact .lead, #contact .cta, #contact .socials',
      ))
    const markDirty = () => {
      boxesDirty = true
    }

    const mask = (x: number, y: number, subject: Box) => {
      let m = falloff(x, y, subject, 48, 0.05)
      for (const b of boxes) m = Math.min(m, falloff(x, y, b, 36, 0.15))
      return m
    }

    function spawn(anywhere: boolean) {
      const subject = subjectBox()
      let x = 0
      let y = 0
      for (let tries = 0; tries < 12; tries++) {
        x = Math.random() * w
        y = anywhere ? Math.random() * h : h + 20 + Math.random() * 80
        if (mask(x, Math.min(y, h - 1), subject) > 0.7) break
      }
      return {
        text: TOKENS[(Math.random() * TOKENS.length) | 0],
        x,
        y,
        vy: 8 + Math.random() * 16,
        size: 11 + Math.random() * 6,
        alpha: 0.16 + Math.random() * 0.2,
        parallax: 0.04 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2,
      }
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      for (const c of [canvas, trail]) {
        c.width = Math.round(w * dpr)
        c.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cell = w < 600 ? 10 : 12
      columns = Array.from({ length: Math.ceil(w / cell) }, () => ({
        y: (-Math.random() * h) / cell * 1.5,
        speed: 0.3 + Math.random() * 0.55,
        bright: Math.random() < 0.12,
      }))
      floaters = Array.from({ length: w < 600 ? 8 : 16 }, () => spawn(true))
      markDirty()
    }

    const frame = (now: number) => {
      if (stopped) return
      const dt = Math.min(64, now - last)
      last = now
      clock += dt

      // Rain speeds up briefly while the page is scrolled quickly.
      const velocity = ((window.scrollY - lastScroll) / Math.max(dt, 1)) * 1000
      lastScroll = window.scrollY
      speedAvg += (Math.abs(velocity) - speedAvg) * 0.1
      const boost = 1 + Math.min(4, speedAvg / 900)

      if (boxesDirty) {
        boxesDirty = false
        boxes = []
        for (const el of blockers) {
          const r = el.getBoundingClientRect()
          if (r.bottom > -40 && r.top < h + 40) boxes.push({ x0: r.left, x1: r.right, y0: r.top, y1: r.bottom })
        }
      }

      const subject = subjectBox()
      acc += dt * boost
      sinceDraw += dt
      let stepped = false
      while (acc > stepMs) {
        acc -= stepMs
        stepped = true
        tctx.globalCompositeOperation = 'destination-out'
        // A gentle fade leaves 8-bit alpha stuck around 4/255; a stronger pass every few steps clears that residue.
        tctx.fillStyle = ++steps % 8 ? 'rgba(0,0,0,0.11)' : 'rgba(0,0,0,0.35)'
        tctx.fillRect(0, 0, w, h)
        tctx.globalCompositeOperation = 'source-over'
        tctx.font = font(cell)
        tctx.textBaseline = 'top'
        columns.forEach((col, i) => {
          const x = i * cell
          const y = Math.floor(col.y) * cell
          if (y >= -cell && y < h) {
            const m = mask(x + cell / 2, y + cell / 2, subject)
            const glyph = Math.random() < 0.88 ? '01'[(Math.random() * 2) | 0] : GLYPHS[(Math.random() * GLYPHS.length) | 0]
            tctx.fillStyle = `rgba(165,172,178,${(col.bright ? 0.7 : 0.45) * m})`
            tctx.fillText('01'[(Math.random() * 2) | 0], x, y - cell)
            tctx.fillStyle = `rgba(255,255,255,${(col.bright ? 0.95 : 0.7) * m})`
            tctx.fillText(glyph, x, y)
          }
          col.y += col.speed
          if (y > h && Math.random() > 0.97) {
            col.y = -Math.random() * 20
            col.speed = 0.3 + Math.random() * 0.55
            col.bright = Math.random() < 0.12
          }
        })
      }

      if (stepped) {
        const elapsed = sinceDraw
        sinceDraw = 0
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(trail, 0, 0, w, h)
        ctx.textBaseline = 'middle'
        const wrap = h + 120
        floaters.forEach((f, i) => {
          f.y -= ((f.vy * elapsed) / 1000) * boost
          const y = ((((f.y - ((window.scrollY * f.parallax) % wrap)) % wrap) + wrap) % wrap) - 60
          if (f.y < -200 - h) floaters[i] = spawn(false)
          const a = f.alpha * mask(f.x, y, subject) * (0.65 + 0.35 * Math.sin(clock / 900 + f.phase))
          if (a < 0.01) return
          ctx.font = font(f.size)
          ctx.fillStyle = `rgba(160,230,255,${a})`
          ctx.fillText(f.text, f.x, y)
        })
      }
      raf = requestAnimationFrame(frame)
    }

    // Start once the visitor interacts (or after a few seconds) so the first paint stays light.
    const events = ['scroll', 'pointermove', 'touchstart', 'keydown'] as const
    let started = false
    const start = () => {
      if (started || stopped) return
      started = true
      events.forEach((e) => window.removeEventListener(e, start))
      document.fonts.ready.then(() => {
        if (stopped) return
        resize()
        canvas.setAttribute('data-on', '')
        last = performance.now()
        raf = requestAnimationFrame(frame)
      })
    }
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }))
    const timer = window.setTimeout(start, 4000)
    const poll = window.setInterval(markDirty, 500)
    window.addEventListener('scroll', markDirty, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      window.clearInterval(poll)
      events.forEach((e) => window.removeEventListener(e, start))
      window.removeEventListener('scroll', markDirty)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas id="fx" ref={canvasRef} aria-hidden="true" />
}
