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

// Newest first. Dates and titles match LinkedIn.
export const experience: Role[] = [
  {
    host: 'qa.wso2.iam',
    live: true,
    period: 'May 2022 — Present',
    title: 'Associate Technical Lead',
    org: 'WSO2 / Choreo Labs',
    summary:
      'Leading QA strategy and quality engineering for identity & access management (IAM) products.',
    highlights: [
      'Define test strategy, release validation and quality processes across the development lifecycle.',
      'Architect E2E automation frameworks from scratch with Cypress and Playwright, and API automation with Postman and REST Assured.',
      'Build automated quality gates and test pipelines integrated with GitHub workflows.',
      'Built a DAST security pipeline for WSO2 IAM — automated OWASP ZAP scanning through a Cypress proxy, PII detection and branded HTML reports.',
      'Drive AI adoption in QA with AI agents and MCP-based workflows for test reviews, test generation and failure analysis.',
      'Mentor QA engineers through technical guidance, code reviews and knowledge sharing.',
    ],
    stack: 'Playwright · Cypress · TypeScript · REST Assured · Postman · OWASP ZAP · CI/CD',
    icon: 'shield',
  },
  {
    host: 'community.cypress.io',
    live: true,
    period: 'Feb 2025 — Present',
    title: 'Cypress Ambassador',
    org: 'Cypress.io',
    summary: 'Working with a global network of Cypress experts to share knowledge and best practices.',
    highlights: [
      'Help automation professionals worldwide grow their Cypress skills and share their experience.',
      'Contribute through technical articles, GitHub projects and QA community initiatives.',
    ],
    stack: 'Cypress · Test automation · Community',
    icon: 'browser',
  },
  {
    host: 'iam.wso2',
    period: 'Jun 2018 — Apr 2022',
    title: 'Software Engineer → Senior Software Engineer',
    org: 'WSO2 / Choreo Labs',
    summary: 'Worked on WSO2 identity & access management, promoted to Senior Software Engineer in November 2020.',
    highlights: [
      'Covered single sign-on with SAML2 and OpenID Connect, identity federation and multi-factor authentication.',
      'Covered user provisioning with SCIM, access control with XACML and API security with OAuth2.',
      'Supported customers with consultation on WSO2 products and development issues.',
    ],
    stack: 'SAML2 · OpenID Connect · OAuth2 · SCIM · Oracle · PostgreSQL · MySQL',
    icon: 'cloud',
  },
  {
    host: 'qa.virtusa',
    period: 'Mar 2016 — Apr 2018',
    title: 'Software Engineer → Senior Software Engineer',
    org: 'Virtusa',
    summary: 'Tested mobile security, healthcare and stock exchange systems from requirements to release.',
    highlights: [
      'Mobile security: built mobile UI, API and backend automation with Appium and SoapUI for iOS and Android.',
      'Healthcare: designed test strategy for a care coordination platform, reported QA metrics and mentored junior QA engineers.',
      'Stock exchange: designed and ran end-to-end test cases for an electronic trading platform.',
    ],
    stack: 'Appium · SoapUI · Postman · qTest · Jira',
    icon: 'terminal',
  },
]
