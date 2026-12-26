import { useEffect, useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { coursework, earlierProjects, education, experience, profile, recentProjects, skills, type Project } from '../data/profile';
import './v016.css';

const variantId = 16;
const files = [
  { id: 'readme', name: 'README.md', symbol: 'ⓘ' },
  { id: 'projects', name: 'projects.ts', symbol: 'TS' },
  { id: 'experience', name: 'experience.json', symbol: '{}' },
  { id: 'skills', name: 'skills.yml', symbol: '!' },
  { id: 'education', name: 'education.md', symbol: 'M↓' },
  { id: 'contact', name: 'contact.ts', symbol: 'TS' },
  { id: 'now', name: 'now.md', symbol: 'M↓' },
  { id: 'archive', name: 'archive.json', symbol: '{}' },
] as const;

type File = typeof files[number];
type FileId = File['id'];
type Panel = 'Explorer' | 'Search' | 'Source Control';
type SearchResult = { file: FileId; row: number; title: string; detail: string };
const panelIcons = { Explorer: 'M4 2h10l4 4v10H4zM14 2v5h4M2 7v12h12', Search: 'M15 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1 5 6 6', 'Source Control': 'M6 6v8m8-8c0 4-2 5-8 5m2-7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm8 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z' };
const searchIndex: readonly SearchResult[] = [
  ...recentProjects.map(({ title, description, tags }, row) => ({ file: 'projects' as const, row, title, detail: `${description} ${tags.join(' ')}` })),
  ...earlierProjects.map(({ title, description, tags }, row) => ({ file: 'archive' as const, row, title, detail: `${description} ${tags.join(' ')}` })),
  ...experience.map(({ title, company, highlights }, row) => ({ file: 'experience' as const, row, title: `${company} — ${title}`, detail: highlights.join(' ') })),
  ...skills.map(({ group, tags }, row) => ({ file: 'skills' as const, row, title: group, detail: tags.join(', ') })),
];
const external = { target: '_blank', rel: 'noopener noreferrer' };

function Mark({ children }: { children: ReactNode }) {
  return <span className="v016-keyword">{children}</span>;
}

function Row({ children, row, className = '' }: { children: ReactNode; row?: number; className?: string }) {
  return <div className={`v016-line ${className}`} data-row={row} tabIndex={row === undefined ? undefined : -1}>{children}</div>;
}

function Links({ all = false }: { all?: boolean }) {
  return <div className="v016-links">
    <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé PDF ↗</GoalLink>
    {(all ? profile.contactLinks : profile.contactLinks.slice(0, 3)).map(({ label, href }) => (
      <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label}</GoalLink>
    ))}
  </div>;
}

function ProjectLink({ project }: { project: Project }) {
  return <GoalLink variantId={variantId} goal="project" label={project.title} href={project.href} {...external}>{project.title} ↗</GoalLink>;
}

