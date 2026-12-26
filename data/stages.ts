// Sections grouped into four captioned stages, shown bottom-left as the visitor moves through the page.
export interface StageFrame {
  /** Section id this still belongs to. */
  section: string
  stage: number
  /** Where the person is in this section's picture (0–1 of the section), if it has one. */
  subject?: { x0: number; x1: number; y0: number }
}

export interface Stage {
  title: string
  text: string
}

export const stages: Stage[] = [
  { title: 'Meet Niluka', text: 'QA Automation Lead · 10+ years in quality engineering' },
  { title: 'Building the toolbox', text: 'Automation frameworks, pipelines and the teams that run them' },
  { title: 'AI innovation', text: 'AI-assisted testing, guardrails and security automation' },
  { title: "Let's talk", text: 'Open to QA leadership and automation conversations' },
]

// Where the person sits within the hero video (fractions of the section), so the code rain can keep
// off them. Sections with a plain background have no subject.
const heroSubject = { x0: 0.25, x1: 0.85, y0: 0.05 }

export const stageFrames: StageFrame[] = [
  { section: 'home', stage: 0, subject: heroSubject },
  { section: 'about', stage: 0 },
  { section: 'skills', stage: 1 },
  { section: 'experience', stage: 1 },
  { section: 'credentials', stage: 2 },
  { section: 'projects', stage: 2 },
  { section: 'writing', stage: 2 },
  { section: 'contact', stage: 3 },
]
