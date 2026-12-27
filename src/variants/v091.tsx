import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById, recentProjects } from '../data/profile';
import './v091.css';

const audiences = [
  { label: 'Teams', heading: 'Make the hard parts run better.', detail: experience[0].highlights[0], project: projectById('lirr-live') },
  { label: 'Founders', heading: 'Build for the people who need it.', detail: experience[0].highlights[1], project: projectById('reading-shelf') },
  { label: 'Recruiters', heading: 'Bring in someone who can own the stack.', detail: experience[1].highlights[1], project: projectById('tried-stack-tools') },
];

export default function SaaSLandingPage() {
  const [choice, setChoice] = useState(0);
  const audience = audiences[choice];

  return (
    <main className="v091-root">
      <header className="v091-nav">
        <span className="v091-brand"><b>af.</b> {profile.name}</span>
        <nav aria-label="Portfolio">
          <GoalLink variantId={91} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live demo ↗</GoalLink>
          <GoalLink variantId={91} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink className="v091-cta" variantId={91} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Get in touch ↗</GoalLink>
        </nav>
      </header>
      <section className="v091-hero">
        <div className="v091-intro">
          <p className="v091-kicker"><i /> Engineering for real users</p>
          <h1>Take it from idea <em>to useful.</em></h1>
          <p>I’m {profile.name}. I build AI agents, the infrastructure behind them, and small tools worth coming back to.</p>
          <GoalLink className="v091-cta" variantId={91} goal="contact" label="Book a meeting" href={profile.contactLinks[6].href}>Book a conversation ↗</GoalLink>
          <a className="v091-text-link" href="#v091-work">Browse the work ↓</a>
        </div>
        <aside className="v091-preview" aria-label="Engineering snapshot">
          <div className="v091-preview-bar"><span>◈</span> / engineering snapshot <small>01 / LIVE PROFILE</small></div>
          <div className="v091-profile">
            <img src={profile.photos.avatar} alt="" />
            <div><strong>{profile.name}</strong><p>{experience[0].title} at {experience[0].company}</p></div>
          </div>
          <div className="v091-proof">
            <div><strong>560+</strong><span>MCP servers listed in the SantAI directory</span></div>
            <div><strong>95+</strong><span>Tickets closed at {experience[1].company}</span></div>
          </div>
          <div className="v091-terminal"><span>✓</span> MIT EECS <span>·</span> {education[0].dates}</div>
        </aside>
      </section>
      <section className="v091-use" aria-labelledby="v091-use-heading">
        <div>
          <p className="v091-kicker">01 / Find your angle</p>
          <h2 id="v091-use-heading">Why work together?</h2>
          <div className="v091-switch" role="group" aria-label="Audience">
            {audiences.map(({ label }, index) => <button key={label} type="button" aria-pressed={index === choice} onClick={() => setChoice(index)}>For {label}</button>)}
          </div>
        </div>
        <div className="v091-panel" aria-live="polite">
          <h3>{audience.heading}</h3>
          <p>{audience.detail}</p>
          <GoalLink variantId={91} goal="project" label={audience.project.title} href={audience.project.href}>Try {audience.project.title} ↗</GoalLink>
        </div>
      </section>
      <section className="v091-work" id="v091-work" aria-labelledby="v091-work-heading">
        <p className="v091-kicker">02 / Out in the world</p>
        <h2 id="v091-work-heading">Built to be used.</h2>
        <div className="v091-grid">
          {recentProjects.slice(0, 3).map((project) => (
            <article key={project.id}>
              <span className="v091-glyph">{project.glyph}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <GoalLink variantId={91} goal="project" label={project.title} href={project.href}>{project.linkLabel} ↗</GoalLink>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
