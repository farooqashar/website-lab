import { useState, type CSSProperties } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import { activeAt, monthIndex, parseDateRange } from './data-systems';
import './v040.css';

const id = 40;
const [year, month] = profile.nowUpdate.date.split('-').map(Number);
const present = monthIndex(year, month - 1);

const spans = [
  ...experience.map((job) => ({ label: `${job.title} at ${job.company}`, place: job.location, ...parseDateRange(job.dates, present) })),
  ...education.map((item) => ({ label: item.degree, place: item.school, ...parseDateRange(item.dates, present) })),
];
const events: Record<number, string> = { 2000: 'Born in Karachi on September 27', 2009: 'Moved to Long Island on January 15' };

const dials = [
  { label: 'RAG speed & accuracy', value: '2×', fill: 0.66, note: 'improvement at SantAI' },
  { label: 'Language ID', value: '99.7%', fill: 0.997, note: 'best test accuracy, Uliza' },
  { label: 'Countries', value: String(profile.facts.countriesTraveled), fill: profile.facts.countriesTraveled / 195, note: 'of 195' },
  { label: 'US states + territories', value: String(profile.facts.usStatesAndTerritoriesVisited), fill: profile.facts.usStatesAndTerritoriesVisited / 56, note: 'of 56' },
];

function observe(selected: number) {
  const overlapping = spans.filter((span) => span.start <= monthIndex(selected, 11) && span.end >= monthIndex(selected, 0));
  const busiest = Math.max(0, ...Array.from({ length: 12 }, (_, index) => activeAt(spans, monthIndex(selected, index)).length));
  const [icon, sky] = busiest >= 3 ? ['⛈️', 'Electric storm of activity'] : busiest === 2 ? ['🌦️', 'Overlapping fronts'] : busiest === 1 ? ['⛅', 'Steady conditions'] : ['☀️', 'Clear skies'];
  return { overlapping, icon, sky };
}

export default function WeatherStation() {
  const [selected, setSelected] = useState(year);
  const [forecast, setForecast] = useState(0);
  const reading = observe(selected);
  const item = profile.nowUpdate.items[forecast];

  return (
    <main className="v40">
      <header className="v40-head">
        <p>Station KASHAR · {profile.facts.location} · observations updated {profile.nowUpdate.lastUpdated}</p>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Full climate report (résumé) ↗</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <section className="v40-now">
        <div>
          <h1>{profile.name}</h1>
          <p className="v40-temp">Building <span aria-hidden="true">🌤️</span></p>
          <p><strong>Current conditions:</strong> {experience[0].title} at {experience[0].company}, {experience[0].location}. Warm front of AI agents and infrastructure.</p>
        </div>
        <ul className="v40-dials">
          {dials.map((dial) => (
            <li key={dial.label}>
              <div className="v40-dial" style={{ '--fill': dial.fill } as CSSProperties}><i aria-hidden="true" /><b>{dial.value}</b></div>
              <strong>{dial.label}</strong>
              <span>{dial.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v40-panel" aria-labelledby="v40-forecast">
        <h2 id="v40-forecast">Outlook</h2>
        <div className="v40-forecast" role="group" aria-label="Forecast cards">
          {profile.nowUpdate.items.map(({ link }, index) => (
            <button type="button" key={link.href} aria-pressed={forecast === index} onClick={() => setForecast(index)}>
              <span aria-hidden="true">{['⚡', '🛠️', '📚', '✈️'][index] ?? '🌈'}</span>
              <strong>{link.label}</strong>
              <small>{['Near certain', 'Likely', 'Likely', 'When possible'][index] ?? 'Possible'}</small>
            </button>
          ))}
        </div>
        <p aria-live="polite">{item.text} {recentProjects.some((project) => item.link.href.startsWith(project.href))
          ? <GoalLink variantId={40} goal="project" label={item.link.label} href={item.link.href}>Open {item.link.label} ↗</GoalLink>
          : <a href={item.link.href}>Open {item.link.label} ↗</a>}</p>
      </section>

      <section className="v40-panel" aria-labelledby="v40-history">
        <h2 id="v40-history">Historical observations</h2>
        <label>
          Year <b>{selected}</b>
          <input type="range" min="2000" max={year} value={selected} onChange={(event) => setSelected(Number(event.target.value))} />
        </label>
        <div className="v40-strip" role="group" aria-label="Recent years">
          {Array.from({ length: year - 2018 }, (_, index) => 2019 + index).map((value) => (
            <button type="button" key={value} aria-pressed={selected === value} onClick={() => setSelected(value)}>{value}<span aria-hidden="true">{observe(value).icon}</span></button>
          ))}
        </div>
        <div className="v40-reading" aria-live="polite">
          <p><span aria-hidden="true">{reading.icon}</span> {reading.sky}</p>
          <ul>
            {events[selected] && <li>{events[selected]}</li>}
            {reading.overlapping.map((span) => <li key={span.label}>{span.label} <small>{span.place}</small></li>)}
            {!events[selected] && !reading.overlapping.length && <li>No dated observations on file for {selected}. {selected < 2009 ? 'Growing up in Karachi.' : 'Growing up on Long Island.'}</li>}
          </ul>
        </div>
      </section>

      <section className="v40-panel" aria-labelledby="v40-stations">
        <h2 id="v40-stations">Nearby weather stations (projects)</h2>
        <ul className="v40-stations">
          {recentProjects.map((project) => (
            <li key={project.id}>
              <GoalLink variantId={id} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
              <span>{project.linkLabel === 'Live' ? '🟢 transmitting' : '🔧 source only'}</span>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
