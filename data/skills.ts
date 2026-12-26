export interface Skill {
  name: string
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Test Automation & Frameworks',
    skills: [
      { name: 'Playwright (Advanced Framework Design)' },
      { name: 'Cypress (UI Automation)' },
      { name: 'Appium (Mobile Automation)' },
      { name: 'Selenium (Enterprise Systems)' },
    ],
  },
  {
    title: 'Programming & Scripting',
    skills: [
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Java' },
      { name: 'Python' },
    ],
  },
  {
    title: 'API & Backend Testing',
    skills: [
      { name: 'REST Assured' },
      { name: 'Postman / Newman' },
      { name: 'API Automation Strategy' },
      { name: 'Contract Testing' },
    ],
  },
  {
    title: 'CI/CD & DevOps Integration',
    skills: [
      { name: 'Jenkins Pipelines' },
      { name: 'GitHub Actions' },
      { name: 'Dockerized Test Execution' },
      { name: 'Test Environment Management' },
    ],
  },
  {
    title: 'Quality Engineering & Leadership',
    skills: [
      { name: 'Test Strategy & Planning' },
      { name: 'Quality Engineering Leadership' },
      { name: 'Test Framework Architecture' },
     { name: 'QA Team Leadership & Delivery Ownership' },
    ],
  },
  {
    title: 'AI & Modern QA Engineering',
    skills: [
      { name: 'AI-Assisted Test Automation' },
      { name: 'Test Optimization using AI' },
      { name: 'Intelligent Test Design' },
      { name: 'QA Innovation & Experimentation' },
    ],
  },
]

// Skills drawn as connected diagrams for the "Skills matrix" section.
export type DiagramIcon = 'browser' | 'cloud' | 'shield' | 'network' | 'people'

export interface DiagramNode {
  id: string
  label: string
  variant?: 'db' | 'hub' | 'group'
}

export type DiagramBlock =
  | { kind: 'layer'; label: string; nodes: DiagramNode[] }
  | { kind: 'row'; label?: string; pipeline?: boolean; nodes: DiagramNode[] }
  | { kind: 'group'; variant: 'cloud' | 'system'; label: DiagramNode; suffix?: string; rows: DiagramNode[][] }

export interface DiagramWire {
  from: string
  to: string
  kind?: 'flow' | 'line' | 'watch'
}

export interface SkillDiagram {
  title: string
  subtitle: string
  icon: DiagramIcon
  blocks: DiagramBlock[]
  wires: DiagramWire[]
}

