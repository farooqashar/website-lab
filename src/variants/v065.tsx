import { useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, earlierProjects, education, experience, lifeHappenings, profile, projectById, recentProjects, skills } from '../data/profile';
import './v065.css';

const sides = [
  { id: 'a', label: 'Side A', detail: 'Experience & education' },
  { id: 'b', label: 'Side B', detail: 'Projects' },
  { id: 'credits', label: 'Liner credits', detail: 'Skills, activities & life' },
] as const;

export default function VinylLinerNotes() {
  const [side, setSide] = useState(0);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = sides.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    setSide(next);
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
  }

  return (
    <main className="v065-vinyl">
      <div className="vinyl-gatefold">
        <header className="vinyl-cover">
          <div className="vinyl-cover-copy">
            <p className="vinyl-caption">AF-065 · Portfolio Pressing</p>
            <h1>In the<br />Making</h1>
            <p className="vinyl-artist">{profile.name}</p>
            <p>{profile.subtitle}</p>
          </div>
          <div className="vinyl-disc" aria-hidden="true"><div>AF<br />065</div></div>
        </header>
        <div className="vinyl-booklet">
          <nav className="vinyl-access" aria-label="From the sleeve">
            <GoalLink variantId={65} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Lead single: {projectById('lirr-live').title} ↗</GoalLink>
            <GoalLink variantId={65} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
            <GoalLink variantId={65} goal="contact" label={profile.contactLinks[0].label} href={profile.contactLinks[0].href}>Email ↗</GoalLink>
          </nav>
          <div className="vinyl-tabs" role="tablist" aria-label="Liner booklet sections">
            {sides.map(({ id, label, detail }, index) => (
              <button key={id} id={`v065-tab-${id}`} type="button" role="tab" aria-selected={index === side} aria-controls={`v065-panel-${id}`} tabIndex={index === side ? 0 : -1} onClick={() => setSide(index)} onKeyDown={(event) => handleTabKey(event, index)}>
                <strong>{label}</strong><span>{detail}</span>
              </button>
            ))}
          </div>
          <section className="vinyl-panel" id="v065-panel-a" role="tabpanel" aria-labelledby="v065-tab-a" tabIndex={0} hidden={side !== 0}>
            <p className="vinyl-caption">Side A · 33⅓ RPM</p><h2>Work &amp; study</h2>
            <ol className="vinyl-tracks">
              {experience.map(({ company, title, location, dates, highlights }) => (
                <li key={company}><h3>{company}</h3><p className="vinyl-credit">{title} · {location} · {dates}</p><p>{highlights[0]}</p></li>
              ))}
              {education.map(({ degree, school, dates }) => <li key={degree}><h3>{degree}</h3><p className="vinyl-credit">{school} · {dates}</p></li>)}
            </ol>
          </section>
          <section className="vinyl-panel" id="v065-panel-b" role="tabpanel" aria-labelledby="v065-tab-b" tabIndex={0} hidden={side !== 1}>
            <p className="vinyl-caption">Side B · 33⅓ RPM</p><h2>Project tracks</h2>
            <ol className="vinyl-tracks">{recentProjects.map(({ id, title, description, tags, href }) => (
              <li key={id}><h3><GoalLink variantId={65} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3><p>{description}</p><p className="vinyl-credit">{tags.join(' · ')}</p></li>
            ))}</ol>
            <details className="vinyl-bonus">
              <summary>Bonus tracks · Earlier projects</summary>
              <ol className="vinyl-tracks">{earlierProjects.map(({ title, description, href }) => (
                <li key={title}><h3><GoalLink variantId={65} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3><p>{description}</p></li>
              ))}</ol>
            </details>
          </section>
          <section className="vinyl-panel" id="v065-panel-credits" role="tabpanel" aria-labelledby="v065-tab-credits" tabIndex={0} hidden={side !== 2}>
            <p className="vinyl-caption">Personnel &amp; sleeve notes</p><h2>Liner credits</h2>
            <div className="vinyl-notes">
              <section><h3>Instruments</h3><dl>{skills.map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>)}</dl></section>
              <section><h3>Studio roles</h3><dl>{activities.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl></section>
              <section><h3>Recorded in</h3>{lifeHappenings.map(({ chapter, events }) => (
                <details key={chapter}><summary>{chapter}</summary><ul>{events.map((event) => <li key={event}>{event}</li>)}</ul></details>
              ))}</section>
            </div>
          </section>
          <footer className="vinyl-access vinyl-footer">
            <p className="vinyl-caption">AF-065 · Keep in touch</p>
            <GoalLink variantId={65} goal="resume" href={profile.resumeUrl}>Download résumé ↗</GoalLink>
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={65} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </footer>
        </div>
      </div>
    </main>
  );
}
