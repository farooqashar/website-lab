import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById, recentProjects } from '../data/profile';
import './v059.css';

const variantId = 59;
const [email, , linkedin] = profile.contactLinks;
const [current] = experience;

export default function QuietSerif() {
  return (
    <main className="v059">
      <div className="v059-page">
        <header>
          <p className="v059-label">A personal introduction</p>
          <nav aria-label="Portfolio links">
            <a href="#v059-work">Selected work</a>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email</GoalLink>
          </nav>
        </header>
        <div className="v059-opening">
          <div>
            <p className="v059-label">Karachi &amp; Long Island</p>
            <h1>{profile.name}</h1>
            <p className="v059-subtitle">Software engineer and an avid traveler.</p>
          </div>
          <figure>
            <img src={profile.photos.portrait} alt="Portrait of Ashar Farooq" />
            <figcaption>Ashar Farooq</figcaption>
          </figure>
        </div>

        <section className="v059-prose" aria-label="A little about Ashar">
          <p>{profile.about}</p>
          <p>Today I’m a {current.title} at {current.company} in {current.location}, building AI agents and the infrastructure they run on. At MIT, I completed a bachelor’s in computer science and engineering and a master’s in electrical engineering and computer science.</p>
          <p>When I’m away from the keyboard, I like to see what’s beyond the next stop. So far that has meant {profile.facts.countriesTraveled} countries and {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories, with a map that I update as I go.</p>
        </section>

        <section id="v059-work" className="v059-work" aria-labelledby="v059-work-title">
          <p className="v059-label">A short list</p>
          <h2 id="v059-work-title">Selected work</h2>
          <ul>
            {[...recentProjects.slice(0, 2), projectById('ashar-travel')].map(({ id, title, description, href }) => (
              <li key={id}>
                <GoalLink variantId={variantId} goal="project" label={title} href={href}>{title}</GoalLink>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <footer>
          <p>{profile.nowUpdate.contactPrompt}</p>
          <nav aria-label="Correspondence">
            {[email, linkedin].map(({ label, href }) => <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href}>{label}</GoalLink>)}
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé (PDF)</GoalLink>
          </nav>
        </footer>
      </div>
    </main>
  );
}
