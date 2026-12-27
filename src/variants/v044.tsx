import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import './v044.css';

interface Stop {
  title: string;
  region: 'Roots' | 'Study' | 'Work' | 'Projects';
  icon: string;
  milestone: string;
  detail: string;
  project?: (typeof recentProjects)[number];
}

const variantId = 44;
const train = projectById('lirr-live');
const travel = recentProjects.find(({ id }) => id === 'ashar-travel');
const email = profile.contactLinks[0];
const stops: readonly Stop[] = [
  { title: 'Karachi', region: 'Roots', icon: '✦', milestone: 'The starting square', detail: lifeHappenings[0].events.join('. ') + '.' },
  { title: 'Long Island', region: 'Roots', icon: '⌂', milestone: 'A move across the map', detail: lifeHappenings[1].events[0] + '.' },
  { title: 'High School', region: 'Study', icon: '◇', milestone: 'Valedictorian', detail: `${education[2].school} · ${education[2].degree} (${education[2].dates}).` },
  { title: 'MIT', region: 'Study', icon: '✣', milestone: 'First MIT degree', detail: `${education[1].degree} · ${education[1].dates}.` },
  { title: experience[2].company, region: 'Work', icon: '✺', milestone: 'Language preservation in Cape Town', detail: experience[2].highlights[0] + '.' },
  { title: experience[1].company, region: 'Work', icon: '⚙', milestone: 'First full-time engineering role', detail: `${experience[1].title} · ${experience[1].dates}.` },
  { title: 'MIT MEng', region: 'Study', icon: '◇', milestone: 'Back to Cambridge', detail: `${education[0].degree} · ${education[0].dates}.` },
  { title: experience[0].company, region: 'Work', icon: '✶', milestone: experience[0].title, detail: experience[0].highlights[0] + '.' },
  { title: train.title, region: 'Projects', icon: '╫', milestone: 'A better departure board', detail: train.description, project: train },
  { title: 'Travel Map', region: 'Projects', icon: '◎', milestone: 'The game ends. The map doesn’t.', detail: `${profile.facts.countriesTraveled} countries and ${profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories visited.`, project: travel },
];
const dieFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const branches: Record<number, { to: number; label: string }> = {
  1: { to: 8, label: 'Rail spur' },
  3: { to: 6, label: 'Graduate track' },
};

export default function BoardGamePath() {
  const [position, setPosition] = useState(0);
  const [die, setDie] = useState(0);
  const [message, setMessage] = useState('Choose a square or roll to start.');
  const last = stops.length - 1;
  const stop = stops[position];
  const branch = branches[position];

  function move(to: number) {
    setPosition(to);
    setDie(0);
    setMessage(`Moved to ${stops[to].title}.`);
  }

  function roll() {
    if (position === last) {
      move(0);
      return;
    }
    const value = 1 + Math.floor(Math.random() * 6);
    const destination = Math.min(last, position + value);
    setDie(value);
    setPosition(destination);
    setMessage(`Rolled ${value}: ${stops[destination].title}${destination === last ? ' · Finish!' : '.'}`);
  }

  return (
    <main className="v044-root">
      <div className="v044-wrap">
        <header className="v044-header">
          <div>
            <p>The tabletop edition <span aria-hidden="true">✦</span> No. 044</p>
            <h1>The Farooq Trail</h1>
            <p>A roll-and-roam board game. One player, ten milestones.</p>
          </div>
          <nav aria-label="Direct links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v044-game">
          <section className="v044-board" aria-label="Story squares">
            <div className="v044-legend"><span>01 · Start</span><span>10 · Finish</span></div>
            <ol>
              {stops.map(({ title, region, icon }, index) => (
                <li key={title} data-square={(index + 1).toString()}>
                  <button type="button" data-region={region} aria-current={position === index ? 'step' : undefined} onClick={() => move(index)}>
                    <span className="v044-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="v044-icon" aria-hidden="true">{icon}</span>
                    <strong>{title}</strong>
                    {position === index && <span className="v044-token" aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ol>
            <div className="v044-trails" role="group" aria-label="Board shortcuts">
              {Object.entries(branches).map(([from, { to, label }]) => <button key={from} type="button" aria-label={`Take the ${label.toLowerCase()} to ${stops[to].title}`} onClick={() => move(to)}>{label} <span>{Number(from) + 1} → {to + 1}</span></button>)}
            </div>
          </section>
          <section className="v044-card" aria-labelledby="v044-milestone">
            <div className="v044-roll">
              <span className="v044-die" aria-hidden="true">{die ? dieFaces[die - 1] : '⚄'}</span>
              <button type="button" onClick={roll}>{position === last ? 'New game' : 'Roll the die'}</button>
            </div>
            <p className="v044-status" role="status">{message}</p>
            <div className="v044-detail">
              <p>Square {String(position + 1).padStart(2, '0')} · {stop.region}</p>
              <h2 id="v044-milestone">{stop.title}</h2>
              <h3>{stop.milestone}</h3>
              <p>{stop.detail}</p>
              {stop.project && <GoalLink variantId={variantId} goal="project" label={stop.project.title} href={stop.project.href} target="_blank" rel="noreferrer">{stop.project.title} ↗</GoalLink>}
              {branch && <button type="button" onClick={() => move(branch.to)}>Take the {branch.label.toLowerCase()} to {stops[branch.to].title} ↗</button>}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
