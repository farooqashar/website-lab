import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v054.css';

const variantId = 54;
const [email] = profile.contactLinks;
const [current, previous] = experience;
const train = projectById('lirr-live');
const shelf = projectById('reading-shelf');

export default function SingleColumnManifesto() {
  return (
    <main className="v054">
      <div className="v054-page">
        <header>
          <p className="v054-meta">A working manifesto <span>By {profile.name}</span></p>
          <h1>Stay curious.<br />Make useful things.</h1>
          <p className="v054-lede">Three ideas drawn from a path through Karachi, Long Island, MIT, and software engineering.</p>
          <nav aria-label="Portfolio links">
            <a href="#v054-examples">Projects ↓</a>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
          </nav>
        </header>

        <section>
          <p className="v054-meta">01 / Education</p>
          <h2>Make opportunity by exploring.</h2>
          <blockquote>{profile.about}</blockquote>
          <details>
            <summary>Open the education notes</summary>
            <ul>{education.slice(0, 2).map(({ degree, school, dates }) => (
              <li key={degree}><strong>{degree}</strong><br />{school} · {dates}</li>
            ))}</ul>
          </details>
        </section>

        <section id="v054-examples">
          <p className="v054-meta">02 / Engineering</p>
          <h2>Start with a problem someone actually has.</h2>
          <p>A commuter needs the next track number. A reader wants to find an article again. A team needs its tools to respond quickly and reliably. Good software starts at that point of friction.</p>
          <ul className="v054-projects">
            {[train, shelf].map(({ id, title, href }) => (
              <li key={id}><GoalLink variantId={variantId} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>
            ))}
          </ul>
          <details>
            <summary>Open the engineering examples</summary>
            <ul>
              {[current, previous].map(({ company, title, highlights }) => (
                <li key={company}><strong>{title} at {company}:</strong> {highlights[0]}.</li>
              ))}
              {[train, shelf].map(({ id, title, description }) => (
                <li key={id}><strong>{title}:</strong> {description}</li>
              ))}
            </ul>
          </details>
        </section>

        <section>
          <p className="v054-meta">03 / In progress</p>
          <h2>Leave a little room for what’s next.</h2>
          <p>{profile.nowUpdate.intro}</p>
          <ul>{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul>
          <p><a href={profile.nowUpdate.href}>Read /now ↗</a> · <time dateTime={profile.nowUpdate.date}>{profile.nowUpdate.lastUpdated}</time></p>
        </section>

        <footer>
          <p>{profile.nowUpdate.contactPrompt}</p>
          <p><GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Write to Ashar ↗</GoalLink></p>
        </footer>
      </div>
    </main>
  );
}
