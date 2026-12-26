export interface Certification {
  name: string
  status: string
}

export interface CertificationLevel {
  level: string
  certifications: Certification[]
}

export const certificationLevels: CertificationLevel[] = [
  {
    level: 'Practitioner',
    certifications: [{ name: 'Claude Code 101', status: 'Completed' }],
  },
]

/** A certification as listed on the site: name, then issuer / date / result. */
export interface CertificationItem {
  name: string
  detail: string
  /** Verification link (credential page or badge); shown as a link with ↗ when set. */
  url?: string
}

// Shown in the Certifications panel, newest first.
// Entries after the first are PLACEHOLDERS to preview the layout — replace them with your own
// (and set real verification links) before publishing.
export const certifications: CertificationItem[] = [
  { name: 'Claude Code 101', detail: 'Practitioner · Completed' },
  { name: 'Certification name', detail: 'Issuer · Month 20XX', url: '#credentials' },
  { name: 'Certification name', detail: 'Issuer', url: '#credentials' },
  { name: 'Course or certificate name', detail: 'Issuer via platform', url: '#credentials' },
  { name: 'Course or certificate name', detail: 'Issuer via platform', url: '#credentials' },
  { name: 'Course or certificate name', detail: 'Issuer via platform', url: '#credentials' },
]
