import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, projectById, recentProjects } from '../data/profile';
import './v027.css';

type Track = { title: string; subtitle: string; note: string; href?: string };

const sides: { label: string; tracks: Track[] }[] = [
  { label: 'Shipped Work', tracks: [
    ...experience.slice(0, 3).map(({ company, title, dates, highlights }) => ({ title: company, subtitle: title + ' · ' + dates, note: highlights[0] })),
    ...education.slice(0, 2).map(({ degree, school, dates }) => ({ title: degree, subtitle: dates, note: school })),
  ] },
  { label: 'Personal Projects', tracks: [...recentProjects.slice(0, 4), earlierProjects[0]].map(({ title, description, tags, href }) => ({ title, subtitle: tags.join(' / '), note: description, href })) },
];

export default function CassetteMixtape() {
  const [side, setSide] = useState(0);
  const [track, setTrack] = useState(0);
  const [unfolded, setUnfolded] = useState(true);
  const current = sides[side].tracks[track];
  const letter = side === 0 ? 'A' : 'B';
  const email = profile.contactLinks[0];
  const project = projectById('lirr-live');

  function flip() {
    setSide((previous) => 1 - previous);
    setTrack(0);
  }

  return (
    <main className="v027">
      <div className="mix-desk">
        <header className="mix-header"><p>HOME DUB / VOL. 027</p><h1>For the record</h1><p>A mixtape by {profile.name}</p></header>
        <div className="mix-workspace">
          <section className="mix-tape-area" aria-label="Cassette">
            <div className="mix-cassette">
              <div className="mix-label"><b>{letter}</b><strong>{sides[side].label}</strong><small>TYPE I / NORMAL BIAS</small></div>
              <div className="mix-window" aria-hidden="true"><i /><span /><i /></div>
              <div className="mix-head" aria-hidden="true">●　▭　●</div>
            </div>
            <button type="button" className="mix-flip" onClick={flip}>↻ Flip to Side {side === 0 ? 'B' : 'A'}</button>
            <p className="mix-caption">Side A · Experience &amp; Education<br />Side B · Personal Projects &amp; Side Builds</p>
          </section>
          <div className="mix-card">
            <button type="button" className="mix-fold" aria-controls="v027-insert" aria-expanded={unfolded} onClick={() => setUnfolded((open) => !open)}>{unfolded ? '− Fold J-card' : '+ Unfold J-card'}</button>
            <div className="mix-insert" id="v027-insert" hidden={!unfolded}>
              <section aria-labelledby="v027-side">
                <h2 id="v027-side">Side {letter} / {sides[side].label}</h2>
                <ol>{sides[side].tracks.map(({ title }, index) => <li key={title}><button type="button" aria-pressed={index === track} onClick={() => setTrack(index)}><span>{String(index + 1).padStart(2, '0')}</span>{title}</button></li>)}</ol>
              </section>
              <section className="mix-playing" aria-labelledby="v027-track">
                <p>▶ NOW PLAYING · {letter}{track + 1}</p>
                <h3 id="v027-track" aria-live="polite">{current.title}</h3>
                <p><strong>{current.subtitle}</strong></p>
                <p>{current.note}</p>
                {current.href && <GoalLink variantId={27} goal="project" label={current.title} href={current.href}>Listen / view project ↗</GoalLink>}
              </section>
            </div>
          </div>
        </div>
        <footer className="mix-pocket">
          <GoalLink variantId={27} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
          <GoalLink variantId={27} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={27} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </footer>
      </div>
    </main>
  );
}
