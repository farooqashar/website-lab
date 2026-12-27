import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, recentProjects, skillGroup } from '../data/profile';
import './v097.css';

const [current, dispel, uliza] = experience;
const evidence = [
  { role: current, summary: 'Builds AI agents, an MCP directory, and AWS and Cloudflare infrastructure.' },
  { role: dispel, summary: 'Scaled backend job queues and closed 95+ tickets across product and infrastructure.' },
  { role: uliza, summary: 'Built audio language classifiers and transcription tooling for language preservation.' },
];
const intro = `${profile.name} is a ${current.title} at ${current.company}, building AI agents and cloud infrastructure. At SantAI, he built the hosting platform for users' AI-generated apps. He holds BS and MEng degrees from MIT EECS and is based on ${profile.facts.location}. Explore his work at ${profile.siteUrl}`;

export default function RecruiterBrief() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'unavailable'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(intro);
      setStatus('copied');
    } catch {
      setStatus('unavailable');
    }
  }

  return (
    <main className="v097-root">
      <div className="v097-sheet">
        <p className="v097-mast"><span>ENGINEERING DOSSIER</span><span>READ TIME / 30 SEC</span></p>
        <header className="v097-header">
          <img src={profile.photos.avatar} alt={profile.name} />
          <div>
            <h1>{profile.name}</h1>
            <p><strong>{current.title} · {current.company}</strong></p>
            <p>MIT EECS (BS ’23, MEng ’25) &nbsp; / &nbsp; {profile.facts.location}</p>
          </div>
          <nav aria-label="Recruiter actions">
            <GoalLink className="v097-primary" variantId={97} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            <GoalLink variantId={97} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Email ↗</GoalLink>
            <GoalLink variantId={97} goal="contact" label="Book a meeting" href={profile.contactLinks[6].href}>Book a meeting ↗</GoalLink>
          </nav>
        </header>
        <dl className="v097-metrics" aria-label="Outcomes and credentials">
          <div><dt>MCP servers listed in the directory he built at {current.company}</dt><dd>560+</dd></div>
          <div><dt>Tickets closed at {dispel.company}</dt><dd>95+</dd></div>
          <div><dt>Best test accuracy on language detection at {uliza.company}</dt><dd>99.7%</dd></div>
        </dl>
        <div className="v097-columns">
          <section aria-labelledby="v097-experience">
            <h2 id="v097-experience"><span>01</span> Experience at a glance</h2>
            <ul className="v097-roles">
              {evidence.map(({ role, summary }) => <li key={role.company}>
                <p><strong>{role.company}</strong><small>{role.dates}</small></p>
                <p>{role.title}</p>
                <p>{summary}</p>
              </li>)}
            </ul>
          </section>
          <section aria-labelledby="v097-projects">
            <h2 id="v097-projects"><span>02</span> Selected shipped work</h2>
            <ul className="v097-projects">
              {recentProjects.slice(0, 4).map((project, index) => <li key={project.id}>
                <span>0{index + 1}</span><GoalLink variantId={97} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink><small>{project.linkLabel}</small>
              </li>)}
            </ul>
            <h2><span>03</span> Skills in use</h2>
            <ul className="v097-tags">{[...skillGroup('Languages').tags.slice(0, 3), ...skillGroup('AI').tags.slice(0, 3), 'AWS', 'Cloudflare', 'Docker'].map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </section>
        </div>
        <footer className="v097-forward">
          <p>Passing this along to a teammate?</p>
          <button type="button" onClick={copy}>Copy 1-paragraph intro</button>
          <p className="v097-status" role="status">{status === 'copied' ? 'Intro copied.' : status === 'unavailable' ? 'Clipboard unavailable. Select the intro below to copy it.' : ''}</p>
          {status === 'unavailable' && <p className="v097-manual">{intro}</p>}
        </footer>
      </div>
    </main>
  );
}
