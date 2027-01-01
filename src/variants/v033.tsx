import { useRef, useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import { formatMonth, monthIndex, parseDateRange, shortHash } from './data-systems';
import './v033.css';

const id = 33;
const branches = [
  { key: 'main', color: '#f0f6fc' },
  { key: 'edu', color: '#58a6ff' },
  { key: 'work', color: '#3fb950' },
  { key: 'research', color: '#d2a8ff' },
] as const;
type Branch = (typeof branches)[number]['key'];

interface Commit {
  hash: string;
  month: number;
  date: string;
  branch: Branch;
  message: string;
  diff: readonly string[];
}

const present = monthIndex(...(profile.nowUpdate.date.split('-').map(Number) as [number, number])) - 1;

function commit(branch: Branch, month: number, date: string, message: string, diff: readonly string[] = []): Commit {
  return { hash: shortHash(message), month, date, branch, message, diff };
}

const commits: readonly Commit[] = [
  // Month 0 only sorts this commit last; the date shown has no year.
  commit('main', 0, profile.facts.birthday, 'init: born in Karachi, Pakistan', ['Aga Khan University Hospital']),
  commit('main', monthIndex(2009, 0), 'Jan 2009', 'refactor!: move to Long Island, New York', ['Huntington Station, NY', 'Started 3rd grade at Birchwood Intermediate School']),
  ...education.map(({ degree, school, dates }) => {
    const { end } = parseDateRange(dates, present);
    return commit('edu', end, dates, `merge(edu): ${degree}`, [school, dates]);
  }),
  ...experience.map(({ title, company, dates, highlights }) => {
    const { start } = parseDateRange(dates, present);
    const branch: Branch = company === 'MIT Digital Humanities Lab' ? 'research' : 'work';
    return commit(branch, start, formatMonth(start), `feat(${branch}): ${title} at ${company}`, highlights);
  }),
].sort((a, b) => b.month - a.month);

const ROW = 56;
const laneX = (branch: Branch) => 16 + branches.findIndex((item) => item.key === branch) * 22;
const colorOf = (branch: Branch) => branches.find((item) => item.key === branch)!.color;

export default function GitGraph() {
  const [hidden, setHidden] = useState<Branch[]>([]);
  const [selected, setSelected] = useState(commits[0].hash);
  const shown = commits.filter(({ branch }) => !hidden.includes(branch));
  const current = shown.find(({ hash }) => hash === selected) ?? shown[0];

  const diff = useRef<HTMLElement>(null);

  function open(hash: string) {
    setSelected(hash);
    diff.current?.scrollIntoView({ block: 'nearest' });
  }

  function toggle(branch: Branch) {
    setHidden((old) => old.includes(branch) ? old.filter((item) => item !== branch) : [...old, branch]);
  }

  function step(event: KeyboardEvent<HTMLOListElement>) {
    const delta = event.key === 'ArrowDown' || event.key === 'j' ? 1 : event.key === 'ArrowUp' || event.key === 'k' ? -1 : 0;
    if (!delta || !current) return;
    event.preventDefault();
    const focused = (event.target as HTMLElement).closest<HTMLElement>('[data-hash]')?.dataset.hash;
    const from = shown.findIndex(({ hash }) => hash === focused);
    const next = shown[Math.min(shown.length - 1, Math.max(0, (from < 0 ? shown.indexOf(current) : from) + delta))];
    setSelected(next.hash);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-hash="${next.hash}"]`)?.focus();
  }

  return (
    <main className="v33">
      <header className="v33-head">
        <div>
          <p>farooqashar <span>/</span> life <em>Public</em></p>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}</p>
        </div>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>⤓ Download release: résumé.pdf</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <div className="v33-toolbar" id="v33-history" role="group" aria-label="Visible branches" tabIndex={-1}>
        <span>$ git log --graph</span>
        {branches.map(({ key, color }) => (
          <button key={key} type="button" aria-pressed={!hidden.includes(key)} onClick={() => toggle(key)} style={{ borderColor: color }}>
            <i style={{ background: color }} />{key}
          </button>
        ))}
        <span className="v33-hint">↑↓ or j/k to walk history</span>
      </div>

      <div className="v33-layout">
        {current ? (
          <div className="v33-log">
            <svg width="90" viewBox={`0 0 90 ${shown.length * ROW}`} preserveAspectRatio="none" style={{ height: `calc(var(--v33-row) * ${shown.length})` }} aria-hidden="true">
              {branches.map(({ key, color }) => {
                const rows = shown.flatMap((item, index) => item.branch === key ? [index] : []);
                if (!rows.length) return null;
                const x = laneX(key);
                const top = rows[0] * ROW + ROW / 2;
                const bottom = rows[rows.length - 1] * ROW + ROW / 2;
                const root = shown.length * ROW - ROW / 2;
                return <path key={key} stroke={color} fill="none" strokeWidth="2" d={key === 'main' ? `M${x} ${ROW / 2}V${root}` : hidden.includes('main') ? `M${x} ${top}V${bottom}` : `M${x} ${top}V${bottom}C${x} ${bottom + ROW / 2} ${laneX('main')} ${bottom + ROW / 4} ${laneX('main')} ${Math.min(root, bottom + ROW)}`} />;
              })}
              {shown.map((item, index) => <circle key={item.hash} cx={laneX(item.branch)} cy={index * ROW + ROW / 2} r={item === current ? 8 : 5} fill={item === current ? colorOf(item.branch) : '#0d1117'} stroke={colorOf(item.branch)} strokeWidth="3" />)}
            </svg>
            <ol onKeyDown={step} aria-label="Commits, newest first">
              {shown.map((item) => (
                <li key={item.hash}>
                  <button type="button" data-hash={item.hash} aria-current={item === current} onClick={() => open(item.hash)}>
                    <code>{item.hash}</code>
                    <span>{item.message}</span>
                    <small>{item.date}{item === commits[0] && <b> HEAD → {item.branch}</b>}</small>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ) : <p className="v33-empty">fatal: every branch is hidden. Turn one back on.</p>}

        {current && (
          <article className="v33-diff" ref={diff} aria-live="polite">
            <p><code>commit {current.hash}</code></p>
            <p>Author: {profile.name}<br />Date: {current.date}</p>
            <h2>{current.message}</h2>
            <p className="v33-hunk">@@ -0,0 +1,{current.diff.length} @@</p>
            <ul>{current.diff.map((line) => <li key={line}>{line}</li>)}</ul>
            <a className="v33-return" href="#v33-history">↑ Back to commit history</a>
          </article>
        )}
      </div>
      <section className="v33-stash" aria-labelledby="v33-wip">
        <h2 id="v33-wip">$ git branch --list 'side/*' <small># open side-project branches (undated)</small></h2>
        <ul>
          {recentProjects.map((project) => (
            <li key={project.id}>
              <GoalLink variantId={id} goal="project" label={project.title} href={project.href}>side/{project.id}</GoalLink>
              <span>{project.title} · {project.tags.join(', ')}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
