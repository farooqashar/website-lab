import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v055.css';

const variantId = 55;
const train = projectById('lirr-live');
const shelf = projectById('reading-shelf');
const travel = projectById('ashar-travel');
const works = [
  { project: train, plate: 'rail', caption: 'Transit / New York' },
  { project: shelf, plate: 'shelf', caption: 'Publishing / Personal archive' },
  { project: travel, plate: 'map', caption: 'Cartography / Travel log' },
];
const contacts = profile.contactLinks.filter(({ label }) => ['Email', 'GitHub', 'LinkedIn'].includes(label));

export default function DarkObsidianGallery() {
  return (
    <main className="v055">
      <div className="v055-gallery">
        <header className="v055-top">
          <span className="v055-monogram" aria-hidden="true">AF</span>
          <nav aria-label="Gallery navigation">
            <a href="#v055-works">Works</a>
            <a href="#v055-credits">Credits</a>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={contacts[0].label} href={contacts[0].href}>Email ↗</GoalLink>
          </nav>
        </header>

        <div className="v055-hero">
          <p className="v055-label">A collection of digital work</p>
          <h1>{profile.name}</h1>
          <p className="v055-deck">Software engineering, infrastructure, and small tools for everyday life.</p>
          <p className="v055-label v055-location">Long Island, New York <span aria-hidden="true">◆</span> Karachi, Pakistan</p>
        </div>

        <section id="v055-works" aria-labelledby="v055-works-title">
          <div className="v055-section-header">
            <p className="v055-label">01 / The collection</p>
            <h2 id="v055-works-title">Selected works</h2>
          </div>
          <ol className="v055-works">
            {works.map(({ project, plate, caption }, index) => (
              <li key={project.id}>
                <div className={`v055-plate v055-plate-${plate}`} aria-hidden="true"><span /></div>
                <p className="v055-label">{String(index + 1).padStart(2, '0')} / {caption}</p>
                <h3><GoalLink variantId={variantId} goal="project" label={project.title} href={project.href}>{project.title} <span aria-hidden="true">↗</span></GoalLink></h3>
                <p className="v055-description">{project.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="v055-credits" aria-labelledby="v055-credits-title">
          <div className="v055-section-header">
            <p className="v055-label">02 / The record</p>
            <h2 id="v055-credits-title">Credits</h2>
          </div>
          <dl className="v055-credits">
            {experience.slice(0, 2).map(({ company, title, dates }) => (
              <div key={company}><dt>{company}</dt><dd>{title}</dd><dd className="v055-label">{dates}</dd></div>
            ))}
            <div><dt>MIT EECS</dt><dd>{education[0].degree}<br />{education[1].degree}</dd><dd className="v055-label">BS ’23 / MEng ’25</dd></div>
          </dl>
        </section>

        <footer className="v055-end">
          <div><p className="v055-label">03 / Correspondence</p><h2>Inquiries welcome.</h2></div>
          <div>
            {contacts.map(({ label, href }) => (
              <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
