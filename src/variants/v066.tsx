import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { coursework, earlierProjects, education, experience, profile, projectById, recentProjects, skills, type Project } from '../data/profile';
import './v066.css';

const views = ['All', 'Observations', 'Experiments', 'Apparatus & Methods'] as const;
const { facts, contactLinks } = profile;
const degrees = education.filter(({ school }) => school.startsWith('Massachusetts Institute of Technology'));
const measurementPattern = /400\+ concurrent sessions|560\+ MCP servers|95\+ tickets|99\.7%/;
const measurements = experience.flatMap(({ company, highlights }) => highlights.flatMap((highlight) => {
  const match = highlight.match(measurementPattern);
  return match ? [{ company, value: match[0], highlight }] : [];
}));

function ExperimentList({ projects, prefix }: { projects: readonly Project[]; prefix: string }) {
  return (
    <ol className="report-experiments">
      {projects.map(({ title, description, tags, href }, index) => (
        <li key={title}>
          <p className="report-label">{prefix}-{String(index + 1).padStart(2, '0')}</p>
          <h4><GoalLink variantId={66} goal="project" label={title} href={href}>{title} ↗</GoalLink></h4>
          <p>{description}</p><small>{tags.join(' · ')}</small>
        </li>
      ))}
    </ol>
  );
}

export default function LabReport() {
  const [view, setView] = useState<(typeof views)[number]>('All');
  const shows = (section: (typeof views)[number]) => view === 'All' || section === view;
  const firstProject = projectById('lirr-live');

  return (
    <main className="v066-report">
      <article className="report-sheet">
        <header className="report-cover">
          <p className="report-label">MIT EECS · Experiment Log #066</p>
          <h1>Field notes on building software</h1>
          <dl className="report-metadata">
            <div><dt>Investigator</dt><dd>{profile.name}</dd></div>
            <div><dt>Affiliation</dt><dd>{experience[0].company} · MIT EECS alumnus</dd></div>
            <div><dt>Degrees</dt><dd>{degrees.map(({ degree }) => degree.split(' in ')[0]).join(' · ')}</dd></div>
            <div><dt>Countries sampled</dt><dd>{facts.countriesTraveled}</dd></div>
          </dl>
          <nav className="report-links" aria-label="Quick references">
            <GoalLink variantId={66} goal="project" label={firstProject.title} href={firstProject.href}>{firstProject.title} ↗</GoalLink>
            <GoalLink variantId={66} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
            <GoalLink variantId={66} goal="contact" label={contactLinks[0].label} href={contactLinks[0].href}>Email ↗</GoalLink>
          </nav>
        </header>
        <div className="report-filter" role="group" aria-label="Report section">
          {views.map((option) => <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)}>{option}</button>)}
        </div>
        <p className="report-label" role="status">Viewing: {view === 'All' ? 'Full report' : view}</p>
        {shows('Observations') && <section className="report-section">
          <h2><span>01</span> Observations</h2>
          <table className="report-table">
            <caption>Table A · Reported engineering outcomes</caption>
            <thead><tr><th scope="col">Context</th><th scope="col">Measurement</th></tr></thead>
            <tbody>{measurements.map(({ company, value, highlight }) => (
              <tr key={company}><th scope="row">{company}</th><td><strong>{value}</strong><p>{highlight}</p></td></tr>
            ))}</tbody>
          </table>
          <table className="report-table">
            <caption>Table B · Travel sample</caption>
            <thead><tr><th scope="col">Geography</th><th scope="col">Count</th></tr></thead>
            <tbody>
              <tr><th scope="row">Countries visited</th><td><strong>{facts.countriesTraveled}</strong></td></tr>
              <tr><th scope="row">U.S. states and territories visited</th><td><strong>{facts.usStatesAndTerritoriesVisited}</strong></td></tr>
            </tbody>
          </table>
        </section>}
        {shows('Experiments') && <section className="report-section">
          <h2><span>02</span> Experiments</h2>
          <h3>Current series</h3><ExperimentList projects={recentProjects} prefix="EXP" />
          <details><summary>Archive series · {earlierProjects.length} earlier projects</summary><ExperimentList projects={earlierProjects} prefix="ARC" /></details>
        </section>}
        {shows('Apparatus & Methods') && <section className="report-section">
          <h2><span>03</span> Apparatus &amp; Methods</h2>
          <dl className="report-methods">{skills.map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>)}</dl>
          <h3>Coursework</h3><p>{coursework.join(' · ')}</p>
        </section>}
        <footer className="report-section report-footer">
          <h2><span>04</span> Conclusions</h2>
          <p>{profile.nowUpdate.items[0].text} Outside work, {profile.name.split(' ')[0]} builds small tools for interests such as reading and travel.</p>
          <h3>References</h3>
          <nav className="report-links" aria-label="Report references">
            <GoalLink variantId={66} goal="resume" href={profile.resumeUrl}>[1] Résumé PDF ↗</GoalLink>
            {contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={66} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </nav>
        </footer>
      </article>
    </main>
  );
}
