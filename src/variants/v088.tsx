import { useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import {
  coursework,
  education,
  experience,
  lifeHappenings,
  profile,
  recentProjects,
  skills,
} from '../data/profile';
import './v088.css';

const variantId = 88;

type PaneId = 'projects' | 'career' | 'portrait' | 'mit' | 'chapters' | 'contact';

const PANES: readonly {
  id: PaneId;
  roman: string;
  label: string;
  metric: string;
  tone: 'ruby' | 'sapphire' | 'amber' | 'emerald' | 'amethyst' | 'teal';
}[] = [
  { id: 'projects', roman: 'I', label: 'Shipped Projects', metric: `${recentProjects.length} Builds`, tone: 'ruby' },
  { id: 'career', roman: 'II', label: 'Experience', metric: 'SantAI · Dispel', tone: 'sapphire' },
  { id: 'portrait', roman: 'III', label: 'Portrait & Story', metric: 'Karachi → NY', tone: 'amber' },
  { id: 'mit', roman: 'IV', label: 'MIT & Craft', metric: 'BS & MEng', tone: 'emerald' },
  { id: 'chapters', roman: 'V', label: 'World & Chapters', metric: `${profile.facts.countriesTraveled} Countries`, tone: 'amethyst' },
  { id: 'contact', roman: 'VI', label: '/now & Contact', metric: `${profile.contactLinks.length} Channels`, tone: 'teal' },
];

export default function StainedGlassMosaic() {
  const [active, setActive] = useState<PaneId>('projects');

  function navigateTabs(event: KeyboardEvent<HTMLElement>) {
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const index = tabs.findIndex((tab) => tab === event.target);
    if (index < 0) return;

    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }

    event.preventDefault();
    setActive(PANES[next].id);
    tabs[next].focus();
  }

  return (
    <main className="v88-glass">
      <div className="v88-cathedral">
        <header className="v88-arch-header">
          <p className="v88-kicker">MOSAIC WINDOW · NO. 088</p>
          <h1>{profile.name}</h1>
          <p className="v88-sub">{profile.subtitle}</p>
          <div className="v88-nave-links">
            <GoalLink
              variantId={variantId}
              goal="resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="v88-jewel-link v88-ruby-btn"
            >
              Résumé PDF ↗
            </GoalLink>
            <GoalLink
              variantId={variantId}
              goal="contact"
              label="Email"
              href={profile.contactLinks[0].href}
              className="v88-jewel-link v88-sapphire-btn"
            >
              Email ↗
            </GoalLink>
            <GoalLink
              variantId={variantId}
              goal="contact"
              label="Book a Meeting"
              href={profile.contactLinks[6].href}
              target="_blank"
              rel="noreferrer"
              className="v88-jewel-link v88-amber-btn"
            >
              Book a Meeting ↗
            </GoalLink>
          </div>
        </header>

        <section className="v88-window-grid" role="tablist" aria-label="Stained glass panes" onKeyDown={navigateTabs}>
          {PANES.map((pane) => {
            const isSelected = active === pane.id;
            return (
              <button
                key={pane.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                id={`v088-tab-${pane.id}`}
                aria-controls="v088-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`v88-pane v88-tone-${pane.tone}${isSelected ? ' is-lit' : ''}`}
                onClick={() => setActive(pane.id)}
              >
                <span className="v88-roman">{pane.roman}</span>
                <span className="v88-pane-label">{pane.label}</span>
                <span className="v88-pane-metric">{pane.metric}</span>
              </button>
            );
          })}
        </section>

        <section className="v88-inscription" id="v088-panel" role="tabpanel" aria-labelledby={`v088-tab-${active}`} aria-live="polite" tabIndex={0}>
          {active === 'projects' && (
            <div className="v88-panel">
              <div className="v88-panel-head">
                <span className="v88-dot v88-tone-ruby" aria-hidden="true" />
                <h2>Pane I · Shipped Projects</h2>
              </div>
              <div className="v88-grid">
                {recentProjects.map((project) => (
                  <article key={project.id} className="v88-facet-card">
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
                    <div className="v88-tags">
                      {project.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {active === 'career' && (
            <div className="v88-panel">
              <div className="v88-panel-head">
                <span className="v88-dot v88-tone-sapphire" aria-hidden="true" />
                <h2>Pane II · Experience</h2>
              </div>
              <div className="v88-stack">
                {experience.map((role) => (
                  <article key={`${role.company}-${role.dates}`} className="v88-facet-card">
                    <div className="v88-row">
                      <strong>{role.company}</strong>
                      <span>{role.dates} · {role.location}</span>
                    </div>
                    <h3>{role.title}</h3>
                    <ul>
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}

          {active === 'portrait' && (
            <div className="v88-panel">
              <div className="v88-panel-head">
                <span className="v88-dot v88-tone-amber" aria-hidden="true" />
                <h2>Pane III · Portrait &amp; Story</h2>
              </div>
              <div className="v88-portrait-layout">
                <img src={profile.photos.hero} alt={profile.name} />
                <div>
                  <p className="v88-prose">{profile.about}</p>
                  <dl className="v88-facts">
                    <div><dt>Birthplace</dt><dd>{profile.facts.birthplace}</dd></div>
                    <div><dt>Hometown</dt><dd>{profile.facts.hometown}</dd></div>
                    <div><dt>Degree</dt><dd>{profile.facts.highestDegree}</dd></div>
                    <div><dt>Visited</dt><dd>{profile.facts.countriesTraveled} countries · {profile.facts.usStatesAndTerritoriesVisited} states</dd></div>
                  </dl>
                </div>
              </div>
            </div>
          )}

          {active === 'mit' && (
            <div className="v88-panel">
              <div className="v88-panel-head">
                <span className="v88-dot v88-tone-emerald" aria-hidden="true" />
                <h2>Pane IV · MIT Education &amp; Craft</h2>
              </div>
              <div className="v88-grid">
                {education.map((edu) => (
                  <div key={edu.degree} className="v88-facet-card">
                    <span className="v88-meta">{edu.dates}</span>
                    <h3>{edu.degree}</h3>
                    <p>{edu.school}</p>
                  </div>
                ))}
              </div>
              <p className="v88-coursework">
                <strong>Coursework:</strong> {coursework.join(' · ')}
              </p>
              <div className="v88-grid">
                {skills.map((g) => (
                  <div key={g.group} className="v88-facet-card">
                    <h3>{g.group}</h3>
                    <div className="v88-tags">
                      {g.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'chapters' && (
            <div className="v88-panel">
              <div className="v88-panel-head">
                <span className="v88-dot v88-tone-amethyst" aria-hidden="true" />
                <h2>Pane V · Four Chapters &amp; {profile.facts.countriesTraveled} Countries</h2>
              </div>
              <div className="v88-grid">
                {lifeHappenings.map((ch) => (
                  <article key={ch.chapter} className="v88-facet-card">
                    <h3>{ch.chapter}</h3>
                    <ul>
                      {ch.events.map((ev) => (
                        <li key={ev}>{ev}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}

          {active === 'contact' && (
            <div className="v88-panel">
              <div className="v88-panel-head">
                <span className="v88-dot v88-tone-teal" aria-hidden="true" />
                <h2>Pane VI · /now &amp; Contact</h2>
              </div>
              <div className="v88-facet-card">
                <span className="v88-meta">NOW · {profile.nowUpdate.lastUpdated}</span>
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
                        {item.link.label} ↗
                      </GoalLink>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="v88-prose">{profile.nowUpdate.contactPrompt}</p>
              <div className="v88-contact-grid">
                {profile.contactLinks.map(({ label, href }) => (
                  <GoalLink
                    key={label}
                    variantId={variantId}
                    goal="contact"
                    label={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="v88-jewel-link"
                  >
                    {label} ↗
                  </GoalLink>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