export const skillDiagrams: SkillDiagram[] = [
  {
    title: 'Test automation',
    subtitle: 'layered automation stack',
    icon: 'browser',
    blocks: [
      {
        kind: 'layer',
        label: 'e2e',
        nodes: [
          { id: 'pw', label: 'Playwright' },
          { id: 'cy', label: 'Cypress' },
          { id: 'se', label: 'Selenium' },
        ],
      },
      { kind: 'layer', label: 'mob', nodes: [{ id: 'ap', label: 'Appium' }] },
      {
        kind: 'layer',
        label: 'lang',
        nodes: [
          { id: 'ts', label: 'TypeScript' },
          { id: 'js', label: 'JavaScript' },
          { id: 'java', label: 'Java' },
          { id: 'py', label: 'Python' },
        ],
      },
    ],
    wires: [
      { from: 'pw', to: 'ap' },
      { from: 'cy', to: 'ap' },
      { from: 'se', to: 'ap' },
      { from: 'ap', to: 'ts', kind: 'flow' },
      { from: 'ap', to: 'java', kind: 'flow' },
    ],
  },
  {
    title: 'CI/CD & DevOps',
    subtitle: 'commit → pipeline → containers',
    icon: 'cloud',
    blocks: [
      {
        kind: 'row',
        label: 'trigger',
        pipeline: true,
        nodes: [
          { id: 'gha', label: 'GitHub Actions' },
          { id: 'jk', label: 'Jenkins' },
        ],
      },
      {
        kind: 'group',
        variant: 'cloud',
        label: { id: 'docker', label: 'Docker', variant: 'group' },
        suffix: 'runners',
        rows: [
          [
            { id: 'dx', label: 'Dockerized execution' },
            { id: 'par', label: 'Parallel execution' },
          ],
          [{ id: 'env', label: 'Test environments', variant: 'db' }],
        ],
      },
    ],
    wires: [
      { from: 'gha', to: 'dx', kind: 'flow' },
      { from: 'jk', to: 'par', kind: 'flow' },
      { from: 'dx', to: 'env' },
      { from: 'par', to: 'env', kind: 'watch' },
    ],
  },
  {
    title: 'API & security',
    subtitle: 'requests → contracts → scans',
    icon: 'shield',
    blocks: [
      {
        kind: 'group',
        variant: 'system',
        label: { id: 'api', label: 'API automation strategy', variant: 'group' },
        rows: [
          [
            { id: 'pm', label: 'Postman / Newman' },
            { id: 'ra', label: 'REST Assured' },
          ],
          [{ id: 'ct', label: 'Contract testing' }],
          [
            { id: 'zap', label: 'OWASP ZAP' },
            { id: 'iam', label: 'IAM security', variant: 'db' },
          ],
        ],
      },
    ],
    wires: [
      { from: 'pm', to: 'ct', kind: 'flow' },
      { from: 'ra', to: 'ct', kind: 'flow' },
      { from: 'ct', to: 'zap' },
      { from: 'ct', to: 'iam' },
    ],
  },
  {
    title: 'AI & quality leadership',
    subtitle: 'ai-assisted, human-reviewed',
    icon: 'network',
    blocks: [
      {
        kind: 'row',
        nodes: [
          { id: 'aia', label: 'AI-assisted automation' },
          { id: 'opt', label: 'AI test optimization' },
        ],
      },
      { kind: 'row', nodes: [{ id: 'itd', label: 'Intelligent test design', variant: 'hub' }] },
      {
        kind: 'row',
        nodes: [
          { id: 'strat', label: 'Test strategy' },
          { id: 'arch', label: 'Framework architecture' },
          { id: 'lead', label: 'Team leadership' },
        ],
      },
    ],
    wires: [
      { from: 'aia', to: 'itd', kind: 'flow' },
      { from: 'opt', to: 'itd', kind: 'flow' },
      { from: 'itd', to: 'strat' },
      { from: 'itd', to: 'arch' },
      { from: 'itd', to: 'lead' },
    ],
  },
  {
    title: 'Soft skills & beyond work',
    subtitle: 'how I work with people · life outside work',
    icon: 'people',
    blocks: [
      {
        kind: 'group',
        variant: 'system',
        label: { id: 'soft', label: 'Soft skills', variant: 'group' },
        rows: [
          [
            { id: 'teamlead', label: 'Team Leadership' },
            { id: 'player', label: 'Team Player' },
            { id: 'collab', label: 'Collaboration' },
            { id: 'mentor', label: 'Mentoring' },
            { id: 'comms', label: 'Communication' },
          ],
        ],
      },
      { kind: 'row', nodes: [{ id: 'people', label: 'People-first', variant: 'hub' }] },
      {
        kind: 'group',
        variant: 'cloud',
        label: { id: 'beyond', label: 'Beyond work', variant: 'group' },
        rows: [
          [
            { id: 'sports', label: 'Sports & Fitness' },
            { id: 'travel', label: 'Travel' },
            { id: 'pets', label: 'Pet Lover' },
          ],
        ],
      },
    ],
    wires: [
      { from: 'teamlead', to: 'people', kind: 'flow' },
      { from: 'player', to: 'people' },
      { from: 'collab', to: 'people', kind: 'flow' },
      { from: 'mentor', to: 'people' },
      { from: 'comms', to: 'people', kind: 'flow' },
      { from: 'people', to: 'sports', kind: 'watch' },
      { from: 'people', to: 'travel', kind: 'watch' },
      { from: 'people', to: 'pets', kind: 'watch' },
    ],
  },
]
