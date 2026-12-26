export interface Profile {
  name: string
  firstName: string
  lastName: string
  initials: string
  title: string
  role: string
  tagline: string
  summary: string
  /** One bold line under the About heading. */
  intro: string
  /** Short, plain introduction for the About section, one string per paragraph. */
  about: string[]
  stats: Array<{ value: string; label: string }>
  meta: Array<{ label: string; value: string }>
}

export const profile: Profile = {
  name: 'Niluka Sripali Monnankulama',
  firstName: 'Niluka',
  lastName: 'Monnankulama',
  initials: 'NM',
  title: 'QA Automation Lead | SDET | Quality Engineering Lead',
  role: 'QA Automation Lead · SDET',
  tagline: 'Engineering quality. Scaling confidence. Delivering trust.',
  summary:
    '10+ years of experience in Quality Engineering and Test Automation across enterprise-grade systems. Specializing in Playwright, Cypress, API automation, CI/CD pipelines, and cloud-based testing. Experienced in Identity & Access Management (IAM) and security-focused systems, delivering resilient and scalable automation frameworks. Currently driving AI-assisted QA practices to improve efficiency, test intelligence, and delivery speed in modern software engineering teams.',
  intro: 'QA Automation Lead, SDET and Cypress Ambassador.',
  about: [
    '10+ years in quality engineering and test automation for enterprise systems, covering API automation and CI/CD. I’ve worked across identity & security (IAM), healthcare, banking, stock exchange, education, and mobile platforms, building automation that teams can trust.',
    'I use AI-assisted testing to ship faster. As a QA team lead and strong team player, I help teams own quality together.',
  ],
  stats: [
    { value: 'Zero', label: 'Critical bugs in production, via shift-left testing' },
    { value: '95%', label: 'Automated coverage achieved and maintained' },
    { value: '25 min', label: 'Regression run (was 4 hours)' },
    { value: 'Smarter', label: 'AI-powered quality' },
  ],
  meta: [
    { label: 'Experience', value: '10+ years' },
    { label: 'Focus', value: 'Test Automation & Quality Engineering' },
    { label: 'Approach', value: 'AI-assisted, automation-first testing' },
  ],
}
