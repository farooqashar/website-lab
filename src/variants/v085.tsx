import { useLayoutEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import {
  education,
  experience,
  lifeHappenings,
  profile,
  recentProjects,
  skills,
} from '../data/profile';
import './v085.css';

const variantId = 85;

type Spotlight =
  | { kind: 'project'; index: number }
  | { kind: 'role'; index: number }
  | { kind: 'chapter'; index: number }
  | { kind: 'about' };

type Speed = 'slow' | 'normal' | 'fast';

function captureBandPosition(band: HTMLElement) {
  const track = band.querySelector<HTMLElement>('.v85-track');
  const loop = track?.firstElementChild;
  if (!track || !loop) return;

  const { left, width } = loop.getBoundingClientRect();
  if (!width) return;
  const transform = getComputedStyle(track).transform;
  const translateX = transform === 'none' ? 0 : new DOMMatrix(transform).m41;
  const offset = ((band.scrollLeft - translateX) % width + width) % width;
  const headlines = Array.from(loop.children);
  const starts = headlines.map((headline) => headline.getBoundingClientRect().left - left);
  const index = starts.reduce((current, start, i) => start <= offset ? i : current, 0);
  const start = starts[index];
  const end = starts[index + 1] ?? width;
  const progress = (offset - start) / (end - start);

  return () => {
    const pausedLoop = loop.getBoundingClientRect();
    const pausedStart = headlines[index].getBoundingClientRect().left - pausedLoop.left;
    const next = headlines[index + 1]?.getBoundingClientRect();
    const pausedEnd = next ? next.left - pausedLoop.left : pausedLoop.width;
    const scroll = pausedStart + progress * (pausedEnd - pausedStart);
    band.scrollLeft = Math.max(0, Math.min(scroll, band.scrollWidth - band.clientWidth));
  };
}

export default function KineticMarqueeTicker() {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<Speed>('normal');
  const [spotlight, setSpotlight] = useState<Spotlight>({ kind: 'project', index: 0 });
  const bands = useRef<HTMLElement>(null);
  const restorePositions = useRef<Array<() => void>>([]);

  useLayoutEffect(() => {
    if (!paused) return;
    restorePositions.current.forEach((restore) => restore());
    restorePositions.current = [];
  }, [paused]);

  function togglePause() {
    if (!paused) {
      restorePositions.current = Array.from(bands.current?.querySelectorAll<HTMLElement>('.v85-band') ?? [])
        .flatMap((band) => captureBandPosition(band) ?? []);
    }
    setPaused(!paused);
  }

  function selectAndHold(next: Spotlight) {
    setSpotlight(next);
  }

  return (
    <main className={`v85-marquee v85-speed-${speed}${paused ? ' v85-paused' : ''}`}>
      <header className="v85-topbar">
        <div className="v85-brand">
          <span className="v85-issue">TICKER // 085</span>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}</p>
        </div>

        <div className="v85-controls">
          <button
            type="button"
            className="v85-ctrl-btn v85-ctrl-primary"
            aria-pressed={paused}
            onClick={togglePause}
          >
            {paused ? '▶ Play Bands' : '⏸ Pause Bands'}
          </button>
          <div className="v85-speed-group" role="group" aria-label="Scroll speed">
            {(['slow', 'normal', 'fast'] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={speed === s}
                className={speed === s ? 'is-active' : undefined}
                onClick={() => setSpeed(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <GoalLink
            variantId={variantId}
            goal="resume"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="v85-ctrl-link"
          >
            Résumé ↗
          </GoalLink>
          <GoalLink
            variantId={variantId}
            goal="contact"
            label="Email"
            href={profile.contactLinks[0].href}
            className="v85-ctrl-link"
          >
            Email ↗
          </GoalLink>
        </div>
      </header>

      <section className="v85-bands" aria-label="Moving headline bands" ref={bands}>
        <div className="v85-band v85-band-dark">
          <div className="v85-track">
            {[0, 1].map((dup) => (
              <div className="v85-track-half" key={dup} aria-hidden={dup === 1}>
                {recentProjects.map((project, idx) => (
                  <button
                    key={`${dup}-${project.id}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    className={
                      spotlight.kind === 'project' && spotlight.index === idx ? 'is-selected' : undefined
                    }
                    onClick={() => selectAndHold({ kind: 'project', index: idx })}
                  >
                    <span className="v85-tag">PRJ {String(idx + 1).padStart(2, '0')}</span>
                    {project.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="v85-band v85-band-light">
          <div className="v85-track v85-track-reverse">
            {[0, 1].map((dup) => (
              <div className="v85-track-half" key={dup} aria-hidden={dup === 1}>
                {experience.map((role, idx) => (
                  <button
                    key={`${dup}-${role.company}-${role.dates}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    className={
                      spotlight.kind === 'role' && spotlight.index === idx ? 'is-selected' : undefined
                    }
                    onClick={() => selectAndHold({ kind: 'role', index: idx })}
                  >
                    <span className="v85-tag">{role.dates}</span>
                    {role.company} — {role.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="v85-band v85-band-accent">
          <div className="v85-track">
            {[0, 1].map((dup) => (
              <div className="v85-track-half" key={dup} aria-hidden={dup === 1}>
                <button
                  type="button"
                  tabIndex={dup === 1 ? -1 : 0}
                  className={spotlight.kind === 'about' ? 'is-selected' : undefined}
                  onClick={() => selectAndHold({ kind: 'about' })}
                >
                  <span className="v85-tag">BIO</span>
                  {profile.facts.countriesTraveled} Countries · {profile.facts.usStatesAndTerritoriesVisited} US States · MIT EECS
                </button>
                {lifeHappenings.map((ch, idx) => (
                  <button
                    key={`${dup}-${ch.chapter}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    className={
                      spotlight.kind === 'chapter' && spotlight.index === idx ? 'is-selected' : undefined
                    }
                    onClick={() => selectAndHold({ kind: 'chapter', index: idx })}
                  >
                    <span className="v85-tag">CHAPTER 0{idx + 1}</span>
                    {ch.chapter} ({ch.events.length} moments)
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v85-reader" aria-live="polite">
        <div className="v85-spotlight">
          {spotlight.kind === 'project' && (() => {
            const project = recentProjects[spotlight.index];
            return (
              <>
                <span className="v85-reader-kicker">SELECTED HEADLINE // PROJECT</span>
                <h2>{project.title}</h2>
                <p className="v85-reader-copy">{project.description}</p>
                <div className="v85-pills">
                  {project.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="v85-reader-actions">
                  <GoalLink
                    variantId={variantId}
                    goal="project"
                    label={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="v85-big-cta"
                  >
                    Open {project.title} ({project.linkLabel}) ↗
                  </GoalLink>
                </div>
              </>
            );
          })()}

          {spotlight.kind === 'role' && (() => {
            const role = experience[spotlight.index];
            return (
              <>
                <span className="v85-reader-kicker">SELECTED HEADLINE // EXPERIENCE</span>
                <h2>{role.title} · {role.company}</h2>
                <p className="v85-reader-meta">{role.dates} · {role.location}</p>
                <ul className="v85-reader-list">
                  {role.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </>
            );
          })()}

          {spotlight.kind === 'chapter' && (() => {
            const ch = lifeHappenings[spotlight.index];
            return (
              <>
                <span className="v85-reader-kicker">SELECTED HEADLINE // LIFE CHAPTER</span>
                <h2>{ch.chapter}</h2>
                <ul className="v85-reader-list">
                  {ch.events.map((ev) => (
                    <li key={ev}>{ev}</li>
                  ))}
                </ul>
              </>
            );
          })()}

          {spotlight.kind === 'about' && (
            <>
              <span className="v85-reader-kicker">SELECTED HEADLINE // BIOGRAPHY</span>
              <h2>{profile.name}</h2>
              <p className="v85-reader-copy">{profile.about}</p>
              <div className="v85-pills">
                {education.map((e) => (
                  <span key={e.degree}>{e.degree} ({e.dates})</span>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="v85-profile-card">
          <img src={profile.photos.portrait} alt={profile.name} />
          <p className="v85-reader-kicker">NOW · {profile.nowUpdate.lastUpdated.toUpperCase()}</p>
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
        </aside>
      </section>

      <section className="v85-static-index" aria-label="Direct project and skills index">
        <div className="v85-index-col">
          <span className="v85-reader-kicker">DIRECT INDEX // ALL SHIPPED PROJECTS</span>
          <ul className="v85-direct-projects">
            {recentProjects.map((project, idx) => (
              <li key={project.id}>
                <span>{String(idx + 1).padStart(2, '0')}</span>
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
                <small>{project.tags.join(' · ')}</small>
              </li>
            ))}
          </ul>
        </div>
        <div className="v85-index-col">
          <span className="v85-reader-kicker">TECHNICAL STACK</span>
          <div className="v85-stack-rows">
            {skills.slice(0, 6).map((g) => (
              <div key={g.group}>
                <strong>{g.group}:</strong> {g.tags.join(', ')}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="v85-footer">
        <p>{profile.nowUpdate.contactPrompt}</p>
        <nav className="v85-footer-links" aria-label="Contact links">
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
            className="v85-accent-link"
          >
            Résumé PDF ↗
          </GoalLink>
        </nav>
      </footer>
    </main>
  );
}
