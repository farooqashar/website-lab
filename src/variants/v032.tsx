import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { profile, recentProjects } from '../data/profile';
import { centerScroll } from './data-systems';
import './v032.css';

const id = 32;
const W = 1000;
const H = 520;

interface View { name: string; west: number; east: number; south: number; north: number }
const views = {
  world: { name: 'The World', west: -130, east: 110, south: -50, north: 70 },
  northeast: { name: 'Inset: New York to Boston', west: -74.8, east: -69.8, south: 40.3, north: 42.9 },
} satisfies Record<string, View>;
type ViewKey = keyof typeof views;

// Rough hand-drawn outlines as [longitude, latitude] pairs.
const land: Record<ViewKey, [number, number][][]> = {
  world: [
    [[-168, 66], [-140, 70], [-95, 72], [-62, 60], [-55, 50], [-70, 43], [-76, 35], [-81, 25], [-90, 30], [-97, 26], [-95, 18], [-87, 21], [-83, 9], [-105, 20], [-117, 32], [-124, 40], [-125, 49], [-150, 60], [-165, 55]],
    [[-80, 9], [-62, 11], [-50, 0], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-75, -50], [-71, -18], [-81, -5]],
    [[-17, 15], [-10, 30], [-6, 36], [11, 37], [32, 31], [43, 12], [51, 11], [40, -3], [40, -15], [33, -26], [20, -35], [12, -18], [9, 4], [-8, 4]],
    [[-9, 37], [-9, 43], [-2, 43], [-5, 48], [4, 52], [8, 55], [6, 62], [20, 70], [40, 68], [70, 73], [110, 74], [110, 22], [106, 10], [100, 14], [98, 8], [92, 22], [87, 21], [80, 13], [77, 8], [72, 20], [67, 25], [57, 25], [50, 30], [48, 30], [56, 24], [52, 17], [43, 13], [35, 28], [36, 36], [27, 37], [23, 36], [20, 40], [14, 45], [18, 40], [15, 38], [8, 44], [3, 43], [0, 39], [-5, 36]],
    [[-5, 50], [1, 51], [0, 54], [-3, 59], [-6, 57], [-4, 52]],
    [[-52, 60], [-20, 70], [-20, 80], [-60, 80], [-55, 70]],
  ],
  northeast: [
    [[-74.8, 42.9], [-70.8, 42.9], [-70.7, 42.6], [-71.05, 42.35], [-70.7, 42.2], [-70.55, 41.8], [-70.05, 41.75], [-69.95, 42.05], [-69.95, 41.65], [-70.65, 41.55], [-71.2, 41.5], [-71.4, 41.8], [-71.5, 41.35], [-72.9, 41.28], [-73.7, 40.95], [-74, 40.75], [-74, 40.45], [-74.8, 40.3]],
    [[-74.04, 40.62], [-73.75, 40.85], [-73.4, 40.95], [-72.9, 40.96], [-72.2, 41.15], [-72.5, 40.92], [-71.86, 41.07], [-73, 40.68], [-73.75, 40.58]],
  ],
};

interface Place {
  key: string;
  name: string;
  lat: number;
  lon: number;
  chapter: string;
  stories: readonly string[];
  link?: { title: string; href: string };
  /** Offset on the world sheet, where neighboring markers would overlap. */
  nudge?: readonly [number, number];
}

const project = (projectId: (typeof recentProjects)[number]['id']) => recentProjects.find((item) => item.id === projectId)!;

