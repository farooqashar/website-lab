import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import './v079.css';

const tabs = ['Overview', 'Repositories', 'Experience', 'Timeline'] as const;
type Tab = typeof tabs[number];
const username = 'farooqashar';
const pins = [
  { project: projectById('lirr-live'), language: 'TypeScript', color: '#3178c6' },
  { project: projectById('reading-shelf'), language: 'JavaScript', color: '#f1e05a' },
  { project: projectById('tried-stack-tools'), language: 'Astro', color: '#ff5a03' },
  { project: projectById('ashar-mcp'), language: 'Python', color: '#3572a5' },
  { project: projectById('ashistant'), language: 'JavaScript', color: '#f1e05a' },
  { project: projectById('ashar-cli'), language: 'Python', color: '#3572a5' },
];
const milestones = [
  { title: 'Arrived at MIT', date: '2019', detail: lifeHappenings[2].events[0] },
  { title: 'Digital Humanities Lab', date: '2021', detail: experience[5].highlights[0] },
  { title: 'MIT undergraduate degree', date: '2023', detail: education[1].degree },
  { title: 'Uliza', date: '2023', detail: experience[2].highlights[0] },
  { title: 'Dispel', date: '2024', detail: experience[1].highlights[0] },
  { title: 'MIT graduate degree', date: '2025', detail: education[0].degree },
  { title: 'SantAI', date: '2025', detail: experience[0].highlights[0] },
];
const cells = new Map([9, 24, 35, 41, 57, 74, 82].map((position, index) => [position, milestones[index]]));

function Repositories({ all }: { all: boolean }) {
  return <section className="repo-section" aria-label={all ? 'Repositories' : 'Pinned repositories'}>
    <h2>{all ? 'Repositories & projects' : 'Pinned'}</h2>
    <div className="repos">{pins.map(({ project, language, color }) => (
      <article key={project.id}>
        <div className="repo-title"><span aria-hidden="true">▣</span><GoalLink variantId={79} goal="project" label={project.title} href={project.repoUrl}>{new URL(project.repoUrl).pathname.split('/').filter(Boolean).at(-1)}</GoalLink><span className="public">Public</span>{all && project.repoUrl !== project.href && <GoalLink variantId={79} goal="project" label={project.title} href={project.href}>Live ↗</GoalLink>}</div>
        <p>{project.description}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <small><i style={{ background: color }} /> {language}</small>
      </article>
    ))}
      {all && [...recentProjects.filter(({ id }) => !pins.some(({ project }) => project.id === id)), ...earlierProjects].map((project) => (
        <article key={project.title}>
          <div className="repo-title">
            <span aria-hidden="true">▣</span>
            <GoalLink variantId={79} goal="project" label={project.title} href={project.href}>{project.title}</GoalLink>
            {'repoUrl' in project && project.repoUrl && project.repoUrl !== project.href && <GoalLink variantId={79} goal="project" label={project.title} href={project.repoUrl}>Repository ↗</GoalLink>}
          </div>
          <p>{project.description}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </article>
      ))}
    </div>
  </section>;
}

export default function GitHubPortfolio() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [selected, setSelected] = useState<number>();
  const [preview, setPreview] = useState<number>();
  const featured = cells.get(preview ?? selected ?? -1);

  return (
    <main className="gh79">
      <header className="mast"><div className="mark" aria-hidden="true">⌘</div><strong>{username}</strong><span>Personal site / profile</span></header>
      <nav className="tabs" aria-label="Profile sections">{tabs.map((item, index) => <button key={item} type="button" aria-pressed={tab === item} onClick={() => { setTab(item); setPreview(undefined); }}><span aria-hidden="true">{['▤', '▣', '◇', '◷'][index]}</span> {item}</button>)}</nav>
      <div className="layout">
        <aside className="sidebar" aria-label="Profile details">
          <img src={profile.photos.avatar} alt="" /><h1>{profile.name}</h1><p className="handle">{username}</p><p>{profile.subtitle}</p>
          <ul><li>⌖ {profile.facts.location}</li><li>◇ {profile.facts.countriesTraveled} countries visited</li><li>▤ {profile.facts.highestDegree}</li></ul>
          <nav aria-label="Portfolio links">
            <GoalLink variantId={79} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>LIRR Live ↗</GoalLink>
            <GoalLink variantId={79} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            {profile.contactLinks.slice(0, 3).map((link) => <GoalLink key={link.href} variantId={79} goal="contact" label={link.label} href={link.href}>{link.label} ↗</GoalLink>)}
          </nav>
          <div className="highlights"><h2>Highlights</h2><p>✦ MIT EECS alum</p><p>✦ AI infrastructure at {experience[0].company}</p></div>
        </aside>
        <div className="content">
          {tab === 'Overview' && <>
            <section className="readme"><p className="readme-path">{username} / <b>README.md</b></p><h2>Hi, I’m Ashar 👋</h2><p>{profile.about}</p><p><b>Currently:</b> {profile.nowUpdate.items[0].text} <a href={profile.nowUpdate.href}>More on /now ↗</a></p></section>
            <Repositories all={false} />
          </>}
          {tab === 'Repositories' && <Repositories all />}
          {tab === 'Experience' && <section className="roles"><h2>Experience</h2>{experience.map((role) => <details key={role.company}><summary><strong>{role.company}</strong> · {role.title}<small>{role.dates} · {role.location}</small></summary><ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul></details>)}</section>}
          {(tab === 'Overview' || tab === 'Timeline') && <>
            <section className="activity"><h2>{milestones.length} milestones in this portfolio</h2>
              <div className="graph-box">
                <div className="graph-scroll">
                  <div className="years" aria-hidden="true"><span>2019</span><span>2021</span><span>2023</span><span>2025</span></div>
                  <div className="graph" role="group" aria-label="Career milestone activity grid">{Array.from({ length: 91 }, (_, index) => {
                    const cell = cells.get(index);
                    return cell
                      ? <button key={index} type="button" title={`${cell.date}: ${cell.title}`} aria-label={`${cell.date}: ${cell.title}`} aria-pressed={selected === index} onPointerEnter={() => setPreview(index)} onPointerLeave={() => setPreview(undefined)} onFocus={() => setPreview(index)} onBlur={() => setPreview(undefined)} onClick={() => setSelected(selected === index ? undefined : index)} />
                      : <span key={index} aria-hidden="true" />;
                  })}</div>
                </div>
                <p className="graph-detail" aria-live="polite">{featured ? <><b>{featured.date} · {featured.title}</b> — {featured.detail}</> : 'Hover over or select a green square to inspect a milestone.'}</p>
              </div>
            </section>
            <section className="timeline"><h2>Career timeline</h2><ol>{[...milestones].reverse().map((item) => <li key={item.title}><small>{item.date}</small><strong>{item.title}</strong><p>{item.detail}</p></li>)}</ol></section>
          </>}
        </div>
      </div>
    </main>
  );
}
