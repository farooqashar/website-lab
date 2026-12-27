import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, recentProjects } from '../data/profile';
import './v036.css';

const id = 36;
const sectors = ['AI', 'Infra', 'Web', 'Research', 'Travel', 'Life'] as const;
type Sector = (typeof sectors)[number];

interface Signal {
  key: string;
  sector: Sector;
  title: string;
  detail: string;
  /** 0 = center (current), 1 = outer edge (older). */
  range: number;
  href?: string;
}

const projectSector: Record<(typeof recentProjects)[number]['id'], Sector> = {
  'lirr-live': 'Travel', 'reading-shelf': 'Web', 'tried-stack-tools': 'AI', 'ashar-mcp': 'AI', ashistant: 'AI',
  'ashar-cli': 'Infra', 'ashar-things': 'Life', 'birthday-haul': 'Life', 'ashar-travel': 'Travel',
  'ai-evals': 'AI', otrace: 'Research', 'decision-whiteboard': 'Web', 'bifrost-gateway': 'Infra',
};

const role = (company: string) => experience.find((item) => item.company === company)!;
const roleSignal = (company: string, sector: Sector, range: number, line: number, title: string = role(company).title): Signal => ({
  key: `${company}-${sector}`, sector, range, title: `${company} · ${title}`, detail: `${role(company).dates}. ${role(company).highlights[line]}.`,
});

const signals: readonly Signal[] = [
  roleSignal('SantAI', 'AI', 0.18, 8, 'RAG for LLM agents'),
  roleSignal('SantAI', 'Infra', 0.18, 1, 'Cloud infrastructure'),
  roleSignal('Dispel', 'Infra', 0.45, 0),
  roleSignal('Uliza', 'Research', 0.62, 0),
  roleSignal('Flowcode', 'Web', 0.75, 1),
  roleSignal('Memorang', 'Web', 0.9, 0),
  roleSignal('MIT Digital Humanities Lab', 'Research', 0.85, 0),
  roleSignal('elphi', 'Web', 0.97, 0),
  { key: 'sloan', sector: 'Research', range: 0.72, title: 'MIT Sloan research assistant', detail: 'Synthesized analysis on the societal impact of AI and Big Data.' },
  { key: 'teaching', sector: 'Life', range: 0.65, title: 'Teaching and mentoring', detail: 'Hazen Award-winning TA for MIT’s intro Python classes, physics mentor, tour guide and advisor.' },
  { key: 'countries', sector: 'Travel', range: 0.55, title: `${profile.facts.countriesTraveled} countries`, detail: `Plus ${profile.facts.usStatesAndTerritoriesVisited} US states and territories.` },
  ...recentProjects.map((project, index): Signal => ({
    key: project.id, sector: projectSector[project.id], range: 0.35 + (recentProjects.slice(0, index).filter(({ id }) => projectSector[id] === projectSector[project.id]).length % 3) * 0.25, title: project.title, detail: project.description, href: project.href,
  })),
];

/** Spreads the signals of a sector across its 60° wedge so blips don't stack. */
const angleOf = (signal: Signal) => {
  const peers = signals.filter((item) => item.sector === signal.sector);
  return sectors.indexOf(signal.sector) * 60 + ((peers.indexOf(signal) + 1) / (peers.length + 1)) * 60;
};
const polar = (angle: number, radius: number) => [250 + radius * Math.sin((angle * Math.PI) / 180), 250 - radius * Math.cos((angle * Math.PI) / 180)] as const;
const SWEEP_SECONDS = 6;

export default function RadarDashboard() {
  const [filter, setFilter] = useState<Sector | null>(null);
  const [selected, setSelected] = useState('SantAI-AI');
  const [paused, setPaused] = useState(false);
  const shown = signals.filter((signal) => !filter || signal.sector === filter);
  const signal = shown.find(({ key }) => key === selected) ?? shown[0];

  function choose(sector: Sector | null) {
    setFilter(sector);
  }

  return (
    <main className="v36" data-paused={paused}>
      <header className="v36-head">
        <div>
          <p>◉ Telemetry online · last sync {profile.nowUpdate.lastUpdated}</p>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}</p>
        </div>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          {profile.contactLinks.filter(({ label }) => ['Email', 'GitHub', 'LinkedIn', 'Book a Meeting'].includes(label)).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <div className="v36-filters" role="group" aria-label="Sector filter">
        <button type="button" aria-pressed={!filter} onClick={() => choose(null)}>All sectors · {signals.length}</button>
        {sectors.map((sector) => <button type="button" key={sector} aria-pressed={filter === sector} onClick={() => choose(sector)}>{sector} · {signals.filter((item) => item.sector === sector).length}</button>)}
        <button type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? '▶ Resume sweep' : '❚❚ Pause sweep'}</button>
      </div>

      <div className="v36-layout">
        <div className="v36-scope">
          <div className="v36-dish">
            <div className="v36-sweep" aria-hidden="true" />
            <svg viewBox="-30 0 560 500" role="group" aria-label="Activity radar">
              {[60, 120, 180, 220].map((radius) => <circle key={radius} className="v36-ring" cx="250" cy="250" r={radius} />)}
              {sectors.map((sector, index) => {
                const [x, y] = polar(index * 60, 220);
                const [tx, ty] = polar(index * 60 + 30, 237);
                return <g key={sector}><line className="v36-ring" x1="250" y1="250" x2={x} y2={y} /><text className="v36-sector" x={tx} y={ty + 4}>{sector.toUpperCase()}</text></g>;
              })}
              {shown.map((item) => {
                const angle = angleOf(item);
                const [x, y] = polar(angle, item.range * 210);
                return (
                  <g key={item.key} className="v36-blip" role="button" tabIndex={0} aria-label={item.title} aria-pressed={item === signal}
                    onClick={() => setSelected(item.key)}
                    onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(item.key); } }}>
                    <circle className="v36-hit" cx={x} cy={y} r="21" />
                    <circle className="v36-dot" cx={x} cy={y} r="6" style={{ animationDelay: `${(angle / 360) * SWEEP_SECONDS - SWEEP_SECONDS}s` }} />
                    {item === signal && <circle className="v36-lock" cx={x} cy={y} r="13" />}
                  </g>
                );
              })}
            </svg>
          </div>
          <p>Center = current work · outer rings = earlier signals (not to scale)</p>
        </div>

        <aside>
          {signal && (
            <section className="v36-readout" aria-live="polite">
              <p>Signal lock · {signal.sector} · bearing {Math.round(angleOf(signal))}°</p>
              <h2>{signal.title}</h2>
              <p>{signal.detail}</p>
              {signal.href && <GoalLink variantId={id} goal="project" label={signal.title} href={signal.href}>Open channel ↗</GoalLink>}
            </section>
          )}
          <dl className="v36-gauges">
            <div><dt>MCP servers listed</dt><dd>560+</dd></div>
            <div><dt>Dispel tickets closed</dt><dd>95+</dd></div>
            <div><dt>Language ID accuracy</dt><dd>99.7%</dd></div>
          </dl>
          <ul className="v36-list" aria-label="Signal list">
            {shown.map((item) => <li key={item.key}><button type="button" aria-pressed={item === signal} onClick={() => setSelected(item.key)}>{item.title}</button></li>)}
          </ul>
        </aside>
      </div>

      <section className="v36-channels" aria-labelledby="v36-channels">
        <h2 id="v36-channels">Project channels</h2>
        <ul>{recentProjects.map(({ title, href }) => <li key={title}><GoalLink variantId={id} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>)}</ul>
      </section>
    </main>
  );
}
