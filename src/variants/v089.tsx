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
import './v089.css';

const variantId = 89;

type Overlay = 'all' | 'ai' | 'infra' | 'travel';

const OVERLAYS: readonly { id: Overlay; label: string; freq: string }[] = [
  { id: 'all', label: 'ALL SIGNALS', freq: '100.0 MHz' },
  { id: 'ai', label: 'AI & AGENTS', freq: '88.4 MHz' },
  { id: 'infra', label: 'INFRA & CLOUD', freq: '94.2 MHz' },
  { id: 'travel', label: 'TRAVEL & ORIGIN', freq: '106.7 MHz' },
];

function matchesOverlay(text: string, overlay: Overlay): boolean {
  if (overlay === 'all') return true;
  if (overlay === 'ai') {
    return /\b(ai|santai|agent|agents|agentic|claude|llm|rag|mcp|nlp|lstm|cnn|model|models|bot|radar|machine learning)\b/i.test(text);
  }
  if (overlay === 'infra') {
    return /\b(aws|cloudflare|docker|vercel|infra|infrastructure|backend|node\.js|python|cli|api|apis|queue|dns|devops)\b/i.test(text);
  }
  return /\b(travel|country|countries|lirr|commute|trip|trips|karachi|long island|cape town|mit|new york)\b/i.test(text);
}

