'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './motion'

export interface TerminalStep {
  cmd: string
  out: string
}

type Line = { kind: 'cmd' | 'out' | 'ok'; text: string; cursor?: boolean }

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const outputLine = (out: string): Line => ({ kind: out.includes('✓') ? 'ok' : 'out', text: out })

/** Decorative terminal that types out a looping script. */
export default function Terminal({ title, script }: { title: string; script: TerminalStep[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<Line[]>([])

  // Lines fill from the top; once they overflow, keep the newest in view like a real terminal.
  useLayoutEffect(() => {
    const body = bodyRef.current
    if (!body) return
    const overflowing = body.scrollHeight > body.clientHeight
    body.classList.toggle('scrolled', overflowing)
    body.scrollTop = overflowing ? body.scrollHeight : 0
  }, [lines])

  useEffect(() => {
    let stopped = false
    let visible = true
    const section = ref.current?.closest('section')
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    if (section) observer.observe(section)

    ;(async () => {
      if (prefersReducedMotion()) {
        await wait(0)
        if (!stopped) setLines(script.flatMap(({ cmd, out }) => [{ kind: 'cmd' as const, text: cmd }, outputLine(out)]))
        return
      }
      await wait(1200)
      while (!stopped) {
        while (!stopped && (!visible || document.hidden)) await wait(700)
        let done: Line[] = []
        setLines(done)
        for (const { cmd, out } of script) {
          for (let i = 1; i <= cmd.length && !stopped; i++) {
            setLines([...done, { kind: 'cmd', text: cmd.slice(0, i), cursor: true }])
            await wait(38 + Math.random() * 60)
          }
          await wait(350)
          if (stopped) return
          done = [...done, { kind: 'cmd', text: cmd }, outputLine(out)]
          setLines(done)
          await wait(700)
        }
        if (stopped) return
        setLines([...done, { kind: 'cmd', text: '', cursor: true }])
        await wait(3500)
      }
    })()

    return () => {
      stopped = true
      observer.disconnect()
    }
  }, [script])

  return (
    <div className="term glass" aria-hidden="true" ref={ref} data-parallax="">
      <div className="term-bar">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="term-body" ref={bodyRef}>
        {lines.map((line, i) =>
          line.kind === 'cmd' ? (
            <div key={i}>
              <span className="p">$</span> <span>{line.text}</span>
              {line.cursor && <span className="cur" />}
            </div>
          ) : (
            <div key={i} className={line.kind === 'ok' ? 'ok' : 'o'}>
              {line.text}
            </div>
          ),
        )}
      </div>
    </div>
  )
}
