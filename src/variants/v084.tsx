import { useState, type CSSProperties } from 'react';
import { GoalLink } from '../components/GoalLink';
import {
  education,
  experience,
  lifeHappenings,
  profile,
  recentProjects,
  skills,
} from '../data/profile';
import './v084.css';

const variantId = 84;

type InkLayer = 'pink' | 'blue' | 'yellow' | 'green';

const PLATES: readonly { id: InkLayer; name: string; domain: string; hex: string }[] = [
  { id: 'pink', name: 'Fluorescent Pink', domain: 'Projects', hex: '#ff48b0' },
  { id: 'blue', name: 'Cornflower Blue', domain: 'Experience & MIT', hex: '#0078bf' },
  { id: 'yellow', name: 'Sunflower Yellow', domain: 'Skills & Facts', hex: '#e5b800' },
  { id: 'green', name: 'Kelly Green', domain: 'Places & Chapters', hex: '#00995c' },
];

export default function RisographColorLayers() {
  const [layers, setLayers] = useState<Record<InkLayer, boolean>>({
    pink: true,
    blue: true,
    yellow: true,
    green: true,
  });
  const [misreg, setMisreg] = useState(3);

  function toggleLayer(id: InkLayer) {
    setLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function soloLayer(id: InkLayer) {
    setLayers({
      pink: id === 'pink',
      blue: id === 'blue',
      yellow: id === 'yellow',
      green: id === 'green',
    });
  }

  function enableAll() {
    setLayers({ pink: true, blue: true, yellow: true, green: true });
  }

  const rootStyle = { '--v84-shift': `${misreg}px` } as CSSProperties;

  return (
    <main className="v84-riso" style={rootStyle}>
      <div className="v84-print">
        <header className="v84-header">
          <div className="v84-crop-bar">
            <span>RISOGRAPH PRESS // EDITION 084</span>
            <span>4-DRUM OVERPRINT · SOY INK ON 140GSM</span>
          </div>

          <div className="v84-hero">
            <div className="v84-title-wrap">
              <h1 data-text={profile.name}>{profile.name}</h1>
              <p className="v84-sub">{profile.subtitle}</p>
              <details className="v84-bio">
                <summary>About Ashar</summary>
                <p>{profile.about}</p>
              </details>
              <div className="v84-actions">
                <GoalLink
                  variantId={variantId}
                  goal="resume"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="v84-stamp v84-stamp-pink"
                >
                  Résumé PDF ↗
                </GoalLink>
                <GoalLink
                  variantId={variantId}
                  goal="contact"
                  label="Email"
                  href={profile.contactLinks[0].href}
                  className="v84-stamp v84-stamp-blue"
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
                  className="v84-stamp v84-stamp-green"
                >
                  Book a Meeting ↗
                </GoalLink>
              </div>
            </div>
            <div className="v84-duotone-frame">
              <img src={profile.photos.portrait} alt={profile.name} />
              <div className="v84-duotone-overlay" aria-hidden="true" />
            </div>
          </div>

          <section className="v84-press-controls" aria-label="Ink plate controls">
            <div className="v84-plate-toggles">
              {PLATES.map((plate) => (
                <div key={plate.id} className="v84-plate-group">
                  <button
                    type="button"
                    aria-pressed={layers[plate.id]}
                    onClick={() => toggleLayer(plate.id)}
                    className={`v84-plate-btn${layers[plate.id] ? ' is-on' : ''}`}
                    style={{ '--plate-color': plate.hex } as CSSProperties}
                  >
                    <span className="v84-swatch" aria-hidden="true" />
                    <span>
                      <strong>{plate.domain}</strong>
                      <small>{plate.name}</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="v84-solo-btn"
                    onClick={() => soloLayer(plate.id)}
                    title={`Isolate ${plate.domain}`}
                  >
                    Solo
                  </button>
                </div>
              ))}
            </div>

            <div className="v84-reg-bar">
              <label htmlFor="v84-misreg">
                Registration offset: <strong>{misreg}px</strong>
              </label>
              <input
                id="v84-misreg"
                type="range"
                min={0}
                max={7}
                value={misreg}
                onChange={(e) => setMisreg(Number(e.target.value))}
              />
              <button type="button" onClick={enableAll}>
                All 4 Inks
              </button>
            </div>
          </section>
        </header>

        <div className="v84-layers-stack">
          {layers.pink && (
            <section className="v84-layer v84-layer-pink" aria-labelledby="v84-pink-h">
              <div className="v84-layer-head">
                <span className="v84-drum-tag">DRUM 01 · FLUORESCENT PINK</span>
                <h2 id="v84-pink-h">Shipped Projects</h2>
              </div>
              <div className="v84-grid">
                {recentProjects.map((project) => (
                  <article key={project.id} className="v84-card">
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
                    <div className="v84-tags">
                      {project.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {layers.blue && (
            <section className="v84-layer v84-layer-blue" aria-labelledby="v84-blue-h">
              <div className="v84-layer-head">
                <span className="v84-drum-tag">DRUM 02 · CORNFLOWER BLUE</span>
                <h2 id="v84-blue-h">Experience &amp; MIT Education</h2>
              </div>
              <div className="v84-exp-grid">
                {experience.map((role) => (
                  <article key={`${role.company}-${role.dates}`} className="v84-card">
                    <div className="v84-row">
                      <strong>{role.company}</strong>
                      <span>{role.dates}</span>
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
              <div className="v84-edu-row">
                {education.map((edu) => (
                  <div key={edu.degree} className="v84-edu-pill">
                    <span>{edu.dates}</span>
                    <strong>{edu.degree}</strong>
                    <small>{edu.school}</small>
                  </div>
                ))}
              </div>
            </section>
          )}

          {layers.yellow && (
            <section className="v84-layer v84-layer-yellow" aria-labelledby="v84-yellow-h">
              <div className="v84-layer-head">
                <span className="v84-drum-tag">DRUM 03 · SUNFLOWER YELLOW</span>
                <h2 id="v84-yellow-h">Skills &amp; Fast Facts</h2>
              </div>
              <div className="v84-facts-strip">
                <span>Origin: {profile.facts.birthplace}</span>
                <span>Hometown: {profile.facts.hometown}</span>
                <span>{profile.facts.countriesTraveled} Countries</span>
                <span>{profile.facts.usStatesAndTerritoriesVisited} US States</span>
              </div>
              <div className="v84-grid">
                {skills.map((group) => (
                  <div key={group.group} className="v84-card">
                    <h3>{group.group}</h3>
                    <div className="v84-tags">
                      {group.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {layers.green && (
            <section className="v84-layer v84-layer-green" aria-labelledby="v84-green-h">
              <div className="v84-layer-head">
                <span className="v84-drum-tag">DRUM 04 · KELLY GREEN</span>
                <h2 id="v84-green-h">Places &amp; Life Chapters</h2>
              </div>
              <div className="v84-grid">
                {lifeHappenings.map((ch) => (
                  <article key={ch.chapter} className="v84-card">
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

          {!layers.pink && !layers.blue && !layers.yellow && !layers.green && (
            <div className="v84-blank-sheet">
              <p>Blank 140gsm sheet — toggle any ink drum above to overprint content.</p>
              <button type="button" onClick={enableAll}>Restore All 4 Inks</button>
            </div>
          )}
        </div>

        <footer className="v84-footer">
          <p>{profile.nowUpdate.contactPrompt}</p>
          <div className="v84-actions">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink
                key={label}
                variantId={variantId}
                goal="contact"
                label={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="v84-stamp v84-stamp-ink"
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
