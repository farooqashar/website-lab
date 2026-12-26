import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, experience, lifeHappenings, profile, recentProjects, type ProfileLink, type Project } from '../data/profile';
import './v013.css';

const variantId = 13;
const programs = [
  { id: 'about', name: 'About Me', icon: 'computer' },
  { id: 'projects', name: 'Projects Explorer', icon: 'folder' },
  { id: 'contact', name: 'Contact Book', icon: 'book' },
  { id: 'resume', name: 'Résumé', icon: 'file' },
  { id: 'experience', name: 'Experience', icon: 'case' },
  { id: 'life', name: 'Life / Travel', icon: 'globe' },
] as const;
type ProgramId = typeof programs[number]['id'];
type IconName = typeof programs[number]['icon'] | 'start';

function Icon({ name }: { name: IconName }) {
  const illustrations = {
    computer: <><path fill="#c3c3c3" d="M2 2h20v15H2zM8 17h8v3h5v2H3v-2h5z" /><path fill="#195892" d="M5 5h14v9H5z" /><path stroke="#73d8ff" d="M6 12l3-4 3 2 4-4" /></>,
    folder: <><path fill="#c9962b" d="M2 5h8l2 3h10v12H2z" /><path fill="#ffdc76" d="M5 10h18l-3 10H2z" /></>,
    book: <><path fill="#e58991" d="M5 3h15v19H5z" /><path fill="#fff1ba" d="M8 5h10v13H8z" /><path fill="none" d="M3 7h4m-4 5h4m-4 5h4m4-8h4m-4 3h4" /></>,
    file: <><path fill="#fff" d="M5 2h10l4 4v16H5z" /><path fill="none" d="M15 2v5h4m-11 3h8m-8 3h8m-8 3h6" /></>,
    case: <><path fill="#c1935a" d="M2 8h20v13H2zM8 8V4h8v4m-14 5h20" /><path fill="#ffdb60" d="M10 11h4v4h-4z" /></>,
    globe: <><circle fill="#50a8db" cx="12" cy="12" r="9" /><path fill="#8cc777" d="M5 6l5 2 1 4-4 1-3-3m12-5-2 4 3 4 3-1m-8 8-2-4 4-3 2 3-2 4" /></>,
    start: <g stroke="none"><path fill="#eb4532" d="M3 4l7-2v8l-7 1z" /><path fill="#60a228" d="M12 2l9 2v8l-9-2z" /><path fill="#2193d0" d="M3 13l7-1v8l-7 2z" /><path fill="#e9b22f" d="M12 12l9 2v8l-9-2z" /></g>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" shapeRendering="crispEdges" stroke="#1e2534" strokeLinejoin="round">{illustrations[name]}</svg>;
}

function ContactLink({ entry }: { entry: ProfileLink }) {
  const { label, href } = entry;
  return <GoalLink variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</GoalLink>;
}

function ResumeLink() {
  return <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Open résumé PDF ↗</GoalLink>;
}

function ProjectRows({ projects }: { projects: readonly Project[] }) {
  return <ul className="v013-files">{projects.map(({ title, description, href }) => (
    <li key={title}><Icon name="file" /><div><GoalLink variantId={variantId} goal="project" label={title} href={href} target="_blank" rel="noopener noreferrer">{title} ↗</GoalLink><p>{description}</p></div></li>
  ))}</ul>;
}

function Program({ id, launch }: { id: ProgramId; launch: (id: ProgramId) => void }) {
  switch (id) {
    case 'about': return <div className="v013-welcome">
      <div className="v013-boot"><img src={profile.photos.avatar} alt="" width="64" height="64" /><div><p>USER PROFILE / C:\ASHAR</p><h1>{profile.name}</h1><p>{profile.subtitle}</p></div></div>
      <div className="v013-actions"><ResumeLink />{profile.contactLinks.slice(0, 2).map((entry) => <ContactLink key={entry.label} entry={entry} />)}</div>
      <div className="v013-directory">
        <section><h2>About Me</h2><p>{profile.about}</p></section>
        <section><h2>Projects Explorer</h2><ProjectRows projects={recentProjects.slice(0, 2)} /><button type="button" className="v013-bevel" onClick={() => launch('projects')}>Explore files ▸</button></section>
      </div>
    </div>;
    case 'projects': return <><p className="v013-address">Address: C:\ASHAR\PROJECTS</p><h2>Recent projects</h2><ProjectRows projects={recentProjects} /><details><summary>Earlier projects ({earlierProjects.length})</summary><ProjectRows projects={earlierProjects} /></details></>;
    case 'contact': return <><h2>{profile.name} — Contact Book</h2><p>{profile.nowUpdate.contactPrompt}</p><ul className="v013-contacts">{profile.contactLinks.map((entry) => <li key={entry.label}><Icon name="book" /><ContactLink entry={entry} /></li>)}</ul></>;
    case 'resume': return <><h2>{profile.name} — Résumé</h2><p>{profile.headline}</p><ResumeLink /></>;
    case 'experience': return <><h2>Work history</h2>{experience.map(({ company, title, dates, highlights }) => <section key={company}><h3>{company} — {title}</h3><p>{dates}</p><ul className="v013-bullets">{highlights.map((point) => <li key={point}>{point}</li>)}</ul></section>)}</>;
    case 'life': return <><h2>Life / Travel</h2><p>{profile.facts.countriesTraveled} countries · {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories</p>{lifeHappenings.map(({ chapter, events }) => <details key={chapter}><summary>{chapter}</summary><ul className="v013-bullets">{events.map((event) => <li key={event}>{event}</li>)}</ul></details>)}</>;
  }
}

export default function WindowsDesktop() {
  const [windows, setWindows] = useState<ProgramId[]>(['about']);
  const [minimized, setMinimized] = useState<ProgramId[]>([]);
  const [start, setStart] = useState(false);
  const startButton = useRef<HTMLButtonElement>(null);
  const [time, setTime] = useState(() => new Date());
  const active = windows.filter((id) => !minimized.includes(id)).at(-1);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function launch(id: ProgramId) {
    setWindows((previous) => [...previous.filter((item) => item !== id), id]);
    setMinimized((previous) => previous.filter((item) => item !== id));
    setStart(false);
  }

  function minimize(id: ProgramId) {
    setMinimized((previous) => [...previous, id]);
  }

  function close(id: ProgramId) {
    setWindows((previous) => previous.filter((item) => item !== id));
    setMinimized((previous) => previous.filter((item) => item !== id));
  }

  return <main className="v013-root" onKeyDown={(event) => {
    if (event.key !== 'Escape' || !start) return;
    setStart(false);
    startButton.current?.focus();
  }}>
    <div className="v013-desktop">
      <div className="v013-platform" aria-hidden="true"><Icon name="start" /><span>PERSONAL DESKTOP <b>95</b></span></div>
      <nav className="v013-shortcuts" aria-label="Desktop shortcuts">{programs.map(({ id, name, icon }) => (
        <button type="button" key={id} onClick={() => launch(id)} aria-pressed={active === id}><Icon name={icon} /><span>{name}</span></button>
      ))}</nav>
      <div className="v013-stack">
        {active === undefined && <p className="v013-empty">Select Start or a desktop shortcut to open a program.</p>}
        {windows.map((id) => {
          const program = programs.find((item) => item.id === id)!;
          return <section className="v013-window v013-bevel" key={id} hidden={active !== id} aria-label={program.name}>
            <header className="v013-titlebar">
              <Icon name={program.icon} /><strong>{program.name}</strong>
              <button type="button" className="v013-bevel" aria-label={`Minimize ${program.name}`} onClick={() => minimize(id)}>_</button>
              <button type="button" className="v013-bevel" aria-label={`Close ${program.name}`} onClick={() => close(id)}>×</button>
            </header>
            <div className="v013-window-body" role="region" aria-label={`${program.name} contents`} tabIndex={0}><Program id={id} launch={launch} /></div>
            <div className="v013-status"><span>Ready</span><span>Personal portfolio</span></div>
          </section>;
        })}
      </div>
    </div>
    <footer className="v013-taskbar">
      <div className="v013-start">
        <button className="v013-bevel v013-start-button" ref={startButton} type="button" onClick={() => setStart(!start)} aria-expanded={start} aria-controls={start ? 'v013-start-menu' : undefined}><Icon name="start" />Start</button>
        {start && <nav className="v013-start-menu v013-bevel" id="v013-start-menu" aria-label="Start menu">
          <p className="v013-brand">Windows<b>95</b></p>
          <div>{programs.map(({ id, name, icon }) => <button type="button" key={id} onClick={() => launch(id)}><Icon name={icon} />{name}</button>)}</div>
        </nav>}
      </div>
      <nav className="v013-tasks" aria-label="Open programs">{programs.filter(({ id }) => windows.includes(id)).map(({ id, name, icon }) => (
        <button type="button" className="v013-bevel" key={id} aria-pressed={active === id} onClick={() => active === id ? minimize(id) : launch(id)} title={name}><Icon name={icon} /><span>{name}</span></button>
      ))}</nav>
      <time className="v013-tray">{time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</time>
    </footer>
  </main>;
}
