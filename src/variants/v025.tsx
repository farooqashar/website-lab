import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, earlierProjects, experience, profile, recentProjects } from '../data/profile';
import './v025.css';

const scores = [
  { achievement: 'Countries traveled', score: profile.facts.countriesTraveled },
  { achievement: 'U.S. states & territories', score: profile.facts.usStatesAndTerritoriesVisited },
  { achievement: 'Earlier projects', score: earlierProjects.length },
  { achievement: 'Recent projects', score: recentProjects.length },
  { achievement: 'MIT degrees', score: education.filter(({ school }) => school.startsWith('Massachusetts Institute of Technology')).length },
].sort((left, right) => right.score - left.score);

export default function ArcadeCabinet() {
  const [selected, setSelected] = useState(0);
  const run = recentProjects[selected];
  const email = profile.contactLinks[0];

  return (
    <main className="v025">
      <div className="arc-cabinet">
        <header className="arc-marquee">
          <p>PLAYER 01 / PORTFOLIO EDITION</p>
          <h1>FAROOQ <span>ARCADE</span></h1>
          <p>✦ {profile.name} · {experience[0].company} ✦</p>
        </header>
        <div className="arc-bezel">
          <div className="arc-screen">
            <section aria-labelledby="v025-scores" className="arc-scoreboard">
              <p className="arc-kicker">HALL OF FAME</p>
              <h2 id="v025-scores">High Scores</h2>
              <table>
                <thead><tr><th scope="col">RK</th><th scope="col">Milestone</th><th scope="col">Score</th></tr></thead>
                <tbody>{scores.map(({ achievement, score }, index) => (
                  <tr key={achievement}><td>{String(index + 1).padStart(2, '0')}</td><th scope="row">{achievement}</th><td>{String(score).padStart(3, '0')}</td></tr>
                ))}</tbody>
              </table>
            </section>
            <section className="arc-run" aria-labelledby="v025-run-title">
              <p className="arc-kicker">NOW PLAYING / RUN {String(selected + 1).padStart(2, '0')}</p>
              <h2 id="v025-run-title" aria-live="polite">{run.title}</h2>
              <p>{run.description}</p>
              <p className="arc-tags">{run.tags.join(' / ')}</p>
              <GoalLink variantId={25} goal="project" label={run.title} href={run.href}>▶ Play this run ↗</GoalLink>
            </section>
          </div>
        </div>
        <div className="arc-control-panel">
          <div className="arc-stick" aria-hidden="true"><i /></div>
          <fieldset>
            <legend>Select a project run</legend>
            <div className="arc-buttons">
              {recentProjects.map(({ id, title }, index) => (
                <label key={id}>
                  <input type="radio" name="v025-run" checked={selected === index} onChange={() => setSelected(index)} />
                  <span className="arc-push" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span>{title}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <footer className="arc-coin-door">
          <span aria-hidden="true">▰ CREDIT 01</span>
          <GoalLink variantId={25} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={25} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </footer>
      </div>
    </main>
  );
}
