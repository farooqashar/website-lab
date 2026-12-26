import { useRef } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v005.css';

const leaves = [
  { id: 'jacket', label: 'Cover & Flaps' },
  { id: 'contents', label: 'Table of Contents' },
  { id: 'author', label: 'About the Author' },
  { id: 'colophon', label: 'Colophon & Contact' },
] as const;

export default function BookJacket() {
  const contents = useRef<HTMLInputElement>(null);
  const [leadProject] = recentProjects;
  const email = profile.contactLinks.find(({ label }) => label === 'Email');

  return (
    <main className="v005-jacket">
      <div className="binding">
        <header className="imprint">
          <span>Farooq Press · Personal Library</span>
          <span>Volume 05 / First Web Edition</span>
        </header>
        <nav className="ribbon" aria-label="Quick links">
          <GoalLink variantId={5} goal="project" label={leadProject.title} href={leadProject.href}>{leadProject.title} ↗</GoalLink>
          <GoalLink variantId={5} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          {email && <GoalLink variantId={5} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>}
        </nav>
        <fieldset className="leaves">
          <legend>Browse the book</legend>
          {leaves.map(({ id, label }, index) => (
            <label key={id}>
              <input type="radio" name="v005-leaf" ref={id === 'contents' ? contents : undefined} value={id} defaultChecked={index === 0} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>

        <section className="leaf jacket" aria-label="Cover and flaps">
          <aside className="flap">
            <p className="folio">Inside front flap</p>
            <h2>From Karachi to Long Island</h2>
            <p>A portfolio of things built, places visited, and lessons carried from one to the next.</p>
            <p>{profile.headline}</p>
          </aside>
          <div className="spine" aria-hidden="true"><span>Farooq</span><span>Useful Things</span><span>◆</span></div>
          <div className="cover">
            <p className="folio">A personal collection</p>
            <h1>Useful<br />Things</h1>
            <svg viewBox="0 0 260 146" className="illustration" aria-hidden="true">
              <circle cx="177" cy="55" r="34" />
              <path d="M15 105 68 61l38 19 30-15 42 30 48-4 19 14M15 114c47-3 66-20 100-20 39 0 46 21 88 21 16 0 29-4 42-7M15 126c48 0 58-18 105-18 32 0 55 18 85 18 16 0 29-4 40-6M15 136h230" />
              <path d="M80 23h15m-7.5-7.5v15M220 34h13m-6.5-6.5v13M38 49h9m-4.5-4.5v9M121 32h8m-4-4v8" />
            </svg>
            <p className="author">{profile.name}</p>
            <button className="open-book" type="button" onClick={() => {
              contents.current?.focus();
              contents.current?.click();
            }}>Open the book →</button>
          </div>
          <aside className="flap">
            <p className="folio">Inside back flap</p>
            <h2>Notes on this edition</h2>
            <p>From live train departures to a reading shelf with its own set of spines.</p>
            <p><span className="folio">From the desk</span><br />{profile.facts.location}</p>
          </aside>
        </section>

        <section className="leaf paper contents" aria-labelledby="v005-contents-heading">
          <header><p className="folio">I / Index</p><h1 id="v005-contents-heading">Table of Contents</h1></header>
          <div className="columns">
            <div>
              <h2>Selected projects</h2>
              <ol className="entries">
                {recentProjects.map(({ id, title, href, description }, index) => (
                  <li key={id}><div><GoalLink variantId={5} goal="project" label={title} href={href}>{title} ↗</GoalLink><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span></div><p>{description}</p></li>
                ))}
              </ol>
            </div>
            <div>
              <h2>Career chapters</h2>
              <ol className="entries">
                {experience.map(({ company, dates, title }) => <li key={company}><strong>{company}</strong><p>{title} · {dates}</p></li>)}
              </ol>
            </div>
          </div>
        </section>

        <section className="leaf paper author-page" aria-labelledby="v005-author-heading">
          <header><p className="folio">II / Contributors</p><h1 id="v005-author-heading">About the Author</h1></header>
          <div className="author-layout">
            <figure><img src={profile.photos.portrait} width="1000" height="1400" loading="lazy" alt={profile.name} /><figcaption>{profile.name} · Author portrait</figcaption></figure>
            <div>
              <p>{profile.about}</p>
              <h2>Education</h2>
              <ul className="entries">
                {education.map(({ degree, dates, school }) => <li key={degree}><strong>{degree}</strong><p>{school} · {dates}</p></li>)}
              </ul>
            </div>
          </div>
          <h2>Life chapters</h2>
          {lifeHappenings.map(({ chapter, events }) => (
            <details className="chapter" key={chapter}><summary>{chapter}</summary><ul>{events.map((event) => <li key={event}>{event}</li>)}</ul></details>
          ))}
        </section>

        <section className="leaf paper colophon" aria-labelledby="v005-colophon-heading">
          <header><p className="folio">III / Back matter</p><h1 id="v005-colophon-heading">Colophon</h1></header>
          <p>Typeset for the web in Georgia and bound in maroon cloth. Correspondence is welcome.</p>
          <p>{profile.nowUpdate.contactPrompt}</p>
          <ul className="entries">
            {profile.contactLinks.map(({ label, href }) => (
              <li key={label}><GoalLink variantId={5} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
