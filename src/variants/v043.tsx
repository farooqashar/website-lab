import { useLayoutEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects, skillGroup } from '../data/profile';
import './v043.css';

type RoomId = 'karachi' | 'long-island' | 'mit' | 'santai' | 'workshop' | 'travel';

interface Room {
  title: string;
  scene: string;
  clue: string;
  artifact: string;
  exits: readonly { to: RoomId; verb: string }[];
  project?: (typeof recentProjects)[number];
}

const variantId = 43;
const opening = 'You open a notebook. A page marked Karachi is already turned down.';
const featured = projectById('lirr-live');
const travel = recentProjects.find(({ id }) => id === 'ashar-travel');
const email = profile.contactLinks[0];
const rooms: Record<RoomId, Room> = {
  karachi: {
    title: lifeHappenings[0].chapter,
    scene: 'A school notebook rests beside the window. Tucked in its cover is the first line of a much longer story.',
    clue: lifeHappenings[0].events.join('. ') + '.',
    artifact: 'School notebook',
    exits: [{ to: 'long-island', verb: 'Turn to Long Island' }],
  },
  'long-island': {
    title: lifeHappenings[1].chapter,
    scene: 'A Long Island Rail Road ticket marks a page. On the reverse, someone has pencilled in Huntington Station.',
    clue: `${lifeHappenings[1].events[0]}. Ashar went on to deliver his high school valedictorian speech here on Long Island.`,
    artifact: 'Huntington ticket',
    exits: [{ to: 'mit', verb: 'Take the road to MIT' }, { to: 'karachi', verb: 'Return to Karachi' }],
  },
  mit: {
    title: 'MIT',
    scene: 'You find two diplomas on a lab bench, one tucked under the other. A card in the margin points toward New York City.',
    clue: education.slice(0, 2).map(({ degree, dates }) => `${degree} (${dates})`).join(' · '),
    artifact: 'EECS field notes',
    exits: [{ to: 'santai', verb: 'Follow the lead to SantAI' }, { to: 'long-island', verb: 'Return to Long Island' }],
  },
  santai: {
    title: experience[0].company,
    scene: 'The office lights give way to a constellation of dashboards. One terminal still has a retrieval pipeline running.',
    clue: `${experience[0].title} · ${experience[0].location}. ${experience[0].highlights[8]}.`,
    artifact: 'Retrieval toolkit',
    exits: [{ to: 'workshop', verb: 'Open the workshop door' }, { to: 'mit', verb: 'Return to MIT' }],
  },
  workshop: {
    title: 'Project Workshop',
    scene: 'A departure board flickers beside an ever-growing bookshelf. There’s a folded map beneath the workbench.',
    clue: `${featured.title}: ${featured.description} The workbench is stocked with ${skillGroup('Languages').tags.slice(0, 3).join(', ')}.`,
    artifact: 'Workshop plans',
    project: featured,
    exits: [{ to: 'travel', verb: 'Unfold the travel map' }, { to: 'santai', verb: 'Return to SantAI' }],
  },
  travel: {
    title: 'Travel Map',
    scene: 'A world map spreads across the desk. Lines in pencil reach past the edges, and the notebook opens again to page one.',
    clue: `${profile.facts.countriesTraveled} countries and ${profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories visited.`,
    artifact: 'Stamped travel map',
    project: travel,
    exits: [{ to: 'karachi', verb: 'Revisit Karachi' }, { to: 'workshop', verb: 'Return to the workshop' }],
  },
};
const chapters = Object.keys(rooms) as RoomId[];

export default function TextAdventureQuest() {
  const [roomId, setRoomId] = useState<RoomId>('karachi');
  const [inventory, setInventory] = useState<RoomId[]>([]);
  const [transcript, setTranscript] = useState([opening]);
  const room = rooms[roomId];
  const heading = useRef<HTMLHeadingElement>(null);
  const focusChapter = useRef(false);

  useLayoutEffect(() => {
    if (focusChapter.current) {
      heading.current?.focus({ preventScroll: true });
      focusChapter.current = false;
    }
  }, [roomId]);

  function readRoom() {
    setTranscript((entries) => [...entries, `Look · ${room.clue}`]);
  }

  function collect() {
    if (inventory.includes(roomId)) return;
    setInventory((items) => [...items, roomId]);
    setTranscript((entries) => [...entries, `Take · ${room.artifact} added to your inventory.`]);
  }

  function go(to: RoomId) {
    focusChapter.current = true;
    setRoomId(to);
    setTranscript((entries) => [...entries, `Go · You arrive at ${rooms[to].title}.`]);
  }

  return (
    <main className="v043-root">
      <div className="v043-page">
        <header className="v043-masthead">
          <span>Field notebook <b>043</b></span>
          <nav aria-label="Quick links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v043-title">
          <p>An interactive fiction about {profile.name}</p>
          <h1>The Long<br /> <em>Way Here.</em></h1>
          <p>Read the scene. Choose a verb. Follow the trail.</p>
        </div>
        <div className="v043-spread">
          <section className="v043-story" aria-labelledby="v043-room">
            <div className="v043-progress">
              <p className="v043-label">Chapter {String(chapters.indexOf(roomId) + 1).padStart(2, '0')} of 06</p>
              <p className="v043-counter"><span aria-hidden="true">✦</span> {inventory.length}/{chapters.length} artifacts</p>
            </div>
            <h2 id="v043-room" ref={heading} tabIndex={-1}>{room.title}</h2>
            <p className="v043-scene">{room.scene}</p>
            {room.project && <GoalLink className="v043-project" variantId={variantId} goal="project" label={room.project.title} href={room.project.href} target="_blank" rel="noreferrer">{room.project.title} ↗</GoalLink>}
            <div className="v043-verbs" role="group" aria-label="Choose a verb">
              <div className="v043-tools">
                <button type="button" onClick={readRoom}>Look around</button>
                <button type="button" aria-disabled={inventory.includes(roomId)} onClick={collect}>{inventory.includes(roomId) ? 'Collected' : `Take ${room.artifact.toLowerCase()}`}</button>
              </div>
              <div className="v043-exits">
                {room.exits.map(({ to, verb }) => <button key={to} type="button" onClick={() => go(to)}><span aria-hidden="true">→</span> {verb}</button>)}
              </div>
            </div>
            <div className="v043-log">
              <h3 className="v043-label" id="v043-transcript">Transcript</h3>
              <ol role="log" aria-labelledby="v043-transcript">
                <li><p>{transcript[transcript.length - 1]}</p></li>
              </ol>
              {transcript.length > 1 && (
                <details>
                  <summary>Earlier entries ({transcript.length - 1})</summary>
                  <ol>{transcript.slice(0, -1).map((entry, index) => <li key={index}>{entry}</li>)}</ol>
                </details>
              )}
            </div>
          </section>
          <aside className="v043-inventory">
            <h2>Inventory</h2>
            {inventory.length
              ? <ul>{inventory.map((id) => <li key={id}>{rooms[id].artifact}</li>)}</ul>
              : <p>Empty pockets. Take an artifact from any chapter to keep it here.</p>}
          </aside>
        </div>
      </div>
    </main>
  );
}
