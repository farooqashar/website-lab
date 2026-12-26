import { useEffect, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, coursework, earlierProjects, education, experience, lifeHappenings, profile, recentProjects, skills } from '../data/profile';
import './v014.css';

const variantId = 14;
const apps = [
  { id: 'overview', title: 'Overview', subtitle: 'Personal profile', icon: 'M4 20v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' },
  { id: 'projects', title: 'Projects', subtitle: 'Project library', icon: 'M3 7V5h7l2 2h9v13H3zM3 10h18' },
  { id: 'career', title: 'Career', subtitle: 'Work history', icon: 'M3 8h18v12H3zM8 8V4h8v4M3 13h18m-11 0v2h4v-2' },
  { id: 'learning', title: 'Education & Skills', subtitle: 'Degrees and tools', icon: 'm2 9 10-5 10 5-10 5zM6 11v6l6 3 6-3v-6m4-2v8' },
  { id: 'travel', title: 'Travel & Life', subtitle: 'Places and milestones', icon: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10-10a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z' },
  { id: 'contact', title: 'Contact & Résumé', subtitle: 'Find me online', icon: 'M3 5h18v14H3zM3 6l9 7 9-7' },
] as const;

type App = typeof apps[number];
type AppId = App['id'];
const external = { target: '_blank', rel: 'noopener noreferrer' };
const library = [...recentProjects, ...earlierProjects];

function Icon({ app }: { app: App }) {
  return <span className={`v014-icon v014-icon-${app.id}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={app.icon} /></svg></span>;
}

function Connect({ all = false }: { all?: boolean }) {
  return <div className="v014-links">
    <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé PDF ↗</GoalLink>
    {(all ? profile.contactLinks : profile.contactLinks.slice(0, 2)).map(({ label, href }) => (
      <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label}</GoalLink>
    ))}
  </div>;
}

function Overview({ open }: { open: (id: AppId) => void }) {
  return <div className="v014-overview">
    <div className="v014-identity">
      <img src={profile.photos.avatar} alt="" width="96" height="96" />
      <div><p className="v014-caption">PERSONAL WORKSPACE</p><h1>{profile.name}</h1><p>{profile.subtitle}</p></div>
    </div>
    <Connect />
    <p className="v014-bio">{profile.about}</p>
    <div className="v014-featured"><h2>Featured projects</h2><button type="button" onClick={() => open('projects')}>Browse library <span aria-hidden="true">›</span></button></div>
    <div className="v014-project-grid">{recentProjects.slice(0, 2).map(({ title, href, glyph, color, tags }) => (
      <GoalLink className="v014-feature" key={title} variantId={variantId} goal="project" label={title} href={href} {...external}>
        <span className="v014-glyph" style={{ backgroundColor: color }} aria-hidden="true">{glyph}</span>
        <span><strong>{title}</strong><small>{tags.slice(0, 2).join(' · ')}</small></span><span aria-hidden="true">↗</span>
      </GoalLink>
    ))}</div>
  </div>;
}

function ProjectLibrary({ query, setQuery }: { query: string; setQuery: (query: string) => void }) {
  const filter = query.trim().toLowerCase();
  const matches = library.filter(({ title, description, tags }) => [title, description, ...tags].some((text) => text.toLowerCase().includes(filter)));
  return <>
    <h2>Project library</h2>
    <div className="v014-search">
      <label htmlFor="v014-project-search" className="v014-caption">FIND A PROJECT</label>
      <input id="v014-project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, topic, or tool…" />
      {query && <button type="button" onClick={() => setQuery('')}>Clear</button>}
    </div>
    <p className="v014-caption" role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? 'project' : 'projects'}` : 'No projects match your search.'}</p>
    <ul className="v014-library">{matches.map(({ title, href, description, tags }) => (
      <li key={title}><GoalLink variantId={variantId} goal="project" label={title} href={href} {...external}>{title} ↗</GoalLink><p>{description}</p><small>{tags.join(' · ')}</small></li>
    ))}</ul>
  </>;
}

function Content({ id, open, query, setQuery }: { id: AppId; open: (id: AppId) => void; query: string; setQuery: (query: string) => void }) {
  switch (id) {
    case 'overview': return <Overview open={open} />;
    case 'projects': return <ProjectLibrary query={query} setQuery={setQuery} />;
    case 'career': return <><h2>Career</h2>{experience.map(({ company, title, dates, location, highlights }) => (
      <section className="v014-record" key={company}><p className="v014-caption">{dates} · {location}</p><h3>{company} — {title}</h3><ul>{highlights.map((point) => <li key={point}>{point}</li>)}</ul></section>
    ))}</>;
    case 'learning': return <><h2>Education & Skills</h2>{education.map(({ degree, school, dates }) => <section className="v014-record" key={degree}><h3>{degree}</h3><p>{school} · {dates}</p></section>)}{skills.map(({ group, tags }) => <p className="v014-record" key={group}><strong>{group}:</strong> {tags.join(', ')}</p>)}<details className="v014-record"><summary>Coursework & activities</summary><p>{coursework.join(' · ')}</p><ul>{activities.map(({ title, description }) => <li key={title}><strong>{title}:</strong> {description}</li>)}</ul></details></>;
    case 'travel': return <><h2>Travel & Life</h2><div className="v014-counts"><p><strong>{profile.facts.countriesTraveled}</strong> countries</p><p><strong>{profile.facts.usStatesAndTerritoriesVisited}</strong> U.S. states & territories</p></div>{lifeHappenings.map(({ chapter, events }) => <details className="v014-record" key={chapter}><summary>{chapter}</summary><ul>{events.map((event) => <li key={event}>{event}</li>)}</ul></details>)}</>;
    case 'contact': return <><h2>Contact & Résumé</h2><p className="v014-record">{profile.nowUpdate.contactPrompt}</p><Connect all /></>;
  }
}

export default function GlassDesktop() {
  const [active, setActive] = useState<AppId | null>('overview');
  const [openApps, setOpenApps] = useState<AppId[]>(['overview']);
  const [minimized, setMinimized] = useState<AppId[]>([]);
  const [wide, setWide] = useState(false);
  const [query, setQuery] = useState('');
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function open(id: AppId) {
    setActive(id);
    setOpenApps((previous) => [...previous.filter((app) => app !== id), id]);
    setMinimized((previous) => previous.filter((app) => app !== id));
  }

  function minimize(id: AppId) {
    setMinimized((previous) => [...previous, id]);
    setActive(null);
  }

  function close(id: AppId) {
    const remaining = openApps.filter((app) => app !== id);
    setOpenApps(remaining);
    setActive(remaining.filter((app) => !minimized.includes(app)).at(-1) ?? null);
    if (id === 'projects') setQuery('');
  }

  const selected = apps.find(({ id }) => id === active);
  return <main className="v014-root">
    <header className="v014-menubar">
      <div><span aria-hidden="true">✦</span><strong>{selected?.title ?? 'Desktop'}</strong><button type="button" onClick={() => open('overview')}>Home</button><button type="button" onClick={() => open('projects')}>Library</button></div>
      <time>{time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</time>
    </header>
    <div className="v014-desktop">
      <div className="v014-wallpaper-label" aria-hidden="true"><span>✦</span> ASHAR / DESKTOP</div>
      {selected ? <section className="v014-window" aria-label={selected.title} data-wide={wide}>
        <header className="v014-titlebar">
          <div className="v014-lights">
            <button type="button" aria-label={`Close ${selected.title}`} title="Close" onClick={() => close(selected.id)}>×</button>
            <button type="button" aria-label={`Minimize ${selected.title}`} title="Minimize" onClick={() => minimize(selected.id)}>−</button>
            <button type="button" aria-label={wide ? 'Restore window size' : 'Expand window'} title={wide ? 'Restore' : 'Expand'} aria-pressed={wide} onClick={() => setWide(!wide)}>⤢</button>
          </div>
          <strong>{selected.title}</strong><span>ASHAR</span>
        </header>
        <div className="v014-window-layout">
          <nav className="v014-sidebar" aria-label="Workspace apps">
            <p className="v014-caption">WORKSPACE</p>
            {apps.map((app) => <button type="button" key={app.id} onClick={() => open(app.id)} aria-pressed={active === app.id}><Icon app={app} /><span><strong>{app.title}</strong><small>{app.subtitle}</small></span></button>)}
          </nav>
          <div className="v014-content" key={selected.id} role="region" aria-label={`${selected.title} contents`} tabIndex={0}><Content id={selected.id} open={open} query={query} setQuery={setQuery} /></div>
        </div>
      </section> : <p className="v014-empty">Choose an app from the dock.</p>}
    </div>
    <nav className="v014-dock" aria-label="Desktop dock">{apps.map((app) => (
      <button type="button" key={app.id} aria-label={app.title} aria-pressed={active === app.id} data-running={openApps.includes(app.id)} onClick={() => active === app.id ? minimize(app.id) : open(app.id)}>
        <span className="v014-tooltip" aria-hidden="true">{app.title}</span><Icon app={app} />
      </button>
    ))}</nav>
  </main>;
}
