import { useEffect, useRef, useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, coursework, earlierProjects, education, experience, lifeHappenings, profile, recentProjects, skills, type Project } from '../data/profile';
import './v017.css';

const variantId = 17;
const pages = {
  home: { title: 'Home / Overview', icon: '⌂', description: 'The starting point for this workspace.' },
  projects: { title: 'Projects', icon: '▦', description: 'Recent releases and the project archive.' },
  experience: { title: 'Experience', icon: '▣', description: 'Work history and what I built along the way.' },
  education: { title: 'Education & Coursework', icon: '▤', description: 'Degrees, classes, and activities at MIT.' },
  skills: { title: 'Skills & Tools', icon: '⌘', description: 'Languages, tools, and technical interests.' },
  life: { title: 'Life & Travel', icon: '◎', description: 'Places, moves, and personal milestones.' },
  now: { title: 'Now', icon: '◷', description: 'What I’m working on, trying, and reading.' },
  contact: { title: 'Contact & Résumé', icon: '✉', description: 'Ways to reach me, plus a résumé PDF.' },
} as const;
type PageId = keyof typeof pages;
type Navigate = (id: PageId) => void;
type Branch = { id: PageId; children?: readonly Branch[] };
const tree: readonly Branch[] = [
  { id: 'home', children: [
    { id: 'projects' }, { id: 'experience' }, { id: 'education', children: [{ id: 'skills' }] },
    { id: 'life', children: [{ id: 'now' }] }, { id: 'contact' },
  ] },
];
const ancestors: Partial<Record<PageId, PageId>> = { skills: 'education', now: 'life' };
const external = { target: '_blank', rel: 'noopener noreferrer' };

function LinkBlocks({ ids, open }: { ids: readonly PageId[]; open: Navigate }) {
  return <ul className="v017-blocks">{ids.map((id) => {
    const { title, icon, description } = pages[id];
    return <li key={id}><button type="button" onClick={() => open(id)}><span aria-hidden="true">{icon}</span><span><strong>{title}</strong><small>{description}</small></span><span aria-hidden="true">↗</span></button></li>;
  })}</ul>;
}

function Toggle({ title, children }: { title: string; children: ReactNode }) {
  return <details className="v017-toggle"><summary>{title}</summary><div>{children}</div></details>;
}

function Reach({ all = false }: { all?: boolean }) {
  return <div className="v017-reach">
    <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé PDF ↗</GoalLink>
    {(all ? profile.contactLinks : profile.contactLinks.slice(0, 2)).map(({ label, href }) => (
      <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label}</GoalLink>
    ))}
  </div>;
}

function Database({ items }: { items: readonly Project[] }) {
  return <ul className="v017-database">{items.map(({ title, href, description, tags }) => (
    <li key={title}><GoalLink variantId={variantId} goal="project" label={title} href={href} {...external}><span aria-hidden="true">▤</span> {title} ↗</GoalLink><p>{description}</p><div>{tags.slice(0, 3).map((tag) => <small key={tag}>{tag}</small>)}</div></li>
  ))}</ul>;
}

