import { useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import {
  coursework,
  earlierProjects,
  education,
  experience,
  lifeHappenings,
  profile,
  recentProjects,
  skills,
} from '../data/profile';
import './v081.css';

const variantId = 81;

type DomainKey = 'projects' | 'experience' | 'about' | 'skills' | 'life';

const SHAPES: readonly {
  key: DomainKey;
  code: string;
  label: string;
  sub: string;
  shape: 'circle' | 'square' | 'triangle' | 'bar' | 'diagonal';
}[] = [
  { key: 'projects', code: '01', label: 'Projects', sub: `${recentProjects.length} Recent · ${earlierProjects.length} Archive`, shape: 'triangle' },
  { key: 'experience', code: '02', label: 'Experience', sub: 'SantAI · Dispel · MIT', shape: 'square' },
  { key: 'about', code: '03', label: 'Profile', sub: 'Karachi → NY · /now', shape: 'circle' },
  { key: 'skills', code: '04', label: 'Systems & Craft', sub: `${skills.length} Skill Groups`, shape: 'bar' },
  { key: 'life', code: '05', label: 'Chapters', sub: `${profile.facts.countriesTraveled} Countries · ${profile.facts.usStatesAndTerritoriesVisited} States`, shape: 'diagonal' },
];

export default function BauhausGeometricPoster() {
  const [active, setActive] = useState<DomainKey>('projects');

  function navigateTabs(event: KeyboardEvent<HTMLElement>) {
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const index = tabs.findIndex((tab) => tab === event.target);
    if (index < 0) return;

    let next: number;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
      case 'ArrowDown':
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }

    event.preventDefault();
    setActive(SHAPES[next].key);
    tabs[next].focus();
  }

  return (
    <main className="v81-bauhaus">
      <div className="v81-sheet">
        <header className="v81-header">
          <div className="v81-meta-strip">
            <span>BAUHAUS ARCHIV · NO. 081</span>
            <span>NEW YORK / CAMBRIDGE / KARACHI</span>
            <span>FORM FOLLOWS FUNCTION</span>
          </div>
          <div className="v81-title-grid">
            <div className="v81-title-block">
              <p className="v81-kicker">AUSSTELLUNG · PERSONAL PORTFOLIO</p>
              <h1>
                ASHAR
                <br />
                FAROOQ
              </h1>
              <p className="v81-headline">{profile.subtitle}</p>
            </div>
            <div className="v81-portrait-cell">
              <div className="v81-portrait-frame">
                <img src={profile.photos.portrait} alt={profile.name} />
              </div>
              <div className="v81-quick-actions">
                <GoalLink
                  variantId={variantId}
                  goal="resume"
                  href={profile.resumeUrl}
                  className="v81-cta v81-cta-red"
                  target="_blank"
                  rel="noreferrer"
                >
                  Résumé PDF ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Email"
                  href={profile.contactLinks[0].href}
                  className="v81-cta v81-cta-blue"
                >
                  Email ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Book a Meeting"
                  href={profile.contactLinks[6].href}
                  className="v81-cta v81-cta-yellow"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book Call ↗
                </GoalLink>
              </div>
            </div>
          </div>
        </header>

        <section className="v81-stage" aria-label="Geometric domain selector">
          <div className="v81-poster-canvas" role="tablist" aria-label="Portfolio domains" onKeyDown={navigateTabs}>
            {SHAPES.map((item) => {
              const selected = active === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`v081-tab-${item.key}`}
                  aria-controls="v081-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`v81-shape-btn v81-shape-${item.shape}${selected ? ' is-active' : ''}`}
                  onClick={() => setActive(item.key)}
                >
                  <span className="v81-shape-code">{item.code}</span>
                  <span className="v81-shape-glyph" aria-hidden="true" />
                  <span className="v81-shape-name">{item.label}</span>
                  <span className="v81-shape-sub">{item.sub}</span>
                </button>
              );
            })}
          </div>

          <div className="v81-dossier" id="v081-panel" role="tabpanel" aria-labelledby={`v081-tab-${active}`} tabIndex={0}>
            {active === 'projects' && (
              <div className="v81-panel">
                <div className="v81-panel-head">
                  <span className="v81-badge v81-bg-yellow">01 · TRIANGLE</span>
                  <h2>Shipped Projects</h2>
                </div>
                <div className="v81-project-grid">
                  {recentProjects.map((project, idx) => (
                    <article key={project.id} className="v81-project-card">
                      <div className="v81-project-top">
                        <span className="v81-num">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="v81-dot" style={{ background: project.color }} aria-hidden="true" />
                      </div>
                      <h3>
                        <GoalLink
                          variantId={variantId}
                          goal="project"
                          label={project.title}
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {project.title} ↗
                        </GoalLink>
                      </h3>
                      <p>{project.description}</p>
                      <div className="v81-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
                <details className="v81-archive">
                  <summary>Earlier Archive ({earlierProjects.length} builds)</summary>
                  <ul>
                    {earlierProjects.map((p) => (
                      <li key={p.title}>
                        <GoalLink
                          variantId={variantId}
                          goal="project"
                          label={p.title}
                          href={p.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {p.title} ↗
                        </GoalLink>{' '}
                        — {p.description}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            )}

            {active === 'experience' && (
              <div className="v81-panel">
                <div className="v81-panel-head">
                  <span className="v81-badge v81-bg-blue">02 · SQUARE</span>
                  <h2>Experience &amp; MIT Education</h2>
                </div>
                <div className="v81-exp-list">
                  {experience.map((role) => (
                    <article key={`${role.company}-${role.dates}`} className="v81-exp-item">
                      <div className="v81-exp-meta">
                        <strong>{role.company}</strong>
                        <span>{role.dates}</span>
                        <span>{role.location}</span>
                      </div>
                      <div className="v81-exp-body">
                        <h3>{role.title}</h3>
                        <ul>
                          {role.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="v81-edu-band">
                  <h3>Education</h3>
                  <div className="v81-edu-grid">
                    {education.map((edu) => (
                      <div key={edu.degree} className="v81-edu-card">
                        <span className="v81-edu-dates">{edu.dates}</span>
                        <strong>{edu.degree}</strong>
                        <p>{edu.school}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === 'about' && (
              <div className="v81-panel">
                <div className="v81-panel-head">
                  <span className="v81-badge v81-bg-red">03 · CIRCLE</span>
                  <h2>About &amp; Current Focus</h2>
                </div>
                <p className="v81-lead-copy">{profile.about}</p>
                <dl className="v81-facts-grid">
                  <div><dt>Origin</dt><dd>{profile.facts.birthplace}</dd></div>
                  <div><dt>Hometown</dt><dd>{profile.facts.hometown}</dd></div>
                  <div><dt>Degree</dt><dd>{profile.facts.highestDegree} (MIT)</dd></div>
                  <div><dt>Travel</dt><dd>{profile.facts.countriesTraveled} countries · {profile.facts.usStatesAndTerritoriesVisited} US states</dd></div>
                </dl>
                <div className="v81-now-box">
                  <p className="v81-kicker">NOW · {profile.nowUpdate.lastUpdated.toUpperCase()}</p>
                  <ul>
                    {profile.nowUpdate.items.map((item) => (
                      <li key={item.text}>
                        {item.text}{' '}
                        <GoalLink
                          variantId={variantId}
                          goal="project"
                          label={item.link.label}
                          href={item.link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          [{item.link.label} ↗]
                        </GoalLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {active === 'skills' && (
              <div className="v81-panel">
                <div className="v81-panel-head">
                  <span className="v81-badge v81-bg-black">04 · BAR</span>
                  <h2>Technical Systems &amp; Coursework</h2>
                </div>
                <div className="v81-skills-grid">
                  {skills.map((group) => (
                    <div key={group.group} className="v81-skill-block">
                      <h3>{group.group}</h3>
                      <div className="v81-tags">
                        {group.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="v81-coursework">
                  <h3>MIT Coursework</h3>
                  <p>{coursework.join(' · ')}</p>
                </div>
              </div>
            )}

            {active === 'life' && (
              <div className="v81-panel">
                <div className="v81-panel-head">
                  <span className="v81-badge v81-bg-stripe">05 · DIAGONAL</span>
                  <h2>Four Chapters &amp; Travel</h2>
                </div>
                <div className="v81-chapters-grid">
                  {lifeHappenings.map((ch, idx) => (
                    <section key={ch.chapter} className="v81-chapter">
                      <h3>
                        <span>{String(idx + 1).padStart(2, '0')}</span> {ch.chapter}
                      </h3>
                      <ul>
                        {ch.events.map((ev) => (
                          <li key={ev}>{ev}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <footer className="v81-footer">
          <div className="v81-footer-left">
            <span className="v81-kicker">DIREKTKONTAKT · LINKS</span>
            <p>{profile.nowUpdate.contactPrompt}</p>
          </div>
          <nav className="v81-footer-links" aria-label="Contact links">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink
                key={label}
                variantId={variantId}
                goal="contact"
                label={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {label} ↗
              </GoalLink>
            ))}
            <GoalLink
              variantId={variantId}
              goal="resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="v81-resume-inline"
            >
              Résumé PDF ↗
            </GoalLink>
          </nav>
        </footer>
      </div>
    </main>
  );
}
