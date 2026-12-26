import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import {
  activities,
  education,
  experience,
  lifeHappenings,
  profile,
  recentProjects,
} from '../data/profile';
import './v087.css';

const variantId = 87;

type Arc = 'all' | 'origin' | 'career' | 'gadgets' | 'tour';

export default function ComicBookPanels() {
  const [arc, setArc] = useState<Arc>('all');

  const show = (section: Exclude<Arc, 'all'>) => arc === 'all' || arc === section;

  return (
    <main className="v87-comic">
      <div className="v87-issue">
        <header className="v87-masthead">
          <div className="v87-corner-box">
            <span>ISSUE</span>
            <strong>#87</strong>
            <small>10¢</small>
          </div>
          <div className="v87-banner">
            <p className="v87-banner-sub">MIT EECS · AI ENGINEER · 60 COUNTRIES</p>
            <h1>THE ASHAR CHRONICLES</h1>
            <p className="v87-banner-tagline">{profile.subtitle}</p>
          </div>
          <div className="v87-header-cta">
            <GoalLink
              variantId={variantId}
              goal="resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="v87-pow-btn v87-pow-red"
            >
              RÉSUMÉ PDF ↗
            </GoalLink>
            <GoalLink
              variantId={variantId}
              goal="contact"
              label="Email"
              href={profile.contactLinks[0].href}
              className="v87-pow-btn v87-pow-cyan"
            >
              EMAIL ↗
            </GoalLink>
          </div>
        </header>

        <nav className="v87-arc-nav" aria-label="Story arc filter">
          {(
            [
              ['all', 'Full Issue'],
              ['origin', '1. Origin & MIT'],
              ['career', '2. Career Arc'],
              ['gadgets', '3. Shipped Gadgets'],
              ['tour', '4. World Tour'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={arc === key}
              className={arc === key ? 'is-active' : undefined}
              onClick={() => setArc(key)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="v87-page-grid">
          {show('origin') && (
            <>
              <article className="v87-panel v87-panel-yellow">
                <p className="v87-caption">SCENE 01 · FROM KARACHI TO LONG ISLAND...</p>
                <div className="v87-origin-row">
                  <img src={profile.photos.portrait} alt={profile.name} />
                  <div className="v87-speech">
                    <p>{profile.about}</p>
                  </div>
                </div>
                <div className="v87-sfx-strip">
                  <span>BORN: {profile.facts.birthplace}</span>
                  <span>HOME: {profile.facts.hometown}</span>
                  <span>{profile.facts.countriesTraveled} COUNTRIES!</span>
                </div>
              </article>

              <article className="v87-panel v87-panel-cyan">
                <p className="v87-caption">SCENE 02 · THE MIT EECS TRAINING MONTAGE!</p>
                <div className="v87-edu-stack">
                  {education.map((edu) => (
                    <div key={edu.degree} className="v87-edu-box">
                      <span>{edu.dates}</span>
                      <strong>{edu.degree}</strong>
                      <small>{edu.school}</small>
                    </div>
                  ))}
                </div>
                <div className="v87-speech v87-speech-compact">
                  <p>
                    <strong>Meanwhile on campus:</strong>{' '}
                    {activities.slice(0, 4).map((a) => a.title).join(' · ')} &amp; more!
                  </p>
                </div>
              </article>
            </>
          )}

          {show('career') && (
            <article className="v87-panel v87-panel-wide v87-panel-cream">
              <p className="v87-caption">SCENE 03 · BUILDING IN NEW YORK, CAPE TOWN &amp; CAMBRIDGE!</p>
              <div className="v87-career-grid">
                {experience.map((role, idx) => (
                  <div key={`${role.company}-${role.dates}`} className="v87-mini-panel">
                    <div className="v87-mini-head">
                      <span className="v87-burst">#{idx + 1}</span>
                      <strong>{role.company}</strong>
                      <small>{role.dates}</small>
                    </div>
                    <h3>{role.title}</h3>
                    <ul>
                      {role.highlights.slice(0, 2).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          )}

          {show('gadgets') && (
            <article className="v87-panel v87-panel-wide v87-panel-red">
              <p className="v87-caption">SPLASH PAGE · THE UTILITY BELT OF SHIPPED BUILDS!</p>
              <div className="v87-gadget-grid">
                {recentProjects.map((project, idx) => (
                  <div key={project.id} className="v87-gadget-card">
                    <div className="v87-gadget-top">
                      <span className="v87-gadget-num">BUILD 0{idx + 1}</span>
                      <span className="v87-gadget-dot" style={{ background: project.color }}>
                        {project.glyph}
                      </span>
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
                    <div className="v87-tags">
                      {project.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {show('tour') && (
            <article className="v87-panel v87-panel-wide v87-panel-halftone">
              <p className="v87-caption">SCENE 05 · FOUR CHAPTERS ACROSS {profile.facts.countriesTraveled} COUNTRIES!</p>
              <div className="v87-tour-grid">
                {lifeHappenings.map((ch, idx) => (
                  <div key={ch.chapter} className="v87-mini-panel">
                    <h3>
                      <span className="v87-burst">CH.{idx + 1}</span> {ch.chapter}
                    </h3>
                    <ul>
                      {ch.events.map((ev) => (
                        <li key={ev}>{ev}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          )}

          <footer className="v87-panel v87-panel-wide v87-mailbag">
            <p className="v87-caption">BACK COVER · LETTERS TO ASHAR!</p>
            <div className="v87-mailbag-body">
              <div className="v87-speech">
                <p>{profile.nowUpdate.contactPrompt}</p>
              </div>
              <nav className="v87-mail-links" aria-label="Contact links">
                {profile.contactLinks.map(({ label, href }) => (
                  <GoalLink
                    key={label}
                    variantId={variantId}
                    goal="contact"
                    label={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="v87-pow-btn v87-pow-yellow"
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
                  className="v87-pow-btn v87-pow-red"
                >
                  Résumé PDF ↗
                </GoalLink>
              </nav>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
