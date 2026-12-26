import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, coursework, earlierProjects, education, experience, profile, recentProjects, skills, type Project } from '../data/profile';
import './v012.css';

const variantId = 12;
const apps = [
  { id: 'about', title: 'About Ashar', window: 'About & Projects', icon: 'M5 8h22v15H5z M8 11h16v9H8z M12 23v4m8-4v4M8 27h16', color: '#c9b7ef' },
  { id: 'projects', title: 'Projects', window: 'Projects', icon: 'M3 10h10l3 3h13l-2 13H3z M3 10V7h10l3 3h11v3', color: '#f1cc72' },
  { id: 'experience', title: 'Experience', window: 'Experience', icon: 'M4 12h24v14H4z M11 12V8h10v4M4 18h24m-14-1h4v3h-4z', color: '#d7aa84' },
  { id: 'education', title: 'Education & Skills', window: 'Education & Skills', icon: 'M5 7h19l3 3v16H8l-3-3z M8 7v16h19m-15-11h10m-10 4h10', color: '#adcee9' },
  { id: 'resume', title: 'Résumé', window: 'Résumé', icon: 'M8 4h12l5 5v19H8z M20 4v6h5m-13 5h9m-9 4h9m-9 4h6', color: '#eeeaf9' },
  { id: 'contact', title: 'Contact', window: 'Contact', icon: 'M4 8h24v17H4z M4 9l12 9L28 9M4 25l9-9m15 9-9-9', color: '#efadae' },
  { id: 'now', title: 'Now', window: 'Now', icon: 'M16 5a11 11 0 1 1 0 22 11 11 0 1 1 0-22z M16 8v9h6', color: '#c2d7a7' },
] as const;

type App = typeof apps[number];
type AppId = App['id'];
type Menu = 'finder' | 'file' | 'window';

const external = { target: '_blank', rel: 'noopener noreferrer' };

function Icon({ app }: { app: App }) {
  return <svg viewBox="0 0 32 32" aria-hidden="true" shapeRendering="crispEdges"><path d={app.icon} fill={app.color} stroke="#272334" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
}

function QuickLinks({ all = false }: { all?: boolean }) {
  return <div className="v012-links">
    <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé PDF ↗</GoalLink>
    {(all ? profile.contactLinks : profile.contactLinks.slice(0, 2)).map(({ label, href }) => (
      <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label}</GoalLink>
    ))}
  </div>;
}

function ProjectList({ projects }: { projects: readonly Project[] }) {
  return <ul className="v012-projects">{projects.map(({ title, href, description }) => (
    <li key={title}><GoalLink variantId={variantId} goal="project" label={title} href={href} {...external}>{title} ↗</GoalLink><p>{description}</p></li>
  ))}</ul>;
}