function ProjectFile({ items, archive = false }: { items: readonly Project[]; archive?: boolean }) {
  return <>
    <Row className="v016-comment">{archive ? '// Earlier projects' : '// Recent releases'}</Row>
    <Row>{archive ? '[' : <><Mark>export const</Mark> <span className="v016-field">projects</span> = [</>}</Row>
    {items.map((project, row) => <Row key={project.title} row={row}><Mark>{'{ title:'}</Mark> <ProjectLink project={project} />, <Mark>description:</Mark> <span className="v016-string">"{project.description}"</span>, <Mark>tags:</Mark> <span className="v016-string">[{project.tags.join(', ')}]</span> {'},'}</Row>)}
    <Row>{archive ? ']' : '];'}</Row>
  </>;
}

function Editor({ file, open }: { file: FileId; open: (id: FileId) => void }) {
  switch (file) {
    case 'readme': return <>
      <Row className="v016-comment">{'<!-- ashar-portfolio / public profile -->'}</Row>
      <Row><h1><Mark>#</Mark> {profile.name}</h1><p className="v016-comment">{profile.subtitle}</p></Row>
      <Row><Mark>##</Mark> <h2>Links</h2><Links /></Row>
      <Row><Mark>##</Mark> <h2>Featured projects</h2><ul className="v016-readme-projects">{recentProjects.slice(0, 2).map((project) => <li key={project.title}>– <ProjectLink project={project} /> <span className="v016-comment">// {project.tags.slice(0, 2).join(' · ')}</span></li>)}</ul><button type="button" className="v016-inline" onClick={() => open('projects')}>Open projects.ts →</button></Row>
      <Row><Mark>##</Mark> <h2>About</h2><p>{profile.about}</p></Row>
    </>;
    case 'projects': return <ProjectFile items={recentProjects} />;
    case 'archive': return <ProjectFile items={earlierProjects} archive />;
    case 'experience': return <>
      <Row>{'['}</Row>
      {experience.map(({ company, title, dates, highlights }, row) => <Row key={company} row={row}><Mark>{'{ "company":'}</Mark> <span className="v016-string">"{company}"</span>, <Mark>"role":</Mark> <span className="v016-string">"{title}"</span>,<p><Mark>"dates":</Mark> <span className="v016-string">"{dates}"</span>,</p><details><summary><Mark>"highlights":</Mark> [{highlights.length}]</summary><ul>{highlights.map((point) => <li className="v016-string" key={point}>"{point}"</li>)}</ul></details>{'},'}</Row>)}
      <Row>{']'}</Row>
    </>;
    case 'skills': return <>
      <Row className="v016-comment"># Technologies and disciplines</Row>
      {skills.map(({ group, tags }, row) => <Row key={group} row={row}><Mark>{group}:</Mark><ul>{tags.map((tag) => <li key={tag}>– <span className="v016-string">{tag}</span></li>)}</ul></Row>)}
    </>;
    case 'education': return <>
      <Row><Mark>#</Mark> <h2>Education</h2></Row>
      {education.map(({ degree, school, dates }) => <Row key={degree}><Mark>##</Mark> <h3>{degree}</h3><p className="v016-comment">{school} · {dates}</p></Row>)}
      <Row><Mark>##</Mark> <h3>Selected coursework</h3><ul>{coursework.map((course) => <li key={course}>– {course}</li>)}</ul></Row>
    </>;
    case 'contact': return <>
      <Row className="v016-comment">// Public contact endpoints</Row><Row><Mark>export const</Mark> contact = {'{'}</Row><Row><Links all /></Row><Row>{'};'}</Row>
    </>;
    case 'now': return <>
      <Row><Mark>#</Mark> <h2>Now</h2> <span className="v016-comment">· {profile.nowUpdate.lastUpdated}</span></Row>
      {profile.nowUpdate.items.map(({ text }) => <Row key={text}><Mark>-</Mark> {text}</Row>)}
    </>;
  }
}

export default function CodeWorkspace() {
  const [panel, setPanel] = useState<Panel | null>('Explorer');
  const [treeOpen, setTreeOpen] = useState(true);
  const [tabs, setTabs] = useState<FileId[]>(['readme']);
  const [active, setActive] = useState<FileId | null>('readme');
  const [query, setQuery] = useState('');
  const [match, setMatch] = useState<SearchResult | null>(null);
  const normalized = query.trim().toLowerCase();
  const results = normalized ? searchIndex.filter(({ title, detail }) => `${title} ${detail}`.toLowerCase().includes(normalized)) : [];
  const file = files.find(({ id }) => id === active);

  useEffect(() => {
    if (!match) return;
    const row = document.querySelector(`.v016-root .v016-line[data-row="${match.row}"]`);
    if (row instanceof HTMLElement) {
      const highlights = match.file === 'experience' ? row.querySelector('details') : null;
      if (highlights) highlights.open = true;
      row.scrollIntoView({ block: 'nearest' });
      row.focus({ preventScroll: true });
    }
  }, [match]);

  function open(id: FileId, result: SearchResult | null = null) {
    setTabs((previous) => previous.includes(id) ? previous : [...previous, id]);
    setActive(id);
    setMatch(result ? { ...result } : null);
  }

  function close(id: FileId) {
    setTabs(tabs.filter((item) => item !== id));
    if (id === active) {
      const index = tabs.indexOf(id);
      setActive(tabs[index - 1] ?? tabs[index + 1] ?? null);
      setMatch(null);
    }
  }

  return <main className="v016-root">
    <header className="v016-title"><span aria-hidden="true">❮</span><strong>ashar-portfolio</strong><span>Visual Studio Code</span></header>
    <div className="v016-workbench">
      <nav className="v016-activity" aria-label="Activity bar">{(Object.keys(panelIcons) as Panel[]).map((label) => (
        <button type="button" key={label} aria-label={label} title={label} aria-pressed={panel === label} onClick={() => setPanel(panel === label ? null : label)}><svg viewBox="0 0 22 22" aria-hidden="true"><path d={panelIcons[label]} /></svg></button>
      ))}</nav>
      {panel && <aside className="v016-sidebar" aria-label={panel}>
        <p className="v016-sidebar-title">{panel}</p>
        {panel === 'Explorer' && <>
          <button className="v016-folder" type="button" aria-expanded={treeOpen} onClick={() => setTreeOpen(!treeOpen)}>{treeOpen ? '⌄' : '›'} ASHAR-PORTFOLIO</button>
          {treeOpen && <nav className="v016-files" aria-label="Repository files">{files.map((item) => <button type="button" key={item.id} aria-pressed={active === item.id} onClick={() => open(item.id)}><span aria-hidden="true" data-file={item.id}>{item.symbol}</span>{item.name}</button>)}</nav>}
        </>}
        {panel === 'Search' && <div className="v016-panel-body">
          <label htmlFor="v016-query">Search projects, experience, and skills</label>
          <input type="search" id="v016-query" placeholder="Search repository" value={query} onChange={(event) => setQuery(event.target.value)} />
          <p className="v016-comment" role="status">{normalized ? results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'No matching results.' : 'Enter a search term.'}</p>
          {results.length > 0 && <ul>{results.map((result) => <li key={`${result.file}-${result.row}`}><button type="button" className="v016-result" onClick={() => open(result.file, result)}><strong>{result.title}</strong><small>{files.find(({ id }) => id === result.file)?.name}</small></button></li>)}</ul>}
        </div>}
        {panel === 'Source Control' && <div className="v016-panel-body"><p><strong>⑂ main</strong></p><p className="v016-comment">Read-only portfolio snapshot.</p><button className="v016-inline" type="button" onClick={() => open('readme')}>Open README.md →</button></div>}
      </aside>}
      <div className="v016-editor">
        <nav className="v016-tabs" aria-label="Open editor tabs">{tabs.map((id) => {
          const tab = files.find((item) => item.id === id)!;
          return <div className="v016-tab" key={id} data-active={active === id}><button type="button" aria-pressed={active === id} onClick={() => open(id)}><span aria-hidden="true" data-file={id}>{tab.symbol}</span>{tab.name}</button><button type="button" aria-label={`Close ${tab.name}`} onClick={() => close(id)}>×</button></div>;
        })}</nav>
        {file ? <><div className="v016-breadcrumb">ashar-portfolio <span aria-hidden="true">›</span> {file.name}</div>
          <div className="v016-code" role="region" aria-label={`${file.name} editor`} key={file.id} tabIndex={0}><Editor file={file.id} open={open} /></div>
        </> : <p className="v016-empty">No editors are open. Select a file in Explorer or search the repository.</p>}
      </div>
    </div>
    <footer className="v016-status"><span>⑂ main</span><span className="v016-status-mode">TypeScript React</span><span>UTF-8</span><span>MIT EECS</span></footer>
  </main>;
}