export default function CyberpunkNeonHud() {
  const [overlay, setOverlay] = useState<Overlay>('all');

  const matchedProjects = recentProjects.filter((p) =>
    matchesOverlay(`${p.title} ${p.description} ${p.tags.join(' ')}`, overlay),
  ).length;

  return (
    <main className="v89-cyber">
      <div className="v89-scanlines" aria-hidden="true" />
      <div className="v89-hud">
        <header className="v89-header">
          <div className="v89-status-row">
            <span>HUD // UNIT-089 // SUBJECT SCAN</span>
            <span>STATUS: ONLINE · NYC</span>
            <span>MATCHED BUILDS: {matchedProjects}/{recentProjects.length}</span>
          </div>

          <div className="v89-hero-grid">
            <div className="v89-id-block">
              <p className="v89-label">SUBJECT IDENTIFIER</p>
              <h1>{profile.name}</h1>
              <p className="v89-sub">{profile.subtitle}</p>
              <details className="v89-bio">
                <summary>Read operator bio</summary>
                <p>{profile.about}</p>
              </details>
              <div className="v89-cta-row">
                <GoalLink
                  variantId={variantId}
                  goal="resume"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="v89-btn v89-btn-magenta"
                >
                  EXTRACT RÉSUMÉ.PDF ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Email"
                  href={profile.contactLinks[0].href}
                  className="v89-btn v89-btn-cyan"
                >
                  OPEN COMMS (EMAIL) ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Book a Meeting"
                  href={profile.contactLinks[6].href}
                  target="_blank"
                  rel="noreferrer"
                  className="v89-btn"
                >
                  SCHEDULE SYNC ↗
                </GoalLink>
              </div>
            </div>

            <div className="v89-biometric">
              <div className="v89-reticle">
                <img src={profile.photos.portrait} alt={profile.name} />
                <span className="v89-reticle-tag">LOCK // MIT-EECS</span>
              </div>
              <dl className="v89-metrics">
                <div><dt>ORIGIN</dt><dd>KHI → NY</dd></div>
                <div><dt>COUNTRIES</dt><dd>{profile.facts.countriesTraveled}</dd></div>
                <div><dt>US STATES</dt><dd>{profile.facts.usStatesAndTerritoriesVisited}</dd></div>
              </dl>
            </div>
          </div>

          <div className="v89-overlay-bar" role="group" aria-label="Signal overlay selector">
            {OVERLAYS.map((ov) => (
              <button
                key={ov.id}
                type="button"
                aria-pressed={overlay === ov.id}
                className={overlay === ov.id ? 'is-active' : undefined}
                onClick={() => setOverlay(ov.id)}
              >
                <strong>{ov.label}</strong>
                <span>{ov.freq}</span>
              </button>
            ))}
          </div>
        </header>

        <section className="v89-section" aria-labelledby="v89-projects-h">
          <div className="v89-sec-head">
            <span className="v89-label">CHANNEL 01 // DEPLOYED ARTIFACTS</span>
            <h2 id="v89-projects-h">Shipped Projects</h2>
          </div>
          <div className="v89-grid">
            {recentProjects.map((project, idx) => {
              const hit = matchesOverlay(
                `${project.title} ${project.description} ${project.tags.join(' ')}`,
                overlay,
              );
              return (
                <article
                  key={project.id}
                  className={`v89-card${hit ? ' is-locked' : ' is-dim'}`}
                >
                  <div className="v89-card-top">
                    <span>NODE-{String(idx + 1).padStart(2, '0')}</span>
                    <span className="v89-sig">{hit ? 'SIGNAL LOCK' : 'STANDBY'}</span>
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
                  <div className="v89-tags">
                    {project.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="v89-section" aria-labelledby="v89-career-h">
          <div className="v89-sec-head">
            <span className="v89-label">CHANNEL 02 // MISSION HISTORY</span>
            <h2 id="v89-career-h">Experience &amp; MIT Credentials</h2>
          </div>
          <div className="v89-exp-grid">
            {experience.map((role) => {
              const hit = matchesOverlay(
                `${role.company} ${role.title} ${role.location} ${role.highlights.join(' ')}`,
                overlay,
              );
              return (
                <article
                  key={`${role.company}-${role.dates}`}
                  className={`v89-card${hit ? ' is-locked' : ' is-dim'}`}
                >
                  <div className="v89-card-top">
                    <span>{role.company.toUpperCase()}</span>
                    <span>{role.dates}</span>
                  </div>
                  <h3>{role.title}</h3>
                  <p className="v89-loc">{role.location}</p>
                  <ul>
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <div className="v89-edu-row">
            {education.map((e) => (
              <div key={e.degree} className="v89-edu-chip">
                <span>{e.dates}</span>
                <strong>{e.degree}</strong>
                <small>{e.school}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="v89-section v89-two-col" aria-label="Skills and life telemetry">
          <div>
            <div className="v89-sec-head">
              <span className="v89-label">CHANNEL 03 // CAPABILITY MATRIX</span>
              <h2>Technical Stack</h2>
            </div>
            <div className="v89-skill-list">
              {skills.map((g) => {
                const hit = matchesOverlay(`${g.group} ${g.tags.join(' ')}`, overlay);
                return (
                  <div key={g.group} className={`v89-card${hit ? ' is-locked' : ' is-dim'}`}>
                    <h3>{g.group}</h3>
                    <div className="v89-tags">
                      {g.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="v89-sec-head">
              <span className="v89-label">CHANNEL 04 // GEOSPATIAL LOG</span>
              <h2>Four Life Chapters</h2>
            </div>
            <div className="v89-skill-list">
              {lifeHappenings.map((ch) => (
                <div
                  key={ch.chapter}
                  className={`v89-card${overlay === 'travel' || overlay === 'all' ? ' is-locked' : ' is-dim'}`}
                >
                  <h3>{ch.chapter}</h3>
                  <ul>
                    {ch.events.map((ev) => (
                      <li key={ev}>{ev}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="v89-footer">
          <div>
            <span className="v89-label">DIRECT UPLINK // {profile.nowUpdate.lastUpdated.toUpperCase()}</span>
            <p>{profile.nowUpdate.contactPrompt}</p>
          </div>
          <nav className="v89-cta-row" aria-label="Contact links">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink
                key={label}
                variantId={variantId}
                goal="contact"
                label={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="v89-btn"
              >
                {label} ↗
              </GoalLink>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}
