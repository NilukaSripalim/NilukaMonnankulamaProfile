import { profile } from '../data/profile'
import { social } from '../data/social'
import { skillDiagrams } from '../data/skills'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { certifications } from '../data/certifications'
import { articles, mediumUrl } from '../data/writing'
import { education } from '../data/education'
import { achievements } from '../data/achievements'
import { career } from '../data/career'
import Chapter from './sections/Chapter'
import Effects from './sections/Effects'
import HeroVideo from './sections/HeroVideo'
import Header, { type NavLink } from './sections/Header'
import Terminal, { type TerminalStep } from './sections/Terminal'
import Diagram from './sections/Diagram'
import Timeline from './sections/Timeline'
import FlipCards from './sections/FlipCards'
import Icon from './sections/Icon'

const nav: NavLink[] = [
  { id: 'about', label: 'About', hideSmall: true },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work', hideSmall: true },
  { id: 'writing', label: 'Writing', hideSmall: true },
  { id: 'contact', label: 'Contact' },
]

const terminalScript: TerminalStep[] = [
  { cmd: 'whoami', out: profile.name },
  { cmd: 'npx playwright test --workers=8', out: '✓ all specs passed' },
  { cmd: 'pytest -q tests/api', out: '✓ all tests passed' },
  { cmd: 'appium driver list --installed', out: '✓ uiautomator2, xcuitest' },
  { cmd: 'newman run api-contracts.json', out: '✓ contracts verified' },
  { cmd: 'zap-baseline.py -t https://iam.local', out: 'FAIL-NEW: 0   WARN-NEW: 0' },
  { cmd: 'az pipelines run --name qa-regression', out: '→ Azure DevOps: run queued' },
  { cmd: 'git push origin main', out: '→ GitHub Actions: pipeline queued' },
]

const INTRO_VIDEO = '/hero-video.mp4'

// Simple totals under the About text, counted from the data so they stay correct.
const counts = [
  { href: '#projects', label: 'Projects', value: projects.length },
  { href: '#writing', label: 'Articles', value: articles.length },
  { href: '#credentials', label: 'Certifications', value: certifications.length },
  { href: '#experience', label: 'Companies', value: career.length },
]

