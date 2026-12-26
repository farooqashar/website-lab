import { GoalLink } from '../components/GoalLink';
import { experience, profile, recentProjects } from '../data/profile';
import './v056.css';

const variantId = 56;
const [email, github, linkedin] = profile.contactLinks;

export default function BlackAndAcidYellow() {
  return (
    <main className="v056">
      <header>
        <p className="v056-signal"><span>AF / Signal 056</span><span>New York · Karachi</span></p>
        <nav aria-label="Quick jumps">
          <a href="#v056-projects">01 / Work <span aria-hidden="true">↓</span></a>
          <a href="#v056-experience">02 / Roles <span aria-hidden="true">↓</span></a>
          <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>03 / Résumé <span aria-hidden="true">↗</span></GoalLink>
          <a href="#v056-contact">04 / Contact <span aria-hidden="true">↓</span></a>
        </nav>
        <div className="v056-hero">
          <p className="v056-code">{profile.headline}</p>
          <h1>{profile.name}</h1>
          <span aria-hidden="true">↘</span>
        </div>
      </header>

      <div className="v056-grid">
        <section className="v056-block" id="v056-projects">
          <p className="v056-code">01 / Built to be used</p>
          <h2>Projects</h2>
          <ul>
            {recentProjects.slice(0, 3).map(({ id, title, href }) => (
              <li key={id}><GoalLink variantId={variantId} goal="project" label={title} href={href}>{title} <b aria-hidden="true">↗</b></GoalLink></li>
            ))}
          </ul>
        </section>
        <section className="v056-block v056-invert" id="v056-experience">
          <p className="v056-code">02 / On the record</p>
          <h2>Experience</h2>
          <ul>
            {experience.slice(0, 3).map(({ company, title, dates }) => (
              <li key={company}><strong>{company}</strong><span>{title}<span className="v056-dates">{dates}</span></span></li>
            ))}
          </ul>
        </section>
        <section className="v056-block v056-invert">
          <p className="v056-code">03 / Download</p>
          <h2><GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé <span aria-hidden="true">↗</span></GoalLink></h2>
          <p>PDF / Engineering experience, education, and selected projects.</p>
        </section>
        <section className="v056-block" id="v056-contact">
          <p className="v056-code">04 / Open channel</p>
          <h2>Contact</h2>
          <ul>
            {[email, github, linkedin].map(({ label, href }) => (
              <li key={label}><GoalLink variantId={variantId} goal="contact" label={label} href={href}>{label} <b aria-hidden="true">↗</b></GoalLink></li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
