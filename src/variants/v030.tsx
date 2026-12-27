import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import { departureFilters, filterDepartures, type DepartureFilter } from './v030-board';
import './v030.css';

type Departure = {
  gate: string;
  category: Exclude<DepartureFilter, 'All'>;
  destination: string;
  subtitle: string;
  details: readonly string[];
  href?: string;
};

const departures: Departure[] = [
  ...experience.slice(0, 3).map(({ company, title, dates, location, highlights }, i): Departure => ({ gate: 'W0' + (i + 1), category: 'Work', destination: company, subtitle: title + ' · ' + dates + ' · ' + location, details: highlights })),
  ...education.slice(0, 2).map(({ degree, school, dates }, i): Departure => ({ gate: 'E0' + (i + 1), category: 'Education', destination: 'MIT / ' + (i === 0 ? 'MEng' : 'BS'), subtitle: degree, details: [school, dates] })),
  ...recentProjects.slice(0, 4).map(({ title, description, tags, href }, i): Departure => ({ gate: 'P0' + (i + 1), category: 'Projects', destination: title, subtitle: tags.join(' / '), details: [description], href })),
  ...lifeHappenings.map(({ chapter, events }, i): Departure => ({ gate: 'T0' + (i + 1), category: 'Travel', destination: chapter, subtitle: 'A chapter from the travel and life log', details: events })),
];

function Flaps({ value }: { value: string }) {
  return (
    <span className="depart-flaps" aria-hidden="true">
      {value.toUpperCase().split(' ').map((word, index) => (
        <span className="depart-word" key={index}>
          {Array.from(word, (character, letter) => <span className="depart-flap" key={letter}>{character}</span>)}
        </span>
      ))}
    </span>
  );
}

export default function AirportDepartures() {
  const [filter, setFilter] = useState<DepartureFilter>('All');
  const activeRows = filterDepartures(departures, filter);
  const [gate, setGate] = useState(departures[0].gate);
  const current = activeRows.find((row) => row.gate === gate) ?? activeRows[0];
  const project = projectById('lirr-live');
  const email = profile.contactLinks[0];

  return (
    <main className="v030">
      <div className="depart-terminal">
        <header className="depart-heading"><p>✈ TERMINAL 030 / {profile.name}</p><h1>Departures</h1><p>Choose a gate to follow a chapter. {profile.facts.countriesTraveled} countries and counting.</p></header>
        <nav className="depart-filters" aria-label="Filter departures">{departureFilters.map((item) => <button type="button" key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}</nav>
        {current && <a className="depart-jump" href="#v030-gate">Gate {current.gate} information ↓</a>}
        <div className="depart-layout">
          <section className="depart-board" aria-label="Departure rows">
            <div className="depart-columns" aria-hidden="true"><span>Gate</span><span>Destination</span><span>Service</span></div>
            <ul>{activeRows.map(({ gate: rowGate, destination, category }) => (
              <li key={rowGate}>
                <button type="button" aria-label={rowGate + ' ' + destination + ' (' + category + ')'} aria-pressed={rowGate === current?.gate} onClick={() => setGate(rowGate)}>
                  <Flaps value={rowGate} /><Flaps value={destination} /><span className="depart-service">{category}</span>
                </button>
              </li>
            ))}</ul>
            {!activeRows.length && <p>No departures for this service.</p>}
          </section>
          <aside className="depart-detail" aria-labelledby="v030-gate">
            <p>GATE INFORMATION</p>
            {current ? <>
              <h2 id="v030-gate" aria-live="polite" tabIndex={-1}>{current.gate} / {current.destination}</h2>
              <p><strong>{current.subtitle}</strong></p>
              <ul>{current.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              {current.href && <GoalLink variantId={30} goal="project" label={current.destination} href={current.href}>Open this project ↗</GoalLink>}
            </> : <h2 id="v030-gate">No gate selected</h2>}
            <nav aria-label="Direct portfolio links">
              <GoalLink variantId={30} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
              <GoalLink variantId={30} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
              <GoalLink variantId={30} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
            </nav>
          </aside>
        </div>
      </div>
    </main>
  );
}
