import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById, recentProjects, skills } from '../data/profile';
import './v041.css';

const variantId = 41;
const folios = ['Attributes', 'Equipment', 'Quest log'] as const;
const attributes = [
  { name: 'Artifice', icon: '⚙', bonus: 5, detail: 'Building useful software' },
  { name: 'Lore', icon: '✦', bonus: 4, detail: 'Research and study' },
  { name: 'Wayfinding', icon: '✥', bonus: 3, detail: 'Exploring new places' },
] as const;
const featured = projectById('lirr-live');
const email = profile.contactLinks[0];

export default function RPGCharacterSheet() {
  const [folio, setFolio] = useState<(typeof folios)[number]>('Attributes');
  const [equipment, setEquipment] = useState<number>(0);
  const [roll, setRoll] = useState<{ attribute: (typeof attributes)[number]; die: number }>();
  const total = roll ? roll.die + roll.attribute.bonus : 0;

  return (
    <main className="v041-root">
      <div className="v041-sheet">
        <header className="v041-heading">
          <p className="v041-kicker">The Adventurer’s Register <span aria-hidden="true">✦</span> Folio 041</p>
          <h1>Character Sheet</h1>
          <nav aria-label="Direct profile links">
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="project" label={featured.title} href={featured.href} target="_blank" rel="noreferrer">Project ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>

        <div className="v041-dossier">
          <aside className="v041-character">
            <figure>
              <img src={profile.photos.avatar} alt={profile.name} />
              <figcaption aria-hidden="true">AF</figcaption>
            </figure>
            <p className="v041-kicker">Registered adventurer</p>
            <h2>{profile.name}</h2>
            <dl>
              <div><dt>Class</dt><dd>Software Engineer</dd></div>
              <div><dt>Origin</dt><dd>{profile.facts.birthplace}</dd></div>
              <div><dt>Home base</dt><dd>{profile.facts.location}</dd></div>
              <div><dt>Guild</dt><dd>{experience[0].company} · MIT EECS</dd></div>
            </dl>
          </aside>

          <section className="v041-folio" aria-label="Character dossier">
            <div className="v041-index" role="group" aria-label="Dossier sections">
              {folios.map((name, index) => (
                <button key={name} type="button" aria-pressed={folio === name} onClick={() => setFolio(name)}><span>0{index + 1}</span> {name}</button>
              ))}
            </div>
            {folio === 'Attributes' && (
              <>
                <p className="v041-kicker">I. The ability ledger</p>
                <h2>Test your mettle.</h2>
                <p>Roll a twenty-sided die, add the attribute modifier, and see if you meet the target of 15.</p>
                <div className="v041-stats">
                  {attributes.map((attribute) => (
                    <button key={attribute.name} type="button" onClick={() => setRoll({ attribute, die: 1 + Math.floor(Math.random() * 20) })} aria-label={`Roll ${attribute.name}`}>
                      <span className="v041-sigil" aria-hidden="true">{attribute.icon}</span>
                      <strong>+{attribute.bonus}</strong>
                      <b>{attribute.name}</b>
                      <small>{attribute.detail}</small>
                    </button>
                  ))}
                </div>
                <p className="v041-roll" role="status" data-result={roll ? total >= 15 ? 'pass' : 'miss' : undefined}>
                  <span className="v041-die" aria-hidden="true" />
                  {roll ? <span><strong>{roll.attribute.name}: {roll.die} + {roll.attribute.bonus} = {total}.</strong> {total >= 15 ? 'Check passed!' : 'Check missed. Roll again?'}</span> : 'Awaiting your first roll'}
                </p>
              </>
            )}
            {folio === 'Equipment' && (
              <>
                <p className="v041-kicker">II. The pack</p>
                <h2>Tools of the trade.</h2>
                <p>Pick an equipment slot to inspect the skills inside.</p>
                <div className="v041-slots" role="group" aria-label="Equipment slots">
                  {skills.map(({ group }, index) => (
                    <button key={group} type="button" aria-pressed={equipment === index} onClick={() => setEquipment(index)}>{group}</button>
                  ))}
                </div>
                <h3>{skills[equipment].group}</h3>
                <ul className="v041-tags">{skills[equipment].tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </>
            )}
            {folio === 'Quest log' && (
              <>
                <p className="v041-kicker">III. The chronicle</p>
                <h2>Quest log.</h2>
                <ul className="v041-quests">
                  <li><strong>{experience[0].company} · Active quest</strong><p>{experience[0].title} — {experience[0].highlights[0]}</p></li>
                  {education.slice(0, 2).map(({ degree, dates }) => <li key={degree}><strong>MIT · {dates}</strong><p>{degree}</p></li>)}
                  {experience.slice(1).map(({ company, title, dates }) => <li key={company}><strong>{company} · {dates}</strong><p>{title}</p></li>)}
                  {recentProjects.map(({ id, title, description, href }) => (
                    <li key={id}><GoalLink variantId={variantId} goal="project" label={title} href={href} target="_blank" rel="noreferrer">{title} ↗</GoalLink><p>{description}</p></li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
