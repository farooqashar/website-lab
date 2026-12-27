import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, lifeHappenings, profile, projectById } from '../data/profile';
import './v028.css';

const snapshots = [
  { title: profile.name, date: profile.facts.birthday + ' · ' + profile.facts.birthplace, image: profile.photos.avatar, alt: profile.name, note: profile.about },
  { title: 'MIT days', date: education[0].dates, image: profile.photos.portrait, alt: 'Portrait of Ashar Farooq', note: education[0].degree + ' · ' + education[0].school },
  { title: 'Back to Pakistan', date: lifeHappenings[2].chapter + ' chapter', image: profile.photos.hero, alt: 'Ashar holding a flag', note: lifeHappenings[2].events[5] },
  { title: earlierProjects[0].title, date: 'From the project archives', image: earlierProjects[0].imageUrl, alt: earlierProjects[0].imageAlt, note: earlierProjects[0].description, href: earlierProjects[0].href },
];

export default function PolaroidCorkboard() {
  const project = projectById('lirr-live');
  const email = profile.contactLinks[0];

  return (
    <main className="v028">
      <div className="cork-frame">
        <header className="cork-heading"><p>BOARD NO. 028 / PERSONAL ARCHIVE</p><h1>Things worth pinning</h1><p>Turn over a Polaroid to read the story on its back.</p></header>
        <div className="cork-collection">
          {snapshots.map(({ title, date, image, alt, note, href }) => (
            <details className="cork-print" key={title}>
              <summary>
                <span className="cork-picture"><img src={image} alt={alt} /></span>
                <span className="cork-caption"><strong>{title}</strong><span className="cork-front-text">↻ Turn over</span><span className="cork-back-text">↺ Turn back</span></span>
              </summary>
              <div className="cork-note">
                <p className="cork-date">{date}</p>
                <p>{note}</p>
                {href && <GoalLink variantId={28} goal="project" label={title} href={href}>View this build ↗</GoalLink>}
              </div>
            </details>
          ))}
          <section className="cork-index" aria-labelledby="v028-index">
            <p>KEEP HANDY / INDEX CARD</p>
            <h2 id="v028-index">At a glance</h2>
            <ul>
              <li><GoalLink variantId={28} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></li>
              <li><GoalLink variantId={28} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink></li>
              <li><GoalLink variantId={28} goal="contact" label={email.label} href={email.href}>Write to Ashar ↗</GoalLink></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
