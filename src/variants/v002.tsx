import type { ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, earlierProjects, experience, profile, recentProjects, skills } from '../data/profile';
import './v002.css';

const modules = ['Profile', 'Current', 'Experience', 'Selected work', 'Education', 'Toolkit', 'Travel', 'Archive', 'Contact'] as const;

function Module({ number, children }: { number: number; children: ReactNode }) {
  const id = `swiss-${number}`;
  return (
    <section className={`module module-${number}`} id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <header>
        <span aria-hidden="true">{String(number).padStart(2, '0')}</span>
        <h2 id={`${id}-title`}>{modules[number - 1]}</h2>
      </header>
      {children}
    </section>
  );
}

export default function SwissGrid() {
  const { facts, nowUpdate } = profile;

  return (
    <main className="v002-swiss">
      <div className="sheet">
        <header className="mast">
          <span>AF / Personal index</span>
          <span>System 02 · Editorial series</span>
        </header>
        <div className="cover">
          <div>
            <p className="caption">Engineer &amp; builder / {facts.location}</p>
            <h1>{profile.name}</h1>
            <p className="subhead">{profile.headline}</p>
          </div>
          <div className="mark" aria-hidden="true"><span /><span /><span /></div>
        </div>
        <nav className="index" aria-label="Focus a module">
          {modules.map((title, index) => (
            <a key={title} href={`#swiss-${index + 1}`}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}
            </a>
          ))}
        </nav>
        <div className="modules">
          <Module number={1}>
            <p className="lead">{facts.birthplace} → {facts.hometown}</p>
            <p>{profile.about}</p>
          </Module>
          <Module number={2}>
            <p className="caption"><time dateTime={nowUpdate.date}>{nowUpdate.lastUpdated}</time></p>
            <ul className="ruled">{nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul>
            <a href={nowUpdate.href}>Read the update ↗</a>
          </Module>
          <Module number={3}>
            <ul className="ruled records">
              {experience.map(({ company, title, dates }) => (
                <li key={company}><span className="caption">{dates}</span><strong>{company}</strong><span>{title}</span></li>
              ))}
            </ul>
            <GoalLink variantId={2} goal="resume" label="Résumé" href={profile.resumeUrl}>Download résumé ↗</GoalLink>
          </Module>
          <Module number={4}>
            <ol className="work">
              {recentProjects.slice(0, 4).map(({ title, description, href }, index) => (
                <li key={title}>
                  <span className="caption" aria-hidden="true">04.{index + 1}</span>
                  <h3><GoalLink variantId={2} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </Module>
          <Module number={5}>
            <ul className="ruled records">
              {education.map(({ degree, dates, school }) => (
                <li key={degree}><span className="caption">{dates}</span><strong>{degree}</strong><span>{school}</span></li>
              ))}
            </ul>
          </Module>
          <Module number={6}>
            <dl className="skills">
              {skills.slice(0, 4).map(({ group, tags }) => (
                <div key={group}><dt>{group}</dt><dd>{tags.join(' / ')}</dd></div>
              ))}
            </dl>
          </Module>
          <Module number={7}>
            <dl className="metrics">
              <div><dt>Countries</dt><dd>{facts.countriesTraveled}</dd></div>
              <div><dt>U.S. states &amp; territories</dt><dd>{facts.usStatesAndTerritoriesVisited}</dd></div>
            </dl>
            {recentProjects.filter(({ id }) => id === 'ashar-travel').map(({ title, href }) => (
              <GoalLink key={title} variantId={2} goal="project" label={title} href={href}>Open the travel map ↗</GoalLink>
            ))}
          </Module>
          <Module number={8}>
            <ul className="ruled">
              {earlierProjects.slice(0, 4).map(({ title, href }) => (
                <li key={title}><GoalLink variantId={2} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>
              ))}
            </ul>
          </Module>
          <Module number={9}>
            <p className="lead">Get in touch.</p>
            <ul className="ruled">
              {profile.contactLinks.map(({ label, href }) => (
                <li key={label}><GoalLink variantId={2} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>
              ))}
            </ul>
          </Module>
        </div>
        <footer className="mast"><span>{profile.name}</span><span>End of index / 09</span></footer>
      </div>
    </main>
  );
}
