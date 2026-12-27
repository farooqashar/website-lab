import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import './v026.css';

const guide = [
  { title: 'Profile', program: 'Meet the host', tape: 'PERSONAL / 01' },
  { title: 'Work & MIT', program: 'From campus to the cloud', tape: 'CAREER / 02' },
  { title: 'Projects', program: 'Things that shipped', tape: 'BUILDS / 03' },
  { title: 'Travel & Life', program: 'Four stops along the way', tape: 'TRAVEL / 04' },
  { title: 'Contact & Résumé', program: 'Stay tuned', tape: 'SIGN-OFF / 05' },
];

const number = (channel: number) => String(channel + 1).padStart(2, '0');

function Program({ channel }: { channel: number }) {
  switch (channel) {
    case 0: return <><img src={profile.photos.portrait} alt={profile.name} /><p><strong>{profile.name}</strong><br />{profile.subtitle}</p><p>{profile.about}</p></>;
    case 1: return <ul>{experience.slice(0, 3).map(({ company, title, dates }) => <li key={company}><strong>{company}</strong> · {title}<br />{dates}</li>)}{education.slice(0, 2).map(({ degree, dates }) => <li key={degree}>{degree} · MIT · {dates}</li>)}</ul>;
    case 2: return <ul>{recentProjects.slice(0, 5).map(({ id, title, href }) => <li key={id}><GoalLink variantId={26} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>)}</ul>;
    case 3: return <><p>{profile.facts.countriesTraveled} countries traveled</p><ul>{lifeHappenings.map(({ chapter, events }) => <li key={chapter}><strong>{chapter}</strong> · {events[0]}</li>)}</ul></>;
    case 4: return <><p>Thanks for watching. Here’s how to reach the host.</p><ul><li><GoalLink variantId={26} goal="resume" label="Résumé" href={profile.resumeUrl}>Open résumé PDF ↗</GoalLink></li>{profile.contactLinks.slice(0, 3).map(({ label, href }) => <li key={label}><GoalLink variantId={26} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>)}</ul></>;
  }
}

export default function VhsTvGuide() {
  const [channel, setChannel] = useState(0);
  const project = projectById('lirr-live');
  const email = profile.contactLinks[0];

  function step(direction: -1 | 1) {
    setChannel((current) => (current + direction + guide.length) % guide.length);
  }

  return (
    <main className="v026">
      <div className="vhs-layout">
        <header className="vhs-banner"><p>VIDEO HOME SYSTEM / VOLUME 026</p><h1>Farooq After Hours</h1><p>A personal broadcast on five channels.</p></header>
        <div className="vhs-console">
          <div className="vhs-controls"><span>● POWER</span><div><button type="button" onClick={() => step(-1)}>CH −</button><button type="button" onClick={() => step(1)}>CH +</button></div><span>HI-FI STEREO</span></div>
          <section className="vhs-tube" aria-labelledby="v026-channel">
            <div className="vhs-osd"><span>▶ PLAY</span><span>SP</span></div>
            <h2 id="v026-channel" aria-live="polite">CH {number(channel)} · {guide[channel].title}</h2>
            <div className="vhs-program"><Program channel={channel} /></div>
          </section>
        </div>
        <section className="vhs-guide" aria-labelledby="v026-guide">
          <h2 id="v026-guide">TV Guide <span>/ tape library</span></h2>
          <ul>{guide.map(({ title, program, tape }, index) => <li key={title}><button type="button" aria-pressed={channel === index} onClick={() => setChannel(index)}><span>CH {number(index)}</span><strong>{title}</strong><small>{program}</small><i>{tape}</i></button></li>)}</ul>
        </section>
        <nav className="vhs-jacks" aria-label="Direct portfolio links">
          <GoalLink variantId={26} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
          <GoalLink variantId={26} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={26} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </nav>
      </div>
    </main>
  );
}