const places: readonly Place[] = [
  { key: 'karachi', name: 'Karachi, Pakistan', lat: 24.86, lon: 67.01, chapter: 'Origin', stories: ['Born at Aga Khan University Hospital on September 27, 2000.', 'Studied at Programmer’s School.', 'Returned to Pakistan after 8 years for a sister’s and a brother’s weddings.'] },
  { key: 'huntington', name: 'Huntington Station, NY', lat: 40.85, lon: -73.41, nudge: [28, 6], chapter: 'The move, January 2009', stories: ['Started 3rd grade, passed the ESL achievement test in 4th.', 'Walt Whitman High School, where he gave the valedictorian speech.', 'Became a United States citizen.'], link: { title: 'LIRR Live', href: project('lirr-live').href } },
  { key: 'cambridge', name: 'Cambridge, MA', lat: 42.36, lon: -71.09, nudge: [16, -22], chapter: 'MIT, 2019 to 2025', stories: ['B.S. in Computer Science and Engineering, then MEng in EECS.', 'Research at the MIT Digital Humanities Lab.', 'Teaching assistant (2025 Harold L. Hazen Award), tour guide and advisor.'] },
  { key: 'capetown', name: 'Cape Town, South Africa', lat: -33.92, lon: 18.42, chapter: 'Summer 2023', stories: ['Software engineering intern at Uliza.', 'Built language-detection models for local African languages, including work to preserve N|uu.'] },
  { key: 'spain', name: 'Spain', lat: 40.42, lon: -3.7, chapter: 'MIT study abroad', stories: ['Taught computer science and machine learning.'] },
  { key: 'nyc', name: 'New York City', lat: 40.71, lon: -74.0, nudge: [-18, 10], chapter: 'Now', stories: ['Member of Technical Staff at SantAI, building AI agents and infrastructure.', 'Previously Dispel, New York metro area and remote.'], link: { title: 'Ashar Travel', href: project('ashar-travel').href } },
];

function projector({ west, east, south, north }: View) {
  return (lon: number, lat: number) => [((lon - west) / (east - west)) * W, ((north - lat) / (north - south)) * H] as const;
}

function coordinate(value: number, positive: string, negative: string) {
  return `${Math.abs(value).toFixed(1)}° ${value >= 0 ? positive : negative}`;
}

