export interface Project {
  title: string
  description: string
  /** Wide illustration shown at the top of the card. */
  image: string
  tags: string[]
  github?: string
  live?: string
  blog?: string
}

export const projects: Project[] = [
  {
    title: 'AI Guardrail QA Framework',
    image: '/images/projects/ai-guardrail.svg',
    description:
      'A QA framework for testing AI guardrails — validating that LLM-powered features stay safe, on-policy, and reliable under adversarial and edge-case inputs.',
    tags: ['AI Testing', 'QA Strategy', 'Python', 'LLM Guardrails'],
    github: 'https://github.com/subhaIbandara/ai-guardrail-qa-framework/tree/main',
    blog: 'https://www.linkedin.com/pulse/building-ai-guardrail-qa-framework-because-your-needs-niluka-pvcne/',
  },
  {
    title: 'Automation Framework Architecture',
    image: '/images/projects/automation-framework.svg',
    description:
      'Designed and implemented a scalable, cross-browser test automation framework using Playwright and TypeScript, achieving 95% test coverage across 10+ microservices.',
    tags: ['Playwright', 'TypeScript', 'Docker', 'Jenkins'],
    github: 'https://github.com/NilukaSripalim',
  },
  {
    title: 'CI/CD Pipeline Optimization',
    image: '/images/projects/cicd-pipeline.svg',
    description:
      'Architected parallel test execution pipelines on GitHub Actions and Jenkins, reducing regression suite runtime from 4 hours to under 25 minutes.',
    tags: ['GitHub Actions', 'Jenkins', 'Docker', 'AWS'],
    github: 'https://github.com/NilukaSripalim',
  },
  {
    title: 'AI-Assisted Test Generation',
    image: '/images/projects/ai-test-generation.svg',
    description:
      'Leveraged AI/ML models to auto-generate test cases and edge-case scenarios from user stories and API contracts, improving defect detection by 40%.',
    tags: ['AI Automation', 'Python', 'REST Assured', 'QA Strategy'],
    github: 'https://github.com/NilukaSripalim',
  },
  {
    title: 'IAM Security Automation Platform (DAST Pipeline with ZAP & Cypress Proxy)',
    image: '/images/projects/iam-security.svg',
    description:
      'A DAST security pipeline for WSO2 IAM — automated ZAP scanning through a Cypress proxy, PII detection, and branded HTML reports.',
    tags: ['Cypress', 'OWASP ZAP', 'TypeScript'],
    github: 'https://github.com/NilukaSripalim/iam-shield-dast',
  },
]
