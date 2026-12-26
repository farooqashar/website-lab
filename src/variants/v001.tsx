import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v001.css';

const variantId = 1;

export default function FarooqTimes() {
  const lead = experience[0];
  return (
    <main className="times">
      <div className="times-paper">
        <header>
          <p className="times-edition"><span>New York · Karachi</span><span>Portfolio edition</span><span>No. 001</span></p>
          <p className="times-masthead">The Farooq Times</p>
          <nav className="times-nav" aria-label="Sections of the paper">
            <a href="#front-page">Front Page</a>
            <a href="#times-work">Technology</a>
            <a href="#times-life">Dispatches</a>
            <GoalLink variantId={variantId} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          </nav>
        </header>

        <div className="times-front" id="front-page">
          <article className="times-lead">
            <p className="times-kicker">Profile / Above the fold</p>
            <h1>{profile.name}</h1>
            <p className="times-deck">{profile.headline}</p>
            <figure>
              <img src={profile.photos.hero} alt="Ashar Farooq with a flag" />
              <figcaption>Profile photograph · The Farooq Times archive</figcaption>
            </figure>
            <h2>From Karachi and Long Island to building AI in New York</h2>
            <p className="times-story">{profile.about}</p>
          </article>
          <aside className="times-sidebar" aria-label="Latest news">
            <p className="times-kicker">On the desk</p>
            <h2>Agents, infrastructure, and the things in between</h2>
            <p className="times-byline">{lead.title} · {lead.company}</p>
            <ul>{lead.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="times-kicker times-inset">The education brief</p>
            {education.slice(0, 2).map((item) => <p key={item.degree}>{item.degree}<br /><small>{item.school} · {item.dates}</small></p>)}
          </aside>
        </div>

        <section className="times-section" id="times-work" aria-labelledby="times-work-heading">
          <p className="times-kicker">Section B / Technology</p>
          <h2 id="times-work-heading">The projects desk</h2>
          <ul className="times-columns">
            {recentProjects.map((project) => (
              <li key={project.id}>
                <h3><GoalLink variantId={variantId} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></h3>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="times-section" id="times-life" aria-labelledby="times-life-heading">
          <p className="times-kicker">Section C / Dispatches</p>
          <h2 id="times-life-heading">Four places, four chapters</h2>
          <div className="times-columns">
            {lifeHappenings.map((chapter) => (
              <details key={chapter.chapter}>
                <summary>{chapter.chapter}</summary>
                <ul>{chapter.events.map((event) => <li key={event}>{event}</li>)}</ul>
              </details>
            ))}
          </div>
        </section>

        <footer className="times-footer">
          <p className="times-kicker">Letters to the editor</p>
          <p>Have a tip, a project, or just a good read?</p>
          <div>
            {profile.contactLinks.filter(({ label }) => ['Email', 'LinkedIn', 'Book a Meeting'].includes(label)).map(({ label, href }) => (
              <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
