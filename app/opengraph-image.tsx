import { ImageResponse } from 'next/og'
import { profile } from '@/data/profile'

export const alt = 'Niluka Monnankulama Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          background: '#0a0a0b',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 6, color: '#c9a96e' }}>{profile.role}</div>
        <div style={{ fontSize: 96, marginTop: 28 }}>{profile.firstName}</div>
        <div style={{ fontSize: 96, color: '#e8c992' }}>{profile.lastName}</div>
        <div style={{ fontSize: 34, marginTop: 36, color: '#a5a5a8' }}>{profile.tagline}</div>
      </div>
    ),
    size,
  )
}
