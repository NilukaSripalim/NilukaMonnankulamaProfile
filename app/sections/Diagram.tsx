'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { DiagramNode, SkillDiagram } from '../../data/skills'
import Icon from './Icon'

type Wire = { key: string; from: string; to: string; kind: 'flow' | 'line' | 'watch'; d: string; end: [number, number] }

/** One skills panel: tags laid out in rows/layers/groups, joined by measured SVG wires. */
export default function Diagram({ diagram, reveal }: { diagram: SkillDiagram; reveal?: string }) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const nodes = useRef(new Map<string, HTMLElement>())
  const [size, setSize] = useState({ w: 1, h: 1 })
  const [wires, setWires] = useState<Wire[]>([])
  const [focus, setFocus] = useState<string | null>(null)

  const measure = useCallback(() => {
    const body = bodyRef.current
    if (!body) return
    const origin = body.getBoundingClientRect()
    const box = (id: string) => nodes.current.get(id)?.getBoundingClientRect()
    setSize({ w: origin.width || 1, h: origin.height || 1 })
    setWires(
      diagram.wires.flatMap((wire) => {
        const a = box(wire.from)
        const b = box(wire.to)
        if (!a || !b) return []
        const x1 = a.left + a.width / 2 - origin.left
        const y1 = a.bottom - origin.top
        const x2 = b.left + b.width / 2 - origin.left
        const y2 = b.top - origin.top
        const bend = Math.max(12, (y2 - y1) / 2)
        return [
          {
            key: `${wire.from}-${wire.to}`,
            from: wire.from,
            to: wire.to,
            kind: wire.kind ?? 'line',
            d: `M${x1},${y1} C${x1},${y1 + bend} ${x2},${y2 - bend} ${x2},${y2}`,
            end: [x2, y2] as [number, number],
          },
        ]
      }),
    )
  }, [diagram.wires])

  useLayoutEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    if (bodyRef.current) observer.observe(bodyRef.current)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [measure])

  const lit = (wire: Wire) => focus !== null && (wire.from === focus || wire.to === focus)
  const litNodes = new Set(wires.filter(lit).flatMap((w) => [w.from, w.to]))

  const tag = (node: DiagramNode) => (
    <span
      key={node.id}
      ref={(el) => {
        if (el) nodes.current.set(node.id, el)
        else nodes.current.delete(node.id)
      }}
      className={['tag', node.variant, litNodes.has(node.id) && 'is-lit'].filter(Boolean).join(' ')}
      onPointerEnter={() => setFocus(node.id)}
      onPointerLeave={() => setFocus(null)}
    >
      {node.label}
    </span>
  )

  const hasLayers = diagram.blocks.some((b) => b.kind === 'layer')

  return (
    <figure className="dg glass" data-reveal={reveal ?? ''} aria-label={diagram.title}>
      <figcaption className="dg-head">
        <span className="dg-ico">
          <Icon name={diagram.icon} />
        </span>
        <span>
          <b>{diagram.title}</b>
          <small>{diagram.subtitle}</small>
        </span>
      </figcaption>
      <div className={`dg-body${hasLayers ? ' has-layers' : ''}`} ref={bodyRef}>
        <svg className={`dg-wires${focus ? ' has-focus' : ''}`} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
          {wires.map((wire) => (
            <g key={wire.key}>
              <path d={wire.d} className={['wire', wire.kind === 'watch' && 'watch', lit(wire) && 'is-lit'].filter(Boolean).join(' ')} />
              {wire.kind === 'flow' && <path d={wire.d} className={`wire-flow${lit(wire) ? ' is-lit' : ''}`} />}
              <circle cx={wire.end[0]} cy={wire.end[1]} r={2.2} className="wire-end" />
            </g>
          ))}
        </svg>
        {diagram.blocks.map((block, i) => {
          if (block.kind === 'layer') {
            return (
              <div className="layer" key={i}>
                <span className="layer-label">{block.label}</span>
                <div className="d-row">{block.nodes.map(tag)}</div>
              </div>
            )
          }
          if (block.kind === 'row') {
            return (
              <div className={`d-row${block.pipeline ? ' pipeline' : ''}`} key={i}>
                {block.label && <span className="row-label">{block.label}</span>}
                {block.nodes.map(tag)}
              </div>
            )
          }
          return (
            <div className={`group-box ${block.variant}`} key={i}>
              <span className="group-label">
                {tag(block.label)}
                {block.suffix && ` ${block.suffix}`}
              </span>
              {block.rows.map((row, r) => (
                <div className="d-row" key={r}>
                  {row.map(tag)}
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </figure>
  )
}
