import { useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import './v010.css';

type Listing = { title: string; description: string; response?: ReactNode };

const [featured] = recentProjects;
const personal: readonly string[] = ['ashar-travel', 'ashar-things', 'birthday-haul'];
const { facts, nowUpdate } = profile;
const email = profile.contactLinks.find(({ label }) => label === 'Email');
const meeting = profile.contactLinks.find(({ label }) => label === 'Book a Meeting');

const departments: { id: string; name: string; tab: string; listings: Listing[] }[] = [
  {
    id: 'collaborations', name: 'HELP WANTED / COLLABORATIONS', tab: 'Collaborations',
    listings: [
      { title: 'Small-tool collaborators', description: nowUpdate.contactPrompt,
        response: email && <GoalLink variantId={10} goal="contact" label={email.label} href={email.href}>Reply by email ↗</GoalLink> },
      { title: 'Shop talk', description: 'Compare notes on software, side projects, or what you’re building next.',
        response: meeting && <GoalLink variantId={10} goal="contact" label={meeting.label} href={meeting.href}>Book a conversation ↗</GoalLink> },
    ],
  },
  {
    id: 'projects', name: 'PROJECTS & BUILDS', tab: 'Projects',
    listings: recentProjects.filter(({ id }) => !personal.includes(id)).map(({ title, description, linkLabel, href }) => ({
      title, description,
      response: <GoalLink variantId={10} goal="project" label={title} href={href}>{linkLabel} ↗</GoalLink>,
    })),
  },
  {
    id: 'experience', name: 'EXPERIENCE & CREDENTIALS', tab: 'Experience',
    listings: [
      ...experience.slice(0, 2).map(({ company, title, dates, location }) => ({
        title: company, description: `${title} · ${location} · ${dates}`,
      })),
      { title: 'MIT degrees on file', description: education.slice(0, 2).map(({ degree, dates }) => `${degree} (${dates})`).join(' • '),
        response: <GoalLink variantId={10} goal="resume" label="Résumé" href={profile.resumeUrl}>Full résumé ↗</GoalLink> },
    ],
  },
  {
    id: 'personal', name: 'PERSONAL & TRAVEL', tab: 'Personal',
    listings: [
      { title: 'From Karachi to Long Island', description: `Born in ${facts.birthplace}; hometown ${facts.hometown}. ${facts.countriesTraveled} countries and ${facts.usStatesAndTerritoriesVisited} U.S. states and territories visited.` },
      ...recentProjects.filter(({ id }) => personal.includes(id)).map(({ title, description, href }) => ({
        title, description,
        response: <GoalLink variantId={10} goal="project" label={title} href={href}>See listing ↗</GoalLink>,
      })),
    ],
  },
];

export default function ClassifiedBoard() {
  const [category, setCategory] = useState('all');
  const [clipped, setClipped] = useState<readonly string[]>([]);
  const visible = category === 'all' ? departments : departments.filter(({ id }) => id === category);

  return (
    <main className="v010-classifieds">
      <div className="newspaper">
        <header className="masthead">
          <div className="edition"><span>Farooq Personal Press</span><span>{facts.location}</span><span>Edition 010 / Classified desk</span></div>
          <h1>The Classifieds</h1>
          <div className="subline">
            <p>Notices &amp; small advertisements from <strong>{profile.name}</strong></p>
            <nav aria-label="Quick replies">
              <GoalLink variantId={10} goal="project" label={featured.title} href={featured.href}>{featured.title} ↗</GoalLink>
              <GoalLink variantId={10} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
              {email && <GoalLink variantId={10} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>}
            </nav>
          </div>
        </header>

        <div className="controls">
          <fieldset>
            <legend>Browse listings</legend>
            {[{ id: 'all', tab: 'All ads' }, ...departments].map(({ id, tab }) => (
              <label key={id}><input type="radio" name="v010-category" checked={category === id} onChange={() => setCategory(id)} /><span>{tab}</span></label>
            ))}
          </fieldset>
          <p className="edition" aria-live="polite">{visible.reduce((total, department) => total + department.listings.length, 0)} notices</p>
        </div>

        <div className="classified-page" data-filtered={category !== 'all'}>
          {visible.map(({ id, name, listings }) => (
            <section className="department" key={id} aria-labelledby={`v010-${id}`}>
              <h2 id={`v010-${id}`}>{name}</h2>
              <div className="listings">
                {listings.map(({ title, description, response }, index) => (
                  <article className="advert" key={title}>
                    <p className="edition">Ad {String(departments.findIndex((department) => department.id === id) + 1).padStart(2, '0')}.{String(index + 1).padStart(2, '0')}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    {response && <p className="response">{response}</p>}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="notice">
          <div className="notice-head">
            <div><p className="edition">Community notice / Contact strip</p><h2>Take a tab.</h2></div>
            <p>Use any tab to get in touch. It stays usable after clipping.</p>
          </div>
          <nav className="tearoffs" aria-label="Tear-off contact links">
            {profile.contactLinks.map(({ label, href }) => {
              const isClipped = clipped.includes(label);
              return (
                <GoalLink key={label} className="tearoff" data-clipped={isClipped} variantId={10} goal="contact" label={label} href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noopener'}
                  onClick={(event) => {
                    if (!event.defaultPrevented) setClipped((previous) => previous.includes(label) ? previous : [...previous, label]);
                  }}>
                  <strong>{label} ↗</strong>
                  <span>{isClipped ? 'Clipped' : profile.name}</span>
                </GoalLink>
              );
            })}
          </nav>
        </footer>
      </div>
    </main>
  );
}
