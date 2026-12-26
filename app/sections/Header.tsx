'use client'

import { useEffect, useState } from 'react'

export interface NavLink {
  id: string
  label: string
  hideSmall?: boolean
}

export default function Header({ initials, name, links }: { initials: string; name: string; links: NavLink[] }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [links])

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${name}, back to top`}>
        {initials}
      </a>
      <nav className="site-nav" aria-label="Sections">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={[link.hideSmall && 'hide-sm', active === link.id && 'active'].filter(Boolean).join(' ') || undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
