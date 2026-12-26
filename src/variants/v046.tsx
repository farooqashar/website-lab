import { useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects, skills } from '../data/profile';
import './v046.css';

const variantId = 46;
const lanes = [
  { name: 'Projects', mark: '◆', points: 500 },
  { name: 'Skills', mark: '✦', points: 250 },
  { name: 'Experience', mark: '⚡', points: 750 },
  { name: 'Travel', mark: '◎', points: 350 },
  { name: 'Education', mark: '▲', points: 400 },
] as const;
const initial = { lane: -1, score: 0, multiplier: 1, lastPoints: 0 };
const email = profile.contactLinks[0];
const travel = recentProjects.find(({ id }) => id === 'ashar-travel');

export default function PinballScoreboard() {
  const [game, setGame] = useState(initial);
  const active = lanes[game.lane];

  function hit(target: number | 'left' | 'right') {
    setGame((previous) => {
      const lane = typeof target === 'number' ? target
        : previous.lane < 0 ? (target === 'right' ? 0 : lanes.length - 1)
          : (previous.lane + (target === 'right' ? 1 : -1) + lanes.length) % lanes.length;
      const multiplier = previous.lane < 0 || previous.lane === lane ? 1 : Math.min(5, previous.multiplier + 1);
      const lastPoints = lanes[lane].points * multiplier;
      return { lane, score: previous.score + lastPoints, multiplier, lastPoints };
    });
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      hit(event.key === 'ArrowLeft' ? 'left' : 'right');
    } else if (/^[1-5]$/.test(event.key)) {
      event.preventDefault();
      hit(Number(event.key) - 1);
    }
  }

  return (
    <main className="v046-root">
      <div className="v046-shell">
        <header className="v046-header">
          <span>Electronic amusement / No. 046</span>
          <nav aria-label="Direct links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v046-cabinet" onKeyDown={handleKeys}>
          <div className="v046-backglass">
            <p>Starring {profile.name}</p><h1>Full Tilt<span>!</span></h1><p>Five lanes. One portfolio.</p>
          </div>
          <div className="v046-display">
            <div><span>Player 01 / Score</span><strong key={game.score} className={active ? 'v046-score-hit' : undefined}>{String(game.score).padStart(7, '0')}</strong></div>
            <div><span>Combo</span><strong>×{game.multiplier}</strong></div>
          </div>
          <div className="v046-lanes" role="group" aria-label="Scoring lanes">
            {lanes.map(({ name, mark, points }, index) => (
              <button key={name} type="button" aria-pressed={game.lane === index} aria-keyshortcuts={String(index + 1)} onClick={() => hit(index)}>
                <kbd aria-hidden="true">{index + 1}</kbd><span aria-hidden="true">{mark}</span><strong>{name}</strong><small>{points} pts</small>
              </button>
            ))}
          </div>
          <div className="v046-flippers">
            <button type="button" aria-keyshortcuts="ArrowLeft" onClick={() => hit('left')}>← Left flipper</button>
            <button type="button" onClick={() => setGame(initial)}>Reset</button>
            <button type="button" aria-keyshortcuts="ArrowRight" onClick={() => hit('right')}>Right flipper →</button>
          </div>
          <p className="v046-status" role="status" data-lit={Boolean(active)}>{active ? <><strong>{active.name} hit · +{game.lastPoints}</strong> · Score {game.score} · ×{game.multiplier}</> : 'Ready for the first hit.'}</p>
          <p className="v046-instructions">Hit a lane or flipper to play. On a focused control, use ← / → or 1–5. Alternate lanes to build a combo.</p>
          <section className="v046-panel" data-lit={Boolean(active)} aria-labelledby="v046-panel-title">
            <h2 id="v046-panel-title">{active?.name ?? 'Attract mode'}</h2>
            {!active && <p>{profile.subtitle}. Hit a lane above to see more.</p>}
            {active?.name === 'Projects' && <ul>{recentProjects.map(({ id, title, href }) => <li key={id}><GoalLink variantId={variantId} goal="project" label={title} href={href} target="_blank" rel="noreferrer">{title} ↗</GoalLink></li>)}</ul>}
            {active?.name === 'Skills' && <ul>{skills.map(({ group, tags }) => <li key={group}><strong>{group}</strong> · {tags.slice(0, 3).join(', ')}</li>)}</ul>}
            {active?.name === 'Experience' && <ul>{experience.map(({ company, title, dates }) => <li key={company}><strong>{company}</strong> · {title} · {dates}</li>)}</ul>}
            {active?.name === 'Travel' && <p>{profile.facts.countriesTraveled} countries and {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories visited. {travel && <GoalLink variantId={variantId} goal="project" label={travel.title} href={travel.href} target="_blank" rel="noreferrer">Open the travel map ↗</GoalLink>}</p>}
            {active?.name === 'Education' && <ul>{education.map(({ degree, school, dates }) => <li key={degree}><strong>{degree}</strong> · {school} · {dates}</li>)}</ul>}
          </section>
        </div>
      </div>
    </main>
  );
}
