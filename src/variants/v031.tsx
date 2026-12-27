import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import { centerScroll } from './data-systems';
import './v031.css';

const id = 31;

type LineId = 'W' | 'S' | 'P' | 'H';
const lines: Record<LineId, { name: string; color: string }> = {
  H: { name: 'Home Line', color: '#6e3fa3' },
  S: { name: 'Study Line', color: '#0039a6' },
  W: { name: 'Work Line', color: '#ee352e' },
  P: { name: 'Projects Line', color: '#00933c' },
};

interface Station {
  key: string;
  name: string;
  x: number;
  y: number;
  lines: LineId[];
  notes: readonly string[];
  projects?: readonly string[];
  anchor?: 'start' | 'end' | 'middle';
  below?: boolean;
}

const roleNote = (company: string) => {
  const role = experience.find((item) => item.company === company)!;
  return `${role.title}, ${role.company} · ${role.dates} · ${role.location}`;
};

const stations: readonly Station[] = [
  { key: 'karachi', name: 'Karachi', x: 70, y: 400, lines: ['H'], notes: ['Born September 27, 2000', 'Studied at Programmer’s School'] },
  { key: 'huntington', name: 'Huntington Station', x: 230, y: 400, lines: ['H', 'S'], notes: ['Moved to Long Island in January 2009', 'Walt Whitman High School, valedictorian speech'] },
  { key: 'mit', name: 'MIT', x: 390, y: 240, lines: ['H', 'S', 'W'], notes: [...education.slice(0, 2).map(({ degree, dates }) => `${degree} (${dates})`), roleNote('MIT Digital Humanities Lab'), 'Teaching assistant for 6.100A, 6.100B and 6.100L; 2025 Harold L. Hazen Award'], projects: ['otrace'] },
  { key: 'memorang', name: 'Memorang · elphi', x: 470, y: 130, lines: ['W'], notes: [roleNote('Memorang'), roleNote('elphi')] },
  { key: 'flowcode', name: 'Flowcode', x: 590, y: 130, lines: ['W'], notes: [roleNote('Flowcode')], below: true },
  { key: 'capetown', name: 'Cape Town · Uliza', x: 690, y: 200, lines: ['W'], notes: [roleNote('Uliza')], anchor: 'start' },
  { key: 'dispel', name: 'Dispel', x: 690, y: 320, lines: ['W'], notes: [roleNote('Dispel')], anchor: 'start' },
  { key: 'santai', name: 'New York · SantAI', x: 690, y: 400, lines: ['H', 'W', 'P'], notes: [roleNote('SantAI')], anchor: 'start', below: true },
  { key: 'transit', name: 'LIRR Live', x: 590, y: 500, lines: ['P'], notes: ['Live Long Island Rail Road departures with track numbers.'], projects: ['lirr-live'], below: true },
  { key: 'reading', name: 'Reading Shelf', x: 470, y: 500, lines: ['P'], notes: ['A bookshelf of everything read, updated automatically.'], projects: ['reading-shelf', 'tried-stack-tools'] },
  { key: 'agents', name: 'MCP & Bots', x: 350, y: 500, lines: ['P'], notes: ['Tools for AI assistants, chatbots, group decisions, Discord and the terminal.'], projects: ['ashar-mcp', 'ai-evals', 'decision-whiteboard', 'ashistant', 'bifrost-gateway', 'ashar-cli'], below: true },
  { key: 'life', name: 'Things & Travel', x: 230, y: 500, lines: ['P'], notes: [`${profile.facts.countriesTraveled} countries and ${profile.facts.usStatesAndTerritoriesVisited} US states and territories so far.`], projects: ['ashar-things', 'ashar-travel', 'birthday-haul'], anchor: 'end' },
];

const routes: Record<LineId, readonly string[]> = {
  H: ['karachi', 'huntington', 'mit', 'santai'],
  S: ['huntington', 'mit'],
  W: ['mit', 'memorang', 'flowcode', 'capetown', 'dispel', 'santai'],
  P: ['santai', 'transit', 'reading', 'agents', 'life'],
};

const byKey = new Map(stations.map((station) => [station.key, station]));

function Bullet({ line }: { line: LineId }) {
  return <span className="v31-bullet" style={{ background: lines[line].color }} title={lines[line].name}>{line}</span>;
}

