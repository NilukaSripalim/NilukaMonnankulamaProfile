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

// Shown in the Certifications panel.
export const certifications: CertificationItem[] = [
  { name: 'WSO2 Certified', detail: 'Choreo Labs (formerly WSO2) · June 2021' },
  { name: 'Claude Code 101', detail: 'Practitioner · Completed' },
]
