import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import './v099.css';

const filters = ['All', 'Role', 'Shipped', 'Education', 'Milestone'] as const;
type Kind = Exclude<(typeof filters)[number], 'All'>;
type Entry = { date: string; dateTime: string; kind: Kind; badge: 'NEW' | 'SHIPPED' | 'UPGRADED'; title: string; detail: string; projects?: readonly (typeof recentProjects)[number][]; resume?: boolean };
const releases: { version: string; label: string; entries: Entry[] }[] = [
  { version: 'v2026.x', label: 'Tools for everyday life', entries: [
    { date: profile.nowUpdate.lastUpdated, dateTime: profile.nowUpdate.date, kind: 'Shipped', badge: 'SHIPPED', title: 'Recent releases', detail: 'Projects featured in the December 2026 portfolio snapshot. Individual launch dates aren’t recorded here.', projects: recentProjects.slice(0, 4) },
    { date: profile.nowUpdate.lastUpdated, dateTime: profile.nowUpdate.date, kind: 'Milestone', badge: 'UPGRADED', title: `${profile.facts.countriesTraveled} countries visited`, detail: profile.nowUpdate.items[3].text, projects: [projectById('ashar-travel')] },
  ] },
  { version: 'v2025.x', label: 'Agents and infrastructure', entries: [
    { date: 'September 2025', dateTime: '2025-09', kind: 'Role', badge: 'NEW', title: `${experience[0].title} · ${experience[0].company}`, detail: experience[0].highlights[0], resume: true },
    { date: '2025', dateTime: '2025', kind: 'Education', badge: 'UPGRADED', title: education[0].degree, detail: education[0].school, resume: true },
  ] },
  { version: 'v2024.x', label: 'Production foundations', entries: [
    { date: 'February 2024', dateTime: '2024-02', kind: 'Role', badge: 'NEW', title: `${experience[1].title} · ${experience[1].company}`, detail: experience[1].highlights[0], resume: true },
  ] },
  { version: 'v2023.x', label: 'Research to practice', entries: [
    { date: 'June 2023', dateTime: '2023-06', kind: 'Role', badge: 'NEW', title: `${experience[2].title} · ${experience[2].company}`, detail: experience[2].highlights[1] },
    { date: '2023', dateTime: '2023', kind: 'Education', badge: 'UPGRADED', title: education[1].degree, detail: education[1].school, resume: true },
  ] },
  { version: 'v2022.x', label: 'Building for users', entries: [
    { date: 'June 2022', dateTime: '2022-06', kind: 'Role', badge: 'NEW', title: `${experience[3].title} · ${experience[3].company}`, detail: experience[3].highlights[1] },
  ] },
  { version: 'v2019.x', label: 'From Long Island to MIT', entries: [
    { date: '2019', dateTime: '2019', kind: 'Milestone', badge: 'NEW', title: lifeHappenings[2].events[0], detail: 'Started the computer science and engineering program at MIT.' },
    { date: '2019', dateTime: '2019', kind: 'Education', badge: 'UPGRADED', title: lifeHappenings[1].events[14], detail: `${education[2].school}. ${lifeHappenings[1].events[13]}.` },
  ] },
  { version: 'v2009.x', label: 'New home base', entries: [
    { date: 'January 15, 2009', dateTime: '2009-01-15', kind: 'Milestone', badge: 'NEW', title: 'Moved to Long Island', detail: lifeHappenings[1].events[0] },
  ] },
];

export default function ReleaseChangelog() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const visible = releases.map(({ entries, ...release }) => ({ ...release, entries: entries.filter(({ kind }) => filter === 'All' || filter === kind) })).filter(({ entries }) => entries.length);
  const count = visible.reduce((total, { entries }) => total + entries.length, 0);

  return (
    <main className="v099-root">
      <header className="v099-header">
        <span><b>⎇</b> farooq / personal</span>
        <nav aria-label="Repository shortcuts">
          <GoalLink variantId={99} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live project ↗</GoalLink>
          <GoalLink variantId={99} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={99} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Contact ↗</GoalLink>
        </nav>
      </header>
      <div className="v099-hero">
        <p className="v099-code">● &nbsp; main &nbsp; / &nbsp; CHANGELOG.md</p>
        <h1>Release changelog<span>.</span></h1>
        <p>What shipped, what changed, and where {profile.name} went next.</p>
      </div>
      <div className="v099-toolbar">
        <div role="group" aria-label="Filter changelog">
          {filters.map((name) => <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
        </div>
        <p role="status">{count} {count === 1 ? 'entry' : 'entries'}</p>
      </div>
      <div className="v099-feed">
        {visible.map(({ version, label, entries }) => (
          <section key={version} aria-label={`${version} — ${label}`} className="v099-release">
            <h2><code>{version}</code><span>{label}</span></h2>
            <ol>
              {entries.map((entry) => (
                <li key={entry.title}>
                  <div className="v099-meta"><time dateTime={entry.dateTime}>{entry.date}</time><span data-badge={entry.badge}>{entry.badge}</span><span>{entry.kind}</span></div>
                  <h3>{entry.title}</h3>
                  <p>{entry.detail}</p>
                  {entry.projects && <ul className="v099-projects">{entry.projects.map((project) => <li key={project.id}><GoalLink variantId={99} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></li>)}</ul>}
                  {entry.resume && <GoalLink variantId={99} goal="resume" label="View résumé" href={profile.resumeUrl}>Read in résumé ↗</GoalLink>}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
