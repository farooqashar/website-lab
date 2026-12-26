import { GoalLink } from '../components/GoalLink';
import { lifeHappenings, profile, recentProjects } from '../data/profile';
import './v029.css';

const stamps = ['PK', 'LI', 'MA', 'NY'];
const postmarks = [profile.facts.birthplace, profile.facts.hometown, 'Cambridge, MA', 'New York City'];

export default function PostcardAlbum() {
  const email = profile.contactLinks[0];

  return (
    <main className="v029">
      <header className="album-header"><p>PRIVATE COLLECTION / ALBUM 029</p><h1>Postmarked, Ashar</h1><p>Four places, one return address. Open a postcard to read the note.</p></header>
      <div className="album-book">
        <div className="album-spread" aria-label="Personal postcards">
          {lifeHappenings.map(({ chapter, events }, i) => (
            <details className="album-postcard" key={chapter} data-postmark={stamps[i]}>
              <summary>
                <span className="album-front">
                  <span className="album-postage" aria-hidden="true"><b>{stamps[i]}</b><small>AIR MAIL</small></span>
                  <span className="album-greeting">Greetings from</span>
                  <strong>{chapter}</strong>
                  <span className="album-cancel">{postmarks[i]}</span>
                </span>
                <span className="album-flip"><span>{chapter}</span><span className="album-open">↻ Read postcard</span><span className="album-close">↺ Show front</span></span>
              </summary>
              <div className="album-note">
                <ul>{events.map((event) => <li key={event}>{event}</li>)}</ul>
                <p>— {profile.name}</p>
              </div>
            </details>
          ))}
        </div>
        <section className="album-mail" aria-labelledby="v029-mail">
          <div>
            <p>ENCLOSURES / PROJECT STAMPS</p>
            <h2 id="v029-mail">A second sheet</h2>
            <ul className="album-stamps">{recentProjects.slice(0, 4).map(({ id, glyph, title, href }) => (
              <li key={id}><GoalLink variantId={29} goal="project" label={title} href={href}><span aria-hidden="true">{glyph}</span>{title} ↗</GoalLink></li>
            ))}</ul>
          </div>
          <div className="album-address">
            <p>RETURN ADDRESS</p><h3>{profile.name}</h3><p>{profile.facts.location}</p>
            <GoalLink variantId={29} goal="resume" label="Résumé" href={profile.resumeUrl}>Enclosed: résumé ↗</GoalLink>
            <GoalLink variantId={29} goal="contact" label={email.label} href={email.href}>Send a note ↗</GoalLink>
          </div>
        </section>
      </div>
    </main>
  );
}
