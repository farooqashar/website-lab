import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import './v049.css';

const variantId = 49;
const email = profile.contactLinks[0];
const train = projectById('lirr-live');
const travel = recentProjects.find(({ id }) => id === 'ashar-travel');
const evidence = [
  { label: 'SantAI', kind: 'Role', detail: `${experience[0].title} in ${experience[0].location}. Look for the card about retrieving information for AI agents.` },
  { label: 'Long Island', kind: 'Place', detail: `${lifeHappenings[1].events[0]}. Which project would help on the trip from Huntington to Penn Station?` },
  { label: 'MIT EECS', kind: 'Education', detail: `${education[0].degree}. Look for the lab where Ashar studied text.` },
  { label: 'Passport stamps', kind: 'Life', detail: `${profile.facts.countriesTraveled} countries visited. Which project puts that history on a map?` },
  { label: 'Ashar Travel', kind: 'Project', detail: `${travel?.description ?? 'Travel map and country list.'} Find the evidence about countries visited.` },
  { label: 'Retrieval', kind: 'Skill', detail: `RAG · Vector search · Knowledge bases. Which role mentions agents and retrieval?` },
  { label: train.title, kind: 'Project', detail: 'Live departures and track numbers for the Long Island Rail Road. Look for the place card for the home end of that commute.' },
  { label: 'Digital Humanities', kind: 'Research', detail: `${experience[5].title}. Match this lab to the university where Ashar studied.` },
] as const;
const files = [
  { ends: [0, 5], title: 'The retrieval trail', note: experience[0].highlights[8] + '.' },
  { ends: [1, 6], title: 'The commuter’s tool', note: train.description, project: train },
  { ends: [2, 7], title: 'The lab notebook', note: experience[5].highlights[0] + '.' },
  { ends: [3, 4], title: 'The annotated atlas', note: `The travel map records a personal tally across ${profile.facts.countriesTraveled} countries and ${profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories.`, project: travel },
] as const;
const initialMessage = 'Pick any evidence card to start a link.';

function point(index: number, columns: number) {
  return [((index % columns) + .5) * 100 / columns, (Math.floor(index / columns) + .5) * 100 / (evidence.length / columns)];
}

function Threads({ unlocked, columns }: { unlocked: readonly number[]; columns: number }) {
  return (
    <svg className="v049-threads" data-columns={columns} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {files.map(({ ends, title }, index) => {
        const [x1, y1] = point(ends[0], columns);
        const [x2, y2] = point(ends[1], columns);
        return <line key={title} data-unlocked={unlocked.includes(index)} x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

export default function EscapeRoomClueBoard() {
  const [selected, setSelected] = useState<number | null>(null);
  const [inspected, setInspected] = useState<number | null>(null);
  const [unlocked, setUnlocked] = useState<number[]>([]);
  const [message, setMessage] = useState(initialMessage);
  const complete = unlocked.length === files.length;
  const inspectedCard = inspected === null ? null : evidence[inspected];

  function pick(index: number) {
    setInspected(index);
    if (unlocked.some((id) => files[id].ends.some((end) => end === index))) {
      setMessage(`${evidence[index].label} is already filed. ${selected === null ? 'Choose an unfiled card to start another link.' : 'Your first card is still selected.'}`);
      return;
    }
    if (selected === index) {
      setSelected(null);
      setMessage('Pin released. Pick a card to start again.');
      return;
    }
    if (selected === null) {
      setSelected(index);
      setMessage(`Pinned ${evidence[index].label}. Find its partner.`);
      return;
    }
    const match = files.findIndex(({ ends }) => (ends[0] === index && ends[1] === selected) || (ends[1] === index && ends[0] === selected));
    setSelected(null);
    if (match === -1) {
      setMessage('No match. Read the inspection note, then try another pair.');
      return;
    }
    setUnlocked((current) => [...current, match]);
    setMessage(`${files[match].title} unlocked.${unlocked.length + 1 === files.length ? ' Dossier complete!' : ''}`);
  }

  function reset() {
    setSelected(null);
    setInspected(null);
    setUnlocked([]);
    setMessage(initialMessage);
  }

  return (
    <main className="v049-root">
      <div className="v049-wrap">
        <header className="v049-header">
          <span>Office of loose ends / Case 049</span>
          <nav aria-label="Direct links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v049-heading"><div><p>Personnel investigation · {profile.name}</p><h1>Connect the Clues.</h1></div><p>Pick two related cards to pin a red string and open an annotated dossier note.</p></div>
        <div className="v049-layout">
          <section className="v049-board" aria-label="Evidence wall">
            <div className="v049-board-label"><span>Evidence wall / 08 exhibits</span><button type="button" onClick={reset}>Reset case</button></div>
            <div className="v049-inspect" role="status" aria-atomic="true">
              <p>{message}</p>
              {inspectedCard && <p><strong>{inspectedCard.label}:</strong> {inspectedCard.detail}</p>}
            </div>
            <div className="v049-grid">
              <Threads unlocked={unlocked} columns={4} /><Threads unlocked={unlocked} columns={2} />
              {evidence.map(({ label, kind }, index) => {
                const filed = unlocked.some((id) => files[id].ends.some((end) => end === index));
                return <button key={label} type="button" aria-pressed={selected === index} data-filed={filed} onClick={() => pick(index)}>
                  <span className="v049-tag">E-{String(index + 1).padStart(2, '0')} / {kind}</span><strong>{label}</strong>
                  <small>{filed ? 'Linked ✓' : selected === index ? 'Pinned' : 'Inspect'}</small>
                </button>;
              })}
            </div>
          </section>
          <aside className="v049-folder" aria-labelledby="v049-dossier">
            <p>{complete ? 'File complete' : 'File in progress'} / {unlocked.length} of {files.length}</p>
            <h2 id="v049-dossier">Annotated dossier</h2>
            <ol>{files.map((file, index) => (
              <li key={file.title}>
                <h3><span aria-hidden="true">{unlocked.includes(index) ? '●' : '○'}</span> {file.title}</h3>
                {unlocked.includes(index) ? <>
                  <p>{file.note}</p>
                  {'project' in file && file.project && <GoalLink variantId={variantId} goal="project" label={file.project.title} href={file.project.href} target="_blank" rel="noreferrer">{file.project.title} ↗</GoalLink>}
                </> : <p>Locked · Match the evidence.</p>}
              </li>
            ))}</ol>
          </aside>
        </div>
      </div>
    </main>
  );
}
