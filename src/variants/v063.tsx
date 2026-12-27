import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById, recentProjects, skills } from '../data/profile';
import './v063.css';

const boards = ['Specials', 'Standing tech menu', 'Experience'] as const;
const featuredProject = projectById('lirr-live');

export default function ChalkboardCafe() {
  const [board, setBoard] = useState<(typeof boards)[number]>('Specials');

  return (
    <main className="v063-cafe">
      <div className="cafe-frame">
        <header className="cafe-sign">
          <span className="cafe-cup" aria-hidden="true">♨</span>
          <p className="cafe-small">Long Island, NY · Board No. 063</p>
          <h1>Farooq’s<br /><em>Coffee Counter</em></h1>
          <p>{profile.name} · {profile.headline}</p>
        </header>
        <nav className="cafe-order" aria-label="Quick orders">
          <span className="cafe-small">Express pickup</span>
          <GoalLink variantId={63} goal="project" label={featuredProject.title} href={featuredProject.href}>{featuredProject.title} ↗</GoalLink>
          <GoalLink variantId={63} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
          <GoalLink variantId={63} goal="contact" label={profile.contactLinks[0].label} href={profile.contactLinks[0].href}>Email ↗</GoalLink>
        </nav>
        <section className="cafe-board" aria-labelledby="v063-board">
          <div className="cafe-filter" role="group" aria-label="Choose chalkboard">
            {boards.map((option) => <button key={option} type="button" aria-pressed={option === board} onClick={() => setBoard(option)}>{option}</button>)}
          </div>
          <h2 id="v063-board" aria-live="polite">{board === 'Specials' ? 'Today’s specials' : board}</h2>
          {board === 'Specials' && <ul className="cafe-items">{recentProjects.map(({ id, title, description, href }, index) => (
            <li key={id}>
              <p className="cafe-small">Special {String(index + 1).padStart(2, '0')}</p>
              <h3><GoalLink variantId={63} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3>
              <p>{description}</p>
            </li>
          ))}</ul>}
          {board === 'Standing tech menu' && <dl className="cafe-items">{skills.map(({ group, tags }) => (
            <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>
          ))}</dl>}
          {board === 'Experience' && <ul className="cafe-items">{experience.map(({ company, title, dates, highlights }) => (
            <li key={company}><p className="cafe-small">{dates}</p><h3>{company}</h3><p>{title}</p><p>{highlights[0]}</p></li>
          ))}</ul>}
        </section>
        <footer className="cafe-loyalty">
          <div><p className="cafe-small">Coffee Counter · Regulars Club</p><h2>Come by again.</h2></div>
          <span className="cafe-punches" aria-hidden="true">● ● ● ○ ○</span>
          <div className="cafe-links">
            <GoalLink variantId={63} goal="resume" href={profile.resumeUrl}>Take a résumé ↗</GoalLink>
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={63} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
