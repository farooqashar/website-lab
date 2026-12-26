import { useEffect, useRef, useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, experience, profile, recentProjects, skills, type Project } from '../data/profile';
import './v018.css';

const variantId = 18;
const external = { target: '_blank', rel: 'noopener noreferrer' };
const views = ['All Projects', 'Recent', 'Archive', 'Experience', 'Skills'] as const;
type View = typeof views[number];
type Record = { id: string; name: string; category: string; description: string; tags: readonly string[]; details?: readonly string[]; project?: Project };
type Column = 'name' | 'category' | 'description';
const columns: { key: Column; label: string }[] = [{ key: 'name', label: 'Name' }, { key: 'category', label: 'Category' }, { key: 'description', label: 'Summary' }];

function projectRows(projects: readonly Project[], group: string): Record[] {
  return projects.map((project, index) => ({ id: `${group}-${index}`, name: project.title, category: project.linkLabel, description: project.description, tags: project.tags, project }));
}

const recent = projectRows(recentProjects, 'recent');
const archive = projectRows(earlierProjects, 'archive');
const records: { [K in View]: Record[] } = {
  'All Projects': [...recent, ...archive],
  Recent: recent,
  Archive: archive,
  Experience: experience.map(({ company, title, dates, location, highlights }, index) => ({ id: `job-${index}`, name: company, category: location, description: title, tags: [], details: [dates, ...highlights] })),
  Skills: skills.map(({ group, tags }, index) => ({ id: `skill-${index}`, name: group, category: 'Skill group', description: tags.join(' · '), tags })),
};
const colors = ['blue', 'green', 'pink', 'gold', 'purple'];

function Tags({ values }: { values: readonly string[] }) {
  return <div className="v018-tags">{values.map((tag) => <span key={tag} data-tone={colors[[...tag].reduce((sum, char) => sum + char.charCodeAt(0), 0) % colors.length]}>{tag}</span>)}</div>;
}

function ProjectLink({ project, children }: { project: Project; children?: ReactNode }) {
  return <GoalLink variantId={variantId} goal="project" label={project.title} aria-label={`Open ${project.title}`} href={project.href} {...external}>{children ?? 'Open ↗'}</GoalLink>;
}

function Drawer({ record, close }: { record: Record; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => element?.close();
  }, []);
  function dismiss() {
    dialog.current?.close();
    close();
  }
  return <dialog className="v018-drawer" ref={dialog} aria-labelledby="v018-record-title" onCancel={(event) => { event.preventDefault(); dismiss(); }} onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}>
    <article>
      <header><span>RECORD DETAILS</span><button type="button" aria-label="Close record" onClick={dismiss}>×</button></header>
      <h2 id="v018-record-title">{record.name}</h2>
      <dl><dt>Category</dt><dd>{record.category}</dd><dt>Summary</dt><dd>{record.description}</dd>{record.tags.length > 0 && <><dt>Tags</dt><dd><Tags values={record.tags} /></dd></>}</dl>
      {record.details && <ul>{record.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
      {record.project && <ProjectLink project={record.project}>Open {record.name} ↗</ProjectLink>}
    </article>
  </dialog>;
}

export default function AirtablePortfolio() {
  const [view, setView] = useState<View>('All Projects');
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<{ column: Column; direction: 'ascending' | 'descending' } | null>(null);
  const [selected, setSelected] = useState<Record | null>(null);
  const source = records[view];
  const tags = [...new Set(source.flatMap((row) => row.tags))].sort((a, b) => a.localeCompare(b));
  const categories = [...new Set(source.map((row) => row.category))].sort((a, b) => a.localeCompare(b));
  const filter = query.trim().toLowerCase();
  const shown = source.filter((row) => (!tag || row.tags.includes(tag)) && (!category || category === row.category) && [row.name, row.category, row.description, ...row.tags, ...(row.details ?? [])].some((value) => value.toLowerCase().includes(filter)));
  if (sort) shown.sort((a, b) => a[sort.column].localeCompare(b[sort.column]) * (sort.direction === 'ascending' ? 1 : -1));

  function order(column: Column) {
    setSort({ column, direction: sort?.column === column && sort.direction === 'ascending' ? 'descending' : 'ascending' });
  }

  return <main className="v018-root">
    <header className="v018-header">
      <div className="v018-base"><span aria-hidden="true">▦</span><div><p>PERSONAL PORTFOLIO BASE</p><h1>{profile.name}</h1><p>{profile.subtitle}</p></div></div>
      <div className="v018-quick"><GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé ↗</GoalLink>{profile.contactLinks.slice(0, 2).map(({ label, href }) => <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label}</GoalLink>)}</div>
    </header>
    <section className="v018-sheet" aria-label="Portfolio database">
      <nav aria-label="Database views">{views.map((item) => <button key={item} type="button" aria-pressed={view === item} onClick={() => { setView(item); setTag(''); setCategory(''); setSort(null); }}>{item}</button>)}</nav>
      <div className="v018-tools">
        <label>Search <input type="search" placeholder="Find a record…" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        {tags.length > 0 && <label>Tool <select value={tag} onChange={(event) => setTag(event.target.value)}><option value="">All tags</option>{tags.map((value) => <option key={value}>{value}</option>)}</select></label>}
        {categories.length > 1 && <label>Category <select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>}
        <label>Sort <select value={sort?.column ?? ''} onChange={(event) => { const column = columns.find(({ key }) => key === event.target.value); if (column) order(column.key); else setSort(null); }}><option value="">Default order</option>{columns.map(({ key, label }) => <option value={key} key={key}>{label}</option>)}</select></label>
        {sort && <button type="button" onClick={() => order(sort.column)}>{sort.direction === 'ascending' ? '↑ Ascending' : '↓ Descending'}</button>}
      </div>
      {(tag || category) && <div className="v018-active-filters">{tag && <button type="button" onClick={() => setTag('')} aria-label={`Remove tag ${tag}`}>{tag} ×</button>}{category && <button type="button" onClick={() => setCategory('')} aria-label={`Remove category ${category}`}>{category} ×</button>}</div>}
      <div className="v018-scroll" role="region" aria-label={`${view} grid`} tabIndex={0}>
        <table>
          <caption className="v018-sr">{view}</caption>
          <thead><tr>{columns.map(({ key, label }) => <th scope="col" key={key} aria-sort={sort?.column === key ? sort.direction : undefined}><button type="button" onClick={() => order(key)}>{label} <span aria-hidden="true">{sort?.column === key ? sort.direction === 'ascending' ? '↑' : '↓' : '↕'}</span></button></th>)}<th scope="col">Tags</th></tr></thead>
          <tbody>{shown.map((row, index) => <tr key={row.id} onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a, button')) return;
            event.currentTarget.querySelector('button')?.focus({ preventScroll: true });
            setSelected(row);
          }}>
            <th scope="row"><div><span aria-hidden="true">{index + 1}</span><button type="button" onClick={() => setSelected(row)}>{row.name}</button>{row.project && <ProjectLink project={row.project} />}</div></th><td>{row.category}</td><td>{row.description}</td><td>{row.tags.length ? <Tags values={row.tags.slice(0, 4)} /> : '—'}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="v018-count" role="status">{shown.length ? `${shown.length} ${shown.length === 1 ? 'record' : 'records'}` : 'No records match these filters.'}</p>
    </section>
    {selected && <Drawer record={selected} close={() => setSelected(null)} />}
  </main>;
}
