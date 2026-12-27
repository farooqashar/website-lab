import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v051.css';

const variantId = 51;
const [email] = profile.contactLinks;
const train = projectById('lirr-live');
const shelf = projectById('reading-shelf');
const travel = projectById('ashar-travel');

const chapters = [
  { word: 'Thinker', note: profile.about },
  { word: 'Developer', note: train.description, project: train },
  { word: 'Researcher', note: `At ${experience[2].company} in ${experience[2].location}: ${experience[2].highlights[0]}` },
  { word: 'Traveler', note: `${profile.facts.countriesTraveled} countries and ${profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories, with a map that grows after each trip.`, project: travel },
  { word: 'Graduate', note: education.slice(0, 2).map(({ degree, dates }) => `${degree} (${dates})`).join(' · ') },
  { word: 'Engineer', note: profile.nowUpdate.items[0].text },
  { word: 'Couponer', note: projectById('birthday-haul').description, project: projectById('birthday-haul') },
];

export default function KineticTypePoster() {
  const [active, setActive] = useState(0);
  const { word, note, project } = chapters[active];

  function step(direction: number) {
    setActive((current) => (current + direction + chapters.length) % chapters.length);
  }

  return (
    <main className="v051">
      <header className="v051-masthead">
        <h1>{profile.name}</h1>
        <nav aria-label="Portfolio links">
          <a href="#v051-work">Projects ↓</a>
          <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </nav>
      </header>

      <section className="v051-poster" aria-label="Seven identities">
        <p className="v051-stamp"><span>A profile in seven frames</span><span>NY / KHI</span></p>
        <div className="v051-frame" aria-live="polite" aria-atomic="true">
          <div className="v051-type" key={word}>
            <h2>{word}</h2>
            <p className="v051-index">FIG. {String(active + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</p>
            <p className="v051-note">{note}</p>
            {project && <GoalLink variantId={variantId} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>}
          </div>
        </div>
        <div className="v051-controls">
          <button type="button" aria-label="Previous frame" onClick={() => step(-1)}>←<span> Previous</span></button>
          <div role="group" aria-label="Choose an identity">
            {chapters.map(({ word: label }, index) => {
              const number = String(index + 1).padStart(2, '0');
              return (
                <button type="button" key={label} aria-label={`${number} ${label}`} aria-pressed={active === index} onClick={() => setActive(index)}>
                  {number}
                </button>
              );
            })}
          </div>
          <button type="button" aria-label="Next frame" onClick={() => step(1)}><span>Next frame </span>→</button>
        </div>
      </section>

      <section className="v051-work" id="v051-work">
        <h2>Outside the frame</h2>
        {[train, shelf, travel].map((item) => (
          <GoalLink key={item.id} variantId={variantId} goal="project" label={item.title} href={item.href}>{item.title} ↗</GoalLink>
        ))}
      </section>
    </main>
  );
}
