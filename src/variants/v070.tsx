import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, projectById, recentProjects, skills, type Project } from '../data/profile';
import './v070.css';

const layers = ['All Layers', 'Foundation', 'Structural', 'Delivered Works'] as const;
const { contactLinks } = profile;

function linkedSkills(tags: readonly string[]) {
  return skills.flatMap(({ group, tags: skillTags }) => {
    const matches = tags.filter((tag) => skillTags.some((skill) => skill.toLowerCase() === tag.toLowerCase()));
    return matches.length ? [{ group, matches }] : [];
  });
}

const projectSchedule = (projects: readonly Project[]) => projects.map((project) => ({ ...project, links: linkedSkills(project.tags) }));
const currentWorks = projectSchedule(recentProjects);
const priorWorks = projectSchedule(earlierProjects);
const allWorks = [...currentWorks, ...priorWorks];

function WorkSchedule({ works, prefix }: { works: typeof currentWorks; prefix: string }) {
  return (
    <ol className="blueprint-works">
      {works.map(({ title, description, tags, href, links }, index) => (
        <li key={title}>
          <p className="blueprint-label">{prefix}-{String(index + 1).padStart(2, '0')}</p>
          <h3><GoalLink variantId={70} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3>
          <p>{description}</p>
          <p className="blueprint-tags">As built: {tags.join(' · ')}</p>
          {links.length > 0 && <dl className="blueprint-connections">{links.map(({ group, matches }) => (
            <div key={group}><dt><span aria-hidden="true">↗ </span>{group}</dt><dd>{matches.join(' · ')}</dd></div>
          ))}</dl>}
        </li>
      ))}
    </ol>
  );
}

export default function ArchitecturalBlueprint() {
  const [layer, setLayer] = useState<(typeof layers)[number]>('All Layers');
  const shows = (section: (typeof layers)[number]) => layer === 'All Layers' || section === layer;

  return (
    <main className="v070-blueprint">
      <article className="blueprint-sheet">
        <header className="blueprint-header">
          <div><p className="blueprint-label">F / 070 · General arrangement</p><h1>Software<br />in section</h1><p>{profile.name} · {profile.headline}</p></div>
          <svg className="blueprint-diagram" viewBox="0 0 290 195" aria-hidden="true" fill="none" stroke="currentColor">
            <path d="M67 110 142 69 231 104 152 149Z M67 94 142 53 231 88 152 133Z M67 78 142 37 231 72 152 117Z M67 78v32m85 7v32m79-77v32m-89-67v32" />
            <path strokeDasharray="3 4" d="M47 111v57m203-65v65M67 110v46m164-52v52M142 69 67 110m75-41 89 35" />
            <path d="M47 166h203m-195-4-8 4 8 4m187-8 8 4-8 4M52 77v33m-4-8 4 8 4-8m-8-17 4-8 4 8" />
            <text x="148" y="184" textAnchor="middle" fill="currentColor" stroke="none" fontSize="10">SECTION A—A</text>
          </svg>
        </header>
        <nav className="blueprint-links" aria-label="Sheet references">
          <GoalLink variantId={70} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Featured: {projectById('lirr-live').title} ↗</GoalLink>
          <GoalLink variantId={70} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
          {contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
            <GoalLink key={label} variantId={70} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
          ))}
        </nav>
        <div className="blueprint-filter" role="group" aria-label="Select drawing layer">
          {layers.map((option) => <button key={option} type="button" aria-pressed={layer === option} onClick={() => setLayer(option)}>{option}</button>)}
        </div>
        <p className="blueprint-label" role="status">Visible layers: {layer}</p>
        {layer === 'All Layers' && <nav className="blueprint-index" aria-label="Jump to a drawing layer">
          <a href="#v070-foundation">A · Foundation</a>
          <a href="#v070-structural">B · Structural</a>
          <a href="#v070-works">C · Delivered Works</a>
        </nav>}
        {shows('Foundation') && <section className="blueprint-layer" id="v070-foundation">
          <h2><span>A</span> Foundation</h2>
          <div className="blueprint-foundation">
            <div>
              <h3>Material schedule / Skills</h3>
              <dl>{skills.map(({ group, tags }) => {
                const count = allWorks.filter(({ links }) => links.some((link) => link.group === group)).length;
                return <div key={group}><dt>{group} {count > 0 && <small>↗ {count} {count === 1 ? 'work' : 'works'}</small>}</dt><dd>{tags.join(' · ')}</dd></div>;
              })}</dl>
            </div>
            <div>
              <h3>Footings / Education</h3>
              <dl>{education.map(({ degree, school, dates }) => <div key={degree}><dt>{degree}</dt><dd>{school} · {dates}</dd></div>)}</dl>
            </div>
          </div>
        </section>}
        {shows('Structural') && <section className="blueprint-layer" id="v070-structural">
          <h2><span>B</span> Structural</h2>
          <ol className="blueprint-works">{experience.map(({ company, dates, title, highlights }, index) => (
            <li key={company}><p className="blueprint-label">B-{String(index + 1).padStart(2, '0')} · {dates}</p><h3>{company}</h3><p>{title}</p><p>{highlights[0]}</p></li>
          ))}</ol>
        </section>}
        {shows('Delivered Works') && <section className="blueprint-layer" id="v070-works">
          <h2><span>C</span> Delivered Works</h2>
          <p className="blueprint-note"><span aria-hidden="true">↗ </span>Callouts identify where a project’s tags match a skill in the foundation schedule.</p>
          <WorkSchedule works={currentWorks} prefix="C" />
          <details><summary>Earlier works schedule</summary><WorkSchedule works={priorWorks} prefix="C-A" /></details>
        </section>}
        <footer className="blueprint-footer">
          <div className="blueprint-titleblock">
            <p className="blueprint-label">Portfolio · {profile.name}</p>
            <p>Sheet 070 · Scale 1:1 · Rev 2026</p>
          </div>
        </footer>
      </article>
    </main>
  );
}
