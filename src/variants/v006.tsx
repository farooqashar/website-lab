import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById, recentProjects } from '../data/profile';
import './v006.css';

const spreads = [
  { title: 'Things I reach for', note: 'For the commute and the pile of things I meant to read.', projects: [projectById('lirr-live'), projectById('reading-shelf'), projectById('tried-stack-tools')] },
  { title: 'Wires behind the wall', note: 'Servers, a bot, a gateway, and a few good shell commands.', projects: recentProjects.slice(0, 7) },
  { title: 'Out of office', note: 'Things done, places visited, and a very good birthday.', projects: recentProjects.slice(10) },
];

export default function PunkZine() {
  const [single, setSingle] = useState(false);
  const [page, setPage] = useState(0);
  const [leadProject] = recentProjects;
  const email = profile.contactLinks.find(({ label }) => label === 'Email');

  return (
    <main className="v006-zine">
      <div className="stack">
        <header className="mast">
          <div className="issue">AF<br />No. 06</div>
          <p className="kicker">Cut, copied &amp; stapled · A personal project zine</p>
          <h1>Stapled<br /><span>after hours!</span></h1>
          <p className="byline">Made by <strong>{profile.name}</strong> <span aria-hidden="true">✷</span> {profile.facts.location}</p>
          <nav aria-label="Featured links" className="stamps">
            <GoalLink variantId={6} goal="project" label={leadProject.title} href={leadProject.href}>{leadProject.title} ↗</GoalLink>
            <GoalLink variantId={6} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            {email && <GoalLink variantId={6} goal="contact" label={email.label} href={email.href}>Write back ↗</GoalLink>}
          </nav>
        </header>

        <section className="readout" aria-label="Zine view controls">
          <fieldset>
            <legend>Reading mode</legend>
            <label><input type="radio" name="v006-mode" checked={!single} onChange={() => setSingle(false)} /> All Spreads</label>
            <label><input type="radio" name="v006-mode" checked={single} onChange={() => setSingle(true)} /> Single Spread</label>
          </fieldset>
          {single && (
            <div className="flipper">
              <button type="button" onClick={() => setPage((current) => current > 0 ? current - 1 : current)} aria-disabled={page === 0}>← Prev</button>
              <output aria-live="polite">Spread {page + 1} / {spreads.length}</output>
              <button type="button" onClick={() => setPage((current) => current < spreads.length - 1 ? current + 1 : current)} aria-disabled={page === spreads.length - 1}>Next →</button>
            </div>
          )}
        </section>

        <div className="spreads">
          {spreads.map(({ title, note, projects }, index) => (
            <section className="spread" aria-labelledby={`v006-spread-${index}`} key={title} hidden={single && index !== page}>
              <header>
                <div><p className="kicker">Spread 0{index + 1} / 0{spreads.length}</p><h2 id={`v006-spread-${index}`}>{title}</h2></div>
                <p className="scribble">{note}</p>
              </header>
              <div className="cutouts">
                {projects.map(({ id, title, glyph, description, href, linkLabel, tags }) => (
                  <article key={id} className="clipping">
                    <span className="glyph" aria-hidden="true">{glyph}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <p className="tags">{tags.join(' / ')}</p>
                    <GoalLink className="stamp" variantId={6} goal="project" label={title} href={href}>{linkLabel} ↗</GoalLink>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="back">
          <div>
            <p className="kicker">Back cover / Day job</p>
            <h2>Who made this?</h2>
            <p>{profile.about}</p>
            <ul>{experience.slice(0, 3).map(({ company, title }) => <li key={company}><strong>{company}</strong> · {title}</li>)}</ul>
          </div>
          <div>
            <p className="scribble">Found something worth clipping? Send it my way.</p>
            <nav aria-label="Contact links" className="stamps">
              {profile.contactLinks.slice(0, 3).map(({ label, href }) => (
                <GoalLink key={label} variantId={6} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </main>
  );
}
