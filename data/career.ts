export interface CareerStep {
  org: string
  /** Shown small after the name, e.g. a former company name. */
  note?: string
  role: string
  period: string
  location: string
  /** Length of the step in months; sets the width of its bar. */
  months: number
  current?: boolean
}

// Oldest first, so the strip reads left to right. Dates match data/experience.ts.
export const career: CareerStep[] = [
  { org: 'Virtusa', role: 'Senior Software Engineer', period: '2016 — 2018', location: 'Sri Lanka', months: 26 },
  {
    org: 'Choreo Labs',
    note: 'formerly WSO2',
    role: 'Software Engineer → Associate Technical Lead',
    period: '2018 — Present',
    location: 'Sri Lanka',
    months: 103,
    current: true,
  },
]
