export interface Education {
  title: string
  /** Institution, years and any result, e.g. 'University of … · 2008 — 2012 · First Class'. */
  detail: string
}

// Newest first.
export const education: Education[] = [{ title: 'Computer Science', detail: 'University of Jaffna · 2012 — 2016' }]
