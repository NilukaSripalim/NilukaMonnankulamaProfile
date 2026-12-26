export interface Education {
  title: string
  /** Institution, years and any result, e.g. 'University of … · 2008 — 2012 · First Class'. */
  detail: string
}

// Newest first.
// PLACEHOLDERS — stand-in entries to preview the layout. Replace every one with your own before publishing.
export const education: Education[] = [
  { title: 'BSc (Hons) in your degree', detail: 'University name · 20XX — 20XX · Class · GPA' },
  { title: 'Professional course name', detail: 'Institute name, City' },
  { title: 'Industrial training', detail: 'Company name · 20XX — 20XX' },
  { title: 'GCE Advanced Level — Stream', detail: 'School name, City' },
]
