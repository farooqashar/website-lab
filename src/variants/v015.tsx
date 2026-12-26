import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, coursework, earlierProjects, education, experience, lifeHappenings, profile, recentProjects, skills, type Project } from '../data/profile';
import './v015.css';

const variantId = 15;
const workspaces = ['Overview', 'Projects', 'Experience', 'Skills & MIT', 'Outreach'] as const;
const layouts = ['Master', 'Dwindle', 'Split'] as const;
const external = { target: '_blank', rel: 'noopener noreferrer' };

function Tile({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return <section className="v015-tile">
    <header><span aria-hidden="true">◆</span><span>{path}</span><span aria-hidden="true">· · ·</span></header>
    <div><h2>{title}</h2>{children}</div>
  </section>;
}

function Projects({ items, compact = false }: { items: readonly Project[]; compact?: boolean }) {
  return <ul className="v015-list">{items.map(({ title, href, description, tags }) => (
    <li key={title}><GoalLink variantId={variantId} goal="project" label={title} href={href} {...external}>{title} ↗</GoalLink><p>{compact ? tags.join(' · ') : description}</p></li>
  ))}</ul>;
}

function Reach({ all = false }: { all?: boolean }) {
  return <div className="v015-links">
    <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé PDF ↗</GoalLink>
    {(all ? profile.contactLinks : profile.contactLinks.slice(0, 3)).map(({ label, href }) => (
      <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label}</GoalLink>
    ))}
  </div>;
}

function Workspace({ index, select }: { index: number; select: (index: number) => void }) {
  switch (index) {
    case 0: return <>
      <Tile path="~/portfolio/whoami" title="About me">
        <div className="v015-identity"><img src={profile.photos.avatar} alt="" width="64" height="64" /><div><h1>{profile.name}</h1><p>{profile.subtitle}</p></div></div>
        <p>{profile.about}</p>
        <p className="v015-prompt"><span aria-hidden="true">❯ </span>{profile.facts.birthplace} → {profile.facts.hometown}</p>
      </Tile>
      <Tile path="~/portfolio/work" title="Featured projects"><Projects items={recentProjects.slice(0, 2)} compact /><button className="v015-text-button" type="button" onClick={() => select(1)}>All projects →</button></Tile>
      <Tile path="~/portfolio/reach" title="Contact & résumé"><Reach /></Tile>
      <Tile path="~/portfolio/now" title="Now"><p>{profile.nowUpdate.items[0].text}</p><small>{profile.nowUpdate.lastUpdated}</small></Tile>
    </>;
    case 1: return <>
      <Tile path="~/projects/recent" title="Recent projects"><Projects items={recentProjects} /></Tile>
      <Tile path="~/projects/archive" title="Project archive"><Projects items={earlierProjects} /></Tile>
    </>;
    case 2: return experience.map(({ company, title, dates, location, highlights }, order) => (
      <Tile key={company} path={`~/experience/${order + 1}`} title={company}><h3>{title}</h3><p className="v015-prompt">{dates} · {location}</p><ul className="v015-points">{highlights.map((point) => <li key={point}>{point}</li>)}</ul></Tile>
    ));
    case 3: return <>
      <Tile path="~/mit/degrees" title="Education"><ul className="v015-list">{education.map(({ degree, school, dates }) => <li key={degree}><h3>{degree}</h3><p>{school} · {dates}</p></li>)}</ul></Tile>
      <Tile path="~/stack/skills" title="Skills"><ul className="v015-list">{skills.map(({ group, tags }) => <li key={group}><h3>{group}</h3><p>{tags.join(' · ')}</p></li>)}</ul></Tile>
      <Tile path="~/mit/coursework" title="Coursework"><ul className="v015-points">{coursework.map((course) => <li key={course}>{course}</li>)}</ul></Tile>
      <Tile path="~/mit/activities" title="Activities"><ul className="v015-list">{activities.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ul></Tile>
    </>;
    case 4: return <>
      <Tile path="~/outreach/contact" title="Contact & résumé"><p>{profile.nowUpdate.contactPrompt}</p><Reach all /></Tile>
      <Tile path="~/outreach/now" title="Now"><p>{profile.nowUpdate.intro}</p><ul className="v015-points">{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul></Tile>
      <Tile path="~/outreach/places" title="Places"><p>{profile.facts.countriesTraveled} countries · {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories</p><ul className="v015-points">{lifeHappenings.map(({ chapter }) => <li key={chapter}>{chapter}</li>)}</ul></Tile>
    </>;
  }
}

export default function HyprlandWorkspace() {
  const [workspace, setWorkspace] = useState(0);
  const [layout, setLayout] = useState(0);
  const [time, setTime] = useState(() => new Date());
  const root = useRef<HTMLElement>(null);
  const { hardwareConcurrency, deviceMemory } = navigator as Navigator & { deviceMemory?: number };

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function shortcuts(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat || event.nativeEvent.isComposing) return;
    const target = event.target;
    if (!(target instanceof HTMLElement) || !root.current?.contains(target) || target.isContentEditable || target.closest('input, textarea, select, [role="textbox"]')) return;
    if (/^[1-5]$/.test(event.key)) {
      event.preventDefault();
      const next = Number(event.key) - 1;
      if (next !== workspace && target.closest('.v015-grid')) root.current.focus({ preventScroll: true });
      setWorkspace(next);
    }
    if (event.key === 'Tab' && target.matches('.v015-grid')) setLayout((previous) => (previous + 1) % layouts.length);
  }

  return <main className="v015-root" ref={root} tabIndex={-1} onKeyDown={shortcuts}>
    <header className="v015-waybar">
      <span className="v015-brand"><span aria-hidden="true">◈</span> HYPR / AF</span>
      <nav aria-label="Workspaces">{workspaces.map((name, index) => (
        <button key={name} type="button" aria-pressed={workspace === index} aria-keyshortcuts={String(index + 1)} onClick={() => setWorkspace(index)}><span>{index + 1}</span> {name}</button>
      ))}</nav>
      <div className="v015-metrics">
        <span title="Logical processors reported by your browser">CPU · {hardwareConcurrency || '—'}T</span>
        <span title="Approximate system memory reported by your browser">RAM · {deviceMemory ? `${deviceMemory} GB` : '—'}</span>
        <span>{profile.facts.location}</span>
        <time>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</time>
      </div>
    </header>
    <div className="v015-desktop">
      <div className="v015-controls">
        <div><p>ACTIVE WORKSPACE / 0{workspace + 1}</p><strong>{workspaces[workspace]}</strong></div>
        <button type="button" className="v015-layout" onClick={() => setLayout((previous) => (previous + 1) % layouts.length)}><span aria-hidden="true">▥</span> Layout: {layouts[layout]}</button>
      </div>
      <div className="v015-grid" role="region" aria-label={`${workspaces[workspace]} tiles`} tabIndex={0} data-layout={layouts[layout]} key={workspace}><Workspace index={workspace} select={setWorkspace} /></div>
      <footer className="v015-hints"><span><kbd>1</kbd>–<kbd>5</kbd> Workspaces when desktop has focus</span><span><kbd>Tab</kbd> Cycle layout from the tile area, or use the layout button</span></footer>
    </div>
  </main>;
}
