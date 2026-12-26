import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, recentProjects, skills, type Project } from '../data/profile';
import './v062.css';

function ProjectCourse({ projects, showStack }: { projects: readonly Project[]; showStack: boolean }) {
  return (
    <ul className="menu-dishes">
      {projects.map(({ title, description, tags, href }) => (
        <li key={title}>
          <h3><GoalLink variantId={62} goal="project" label={title} href={href}>{title} ↗</GoalLink></h3>
          <p>{showStack && tags.length ? tags.join(' · ') : description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function TastingMenu() {
  const [showStack, setShowStack] = useState(false);

  return (
    <main className="v062-menu">
      <div className="menu-paper">
        <header className="menu-cover">
          <p className="menu-caption">Chef’s table · Portfolio tasting</p>
          <span aria-hidden="true" className="menu-crest">✾</span>
          <h1>Chez Farooq</h1>
          <p>A six-course introduction to {profile.name}</p>
          <nav className="menu-quick" aria-label="Menu shortcuts">
            <a href="#v062-projects">Projects</a>
            <GoalLink variantId={62} goal="resume" href={profile.resumeUrl}>Résumé PDF ↗</GoalLink>
            <GoalLink variantId={62} goal="contact" label={profile.contactLinks[0].label} href={profile.contactLinks[0].href}>Email ↗</GoalLink>
          </nav>
        </header>
        <nav className="menu-course-index" aria-label="Jump to a course">
          <a href="#v062-chef">01 · About</a>
          <a href="#v062-education">02 · Education</a>
          <a href="#v062-experience">03 · Experience</a>
          <a href="#v062-projects">04 · Projects</a>
          <a href="#v062-archive">05 · Archive</a>
          <a href="#v062-skills">06 · Skills</a>
        </nav>
        <div className="menu-courses">
          <section className="menu-course" id="v062-chef">
            <p className="menu-caption">01 · Amuse-bouche</p><h2>From the chef</h2>
            <p>{profile.about}</p>
            <p className="menu-note">{profile.nowUpdate.items[0].text} <a href={profile.nowUpdate.href}>Read /now ↗</a></p>
          </section>
          <section className="menu-course" id="v062-education">
            <p className="menu-caption">02 · First course</p><h2>Cambridge beginnings</h2>
            <ul className="menu-dishes">{education.map(({ degree, school, dates }) => <li key={degree}><h3>{degree}</h3><p>{school} · {dates}</p></li>)}</ul>
          </section>
          <section className="menu-course" id="v062-experience">
            <p className="menu-caption">03 · Main course</p><h2>Time in the kitchen</h2>
            <ul className="menu-dishes">{experience.map(({ company, title, dates }) => <li key={company}><h3>{company}</h3><p>{title} · {dates}</p></li>)}</ul>
          </section>
          <section className="menu-course" id="v062-projects">
            <p className="menu-caption">04 · Chef’s selection</p><h2>Fresh from the pass</h2>
            <div className="menu-pairing" role="group" aria-label="Project pairing">
              <button type="button" aria-pressed={!showStack} onClick={() => setShowStack(false)}>Tasting notes</button>
              <button type="button" aria-pressed={showStack} onClick={() => setShowStack(true)}>Tech stack</button>
            </div>
            <ProjectCourse projects={recentProjects} showStack={showStack} />
          </section>
          <section className="menu-course" id="v062-archive">
            <p className="menu-caption">05 · Dessert</p><h2>House classics</h2>
            <ProjectCourse projects={earlierProjects.slice(0, 4)} showStack={showStack} />
            <details><summary>More from the archive</summary><ProjectCourse projects={earlierProjects.slice(4)} showStack={showStack} /></details>
          </section>
          <section className="menu-course" id="v062-skills">
            <p className="menu-caption">06 · Digestif</p><h2>The pantry</h2>
            <dl className="menu-dishes">{skills.map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>)}</dl>
          </section>
        </div>
        <footer className="menu-check">
          <p className="menu-caption">Reservations &amp; the check</p>
          <h2>Until next time.</h2>
          <p className="menu-signature">{profile.name}</p>
          <nav className="menu-quick" aria-label="Reservations and résumé">
            <GoalLink variantId={62} goal="resume" href={profile.resumeUrl}>Take-home résumé ↗</GoalLink>
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={62} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}
