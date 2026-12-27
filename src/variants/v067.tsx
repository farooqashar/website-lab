import { useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { coursework, earlierProjects, education, experience, profile, projectById, recentProjects, skills, type Project } from '../data/profile';
import './v067.css';

const drawers = ['Projects', 'Experience', 'Skills & Coursework', 'Biography'] as const;
const stampFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

function dueDateStamp() {
  const due = new Date();
  due.setDate(due.getDate() + 14);
  return stampFormatter.format(due);
}

export default function LibraryCheckout() {
  const [drawer, setDrawer] = useState(0);
  const [loans, setLoans] = useState<Record<string, string>>({});

  function toggleLoan(title: string) {
    const due = dueDateStamp();
    setLoans((current) => {
      if (!Object.hasOwn(current, title)) return { ...current, [title]: due };
      const updated = { ...current };
      delete updated[title];
      return updated;
    });
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = (index + drawers.length - 1) % drawers.length; break;
      case 'ArrowRight': next = (index + 1) % drawers.length; break;
      case 'Home': next = 0; break;
      case 'End': next = drawers.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setDrawer(next);
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
  }

  function projectCards(projects: readonly Project[]) {
    return (
      <ul className="library-cards">
        {projects.map(({ title, description, href }) => {
          const due = loans[title];
          return (
            <li className="library-card" key={title}>
              <h3><GoalLink variantId={67} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3>
              <p>{description}</p>
              <button type="button" aria-pressed={Boolean(due)} aria-label={`Check out ${title}`} onClick={() => toggleLoan(title)}>Check Out</button>
              {due && <span className="library-stamp">Due {due}</span>}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <main className="v067-library">
      <div className="library-drawer">
        <header className="library-cover">
          <div className="library-plate">
            <p className="library-label">Portfolio lending library</p>
            <h1>Farooq, Ashar</h1>
            <p className="library-label">Call No. QA76.76.A84</p>
          </div>
          <span className="library-pull" aria-hidden="true" />
        </header>
        <div className="library-pocket">
          <nav className="library-links" aria-label="Circulation desk">
            <GoalLink variantId={67} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>{projectById('lirr-live').title} ↗</GoalLink>
            <GoalLink variantId={67} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={67} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </nav>
          <div className="library-tabs" role="tablist" aria-label="Subject drawers">
            {drawers.map((label, index) => (
              <button key={label} id={`v067-tab-${index}`} type="button" role="tab" aria-selected={drawer === index} aria-controls={`v067-drawer-${index}`} tabIndex={drawer === index ? 0 : -1} onClick={() => setDrawer(index)} onKeyDown={(event) => handleTabKey(event, index)}>{label}</button>
            ))}
          </div>
          <section id="v067-drawer-0" role="tabpanel" aria-labelledby="v067-tab-0" hidden={drawer !== 0} tabIndex={0}>
            <h2>Project checkout cards</h2>
            <p className="library-count" role="status">{Object.keys(loans).length} checked out · This visit only</p>
            {projectCards(recentProjects)}
            <details><summary>Earlier titles</summary>{projectCards(earlierProjects)}</details>
          </section>
          <section id="v067-drawer-1" role="tabpanel" aria-labelledby="v067-tab-1" hidden={drawer !== 1} tabIndex={0}>
            <h2>Date-due stamp register</h2>
            <table className="library-register">
              <thead><tr><th scope="col">Catalog entry</th><th scope="col">Dates on record</th></tr></thead>
              <tbody>
                {experience.map(({ company, title, dates }) => <tr key={company}><th scope="row">{company}<small>{title}</small></th><td>{dates}</td></tr>)}
                {education.map(({ degree, school, dates }) => <tr key={degree}><th scope="row">{degree}<small>{school}</small></th><td>{dates}</td></tr>)}
              </tbody>
            </table>
          </section>
          <section id="v067-drawer-2" role="tabpanel" aria-labelledby="v067-tab-2" hidden={drawer !== 2} tabIndex={0}>
            <h2>Skills &amp; coursework index</h2>
            <dl className="library-index">{skills.map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>)}</dl>
            <h3>Coursework</h3><p>{coursework.join(' · ')}</p>
          </section>
          <section id="v067-drawer-3" role="tabpanel" aria-labelledby="v067-tab-3" hidden={drawer !== 3} tabIndex={0}>
            <h2>Author biography</h2>
            <div className="library-bio"><img src={profile.photos.avatar} alt={profile.name} /><p>{profile.about}</p></div>
          </section>
        </div>
      </div>
    </main>
  );
}