function Contents({ id, open }: { id: AppId; open: (id: AppId) => void }) {
  switch (id) {
    case 'about': return <>
      <div className="v012-intro">
        <img src={profile.photos.avatar} width="74" height="74" alt="" />
        <div><p className="v012-kicker">PERSONAL FOLDER / 01</p><h1>{profile.name}</h1><p>{profile.subtitle}</p></div>
      </div>
      <QuickLinks />
      <p>{profile.about}</p>
      <div className="v012-subhead"><h2>Featured projects</h2><button type="button" onClick={() => open('projects')}>Open folder ▸</button></div>
      <ProjectList projects={recentProjects.slice(0, 2)} />
    </>;
    case 'projects': return <><h2>Recent projects</h2><ProjectList projects={recentProjects} /><details><summary>Earlier projects ({earlierProjects.length})</summary><ProjectList projects={earlierProjects} /></details></>;
    case 'experience': return <><h2>Experience</h2>{experience.map(({ company, title, dates, highlights }) => <section key={company}><h3>{company} · {title}</h3><p>{dates}</p><ul className="v012-bullets">{highlights.map((point) => <li key={point}>{point}</li>)}</ul></section>)}</>;
    case 'education': return <><h2>Education</h2>{education.map(({ degree, school, dates }) => <p key={degree}><strong>{degree}</strong><br />{school} · {dates}</p>)}<h2>Skills</h2>{skills.map(({ group, tags }) => <p key={group}><strong>{group}:</strong> {tags.join(', ')}</p>)}<details><summary>Coursework & activities</summary><p>{coursework.join(' · ')}</p><ul className="v012-bullets">{activities.map(({ title, description }) => <li key={title}><strong>{title}:</strong> {description}</li>)}</ul></details></>;
    case 'resume': return <><h2>{profile.name} — Résumé</h2><p>{profile.headline}</p><div className="v012-links"><GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Open résumé PDF ↗</GoalLink></div></>;
    case 'contact': return <><h2>Contact {profile.name}</h2><p>{profile.nowUpdate.contactPrompt}</p><QuickLinks all /></>;
    case 'now': return <><p className="v012-kicker">AS OF {profile.nowUpdate.lastUpdated}</p><h2>{profile.nowUpdate.intro}</h2><ul className="v012-bullets">{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul></>;
  }
}

export default function ClassicMac() {
  const [windows, setWindows] = useState<AppId[]>(['about']);
  const [collapsed, setCollapsed] = useState<AppId[]>([]);
  const [menu, setMenu] = useState<Menu | null>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const [time, setTime] = useState(() => new Date());
  const active = windows.at(-1);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function open(id: AppId) {
    setWindows((previous) => [...previous.filter((app) => app !== id), id]);
    setCollapsed((previous) => previous.filter((app) => app !== id));
    setMenu(null);
  }

  function close(id: AppId) {
    setWindows((previous) => previous.filter((app) => app !== id));
    setCollapsed((previous) => previous.filter((app) => app !== id));
    setMenu(null);
  }

  return <main className="v012-root" onKeyDown={(event) => {
    if (event.key !== 'Escape' || !menu) return;
    setMenu(null);
    menuTrigger.current?.focus();
  }}>
    <header className="v012-menubar">
      <nav aria-label="Mac OS menu bar">
        {([{ id: 'finder', label: 'Apple menu' }, { id: 'file', label: 'File' }, { id: 'window', label: 'Window' }] as const).map(({ id, label }) => (
          <div className="v012-menu" key={id}>
            <button type="button" aria-label={label} aria-expanded={menu === id} onClick={(event) => {
              menuTrigger.current = event.currentTarget;
              setMenu(menu === id ? null : id);
            }}>
              {id === 'finder' ? <svg className="v012-apple" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 1c0 3-2 5-5 5 0-3 3-5 5-5ZM7 6c2 0 3 1 5 1 1 0 3-1 5-1 2 0 4 1 5 3-4 2-4 7 0 8-1 3-3 6-5 6-2 0-3-1-5-1s-3 1-5 1c-3 0-6-6-6-10 0-4 3-7 6-7Z" /></svg> : label}
            </button>
            {menu === id && <div className="v012-menu-list">
              {id === 'file' ? <>
                <button type="button" onClick={() => open('about')}>Open About & Projects</button>
                <button type="button" disabled={!active} onClick={() => { if (active) close(active); }}>Close Window</button>
              </> : id === 'window' && !windows.length ? <span>No windows open</span> : apps.filter((app) => id === 'finder' || windows.includes(app.id)).map((app) => (
                <button type="button" key={app.id} onClick={() => open(app.id)}>{active === app.id ? '✓ ' : ''}{app.window}</button>
              ))}
            </div>}
          </div>
        ))}
        <strong>Finder</strong>
      </nav>
      <time>{time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</time>
    </header>

    <div className="v012-desktop">
      <aside className="v012-drive"><span aria-hidden="true">▰</span> ASHAR HD <small>MAC OS 9 · PERSONAL VOLUME</small></aside>
      <nav className="v012-shortcuts" aria-label="Desktop icons">
        {apps.map((app) => <button type="button" aria-pressed={active === app.id} onClick={() => open(app.id)} key={app.id}><Icon app={app} /><span>{app.title}</span></button>)}
      </nav>
      <div className="v012-stack">
        {windows.length === 0 && <p className="v012-empty">Select a desktop icon to open a window.</p>}
        {windows.map((id, index) => {
          const app = apps.find((item) => item.id === id)!;
          const shade = collapsed.includes(id);
          return <section className="v012-window" key={id} aria-label={app.window} hidden={active !== id} data-stacked={index > 0 && windows.slice(0, index).some((item) => !collapsed.includes(item))}>
            <header className="v012-titlebar">
              <button type="button" aria-label={`Close ${app.window}`} onClick={() => close(id)} />
              <strong>{app.window}</strong>
              <button type="button" aria-label={`${shade ? 'Expand' : 'Collapse'} ${app.window}`} className="v012-shade" aria-expanded={!shade} onClick={() => setCollapsed((previous) => shade ? previous.filter((item) => item !== id) : [...previous, id])} />
            </header>
            {!shade && <><div className="v012-status"><span>ASHAR HD ▸ {app.title}</span><span>Read only</span></div><div className="v012-content" role="region" aria-label={`${app.window} contents`} tabIndex={0}><Contents id={id} open={open} /></div></>}
          </section>;
        })}
      </div>
    </div>
  </main>;
}
