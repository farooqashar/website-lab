import { useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { coursework, education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v061.css';

const pages = [
  { code: 'IDN', title: 'Identity' },
  { code: 'ENT', title: 'Entry stamps' },
  { code: 'WRK', title: 'Work visas' },
  { code: 'ACD', title: 'Academic endorsements' },
] as const;
const { facts } = profile;

export default function PassportPortfolio() {
  const [page, setPage] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  function turnPage(index: number) {
    setPage(index);
    heading.current?.focus();
  }

  return (
    <main className="v061-passport">
      <div className="passport-desk">
        <article className="passport-book">
          <header className="passport-cover">
            <p>PERSONAL PORTFOLIO · DOCUMENT 061</p>
            <span aria-hidden="true" className="passport-compass">✥</span>
            <h1>Passport</h1>
            <p>{profile.name} · Edition 01</p>
          </header>
          <section className="passport-ticket passport-index">
            <p>BOARDING PASS · 061–A</p>
            <h2>Choose a chapter</h2>
            <div className="passport-pages" role="group" aria-label="Passport pages">
              {pages.map(({ code, title }, index) => (
                <button key={code} type="button" aria-pressed={page === index} onClick={() => turnPage(index)}><strong>{code}</strong> {title}</button>
              ))}
            </div>
          </section>
          <section className="passport-page" aria-labelledby="v061-page">
            <header className="passport-page-heading">
              <h2 id="v061-page" ref={heading} tabIndex={-1} aria-live="polite">{pages[page].title}</h2>
              <span>0{page + 1} / 04</span>
            </header>
            {page === 0 && (
              <>
                <div className="passport-id">
                  <img src={profile.photos.avatar} alt={profile.name} />
                  <dl>
                    <dt>Bearer</dt><dd>{profile.name}</dd>
                    <dt>Occupation</dt><dd>{profile.headline}</dd>
                    <dt>Place of origin</dt><dd>{facts.birthplace}</dd>
                    <dt>Home base</dt><dd>{facts.location}</dd>
                  </dl>
                </div>
                <p>{profile.about}</p>
                <p className="passport-mrz" aria-label="Decorative machine-readable identity lines">
                  <span aria-hidden="true">P&lt;PORTFOLIO&lt;&lt;{profile.name.toUpperCase().split(' ').reverse().join('<<')}&lt;&lt;&lt;&lt;<br />061&lt;&lt;SPECIMEN&lt;&lt;NOT&lt;A&lt;TRAVEL&lt;DOCUMENT</span>
                </p>
              </>
            )}
            {page === 1 && (
              <>
                <p className="passport-count">{facts.countriesTraveled} countries · {facts.usStatesAndTerritoriesVisited} U.S. states and territories</p>
                {lifeHappenings.map(({ chapter, events }) => (
                  <details key={chapter} className="passport-stamp">
                    <summary>{chapter} <span>· {events.length} entries</span></summary>
                    <ul>{events.map((event) => <li key={event}>{event}</li>)}</ul>
                  </details>
                ))}
              </>
            )}
            {page === 2 && experience.map(({ company, title, location, dates, highlights }) => (
              <article key={company} className="passport-visa">
                <small>{dates} · {location}</small>
                <h3>{company}</h3><p>{title}</p><p>{highlights[0]}</p>
              </article>
            ))}
            {page === 3 && (
              <>
                {education.filter(({ school }) => school.startsWith('Massachusetts Institute of Technology')).map(({ degree, school, dates }) => (
                  <article key={degree} className="passport-visa"><small>{dates}</small><h3>{degree}</h3><p>{school}</p></article>
                ))}
                <details className="passport-stamp"><summary>Selected coursework</summary><p>{coursework.join(' · ')}</p></details>
              </>
            )}
          </section>
        </article>
        <aside className="passport-tickets" aria-label="Boarding passes">
          <section className="passport-ticket">
            <p>BOARDING PASS · 061–B</p>
            <h2>Open projects</h2>
            <ul>{recentProjects.map(({ id, title, href }) => <li key={id}><GoalLink variantId={61} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>)}</ul>
          </section>
          <section className="passport-ticket">
            <p>DEPARTURE STUB · 061–C</p>
            <h2>Take it with you</h2>
            <GoalLink variantId={61} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={61} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </section>
        </aside>
      </div>
    </main>
  );
}
