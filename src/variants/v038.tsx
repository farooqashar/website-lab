import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import { activeAt, formatMonth, monthIndex, parseDateRange } from './data-systems';
import './v038.css';

const id = 38;
const [year, month] = profile.nowUpdate.date.split('-').map(Number);
const NOW = monthIndex(year, month - 1);

/** Where the longest view begins: just before the move to Long Island, not a birth date. */
const CHART_START = monthIndex(2008, 0);

interface Span {
  key: string;
  lane: 'School' | 'Work' | 'Research' | 'Places';
  label: string;
  detail: string;
  start: number;
  end: number;
  approximate?: boolean;
}

const spans: readonly Span[] = [
  ...education.map((item, index): Span => ({ key: item.degree, lane: 'School', label: ['MEng', 'B.S.', 'High school'][index], detail: `${item.degree}, ${item.school} (${item.dates})`, ...parseDateRange(item.dates, NOW) })),
  ...experience.map((job): Span => ({ key: job.company, lane: job.company === 'MIT Digital Humanities Lab' ? 'Research' : 'Work', label: job.company, detail: `${job.title}, ${job.company} (${job.dates}). ${job.highlights[0]}.`, ...parseDateRange(job.dates, NOW) })),
  { key: 'karachi', lane: 'Places', label: 'Karachi', detail: `Born in Karachi, Pakistan on ${profile.facts.birthday}; lived there until January 2009.`, start: CHART_START, end: monthIndex(2009, 0) - 1 },
  { key: 'li', lane: 'Places', label: 'Long Island', detail: 'Moved to Long Island in January 2009; lives there today.', start: monthIndex(2009, 0), end: NOW },
];

const lanes = ['School', 'Work', 'Research', 'Places'] as const;
const zooms = [
  { name: 'All years', from: CHART_START },
  { name: 'Since high school', from: monthIndex(2015, 0) },
  { name: 'Career', from: monthIndex(2020, 6) },
];
const TO = monthIndex(year, 11);

/** Stacks overlapping spans into rows so bars in one lane never cover each other. */
function rows(items: readonly Span[]) {
  const stacked: Span[][] = [];
  for (const span of [...items].sort((a, b) => a.start - b.start)) {
    const row = stacked.find((list) => list[list.length - 1].end < span.start);
    if (row) row.push(span);
    else stacked.push([span]);
  }
  return stacked;
}

export default function GanttTimeline() {
  const [zoom, setZoom] = useState(1);
  const [cursor, setCursor] = useState(monthIndex(2021, 6));
  const [playing, setPlaying] = useState(false);
  const from = zooms[zoom].from;
  const total = TO - from + 1;
  const percent = (value: number) => ((Math.min(Math.max(value, from), TO + 1) - from) / total) * 100;
  const position = Math.max(cursor, from);
  const active = activeAt(spans, position);
  const years = Array.from({ length: year - Math.floor(from / 12) + 1 }, (_, i) => Math.floor(from / 12) + i).filter((value) => monthIndex(value, 0) >= from);

  useEffect(() => {
    if (!playing) return;
    if (position >= NOW) { setPlaying(false); return; }
    const timer = setTimeout(() => setCursor(position + 1), 140);
    return () => clearTimeout(timer);
  }, [playing, position]);

  function scrub(event: MouseEvent<HTMLDivElement>) {
    setPlaying(false);
    const lane = event.currentTarget;
    const track = lane.querySelector('.v38-track')?.getBoundingClientRect();
    const box = track?.width ? track : lane.getBoundingClientRect();
    setCursor(Math.min(NOW, Math.max(from, from + Math.floor(((event.clientX - box.left) / box.width) * total))));
  }

  return (
    <main className="v38">
      <header className="v38-head">
        <div>
          <p>Project: Ashar, v{year % 100}.{month}</p>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}</p>
        </div>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Export résumé ↗</GoalLink>
          {profile.contactLinks.filter(({ label }) => ['Email', 'LinkedIn', 'Book a Meeting'].includes(label)).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <div className="v38-controls">
        <div role="group" aria-label="Zoom">
          {zooms.map(({ name }, index) => <button type="button" key={name} aria-pressed={zoom === index} onClick={() => setZoom(index)}>{name}</button>)}
        </div>
        <label>
          <span>Time cursor: <b>{formatMonth(position)}</b></span>
          <input type="range" min={from} max={NOW} value={position} onChange={(event) => { setPlaying(false); setCursor(Number(event.target.value)); }} />
        </label>
        <button type="button" className="v38-play" onClick={() => { if (!playing && position >= NOW) setCursor(from); setPlaying(!playing); }}>{playing ? '❚❚ Pause' : '▶ Play through'}</button>
      </div>

      <div className="v38-chart">
        <div className="v38-ruler" aria-hidden="true">
          <span />
          <div>{years.map((value, index) => <i key={value} data-odd={index % 2 === 1} style={{ left: `${percent(monthIndex(value, 0))}%` }}>{value}</i>)}</div>
        </div>
        {lanes.map((lane) => (
          <div className="v38-lane" key={lane}>
            <h2>{lane}</h2>
            <div onClick={scrub}>
              {rows(spans.filter((span) => span.lane === lane && span.end >= from)).map((row, index) => (
                <div className="v38-row" key={index}>
                  {row.map((span) => (
                    <button
                      type="button"
                      key={span.key}
                      className={`v38-bar v38-${lane}`}
                      data-active={active.includes(span)}
                      data-approximate={span.approximate}
                      style={{ '--v38-start': `${percent(span.start)}%`, '--v38-width': `${percent(span.end + 1) - percent(span.start)}%` } as CSSProperties}
                      title={span.detail}
                      aria-label={span.detail}
                      onClick={(event) => { event.stopPropagation(); setPlaying(false); setCursor(Math.max(span.start, from)); }}
                    >
                      <span>{span.label}</span>
                      <span className="v38-track" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              ))}
              <span className="v38-now" style={{ '--v38-position': percent(position) / 100 } as CSSProperties} />
            </div>
          </div>
        ))}
        <p>Striped bars have year-only dates and are drawn September to June.</p>
      </div>

      <section className="v38-active" aria-live="polite">
        <h2>In flight in {formatMonth(position)}: {active.length} parallel {active.length === 1 ? 'track' : 'tracks'}</h2>
        <ul>{active.map((span) => <li key={span.key} className={`v38-${span.lane}`}><small>{span.lane}</small>{span.detail}</li>)}</ul>
      </section>

      <section className="v38-backlog" aria-labelledby="v38-backlog">
        <h2 id="v38-backlog">Side projects <span>no dates logged, so not plotted</span></h2>
        <ul>{recentProjects.map(({ title, href, description }) => <li key={title}><GoalLink variantId={id} goal="project" label={title} href={href}>{title} ↗</GoalLink><p>{description}</p></li>)}</ul>
      </section>
    </main>
  );
}
