import { useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import './v023.css';

const records = ['Bio', 'Experience', 'Education', 'Projects', 'Life happenings'] as const;

function RecordData({ record }: { record: typeof records[number] }) {
  switch (record) {
    case 'Bio': return (
      <><p className="crt-subhead">{profile.subtitle}</p><p>{profile.about}</p><p>Home node: {profile.facts.location} / Origin node: {profile.facts.birthplace}</p></>
    );
    case 'Experience': return <ul>{experience.map(({ company, title, dates }) => <li key={company}><strong>{company}</strong><p>{title} · {dates}</p></li>)}</ul>;
    case 'Education': return <ul>{education.map(({ degree, school, dates }) => <li key={degree}><strong>{degree}</strong><p>{school} · {dates}</p></li>)}</ul>;
    case 'Projects': return (
      <ul>{recentProjects.map(({ id, title, href, description }) => <li key={id}><GoalLink variantId={23} goal="project" label={title} href={href}>{title} ↗</GoalLink><p>{description}</p></li>)}</ul>
    );
    case 'Life happenings': return (
      <ul>{lifeHappenings.map(({ chapter, events }) => <li key={chapter}><details><summary>{chapter}</summary>{events.map((event) => <p key={event}>{event}</p>)}</details></li>)}</ul>
    );
  }
}

export default function GreenMainframe() {
  const [index, setIndex] = useState(0);
  const record = records[index];
  const email = profile.contactLinks[0];
  const project = projectById('lirr-live');

  function selectKey(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || !/^[1-5]$/.test(event.key)) return;
    setIndex(Number(event.key) - 1);
  }

  return (
    <main className="v023">
      <div className="crt-case">
        <header className="crt-serial"><span>AF / PERSONNEL SYSTEM</span><span>MODEL 023 <i aria-hidden="true" /></span></header>
        <div className="crt-glass" onKeyDown={selectKey}>
          <header className="crt-boot">
            <p><span>SESSION 0001</span><span>● LINK ACTIVE</span></p>
            <h1>{profile.name}</h1>
            <p>Personnel records / read-only access</p>
          </header>
          <div className="crt-workspace">
            <nav aria-label="Numbered personnel records">
              <p>&gt; RECORD SELECT</p>
              {records.map((label, i) => (
                <button key={label} type="button" aria-keyshortcuts={String(i + 1)} aria-pressed={i === index} onClick={() => setIndex(i)}>[{i + 1}] {label}</button>
              ))}
              <small>With focus in the console, type 1–5 or select a record.</small>
            </nav>
            <section aria-labelledby="v023-record" className="crt-readout">
              <h2 id="v023-record" aria-live="polite">0{index + 1} // {record}</h2>
              <RecordData record={record} />
              <p className="crt-end">EOF <span aria-hidden="true">▉</span></p>
            </section>
          </div>
          <footer>
            <GoalLink variantId={23} goal="project" label={project.title} href={project.href}>Open {project.title} ↗</GoalLink>
            <GoalLink variantId={23} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            <GoalLink variantId={23} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
          </footer>
        </div>
      </div>
    </main>
  );
}
