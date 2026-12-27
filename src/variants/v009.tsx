import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, skills } from '../data/profile';
import './v009.css';

const index = [
  ['species', 'Species', 'Projects'],
  ['habitat', 'Habitat', 'Experience'],
  ['notes', 'Field Notes', 'Skills & Education'],
  ['trail', 'Trail Log', 'Life'],
] as const;

const specimens = [
  { project: projectById('lirr-live'), range: 'Long Island / NYC rail network', mark: 'Transit' },
  { project: projectById('reading-shelf'), range: 'Personal library / web', mark: 'Archive' },
  { project: projectById('ashar-mcp'), range: 'AI assistants / personal data', mark: 'Agent tools' },
  { project: projectById('ashar-travel'), range: 'Worldwide / web', mark: 'Travel' },
];

export default function PocketFieldGuide() {
  const [featured] = specimens;
  const email = profile.contactLinks.find(({ label }) => label === 'Email');
  const { facts } = profile;

  return (
    <main className="v009-field">
      <div className="canvas">
        <header className="cover">
          <div>
            <p className="label">Pocket reference / Vol. 09</p>
            <h1>A Field Guide<br />to <em>Useful Work</em></h1>
            <p className="byline">{profile.name} · {facts.location}</p>
            <nav className="essentials" aria-label="Quick reference">
              <GoalLink variantId={9} goal="project" label={featured.project.title} href={featured.project.href}>{featured.project.title} ↗</GoalLink>
              <GoalLink variantId={9} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
              {email && <GoalLink variantId={9} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>}
            </nav>
          </div>
          <div className="seal" aria-hidden="true">
            <svg viewBox="0 0 220 168">
              <path d="M28 133c-33-19-25-49-5-64 28-23 17-45 61-50 28-3 48 14 64 16 28 3 56 10 61 48 7 48-25 65-62 59-34-7-38 17-64 13-19-3-28-17-42-18z" />
              <path d="M47 123c-30-12-25-29-11-43 24-22 25-42 54-45 24-2 36 12 54 16 28 4 44 7 49 32 7 33-16 51-47 44-25-6-42 13-62 12-16-1-26-10-37-16z" />
              <path d="M61 112c-26-6-24-21-9-33 15-13 23-30 46-29 17 1 27 10 41 13 16 4 35 7 38 23 3 21-10 31-32 27-25-5-37 13-56 11-13-1-16-10-28-12z" />
              <path d="M79 103c-19-7-20-15-9-24 9-8 15-16 32-15 15 1 22 10 35 10 32 2 32 26 7 25-29-1-44 14-65 4zM100 83l11-4 12 5-8 7-15 1z" />
              <path className="route" d="M20 135c52 9 65-36 103-50s60 0 77-24" />
              <circle cx="123" cy="85" r="3" />
            </svg>
            <span className="label">Fig. A · Trail survey</span>
          </div>
        </header>

        <nav className="tabs" aria-label="Field guide index">
          {index.map(([id, title, description], number) => (
            <a key={id} href={`#v009-${id}`}><span className="label">0{number + 1}</span><strong>{title}</strong><small>{description}</small></a>
          ))}
        </nav>

        <div className="pages">
          <section className="chapter" id="v009-species" tabIndex={-1}>
            <header><p className="label">01 / Species · Projects</p><h2>Identification key</h2><p>Field marks for recognizing a few tools in the wild.</p></header>
            <div className="cards">
              {specimens.map(({ project, range, mark }, number) => (
                <article key={project.id} className="specimen">
                  <div className="ident"><span className="label">Specimen 0{number + 1}</span><span className="glyph" aria-hidden="true">{project.glyph}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <dl><div><dt>Range</dt><dd>{range}</dd></div><div><dt>Field mark</dt><dd>{mark}</dd></div><div><dt>Traits</dt><dd>{project.tags.join(' · ')}</dd></div></dl>
                  <GoalLink variantId={9} goal="project" label={project.title} href={project.href}>View specimen ↗</GoalLink>
                </article>
              ))}
            </div>
          </section>
          <section className="chapter" id="v009-habitat" tabIndex={-1}>
            <header><p className="label">02 / Habitat · Experience</p><h2>Where the work happens</h2></header>
            <ul className="observations">
              {experience.map(({ company, title, location, dates }) => (
                <li key={company}><h3>{company}</h3><p>{title}</p><p className="label">{location} · {dates}</p></li>
              ))}
            </ul>
          </section>
          <section className="chapter" id="v009-notes" tabIndex={-1}>
            <header><p className="label">03 / Field notes · Skills &amp; education</p><h2>Tools of the trail</h2></header>
            <dl className="observations">
              {skills.slice(0, 5).map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>)}
            </dl>
            <h3 className="subhead">Training grounds</h3>
            <ul className="observations">
              {education.map(({ degree, school, dates }) => <li key={degree}><strong>{degree}</strong><p>{school} · {dates}</p></li>)}
            </ul>
          </section>
          <section className="chapter" id="v009-trail" tabIndex={-1}>
            <header><p className="label">04 / Trail log · Life</p><h2>Waypoints</h2><p>{facts.countriesTraveled} countries · {facts.usStatesAndTerritoriesVisited} U.S. states and territories</p></header>
            {lifeHappenings.map(({ chapter, events }) => (
              <details className="waypoint" key={chapter}><summary>{chapter}</summary><ul>{events.map((event) => <li key={event}>{event}</li>)}</ul></details>
            ))}
          </section>
          <footer className="contact">
            <div className="contact-text"><p className="label">Quick reference / Contact card</p><h2>Get in touch</h2><p>{profile.nowUpdate.contactPrompt}</p></div>
            <nav aria-label="Contact card">
              {profile.contactLinks.slice(0, 3).map(({ label, href }) => (
                <GoalLink key={label} variantId={9} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
              ))}
            </nav>
          </footer>
        </div>
      </div>
    </main>
  );
}
