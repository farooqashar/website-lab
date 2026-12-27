import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById } from '../data/profile';
import './v053.css';

const variantId = 53;
const [email] = profile.contactLinks;
const shelf = projectById('reading-shelf');
const travel = projectById('ashar-travel');
const [current, previous] = experience;

export default function WabiSabiNotebook() {
  return (
    <main className="v053">
      <div className="v053-sheet">
        <header className="v053-top">
          <span>Field notes · A personal collection</span>
          <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
        </header>

        <section className="v053-opening">
          <figure>
            <img src={profile.photos.portrait} alt="Portrait of Ashar Farooq" />
            <figcaption>Fig. 01 &nbsp; / &nbsp; Karachi · Long Island</figcaption>
          </figure>
          <div className="v053-intro">
            <p className="v053-number" lang="ja" aria-hidden="true">一</p>
            <p className="v053-label">The person</p>
            <h1>{profile.name}</h1>
            <p className="v053-deck">{profile.headline}</p>
            <p>{profile.about}</p>
          </div>
        </section>

        <div className="v053-notes">
          <section>
            <p className="v053-number" lang="ja" aria-hidden="true">二</p>
            <p className="v053-label">Work & craft</p>
            <h2>Things made by hand</h2>
            <p>Tools for the commute, a shelf for what’s being read, and notes on the work in between.</p>
            <ul className="v053-projects">
              {[projectById('lirr-live'), shelf].map((item) => (
                <li key={item.id}><GoalLink variantId={variantId} goal="project" label={item.title} href={item.href}>{item.title} ↗</GoalLink></li>
              ))}
            </ul>
            <details>
              <summary>Note on the shelf</summary>
              <p>{shelf.description}</p>
            </details>
            <details>
              <summary>Note from the workbench</summary>
              <p>{current.title} at {current.company}, following work at {previous.company}.</p>
              <p>{current.highlights[0]}.</p>
            </details>
          </section>
          <section>
            <p className="v053-number" lang="ja" aria-hidden="true">三</p>
            <p className="v053-label">Distance & place</p>
            <h2>A map still being drawn</h2>
            <p><strong>{profile.facts.countriesTraveled}</strong> countries · <strong>{profile.facts.usStatesAndTerritoriesVisited}</strong> U.S. states and territories.</p>
            <p><GoalLink variantId={variantId} goal="project" label={travel.title} href={travel.href}>Open the travel map ↗</GoalLink></p>
            <details>
              <summary>Note on the map</summary>
              <p>{travel.description}</p>
            </details>
          </section>
        </div>

        <footer className="v053-end">
          <p className="v053-number" lang="ja" aria-hidden="true">四</p>
          <p className="v053-label">Correspondence</p>
          <h2>Leave a note.</h2>
          <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email Ashar ↗</GoalLink>
          <span className="v053-seal" aria-hidden="true">AF</span>
        </footer>
      </div>
    </main>
  );
}
