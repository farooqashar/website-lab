import { useState } from 'react';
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
import './v090.css';

const variantId = 90;

type Plate = 'all' | 'roots' | 'stems' | 'blooms' | 'notes';

export default function BotanicalSketchbook() {
  const [plate, setPlate] = useState<Plate>('all');
  const show = (p: Exclude<Plate, 'all'>) => plate === 'all' || plate === p;

  return (
    <main className="v90-botanical">
      <div className="v90-folio">
        <header className="v90-header">
          <div className="v90-specimen-bar">
            <span>HERBARIUM FOLIO · PLATE NO. 090</span>
            <span>SPECIMEN: A. FAROOQ · MIT EECS</span>
            <span>COLLECTED: NEW YORK · 2026</span>
          </div>

          <div className="v90-cover-grid">
            <div className="v90-cover-copy">
              <p className="v90-latin">Genus: Software Engineer · Species: AI Systems &amp; Infrastructure</p>
              <h1>{profile.name}</h1>
              <p className="v90-subtitle">{profile.subtitle}</p>
              <div className="v90-links-row">
                <GoalLink
                  variantId={variantId}
                  goal="resume"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="v90-tag-btn v90-tag-sage"
                >
                  Specimen Résumé (PDF) ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Email"
                  href={profile.contactLinks[0].href}
                  className="v90-tag-btn"
                >
                  Send Letter (Email) ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Book a Meeting"
                  href={profile.contactLinks[6].href}
                  target="_blank"
                  rel="noreferrer"
                  className="v90-tag-btn"
                >
                  Book a Meeting ↗
                </GoalLink>
              </div>
            </div>

            <figure className="v90-sketch-box">
              <svg
                viewBox="0 0 300 225"
                className="v90-svg-plant"
                role="img"
                aria-label="Botanical diagram showing roots in Karachi and Long Island, trunk at MIT, and branches for AI, Infra, and Travel"
              >
                <line x1="20" y1="170" x2="280" y2="170" stroke="#78593c" strokeDasharray="4 4" strokeWidth="1.2" />
                <path d="M150 170 C150 132, 148 94, 150 44" fill="none" stroke="#3c5a3e" strokeWidth="2.4" />
                <path d="M150 170 C132 184, 108 196, 78 206" fill="none" stroke="#78593c" strokeWidth="1.6" />
                <path d="M150 170 C168 186, 194 196, 224 206" fill="none" stroke="#78593c" strokeWidth="1.6" />
                <path d="M150 170 C148 188, 144 200, 138 212" fill="none" stroke="#78593c" strokeWidth="1.2" />
                <path d="M150 116 C116 106, 90 96, 62 84" fill="none" stroke="#466448" strokeWidth="1.8" />
                <path d="M150 100 C184 92, 210 82, 238 72" fill="none" stroke="#466448" strokeWidth="1.8" />
                <path d="M150 74 C132 60, 118 50, 104 42" fill="none" stroke="#466448" strokeWidth="1.5" />
                <circle cx="62" cy="84" r="8" fill="#e9c8ba" stroke="#a24838" strokeWidth="1.5" />
                <circle cx="238" cy="72" r="9" fill="#d7e4d3" stroke="#466448" strokeWidth="1.5" />
                <circle cx="104" cy="42" r="6.5" fill="#efe2b8" stroke="#78593c" strokeWidth="1.5" />
                <circle cx="150" cy="40" r="9.5" fill="#e9c8ba" stroke="#a24838" strokeWidth="1.6" />
                <text x="150" y="18" fontSize="9.5" textAnchor="middle" fill="#2d2b26" fontFamily="Georgia, serif">SantAI · AI Agents</text>
                <text x="16" y="68" fontSize="9" fill="#2d2b26" fontFamily="Georgia, serif">{recentProjects.length} Shipped Builds</text>
                <text x="284" y="56" fontSize="9" textAnchor="end" fill="#2d2b26" fontFamily="Georgia, serif">60 Countries</text>
                <text x="160" y="132" fontSize="9" fill="#466448" fontFamily="Georgia, serif">MIT EECS</text>
                <text x="160" y="144" fontSize="8.5" fill="#466448" fontFamily="Georgia, serif">BS &apos;23 · MEng &apos;25</text>
                <text x="22" y="190" fontSize="8.5" fill="#78593c" fontFamily="Georgia, serif">Roots: Karachi</text>
                <text x="278" y="190" fontSize="8.5" textAnchor="end" fill="#78593c" fontFamily="Georgia, serif">Long Island, NY</text>
              </svg>
              <figcaption>Fig. 1 — Growth diagram: roots to flowering branches</figcaption>
            </figure>
            <p className="v90-intro">{profile.about}</p>
          </div>

          <nav className="v90-plate-tabs" aria-label="Sketchbook plates">
            {(
              [
                ['all', 'Full Herbarium'],
                ['blooms', 'Plate I · Cultivated Builds'],
                ['stems', 'Plate II · Career Branches'],
                ['roots', 'Plate III · Roots & Chapters'],
                ['notes', 'Plate IV · Skills & Field Notes'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={plate === key}
                className={plate === key ? 'is-active' : undefined}
                onClick={() => setPlate(key)}
              >
                {label}
              </button>
            ))}
          </nav>
        </header>

        <div className="v90-plates">
          {show('blooms') && (
            <section className="v90-plate" aria-labelledby="v90-blooms-h">
              <div className="v90-plate-head">
                <span className="v90-plate-no">PLATE I</span>
                <h2 id="v90-blooms-h">Cultivated Projects</h2>
              </div>
              <div className="v90-grid">
                {recentProjects.map((project, idx) => (
                  <article key={project.id} className="v90-specimen">
                    <div className="v90-spec-meta">
                      <span>SPEC. {String(idx + 1).padStart(2, '0')}</span>
                      <span>{project.linkLabel}</span>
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
                    <div className="v90-tags">
                      {project.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {show('stems') && (
            <section className="v90-plate" aria-labelledby="v90-stems-h">
              <div className="v90-plate-head">
                <span className="v90-plate-no">PLATE II</span>
                <h2 id="v90-stems-h">Career Branches &amp; MIT Education</h2>
              </div>
              <div className="v90-stack">
                {experience.map((role) => (
                  <article key={`${role.company}-${role.dates}`} className="v90-specimen">
                    <div className="v90-spec-meta">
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
              <div className="v90-edu-grid">
                {education.map((edu) => (
                  <div key={edu.degree} className="v90-edu-card">
                    <span>{edu.dates}</span>
                    <strong>{edu.degree}</strong>
                    <p>{edu.school}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {show('roots') && (
            <section className="v90-plate" aria-labelledby="v90-roots-h">
              <div className="v90-plate-head">
                <span className="v90-plate-no">PLATE III</span>
                <h2 id="v90-roots-h">Roots, Four Chapters &amp; {profile.facts.countriesTraveled} Countries</h2>
              </div>
              <div className="v90-grid">
                {lifeHappenings.map((ch) => (
                  <article key={ch.chapter} className="v90-specimen">
                    <h3>{ch.chapter}</h3>
                    <ul>
                      {ch.events.map((ev) => (
                        <li key={ev}>{ev}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {show('notes') && (
            <section className="v90-plate" aria-labelledby="v90-notes-h">
              <div className="v90-plate-head">
                <span className="v90-plate-no">PLATE IV</span>
                <h2 id="v90-notes-h">Botanical Index of Skills &amp; /now Field Notes</h2>
              </div>
              <div className="v90-now-panel">
                <img src={profile.photos.portrait} alt={profile.name} />
                <div>
                  <span className="v90-plate-no">FIELD NOTES · {profile.nowUpdate.lastUpdated}</span>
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
                  <p className="v90-coursework">
                    <strong>MIT Coursework:</strong> {coursework.join(' · ')}
                  </p>
                </div>
              </div>
              <div className="v90-grid">
                {skills.map((g) => (
                  <div key={g.group} className="v90-specimen">
                    <h3>{g.group}</h3>
                    <div className="v90-tags">
                      {g.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <footer className="v90-footer">
          <div>
            <span className="v90-plate-no">CORRESPONDENCE</span>
            <p>{profile.nowUpdate.contactPrompt}</p>
          </div>
          <nav className="v90-links-row" aria-label="Contact links">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink
                key={label}
                variantId={variantId}
                goal="contact"
                label={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="v90-tag-btn"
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
