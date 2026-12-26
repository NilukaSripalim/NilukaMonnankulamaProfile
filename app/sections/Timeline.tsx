'use client'

import { useState } from 'react'
import type { Role } from '../../data/experience'
import { FINE_POINTER } from './motion'
import Icon from './Icon'

/** Experience milestones on a centre spine; details open on hover (mouse) or tap (touch). */
export default function Timeline({ roles }: { roles: Role[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const finePointer = () => window.matchMedia(FINE_POINTER).matches

  return (
    <div className="tl-wrap">
      <div className="bus" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <ol className="timeline">
        {roles.map((role, i) => (
          <li
            key={`${role.org}-${role.title}`}
            className={`ms${open === i ? ' open' : ''}`}
            data-reveal=""
            onPointerEnter={() => finePointer() && setOpen(i)}
            onPointerLeave={() => finePointer() && setOpen((cur) => (cur === i ? null : cur))}
          >
            <span className="ms-node" aria-hidden="true">
              <Icon name={role.icon} />
            </span>
            <div className="ms-card glass">
              <div className="ms-head">
                <span className="leds" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <code className="host">{role.host}</code>
                <span className={`status${role.live ? ' live' : ''}`}>{role.live ? '● Live' : '✓ Shipped'}</span>
              </div>
              <span className="ms-date">{role.period}</span>
              <h3>{role.title}</h3>
              <p className="org">{role.org}</p>
              <p className="ms-sum">{role.summary}</p>
              <div className="ms-more" id={`ms-more-${i}`}>
                <div>
                  <ul>
                    {role.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="ms-stack">{role.stack}</p>
                </div>
              </div>
              <button
                type="button"
                className="ms-hint"
                aria-expanded={open === i}
                aria-controls={`ms-more-${i}`}
                onClick={() => setOpen((cur) => (cur === i ? null : i))}
              >
                <span className="h-hover">Hover for details +</span>
                <span className="h-tap">Click for details +</span>
                <span className="h-close">Hide details −</span>
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
