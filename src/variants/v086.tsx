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
import './v086.css';

const variantId = 86;

type DeskObject = 'laptop' | 'folder' | 'diploma' | 'passport' | 'note' | 'phone';

const OBJECTS: readonly { id: DeskObject; name: string; hint: string }[] = [
  { id: 'laptop', name: 'Laptop', hint: `${recentProjects.length} Shipped Projects` },
  { id: 'folder', name: 'Résumé Folder', hint: 'Experience & PDF' },
  { id: 'diploma', name: 'MIT Frame', hint: 'Degrees & Skills' },
  { id: 'passport', name: 'Passport', hint: `${profile.facts.countriesTraveled} Countries & Story` },
  { id: 'note', name: 'Sticky Note', hint: 'About & /now' },
  { id: 'phone', name: 'Desk Phone', hint: 'Contact & Booking' },
];

export default function IsometricDesk() {
  const [selected, setSelected] = useState<DeskObject>('laptop');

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
    setSelected(OBJECTS[next].id);
    tabs[next].focus();
  }

  return (
    <main className="v86-isodesk">
      <div className="v86-frame">
        <header className="v86-header">
          <div>
            <span className="v86-kicker">STUDIO DESK // NO. 086</span>
            <h1>{profile.name}</h1>
            <p>{profile.subtitle}</p>
          </div>
          <div className="v86-direct-bar">
            <GoalLink
              variantId={variantId}
              goal="resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="v86-btn v86-btn-primary"
            >
              Résumé PDF ↗
            </GoalLink>
            <GoalLink
              variantId={variantId}
              goal="contact"
              label="Email"
              href={profile.contactLinks[0].href}
              className="v86-btn"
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
              className="v86-btn"
            >
              Book Call ↗
            </GoalLink>
          </div>
        </header>

        <section className="v86-workspace">
          <div className="v86-scene-wrap">
            <p className="v86-scene-hint">Select any object on the isometric desk to inspect it.</p>
            <div className="v86-desk-surface" role="tablist" aria-label="Desk objects" onKeyDown={navigateTabs}>
              <div className="v86-desk-plane">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === 'laptop'}
                  id="v086-tab-laptop"
                  aria-controls="v086-panel"
                  tabIndex={selected === 'laptop' ? 0 : -1}
                  className={`v86-obj v86-obj-laptop${selected === 'laptop' ? ' is-active' : ''}`}
                  onClick={() => setSelected('laptop')}
                >
                  <span className="v86-cube-top">💻 LAPTOP</span>
                  <span className="v86-cube-sub">Projects</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === 'folder'}
                  id="v086-tab-folder"
                  aria-controls="v086-panel"
                  tabIndex={selected === 'folder' ? 0 : -1}
                  className={`v86-obj v86-obj-folder${selected === 'folder' ? ' is-active' : ''}`}
                  onClick={() => setSelected('folder')}
                >
                  <span className="v86-cube-top">📁 DOSSIER</span>
                  <span className="v86-cube-sub">Career &amp; CV</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === 'diploma'}
                  id="v086-tab-diploma"
                  aria-controls="v086-panel"
                  tabIndex={selected === 'diploma' ? 0 : -1}
                  className={`v86-obj v86-obj-diploma${selected === 'diploma' ? ' is-active' : ''}`}
                  onClick={() => setSelected('diploma')}
                >
                  <span className="v86-cube-top">🎓 MIT EECS</span>
                  <span className="v86-cube-sub">BS/MEng + Stack</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === 'passport'}
                  id="v086-tab-passport"
                  aria-controls="v086-panel"
                  tabIndex={selected === 'passport' ? 0 : -1}
                  className={`v86-obj v86-obj-passport${selected === 'passport' ? ' is-active' : ''}`}
                  onClick={() => setSelected('passport')}
                >
                  <span className="v86-cube-top">🛂 PASSPORT</span>
                  <span className="v86-cube-sub">60 Countries</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === 'note'}
                  id="v086-tab-note"
                  aria-controls="v086-panel"
                  tabIndex={selected === 'note' ? 0 : -1}
                  className={`v86-obj v86-obj-note${selected === 'note' ? ' is-active' : ''}`}
                  onClick={() => setSelected('note')}
                >
                  <span className="v86-cube-top">📝 /NOW</span>
                  <span className="v86-cube-sub">About Ashar</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === 'phone'}
                  id="v086-tab-phone"
                  aria-controls="v086-panel"
                  tabIndex={selected === 'phone' ? 0 : -1}
                  className={`v86-obj v86-obj-phone${selected === 'phone' ? ' is-active' : ''}`}
                  onClick={() => setSelected('phone')}
                >
                  <span className="v86-cube-top">☎️ CONTACT</span>
                  <span className="v86-cube-sub">7 Channels</span>
                </button>
              </div>
            </div>

            <div className="v86-inventory-strip" aria-label="Desk inventory shortcuts">
              {OBJECTS.map((obj) => (
                <button
                  key={obj.id}
                  type="button"
                  className={selected === obj.id ? 'is-active' : undefined}
                  onClick={() => setSelected(obj.id)}
                >
                  <strong>{obj.name}</strong>
                  <span>{obj.hint}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="v86-inspector" id="v086-panel" role="tabpanel" aria-labelledby={`v086-tab-${selected}`} tabIndex={0}>
            {selected === 'laptop' && (
              <div className="v86-panel">
                <span className="v86-kicker">INSPECTING // LAPTOP SCREEN</span>
                <h2>Shipped Projects</h2>
                <div className="v86-project-list">
                  {recentProjects.map((project) => (
                    <article key={project.id} className="v86-card">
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
                      <div className="v86-tags">
                        {project.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {selected === 'folder' && (
              <div className="v86-panel">
                <span className="v86-kicker">INSPECTING // MANILA RÉSUMÉ FOLDER</span>
                <div className="v86-panel-head">
                  <h2>Experience</h2>
                  <GoalLink
                    variantId={variantId}
                    goal="resume"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="v86-btn v86-btn-primary"
                  >
                    Download PDF ↗
                  </GoalLink>
                </div>
                <div className="v86-stack">
                  {experience.map((role) => (
                    <article key={`${role.company}-${role.dates}`} className="v86-card">
                      <div className="v86-row">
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
              </div>
            )}

            {selected === 'diploma' && (
              <div className="v86-panel">
                <span className="v86-kicker">INSPECTING // MIT FRAME &amp; TOOLBOX</span>
                <h2>Education &amp; Technical Stack</h2>
                <div className="v86-stack">
                  {education.map((edu) => (
                    <div key={edu.degree} className="v86-card">
                      <div className="v86-row">
                        <strong>{edu.degree}</strong>
                        <span>{edu.dates}</span>
                      </div>
                      <p>{edu.school}</p>
                    </div>
                  ))}
                </div>
                <p className="v86-coursework">
                  <strong>Coursework:</strong> {coursework.join(' · ')}
                </p>
                <div className="v86-skills-grid">
                  {skills.map((g) => (
                    <div key={g.group} className="v86-card">
                      <h3>{g.group}</h3>
                      <div className="v86-tags">
                        {g.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selected === 'passport' && (
              <div className="v86-panel">
                <span className="v86-kicker">INSPECTING // PASSPORT &amp; TRAVEL LOG</span>
                <h2>{profile.facts.countriesTraveled} Countries · {profile.facts.usStatesAndTerritoriesVisited} US States</h2>
                <div className="v86-stack">
                  {lifeHappenings.map((ch) => (
                    <article key={ch.chapter} className="v86-card">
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

            {selected === 'note' && (
              <div className="v86-panel">
                <span className="v86-kicker">INSPECTING // DESK NOTE &amp; PORTRAIT</span>
                <div className="v86-bio-head">
                  <img src={profile.photos.portrait} alt={profile.name} />
                  <div>
                    <h2>About Ashar</h2>
                    <p>{profile.about}</p>
                  </div>
                </div>
                <div className="v86-card">
                  <h3>Now ({profile.nowUpdate.lastUpdated})</h3>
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

            {selected === 'phone' && (
              <div className="v86-panel">
                <span className="v86-kicker">INSPECTING // ROLODEX &amp; DESK PHONE</span>
                <h2>Get in Touch</h2>
                <p className="v86-contact-intro">{profile.nowUpdate.contactPrompt}</p>
                <div className="v86-contact-grid">
                  {profile.contactLinks.map(({ label, href }) => (
                    <GoalLink
                      key={label}
                      variantId={variantId}
                      goal="contact"
                      label={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="v86-contact-card"
                    >
                      <strong>{label} ↗</strong>
                      <span>{href.replace(/^mailto:|^https?:\/\//, '')}</span>
                    </GoalLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
