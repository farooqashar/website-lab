import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects, skills } from '../data/profile';
import './v064.css';

const views = ['All', 'Projects', 'Experience', 'Skills'] as const;
const { facts } = profile;
const mitDegrees = education.filter(({ school }) => school.startsWith('Massachusetts Institute of Technology'));

export default function ThermalReceipt() {
  const [view, setView] = useState<(typeof views)[number]>('All');

  return (
    <main className="v064-receipt">
      <article className="receipt-paper">
        <header className="receipt-header">
          <p>PORTFOLIO REGISTER 01</p>
          <h1>{profile.name}</h1>
          <p>{facts.location} · {profile.headline}</p>
        </header>
        <div className="receipt-meta"><span>TXN NO. 000064</span><span>ORIGINAL COPY</span></div>
        <nav className="receipt-links" aria-label="Register shortcuts">
          <GoalLink variantId={64} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>{projectById('lirr-live').title} ↗</GoalLink>
          <GoalLink variantId={64} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={64} goal="contact" label={profile.contactLinks[0].label} href={profile.contactLinks[0].href}>Email ↗</GoalLink>
        </nav>
        <div className="receipt-filter" role="group" aria-label="Filter receipt">
          {views.map((option) => <button key={option} type="button" aria-pressed={option === view} onClick={() => setView(option)}>{option}</button>)}
        </div>
        <p className="receipt-view" role="status">PRINTED VIEW: {view === 'All' ? 'FULL HISTORY' : view.toUpperCase()}</p>
        {(view === 'All' || view === 'Projects') && <section className="receipt-section">
          <h2>01 / Projects</h2>
          <ul>{recentProjects.map(({ id, title, description, href }, index) => (
            <li key={id} className="receipt-row"><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3><GoalLink variantId={64} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3><p>{description}</p></div></li>
          ))}</ul>
        </section>}
        {(view === 'All' || view === 'Experience') && <section className="receipt-section">
          <h2>02 / Work history</h2>
          <ul>{experience.map(({ company, dates, title, location }) => (
            <li key={company}><h3>{company}</h3><p>{title} · {location}</p><small>{dates}</small></li>
          ))}</ul>
        </section>}
        {(view === 'All' || view === 'Skills') && <section className="receipt-section">
          <h2>03 / Skills</h2>
          <dl>{skills.map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(', ')}</dd></div>)}</dl>
        </section>}
        {view === 'All' && <section className="receipt-section">
          <h2>04 / Life &amp; travel</h2>
          <ul>{lifeHappenings.map(({ chapter, events }) => (
            <li key={chapter}><details><summary>{chapter} · {events.length} entries</summary><ul>{events.map((event) => <li key={event}>{event}</li>)}</ul></details></li>
          ))}</ul>
        </section>}
        <footer className="receipt-footer">
          <h2>Lifetime totals</h2>
          <dl className="receipt-totals">
            <div><dt>Countries traveled</dt><dd>{facts.countriesTraveled}</dd></div>
            <div><dt>U.S. states &amp; territories visited</dt><dd>{facts.usStatesAndTerritoriesVisited}</dd></div>
            <div><dt>MIT degrees</dt><dd>{mitDegrees.length}</dd></div>
          </dl>
          <div className="receipt-barcode" aria-hidden="true" />
          <p>0 0064 0001</p>
          <p>THANK YOU FOR VISITING</p>
          <nav className="receipt-links" aria-label="Take another copy">
            <GoalLink variantId={64} goal="resume" href={profile.resumeUrl}>Keep a résumé ↗</GoalLink>
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={64} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </nav>
        </footer>
      </article>
    </main>
  );
}