function Article({ current, open }: { current: PageId; open: Navigate }) {
  switch (current) {
    case 'home': return <>
      <div className="v017-callout"><span aria-hidden="true">✦</span><div><strong>{profile.subtitle}</strong><Reach /></div></div>
      <h2>Featured projects</h2><Database items={recentProjects.slice(0, 2)} />
      <Toggle title="A little more about me"><p>{profile.about}</p></Toggle>
      <h2>Pages in this workspace</h2><LinkBlocks ids={['projects', 'experience', 'education', 'life', 'contact']} open={open} />
    </>;
    case 'projects': return <><h2>Recently shipped</h2><Database items={recentProjects} /><Toggle title={`Earlier projects (${earlierProjects.length})`}><Database items={earlierProjects} /></Toggle></>;
    case 'experience': return <>{experience.map(({ company, title, dates, location, highlights }) => <Toggle key={company} title={`${company} — ${title}`}><p>{dates} · {location}</p><ul className="v017-bullets">{highlights.map((point) => <li key={point}>{point}</li>)}</ul></Toggle>)}</>;
    case 'education': return <><h2>Education</h2>{education.map(({ degree, school, dates }) => <div className="v017-entry" key={degree}><h3>{degree}</h3><p>{school} · {dates}</p></div>)}<Toggle title="Selected coursework"><ul className="v017-bullets">{coursework.map((course) => <li key={course}>{course}</li>)}</ul></Toggle><Toggle title="Activities"><ul className="v017-bullets">{activities.map(({ title, description }) => <li key={title}><strong>{title}:</strong> {description}</li>)}</ul></Toggle><LinkBlocks ids={['skills']} open={open} /></>;
    case 'skills': return <>{skills.map(({ group, tags }) => <Toggle key={group} title={group}><ul className="v017-bullets">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></Toggle>)}</>;
    case 'life': return <><div className="v017-callout"><span aria-hidden="true">◎</span><p><strong>{profile.facts.countriesTraveled}</strong> countries and <strong>{profile.facts.usStatesAndTerritoriesVisited}</strong> U.S. states and territories visited</p></div>{lifeHappenings.map(({ chapter, events }) => <Toggle key={chapter} title={chapter}><ul className="v017-bullets">{events.map((event) => <li key={event}>{event}</li>)}</ul></Toggle>)}<LinkBlocks ids={['now']} open={open} /></>;
    case 'now': return <><div className="v017-callout"><span aria-hidden="true">◷</span><p><strong>{profile.nowUpdate.lastUpdated}</strong><br />{profile.nowUpdate.intro}</p></div><ul className="v017-bullets">{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul></>;
    case 'contact': return <div className="v017-callout"><span aria-hidden="true">✉</span><div><p>{profile.nowUpdate.contactPrompt}</p><Reach all /></div></div>;
  }
}

function PageTree({ nodes, current, expanded, toggle, open }: { nodes: readonly Branch[]; current: PageId; expanded: readonly PageId[]; toggle: Navigate; open: Navigate }) {
  return <ul>{nodes.map(({ id, children }) => {
    const shown = expanded.includes(id);
    const { title, icon } = pages[id];
    return <li key={id}>
      <div className="v017-tree-row">
        {children ? <button type="button" className="v017-disclosure" aria-expanded={shown} aria-label={`${shown ? 'Collapse' : 'Expand'} ${title}`} onClick={() => toggle(id)}>{shown ? '▾' : '▸'}</button> : <span aria-hidden="true" className="v017-disclosure" />}
        <button type="button" className="v017-tree-link" aria-current={id === current ? 'page' : undefined} onClick={() => open(id)}><span aria-hidden="true">{icon}</span>{title}</button>
      </div>
      {children && shown && <PageTree nodes={children} current={current} expanded={expanded} toggle={toggle} open={open} />}
    </li>;
  })}</ul>;
}

export default function NotionWorkspace() {
  const [current, setCurrent] = useState<PageId>('home');
  const [sidebar, setSidebar] = useState(() => !window.matchMedia('(max-width: 45rem)').matches);
  const [expanded, setExpanded] = useState<PageId[]>(['home', 'education', 'life']);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousPage = useRef(current);
  const parent = ancestors[current];
  const page = pages[current];

  useEffect(() => {
    if (previousPage.current === current) return;
    previousPage.current = current;
    heading.current?.focus();
  }, [current]);

  function open(id: PageId) {
    setCurrent(id);
    const ancestor = ancestors[id];
    setExpanded((previous) => [...new Set([...previous, 'home' as const, ...(ancestor ? [ancestor] : [])])]);
  }

  function toggle(id: PageId) {
    setExpanded((previous) => previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]);
  }

  return <main className="v017-root">
    <header className="v017-topbar">
      <button type="button" aria-expanded={sidebar} aria-controls={sidebar ? 'v017-sidebar' : undefined} onClick={() => setSidebar(!sidebar)} aria-label={sidebar ? 'Hide page tree' : 'Show page tree'} title={sidebar ? 'Hide page tree' : 'Show page tree'}>☰</button>
      <nav aria-label="Breadcrumb">
        <button type="button" onClick={() => open('home')}>{profile.name}</button>
        {parent && <><span aria-hidden="true">/</span><button type="button" onClick={() => open(parent)}>{pages[parent].title}</button></>}
        <span aria-hidden="true">/</span><span aria-current="page">{page.title}</span>
      </nav>
    </header>
    {sidebar && <aside className="v017-sidebar" id="v017-sidebar">
      <div className="v017-team"><span>AF</span><div><strong>{profile.name}</strong><small>Personal workspace</small></div></div>
      <p className="v017-tree-caption">PAGES</p>
      <nav aria-label="Wiki page tree"><PageTree nodes={tree} current={current} expanded={expanded} toggle={toggle} open={open} /></nav>
      <p className="v017-sidebar-foot">Personal knowledge base</p>
    </aside>}
    <article className="v017-article">
        <div className="v017-cover" aria-hidden="true"><svg viewBox="0 0 400 133" preserveAspectRatio="xMidYMid slice"><path d="M-25 112C61 20 149 14 232 65S377 150 430 31M-25 126C66 34 151 29 228 78s157 89 203-35M-24 140C74 48 153 44 224 90s157 91 208-35M-25 154C77 59 164 59 225 103s158 91 207-35" /><circle cx="318" cy="41" r="12" /><path d="M79 28v18m-9-9h18m83 29v12m-6-6h12m178 38v16m-8-8h16" /></svg></div>
        <div className="v017-document" key={current}>
          <span className="v017-page-icon" aria-hidden="true">{page.icon}</span>
          <p className="v017-document-kicker">PERSONAL KNOWLEDGE BASE</p>
          <h1 ref={heading} tabIndex={-1}>{current === 'home' ? profile.name : page.title}</h1>
          <p className="v017-description">{page.description}</p>
          <Article current={current} open={open} />
        </div>
    </article>
  </main>;
}
