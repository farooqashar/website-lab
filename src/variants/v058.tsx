import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, recentProjects } from '../data/profile';
import './v058.css';

const variantId = 58;
const [email] = profile.contactLinks;
const kinds = ['Project', 'Role', 'Education', 'Now'] as const;
type Kind = typeof kinds[number];
type Filter = 'All' | Kind;
type Column = 'number' | 'title' | 'kind' | 'tags';
type Entry = { title: string; kind: Kind; note: string; tags: string; href?: string; projectLink?: boolean };
type Sort = { column: Column; descending: boolean };

const entries: Entry[] = [
  ...[...recentProjects, ...earlierProjects].map(({ title, description, tags, href }): Entry => ({
    title, kind: 'Project', note: description, tags: tags.join(' · '), href, projectLink: true,
  })),
  ...experience.map(({ title, company, dates, location }): Entry => ({
    title: company, kind: 'Role', note: title, tags: `${dates} · ${location}`,
  })),
  ...education.map(({ degree, dates, school }): Entry => ({
    title: degree, kind: 'Education', note: school, tags: dates,
  })),
  ...profile.nowUpdate.items.map(({ text, link }, index): Entry => ({
    title: link.label, kind: 'Now', note: text, tags: profile.nowUpdate.lastUpdated, href: link.href, projectLink: index !== 0,
  })),
];

const inventory = entries.map((entry, index) => ({ ...entry, number: index + 1 }));
const columns: readonly [Column, string][] = [['number', '#'], ['title', 'Title'], ['kind', 'Kind'], ['tags', 'Tags']];
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export function getIndexRows(filter: Filter, { column, descending }: Sort) {
  return inventory.filter((row) => filter === 'All' || row.kind === filter).sort((a, b) => {
    const difference = column === 'number' ? a.number - b.number : collator.compare(a[column], b[column]);
    return (descending ? -difference : difference) || a.number - b.number;
  });
}

export default function GiantIndexTable() {
  const [filter, setFilter] = useState<Filter>('All');
  const [sort, setSort] = useState<Sort>({ column: 'number', descending: false });
  const rows = getIndexRows(filter, sort);

  return (
    <main className="v058">
      <div className="v058-page">
        <header>
          <div className="v058-masthead">
            <p>AF / The complete inventory</p>
            <nav aria-label="Portfolio links">
              <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
              <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
            </nav>
          </div>
          <h1>{profile.name}<span> / Index</span></h1>
          <p>{profile.headline}. Select a category or sort by a column heading.</p>
        </header>
        <div className="v058-toolbar">
          <div className="v058-filters" role="group" aria-label="Filter inventory">
            {(['All', ...kinds] as const).map((kind) => (
              <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => setFilter(kind)}>{kind}</button>
            ))}
          </div>
          <p role="status">{rows.length} {rows.length === 1 ? 'entry' : 'entries'}</p>
        </div>
        <p className="v058-scroll-tip" id="v058-scroll-tip"><span aria-hidden="true">↔</span> Scroll sideways for Kind and Tags</p>
        <div className="v058-scroll" tabIndex={0} role="region" aria-label="Scrollable inventory table" aria-describedby="v058-scroll-tip">
          <table aria-label="Projects, experience, education and current work">
            <thead>
              <tr>{columns.map(([column, label]) => (
                <th key={column} scope="col" aria-sort={sort.column === column ? (sort.descending ? 'descending' : 'ascending') : undefined}>
                  <button type="button" onClick={() => setSort(({ column: current, descending }) => ({
                    column, descending: current === column && !descending,
                  }))}>
                    {label} <span aria-hidden="true">{sort.column === column ? (sort.descending ? '↓' : '↑') : '↕'}</span>
                  </button>
                </th>
              ))}</tr>
            </thead>
            <tbody>
              {rows.map(({ number, title, kind, note, tags, href, projectLink }) => (
                <tr key={number}>
                  <td className="v058-number">{String(number).padStart(2, '0')}</td>
                  <th scope="row">
                    {href ? projectLink ? (
                      <GoalLink variantId={variantId} goal="project" label={title} href={href}>{title} ↗</GoalLink>
                    ) : <a href={href}>{title} ↗</a> : title}
                    <span className="v058-note">{note}</span>
                  </th>
                  <td>{kind}</td>
                  <td>{tags}</td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={columns.length}>No entries in this category.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
