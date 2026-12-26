import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import {
  education,
  experience,
  lifeHappenings,
  profile,
  recentProjects,
  skills,
} from '../data/profile';
import './v082.css';

const variantId = 82;

type DeckTab = 'projects' | 'career' | 'travel' | 'skills';

export default function VaporwaveSynthwaveGrid() {
  const [tab, setTab] = useState<DeckTab>('projects');
  const [cruise, setCruise] = useState(true);

  return (
    <main className={`v82-vapor${cruise ? '' : ' v82-paused'}`}>
      <div className="v82-sky" aria-hidden="true">
        <div className="v82-stars" />
        <div className="v82-sun" />
        <div className="v82-mountains" />
        <div className="v82-grid-floor" />
      </div>

      <div className="v82-shell">
        <header className="v82-hero">
          <div className="v82-topbar">
            <span className="v82-chip">SYNTHWAVE // HORIZON 082</span>
            <button
              type="button"
              className="v82-toggle"
              onClick={() => setCruise((c) => !c)}
              aria-pressed={!cruise}
            >
              {cruise ? '⏸ PAUSE GRID' : '▶ RESUME GRID'}
            </button>
          </div>

          <div className="v82-hero-card">
            <div className="v82-hero-text">
              <p className="v82-eyebrow">OUTRUN PORTFOLIO TRANSMISSION</p>
              <h1>{profile.name}</h1>
              <p className="v82-sub">{profile.subtitle}</p>
              <details className="v82-bio">
                <summary>About Ashar</summary>
                <p>{profile.about}</p>
              </details>
              <div className="v82-hero-actions">
                <GoalLink
                  variantId={variantId}
                  goal="resume"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="v82-btn v82-btn-magenta"
                >
                  Open Résumé PDF ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Email"
                  href={profile.contactLinks[0].href}
                  className="v82-btn v82-btn-cyan"
                >
                  Send Email ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Book a Meeting"
                  href={profile.contactLinks[6].href}
                  target="_blank"
                  rel="noreferrer"
                  className="v82-btn v82-btn-ghost"
                >
                  Book a Meeting ↗
                </GoalLink>
              </div>
            </div>
            <div className="v82-hero-visual">
              <img src={profile.photos.hero} alt="Ashar Farooq" />
              <div className="v82-telemetry">
                <div><strong>{profile.facts.countriesTraveled}</strong><span>COUNTRIES</span></div>
                <div><strong>{profile.facts.usStatesAndTerritoriesVisited}</strong><span>US STATES</span></div>
                <div><strong>MIT</strong><span>BS &amp; MENG</span></div>
              </div>
            </div>
          </div>
        </header>

        <nav className="v82-tabs" aria-label="Horizon deck views">
          {(
            [
              ['projects', '01 // SHIPPED PROJECTS'],
              ['career', '02 // CAREER & MIT'],
              ['travel', '03 // LIFE CHAPTERS'],
              ['skills', '04 // TECH STACK'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={tab === key ? 'is-active' : undefined}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </nav>

        <section className="v82-deck" aria-live="polite">
          {tab === 'projects' && (
            <div className="v82-card-grid">
              {recentProjects.map((project, idx) => (
                <article key={project.id} className="v82-panel-card">
                  <div className="v82-panel-top">
                    <span className="v82-idx">TRK-{String(idx + 1).padStart(2, '0')}</span>
                    <span className="v82-glyph" style={{ borderColor: project.color, color: project.color }}>
                      {project.glyph}
                    </span>
                  </div>
                  <h2>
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
                  </h2>
                  <p>{project.description}</p>
                  <div className="v82-tags">
                    {project.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === 'career' && (
            <div className="v82-stack-list">
              {experience.map((role) => (
                <article key={`${role.company}-${role.dates}`} className="v82-panel-card">
                  <div className="v82-panel-top">
                    <span className="v82-idx">{role.company.toUpperCase()}</span>
                    <span className="v82-date">{role.dates} · {role.location}</span>
                  </div>
                  <h2>{role.title}</h2>
                  <ul className="v82-bullets">
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
              <div className="v82-panel-card v82-edu-panel">
                <span className="v82-idx">EDUCATION // MIT EECS</span>
                <div className="v82-edu-row">
                  {education.map((e) => (
                    <div key={e.degree}>
                      <strong>{e.degree}</strong>
                      <p>{e.school} · {e.dates}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'travel' && (
            <div className="v82-card-grid">
              {lifeHappenings.map((ch, idx) => (
                <article key={ch.chapter} className="v82-panel-card">
                  <div className="v82-panel-top">
                    <span className="v82-idx">CHAPTER 0{idx + 1}</span>
                    <span className="v82-date">{ch.events.length} milestones</span>
                  </div>
                  <h2>{ch.chapter}</h2>
                  <ul className="v82-bullets">
                    {ch.events.map((ev) => (
                      <li key={ev}>{ev}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {tab === 'skills' && (
            <div className="v82-card-grid">
              {skills.map((group) => (
                <article key={group.group} className="v82-panel-card">
                  <span className="v82-idx">{group.group.toUpperCase()}</span>
                  <div className="v82-tags v82-tags-lg">
                    {group.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="v82-footer">
          <div>
            <span className="v82-idx">NOW // {profile.nowUpdate.lastUpdated.toUpperCase()}</span>
            <p>{profile.nowUpdate.contactPrompt}</p>
          </div>
          <div className="v82-contact-row">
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
          </div>
        </footer>
      </div>
    </main>
  );
}