const longestStep = Math.max(...career.map((step) => step.months))

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function Home() {
  const year = new Date().getFullYear()

  return (
    <>
      <Effects />
      <Header initials={profile.initials} name={profile.name} links={nav} />

      <main>
        <Chapter />
        <section id="home">
          <HeroVideo src={INTRO_VIDEO} />
          <div className="side">
            <p className="eyebrow" data-intro="0">
              {profile.role}
            </p>
            <h1 data-intro="1">
              {profile.firstName}
              <br />
              <em>{profile.lastName}</em>
            </h1>
            <p className="lead" data-intro="2">
              {profile.tagline}
            </p>
            <div className="btns" data-intro="2">
              <a className="btn solid" href="#contact">
                Get in touch
              </a>
              {social.cv ? (
                <a className="btn" href={social.cv} {...ext}>
                  Download CV
                </a>
              ) : (
                <a className="btn" href="#projects">
                  View projects
                </a>
              )}
            </div>
            <div className="hero-meta" data-intro="3">
              {profile.meta.map((item) => (
                <div key={item.label}>
                  <b>{item.label}</b>
                  {item.value}
                </div>
              ))}
            </div>
          </div>
          <Terminal title={`~/${profile.firstName.toLowerCase()} — zsh`} script={terminalScript} />
          <div className="scroll-hint">Scroll</div>
        </section>

        <section id="about">
          <div className="about-grid">
            <div className="about-copy">
              <p className="eyebrow" data-reveal="">
                About
              </p>
              <h2 data-reveal="1">
                Hi, I&apos;m <em>{profile.firstName}</em>
              </h2>
              <p className="about-intro" data-reveal="1">
                {profile.intro}
              </p>
              {profile.about.map((paragraph) => (
                <p className="lead" data-reveal="2" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <div className="about-links" data-reveal="3">
                <a href={social.linkedin} {...ext}>
                  LinkedIn
                </a>
                <a href={social.github} {...ext}>
                  GitHub
                </a>
                <a href={`mailto:${social.email}`}>Email</a>
              </div>
            </div>
            <div className="stats" data-reveal="2">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ul className="counts" data-reveal="1" data-hides-caption="">
            {counts.map((item) => (
              <li key={item.label}>
                <a href={item.href}>
                  <b>{item.value}</b> {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="career" data-reveal="1" data-hides-caption="">
            <p className="career-title">Where I&apos;ve worked</p>
            <ol>
              {career.map((step) => (
                <li key={step.period} className={step.current ? 'now' : undefined} style={{ flexGrow: step.months }}>
                  <a href="#experience">
                    <i aria-hidden="true" style={{ '--share': step.months / longestStep } as React.CSSProperties} />
                    <b>
                      {step.org}
                      {step.note && <em> {step.note}</em>}
                    </b>
                    <span>{step.role}</span>
                    <small>{step.period}</small>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills">
          <div className="block-head">
            <p className="eyebrow" data-reveal="">
              Toolbox
            </p>
            <h2 data-reveal="1">
              Skills <em>matrix.</em>
            </h2>
            <p className="lead" data-reveal="2">
              The stack I use to design, run and scale test automation — drawn the way it actually connects.
            </p>
          </div>
          <div className="diagrams">
            {skillDiagrams.map((diagram, i) => (
              <Diagram key={diagram.title} diagram={diagram} reveal={i % 2 ? '1' : ''} />
            ))}
          </div>
        </section>

        <section id="experience">
          <div className="block-head">
            <p className="eyebrow" data-reveal="">
              Career
            </p>
            <h2 data-reveal="1">Experience</h2>
            <p className="lead" data-reveal="2">
              10+ years in quality engineering — from hands-on automation to leading QA strategy for identity and
              security platforms.
            </p>
          </div>
          <Timeline roles={experience} />
        </section>

        <section id="credentials">
          <div className="block-head">
            <p className="eyebrow" data-reveal="">
              Background
            </p>
            <h2 data-reveal="1">
              Education, Certifications &amp; <em>Achievements</em>
            </h2>
          </div>
          <div className="twocol">
            {education.length > 0 && (
              <div className="glass panel cred" data-reveal="">
                <div className="dg-head">
                  <span className="dg-ico">
                    <Icon name="graduation" />
                  </span>
                  <span>
                    <b>Education</b>
                    <small>university</small>
                  </span>
                </div>
                <ul className="cred-list">
                  {education.map((item) => (
                    <li className="cred-item" key={item.title}>
                      <span className="cred-ico" aria-hidden="true">
                        <Icon name="graduation" />
                      </span>
                      <span className="cred-text">
                        <b>{item.title}</b>
                        <span>{item.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="glass panel cred" data-reveal="1">
              <div className="dg-head">
                <span className="dg-ico">
                  <Icon name="award" />
                </span>
                <span>
                  <b>Certifications</b>
                  <small>certificates · courses</small>
                </span>
              </div>
              <ul className="cred-list">
                {certifications.map((cert, i) => {
                  const body = (
                    <>
                      <span className="cred-ico" aria-hidden="true">
                        <Icon name="award" />
                      </span>
                      <span className="cred-text">
                        <b>{cert.name}</b>
                        <span>{cert.detail}</span>
                      </span>
                      {cert.url && (
                        <span className="cred-go" aria-hidden="true">
                          ↗
                        </span>
                      )}
                    </>
                  )
                  return (
                    <li key={`${cert.name}-${i}`}>
                      {cert.url ? (
                        <a className="cred-item" href={cert.url} {...(cert.url.startsWith('#') ? {} : ext)}>
                          {body}
                        </a>
                      ) : (
                        <div className="cred-item">{body}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="glass panel cred wide" data-reveal="2">
              <div className="dg-head">
                <span className="dg-ico">
                  <Icon name="people" />
                </span>
                <span>
                  <b>Achievements</b>
                  <small>community · recognition</small>
                </span>
              </div>
              <ul className="cred-list">
                {achievements.map((item) => (
                  <li className="cred-item" key={item.title}>
                    <span className="cred-ico" aria-hidden="true">
                      <Icon name="award" />
                    </span>
                    <span className="cred-text">
                      <b>{item.title}</b>
                      <span>{item.detail}</span>
                      <span>{item.summary}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="block-head">
            <h2 data-reveal="">
              Featured <em>Projects</em>
            </h2>
            <p className="lead" data-reveal="1">
              Real-world automation and quality engineering work that ships.
            </p>
          </div>
          <FlipCards
            cta="Code ↗"
            showcase
            items={projects.map((project, i) => ({
              url: project.github ?? project.live ?? social.github,
              label: `${String(i + 1).padStart(2, '0')} · ${project.tags[0]}`,
              title: project.title,
              summary: project.description,
              topics: project.tags.join(' · '),
              image: project.image,
            }))}
          />
          <p className="more" data-reveal="" data-hides-caption="">
            <a href={social.github} {...ext}>
              All repositories ↗
            </a>
          </p>
        </section>

        <section id="writing">
          <div className="block-head">
            <p className="eyebrow" data-reveal="">
              Writing
            </p>
            <h2 data-reveal="1">
              Articles on <em>Medium</em>
            </h2>
          </div>
          <FlipCards
            cta="Read ↗"
            items={articles.map((article) => ({
              url: article.url,
              label: article.date,
              title: article.title,
              summary: article.summary,
              topics: article.topics,
              image: article.image,
            }))}
          />
          <p className="more" data-reveal="" data-hides-caption="">
            <a href={mediumUrl} {...ext}>
              All articles ↗
            </a>
          </p>
        </section>

        <section id="contact">
          <p className="eyebrow" data-reveal="">
            Contact
          </p>
          <h2 data-reveal="1">
            Let&apos;s ship quality
            <br />
            with <em>confidence.</em>
          </h2>
          <p className="lead center" data-reveal="2">
            Open to conversations about QA leadership, automation architecture and AI-assisted testing.
          </p>
          <a className="cta" data-reveal="2" href={`mailto:${social.email}`}>
            {social.email} <span aria-hidden="true">→</span>
          </a>
          <div className="socials" data-reveal="3">
            <a href={social.linkedin} {...ext}>
              LinkedIn
            </a>
            <a href={social.github} {...ext}>
              GitHub
            </a>
            {social.cv && (
              <a href={social.cv} {...ext}>
                CV
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        © {year} {profile.name}
      </footer>
    </>
  )
}