export default function SubwayMap() {
  const [active, setActive] = useState<LineId>('W');
  const [current, setCurrent] = useState('santai');
  const station = byKey.get(current)!;
  const stop = routes[active].indexOf(current);

  const map = useRef<HTMLDivElement>(null);
  useEffect(() => centerScroll(map.current, station.x / 880), [station]);

  function ride(line: LineId) {
    setActive(line);
    if (!routes[line].includes(current)) setCurrent(routes[line][0]);
  }

  function travel(step: number) {
    const route = routes[active];
    setCurrent(route[(route.indexOf(current) + step + route.length) % route.length]);
  }

  function select(next: Station) {
    setCurrent(next.key);
    if (!next.lines.includes(active)) setActive(next.lines[0]);
  }

  return (
    <main className="v31">
      <header className="v31-sign">
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.headline}</p>
        </div>
        <nav aria-label="Station exits">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Exit: Résumé ↗</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => (
            <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>
          ))}
        </nav>
      </header>

      <div className="v31-legend" role="group" aria-label="Choose a line">
        {(Object.keys(lines) as LineId[]).map((line) => (
          <button key={line} type="button" aria-pressed={active === line} onClick={() => ride(line)}>
            <Bullet line={line} /> {lines[line].name}
          </button>
        ))}
      </div>

      <div className="v31-map-tools">
        <p>↔ Swipe the map to see more stops</p>
        <label>Jump to <select value={current} onChange={(event) => select(byKey.get(event.target.value)!)}>
          {stations.map((item) => <option key={item.key} value={item.key}>{item.name}</option>)}
        </select></label>
      </div>
      <div className="v31-map" ref={map} role="region" aria-label="Transit map" tabIndex={0}>
        <svg viewBox="0 0 880 570">
          <path className="v31-water" d="M-400 455 L0 455 C120 430 150 560 330 570 L-400 570Z M760 0 C730 90 840 160 880 140 C960 100 1080 190 1280 150 L1280 0Z" />
          {(Object.keys(routes) as LineId[]).map((line) => (
            <polyline
              key={line}
              points={routes[line].map((key) => `${byKey.get(key)!.x},${byKey.get(key)!.y + (line === 'S' ? 14 : 0)}`).join(' ')}
              fill="none"
              stroke={lines[line].color}
              strokeWidth={active === line ? 12 : 8}
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={active === line ? 1 : 0.3}
            />
          ))}
          {stations.map((item) => {
            const anchor = item.anchor ?? 'middle';
            const dx = anchor === 'start' ? 20 : anchor === 'end' ? -20 : 0;
            const dy = anchor === 'middle' ? (item.below ? 38 : -22) : item.below ? 24 : 5;
            return (
              <g key={item.key} className="v31-station" role="button" tabIndex={0} aria-label={`${item.name} station`} aria-pressed={current === item.key}
                onClick={() => select(item)}
                onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(item); } }}>
                <circle className="v31-hit" cx={item.x} cy={item.y} r="29" />
                <circle className="v31-dot" cx={item.x} cy={item.y} r={item.lines.length > 1 ? 14 : 10} />
                <text x={item.x + dx} y={item.y + dy} textAnchor={anchor}>{item.name}</text>
              </g>
            );
          })}
          <g className="v31-train" style={{ transform: `translate(${station.x}px, ${station.y}px)` }} aria-hidden="true">
            <circle r="7" fill={lines[active].color} />
          </g>
        </svg>
      </div>

      <section className="v31-platform" aria-live="polite">
        <div className="v31-platform-name">
          {station.lines.map((line) => <Bullet key={line} line={line} />)}
          <h2>{station.name}</h2>
          {station.lines.length > 1 && <span>Transfer station</span>}
        </div>
        <ul>{station.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        {station.projects && (
          <ul>
            {recentProjects.filter((project) => station.projects!.includes(project.id)).map((project) => (
              <li key={project.id}><GoalLink variantId={id} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></li>
            ))}
          </ul>
        )}
        <div className="v31-ride">
          <button type="button" onClick={() => travel(-1)}>← Previous stop</button>
          <span>{lines[active].name} · stop {stop + 1} of {routes[active].length}</span>
          <button type="button" onClick={() => travel(1)}>Next stop →</button>
        </div>
      </section>

      <section className="v31-board" aria-labelledby="v31-departures">
        <h2 id="v31-departures">Departures: all projects</h2>
        <table>
          <thead><tr><th scope="col">Destination</th><th scope="col">Via</th><th scope="col">Track</th></tr></thead>
          <tbody>
            {recentProjects.map((project, index) => (
              <tr key={project.id}>
                <td><GoalLink variantId={id} goal="project" label={project.title} href={project.href}>{project.title}</GoalLink></td>
                <td>{project.tags.join(' · ')}</td>
                <td>{index + 1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
