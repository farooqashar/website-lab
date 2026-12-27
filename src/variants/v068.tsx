import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, projectById, recentProjects, type Project } from '../data/profile';
import './v068.css';

const lineups = ['All Stops', 'Headliners', 'Tour Dates', 'Opening Acts'] as const;
const { facts, contactLinks } = profile;

function SetList({ projects }: { projects: readonly Project[] }) {
  return (
    <ol className="tour-setlist">
      {projects.map(({ title, description, href }, index) => (
        <li key={title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div><h3><GoalLink variantId={68} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3><p>{description}</p></div>
        </li>
      ))}
    </ol>
  );
}

export default function ConcertTourPoster() {
  const [lineup, setLineup] = useState<(typeof lineups)[number]>('All Stops');
  const shows = (section: (typeof lineups)[number]) => lineup === 'All Stops' || section === lineup;

  return (
    <main className="v068-tour">
      <article className="tour-poster">
        <header className="tour-cover">
          <div className="tour-imprint"><span>Farooq Presents</span><span>Gig Print / 068</span></div>
          <div className="tour-headline">
            <div><p>{profile.name}</p><h1>World<br />Tour</h1></div>
            <div className="tour-badge" aria-hidden="true">★</div>
          </div>
          <p className="tour-miles">{facts.countriesTraveled} countries · {facts.usStatesAndTerritoriesVisited} U.S. states &amp; territories</p>
          <p className="tour-deck">A software portfolio in three sets · From Karachi to New York</p>
        </header>
        <nav className="tour-pass" aria-label="Merch and VIP passes">
          <span>Merch · VIP passes</span>
          <GoalLink variantId={68} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Featured: {projectById('lirr-live').title} ↗</GoalLink>
          <GoalLink variantId={68} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          {contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
            <GoalLink key={label} variantId={68} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
          ))}
        </nav>
        <div className="tour-filter" role="group" aria-label="Filter the tour lineup">
          {lineups.map((option) => <button key={option} type="button" aria-pressed={lineup === option} onClick={() => setLineup(option)}>{option}</button>)}
        </div>
        <p className="tour-kicker" role="status">On the bill: {lineup}</p>
        {lineup === 'All Stops' && <nav className="tour-index" aria-label="Jump to a tour stop">
          <a href="#v068-headliners">01 · Headliners</a>
          <a href="#v068-dates">02 · Tour Dates</a>
          <a href="#v068-opening">03 · Opening Acts</a>
        </nav>}
        {shows('Headliners') && <section className="tour-stop" id="v068-headliners">
          <p className="tour-kicker">Main stage / Recent projects</p><h2>Headliners</h2><SetList projects={recentProjects} />
        </section>}
        {shows('Tour Dates') && <section className="tour-stop" id="v068-dates">
          <p className="tour-kicker">Live appearances / Work &amp; study</p><h2>Tour Dates</h2>
          <ul className="tour-dates">
            {experience.map(({ company, title, location, dates }) => <li key={company}><span>{dates}</span><div><h3>{company}</h3><p>{title} · {location}</p></div></li>)}
            {education.map(({ degree, school, dates }) => <li key={degree}><span>{dates}</span><div><h3>{degree}</h3><p>{school}</p></div></li>)}
          </ul>
        </section>}
        {shows('Opening Acts') && <section className="tour-stop" id="v068-opening">
          <p className="tour-kicker">From the archives / Earlier projects</p><h2>Opening Acts</h2><SetList projects={earlierProjects} />
        </section>}
        <footer className="tour-end"><span aria-hidden="true">✦ ★ ✦</span><p>End of set · AF / 068</p></footer>
      </article>
    </main>
  );
}
