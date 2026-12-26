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
import './v083.css';

const variantId = 83;

type FoldId = 'projects' | 'experience' | 'about' | 'skills' | 'life';
const ALL_FOLDS: readonly FoldId[] = ['projects', 'experience', 'about', 'skills', 'life'];

export default function OrigamiPaperFold() {
  const [openFolds, setOpenFolds] = useState<Set<FoldId>>(
    () => new Set<FoldId>(['projects', 'experience', 'about']),
  );

  function toggleFold(id: FoldId) {
    setOpenFolds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const allOpen = openFolds.size === ALL_FOLDS.length;

  return (
    <main className="v83-origami">
      <div className="v83-sheet">
        <header className="v83-cover">
          <div className="v83-cover-top">
            <span className="v83-crease-tag">SHEET NO. 083 · ORIGAMI FOLIO</span>
            <div className="v83-sheet-controls">
              <button
                type="button"
                onClick={() => setOpenFolds(allOpen ? new Set<FoldId>(['projects']) : new Set(ALL_FOLDS))}
              >
                {allOpen ? 'Refold Sheet' : 'Unfold All Creases'}
              </button>
            </div>
          </div>

          <div className="v83-cover-grid">
            <div className="v83-cover-intro">
              <h1>{profile.name}</h1>
              <p className="v83-subtitle">{profile.subtitle}</p>
              <p className="v83-prompt">
                Click any folded corner below to crease or unfold sections of this single sheet.
              </p>
              <div className="v83-cover-links">
                <GoalLink
                  variantId={variantId}
                  goal="resume"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="v83-pill v83-pill-accent"
                >
                  Résumé PDF ↗
                </GoalLink>
                {profile.contactLinks
                  .filter(({ label }) => ['Email', 'GitHub', 'LinkedIn', 'Book a Meeting'].includes(label))
                  .map(({ label, href }) => (
                    <GoalLink
                      key={label}
                      variantId={variantId}
                      goal="contact"
                      label={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="v83-pill"
                    >
                      {label} ↗
                    </GoalLink>
                  ))}
              </div>
            </div>
            <figure className="v83-portrait-plane">
              <img src={profile.photos.portrait} alt={profile.name} />
              <figcaption>
                {profile.facts.birthplace} → {profile.facts.location} · {profile.facts.countriesTraveled} countries
              </figcaption>
            </figure>
          </div>
        </header>

        <section className={`v83-fold v83-plane-a${openFolds.has('projects') ? ' is-open' : ''}`}>
          <button
            type="button"
            className="v83-fold-trigger"
            aria-expanded={openFolds.has('projects')}
            onClick={() => toggleFold('projects')}
          >
            <span className="v83-fold-num">FOLD I</span>
            <span className="v83-fold-title">Shipped Projects ({recentProjects.length})</span>
            <span className="v83-fold-state">{openFolds.has('projects') ? 'Fold ↑' : 'Unfold ↓'}</span>
          </button>
          {openFolds.has('projects') && (
            <div className="v83-fold-body">
              <div className="v83-project-grid">
                {recentProjects.map((project) => (
                  <article key={project.id} className="v83-card">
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
                    <div className="v83-tags">
                      {project.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className={`v83-fold v83-plane-b${openFolds.has('experience') ? ' is-open' : ''}`}>
          <button
            type="button"
            className="v83-fold-trigger"
            aria-expanded={openFolds.has('experience')}
            onClick={() => toggleFold('experience')}
          >
            <span className="v83-fold-num">FOLD II</span>
            <span className="v83-fold-title">Experience &amp; MIT Education</span>
            <span className="v83-fold-state">{openFolds.has('experience') ? 'Fold ↑' : 'Unfold ↓'}</span>
          </button>
          {openFolds.has('experience') && (
            <div className="v83-fold-body">
              <div className="v83-exp-grid">
                {experience.map((role) => (
                  <article key={`${role.company}-${role.dates}`} className="v83-card">
                    <div className="v83-exp-head">
                      <strong>{role.company}</strong>
                      <span>{role.dates}</span>
                    </div>
                    <h3>{role.title}</h3>
                    <p className="v83-loc">{role.location}</p>
                    <ul>
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <div className="v83-edu-strip">
                {education.map((edu) => (
                  <div key={edu.degree} className="v83-edu-item">
                    <span>{edu.dates}</span>
                    <strong>{edu.degree}</strong>
                    <p>{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className={`v83-fold v83-plane-c${openFolds.has('about') ? ' is-open' : ''}`}>
          <button
            type="button"
            className="v83-fold-trigger"
            aria-expanded={openFolds.has('about')}
            onClick={() => toggleFold('about')}
          >
            <span className="v83-fold-num">FOLD III</span>
            <span className="v83-fold-title">About Ashar &amp; /now</span>
            <span className="v83-fold-state">{openFolds.has('about') ? 'Fold ↑' : 'Unfold ↓'}</span>
          </button>
          {openFolds.has('about') && (
            <div className="v83-fold-body v83-two-col">
              <div>
                <p className="v83-prose">{profile.about}</p>
                <dl className="v83-facts">
                  <div><dt>Born</dt><dd>{profile.facts.birthday} · {profile.facts.birthplace}</dd></div>
                  <div><dt>Hometown</dt><dd>{profile.facts.hometown}</dd></div>
                  <div><dt>Travel</dt><dd>{profile.facts.countriesTraveled} countries, {profile.facts.usStatesAndTerritoriesVisited} US states</dd></div>
                </dl>
              </div>
              <div className="v83-now-card">
                <span className="v83-crease-tag">NOW · {profile.nowUpdate.lastUpdated}</span>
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
            </div>
          )}
        </section>

        <section className={`v83-fold v83-plane-a${openFolds.has('skills') ? ' is-open' : ''}`}>
          <button
            type="button"
            className="v83-fold-trigger"
            aria-expanded={openFolds.has('skills')}
            onClick={() => toggleFold('skills')}
          >
            <span className="v83-fold-num">FOLD IV</span>
            <span className="v83-fold-title">Skills &amp; MIT Coursework</span>
            <span className="v83-fold-state">{openFolds.has('skills') ? 'Fold ↑' : 'Unfold ↓'}</span>
          </button>
          {openFolds.has('skills') && (
            <div className="v83-fold-body">
              <div className="v83-project-grid">
                {skills.map((group) => (
                  <div key={group.group} className="v83-card">
                    <h3>{group.group}</h3>
                    <div className="v83-tags">
                      {group.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="v83-coursework">
                <strong>MIT Coursework:</strong> {coursework.join(' · ')}
              </p>
            </div>
          )}
        </section>

        <section className={`v83-fold v83-plane-b${openFolds.has('life') ? ' is-open' : ''}`}>
          <button
            type="button"
            className="v83-fold-trigger"
            aria-expanded={openFolds.has('life')}
            onClick={() => toggleFold('life')}
          >
            <span className="v83-fold-num">FOLD V</span>
            <span className="v83-fold-title">Four Life Chapters</span>
            <span className="v83-fold-state">{openFolds.has('life') ? 'Fold ↑' : 'Unfold ↓'}</span>
          </button>
          {openFolds.has('life') && (
            <div className="v83-fold-body">
              <div className="v83-chapter-grid">
                {lifeHappenings.map((ch) => (
                  <div key={ch.chapter} className="v83-card">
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
          )}
        </section>

        <footer className="v83-footer">
          <p>{profile.nowUpdate.contactPrompt}</p>
          <div className="v83-cover-links">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink
                key={label}
                variantId={variantId}
                goal="contact"
                label={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="v83-pill"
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
