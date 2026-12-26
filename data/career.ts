export interface CareerStep {
  org: string
  role: string
  period: string
  /** Length of the step in months; sets the width of its bar. */
  months: number
  current?: boolean
}

// Oldest first, so the strip reads left to right. Dates match data/experience.ts.
export const career: CareerStep[] = [
  { org: 'Virtusa', role: 'Senior Software Engineer', period: '2016 — 2018', months: 26 },
  { org: 'WSO2', role: 'Senior Software Engineer', period: '2018 — 2022', months: 47 },
  { org: 'WSO2 / Choreo Labs', role: 'Associate Technical Lead', period: '2022 — Present', months: 56, current: true },
]