export default function TravelAtlas() {
  const [viewKey, setViewKey] = useState<ViewKey>('world');
  const [selected, setSelected] = useState(0);
  const [cursor, setCursor] = useState<[number, number] | null>(null);
  const view = views[viewKey];
  const point = projector(view);
  const place = places[selected];
  const locate = ({ lon, lat, nudge }: Place) => {
    const [x, y] = point(lon, lat);
    const [dx, dy] = (viewKey === 'world' && nudge) || [0, 0];
    return [x + dx, y + dy] as const;
  };
  const step = viewKey === 'world' ? 30 : 1;
  const meridians = Array.from({ length: 13 }, (_, i) => Math.ceil(view.west / step) * step + i * step).filter((lon) => lon <= view.east);
  const parallels = Array.from({ length: 8 }, (_, i) => Math.ceil(view.south / step) * step + i * step).filter((lat) => lat <= view.north);
  const visible = places.map((item, index) => ({ ...item, index, xy: locate(item) }))
    .filter(({ xy: [x, y] }) => x >= 0 && x <= W && y >= 0 && y <= H);

  const chart = useRef<HTMLDivElement>(null);
  useEffect(() => centerScroll(chart.current, locate(places[selected])[0] / W), [selected, viewKey]);

  function choose(index: number) {
    setSelected(index);
    const [x, y] = point(places[index].lon, places[index].lat);
    if (x < 0 || x > W || y < 0 || y > H) setViewKey('world');
  }

  function track(event: PointerEvent<SVGSVGElement>) {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    setCursor([view.north - (y / H) * (view.north - view.south), view.west + (x / W) * (view.east - view.west)]);
  }

  return (
    <main className="v32">
      <header className="v32-title">
        <p>A Cartographic Record of</p>
        <h1>{profile.name}</h1>
        <p>{profile.subtitle}</p>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Survey document (résumé) ↗</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => (
            <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>
          ))}
        </nav>
      </header>

      <div className="v32-layout">
        <div>
          <div className="v32-toolbar" role="group" aria-label="Map sheet">
            {(Object.keys(views) as ViewKey[]).map((key) => (
              <button type="button" key={key} aria-pressed={viewKey === key} onClick={() => { setViewKey(key); setCursor(null); }}>{views[key].name}</button>
            ))}
            <output>{cursor ? `${coordinate(cursor[0], 'N', 'S')}, ${coordinate(cursor[1], 'E', 'W')}` : 'Move over the chart to take a bearing'}</output>
          </div>
          <div className="v32-field-guide">
            <p>↔ Swipe the chart to pan</p>
            <label>Find a pin <select value={visible.some((item) => item.index === selected) ? selected : ''} onChange={(event) => choose(Number(event.target.value))}>
              <option value="" disabled>Selected pin is off this map</option>
              {places.map((item, index) => <option key={item.key} value={index}>{index + 1} · {item.name}</option>)}
            </select></label>
          </div>
          <div className="v32-map" ref={chart} role="region" aria-label="Navigable chart" tabIndex={0}>
            <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`Map: ${view.name}`} onPointerMove={track}>
              {meridians.map((lon) => <g key={lon}><line x1={point(lon, 0)[0]} x2={point(lon, 0)[0]} y1="0" y2={H} /><text x={point(lon, 0)[0] + 4} y="14">{coordinate(lon, 'E', 'W')}</text></g>)}
              {parallels.map((lat) => <g key={lat}><line y1={point(0, lat)[1]} y2={point(0, lat)[1]} x1="0" x2={W} /><text x="4" y={point(0, lat)[1] - 4}>{coordinate(lat, 'N', 'S')}</text></g>)}
              {land[viewKey].map((shape, index) => {
                const points = shape.map(([lon, lat]) => point(lon, lat).join(',')).join(' ');
                return <g key={index}><polygon className="v32-contour" points={points} /><polygon className="v32-land" points={points} /></g>;
              })}
              {places.slice(1, selected + 1).map((to, index) => {
                const from = places[index];
                const [x1, y1] = locate(from);
                const [x2, y2] = locate(to);
                return <path key={to.key} className="v32-route" d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) / 5} ${x2} ${y2}`} />;
              })}
              {visible.map((item) => (
                <g key={item.key} className="v32-marker" role="button" tabIndex={0} aria-label={item.name} aria-pressed={selected === item.index}
                  onClick={() => choose(item.index)}
                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(item.index); } }}>
                  <circle className="v32-hit" cx={item.xy[0]} cy={item.xy[1]} r="28" />
                  <circle className="v32-pin" cx={item.xy[0]} cy={item.xy[1]} r="14" />
                  <text x={item.xy[0]} y={item.xy[1]} dominantBaseline="central">{item.index + 1}</text>
                </g>
              ))}
            </svg>
          </div>
          <p className="v32-legend">① to ⑥ numbered stations of the voyage · dashed line: route as far as the selected station · coastlines are hand-drawn and approximate</p>
        </div>

        <aside className="v32-card" aria-live="polite">
          <p className="v32-chapter">Station {selected + 1} · {place.chapter}</p>
          <h2>{place.name}</h2>
          <p className="v32-coords">{coordinate(place.lat, 'N', 'S')} · {coordinate(place.lon, 'E', 'W')}</p>
          <ul>{place.stories.map((story) => <li key={story}>{story}</li>)}</ul>
          {place.link && <GoalLink variantId={id} goal="project" label={place.link.title} href={place.link.href}>Field instrument: {place.link.title} ↗</GoalLink>}
          <div>
            <button type="button" onClick={() => choose((selected + places.length - 1) % places.length)}>← Back</button>
            <button type="button" onClick={() => choose((selected + 1) % places.length)}>Sail on →</button>
          </div>
        </aside>
      </div>

      <section className="v32-index">
        <div>
          <h2>Gazetteer</h2>
          <ol>{places.map((item, index) => <li key={item.key}><button type="button" aria-pressed={selected === index} onClick={() => choose(index)}>{item.name}</button></li>)}</ol>
          <p><strong>{profile.facts.countriesTraveled}</strong> countries · <strong>{profile.facts.usStatesAndTerritoriesVisited}</strong> US states and territories. <GoalLink variantId={id} goal="project" label="Ashar Travel" href={project('ashar-travel').href}>Full travel map ↗</GoalLink></p>
        </div>
        <div>
          <h2>Instruments built by the cartographer</h2>
          <ul>{recentProjects.map(({ title, href, description }) => <li key={title}><GoalLink variantId={id} goal="project" label={title} href={href}>{title}</GoalLink> <span>{description}</span></li>)}</ul>
        </div>
      </section>
    </main>
  );
}
