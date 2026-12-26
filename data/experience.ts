export interface Role {
  /** Short host-style tag shown in the card header, e.g. 'qa.company.io'. */
  host: string
  live?: boolean
  period: string
  title: string
  org: string
  summary: string
  highlights: string[]
  stack: string
  icon: 'shield' | 'browser' | 'cloud' | 'terminal'
}

// Add earlier roles below the current one (newest first) to grow the timeline.
export const experience: Role[] = [
  {
    host: 'qa.wso2.iam',
    live: true,
    period: 'Present',
    title: 'QA Automation Lead',
    org: 'WSO2',
    summary:
      'Leading quality engineering for identity & access management — automation strategy, frameworks and delivery.',
    highlights: [
      'Drive test strategy and automation for IAM and security-focused systems.',
      'Built a DAST security pipeline for WSO2 IAM — automated OWASP ZAP scanning through a Cypress proxy, PII detection and branded HTML reports.',
      'Design resilient, scalable automation frameworks with Playwright, Cypress and API automation.',
      'Champion AI-assisted QA practices to improve efficiency, test intelligence and delivery speed.',
    ],
    stack: 'Playwright · Cypress · TypeScript · OWASP ZAP · CI/CD',
    icon: 'shield',
  },
]
