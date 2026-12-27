import type { CSSProperties } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById } from '../data/profile';
import './v057.css';

const variantId = 57;
const [email, , linkedin] = profile.contactLinks;
const featured = projectById('lirr-live');
const shelf = projectById('reading-shelf');

export default function ModularBentoGrid() {
  return (
    <main className="v057">
      <header className="v057-header">
        <p>AF <span>/</span> Personal dashboard</p>
        <nav aria-label="Portfolio links">
          <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </nav>
      </header>

      <div className="v057-grid">
        <section className="v057-tile v057-intro v057-wide">
          <p className="v057-label"><span /> Profile</p>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}</p>
          <details><summary>More about Ashar</summary><p>{profile.about}</p></details>
        </section>
        <figure className="v057-tile v057-photo">
          <img src={profile.photos.portrait} alt="Portrait of Ashar Farooq" />
          <figcaption>Karachi <span>↔</span> Long Island</figcaption>
        </figure>
        <section className="v057-tile v057-feature v057-wide" style={{ '--v057-accent': featured.color } as CSSProperties}>
          <p className="v057-label"><span /> Featured work</p>
          <span className="v057-glyph" aria-hidden="true">{featured.glyph}</span>
          <h2>{featured.title}</h2>
          <p>Live Long Island Rail Road departures and track numbers.</p>
          <GoalLink variantId={variantId} goal="project" label={featured.title} href={featured.href}>Open project ↗</GoalLink>
          <details><summary>About this tool</summary><p>{featured.description}</p></details>
        </section>
        <section className="v057-tile v057-stat">
          <p className="v057-label">Around the world</p>
          <h2>{profile.facts.countriesTraveled}</h2><p>countries explored</p>
        </section>
        <section className="v057-tile v057-stat">
          <p className="v057-label">Across the U.S.</p>
          <h2>{profile.facts.usStatesAndTerritoriesVisited}</h2><p>states and territories visited</p>
        </section>
        <section className="v057-tile">
          <p className="v057-label">Education</p>
          <h2>MIT EECS</h2>
          <p>BS ’23 + MEng ’25</p>
        </section>
        <section className="v057-tile" style={{ '--v057-accent': shelf.color } as CSSProperties}>
          <p className="v057-label"><span /> A side project</p>
          <h2>{shelf.title}</h2>
          <GoalLink variantId={variantId} goal="project" label={shelf.title} href={shelf.href}>Browse the shelf ↗</GoalLink>
        </section>
        <section className="v057-tile">
          <p className="v057-label"><span /> Currently building</p>
          <h2>{experience[0].company}</h2>
          <p>{experience[0].title} · {experience[0].location}</p>
        </section>
        <section className="v057-tile v057-wide">
          <p className="v057-label">Get in touch</p>
          <h2>Say hello.</h2>
          <div className="v057-links">
            {[email, linkedin].map(({ label, href }) => (
              <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
