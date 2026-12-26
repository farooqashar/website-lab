import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v045.css';

interface Capsule {
  id: string;
  rarity: 'Common' | 'Rare' | 'SSR';
  kind: 'Project' | 'Work' | 'Life';
  title: string;
  detail: string;
  href?: string;
}

const variantId = 45;
const email = profile.contactLinks[0];
const rarities = ['Rare', 'Common', 'Common', 'SSR'] as const;
const capsules: readonly Capsule[] = [
  ...recentProjects.map((project, index): Capsule => ({
    id: project.id, rarity: rarities[index % rarities.length], kind: 'Project',
    title: project.title, detail: project.description, href: project.href,
  })),
  { id: 'work', rarity: 'Rare', kind: 'Work', title: experience[0].company, detail: `${experience[0].title}. ${experience[0].highlights[0]}.` },
  { id: 'life', rarity: 'Common', kind: 'Life', title: lifeHappenings[1].chapter, detail: lifeHappenings[1].events[0] + '.' },
  { id: 'mit', rarity: 'SSR', kind: 'Life', title: 'MIT EECS', detail: education.slice(0, 2).map(({ degree, dates }) => `${degree} (${dates})`).join(' · ') },
];

export default function GachaCapsuleMachine() {
  const [pending, setPending] = useState<Capsule | null>(null);
  const [revealed, setRevealed] = useState<Capsule | null>(null);
  const [collection, setCollection] = useState<Capsule[]>([]);
  const reveal = useRef<HTMLDivElement>(null);
  const remaining = capsules.filter((capsule) => !collection.includes(capsule));

  useEffect(() => {
    if (!pending) return;
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550;
    const timer = window.setTimeout(() => {
      setCollection((items) => [...items, pending]);
      setRevealed(pending);
      setPending(null);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    if ((pending || revealed) && window.matchMedia('(max-width: 710px)').matches) {
      reveal.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [pending, revealed]);

  function dispense() {
    if (pending || !remaining.length) return;
    setPending(remaining[Math.floor(Math.random() * remaining.length)]);
  }

  function reset() {
    setCollection([]);
    setRevealed(null);
  }

  return (
    <main className="v045-root">
      <div className="v045-wrap">
        <header className="v045-header">
          <span>AF <b>✦</b> Capsule Club</span>
          <nav aria-label="Quick links">
            <a href="#v045-direct">View all projects ↓</a>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v045-arcade">
          <section className="v045-intro">
            <p className="v045-kicker">Series 045 <span>Free play</span></p>
            <h1>Pocket<br /> <em>Surprises!</em></h1>
            <p>Turn the crank for a little piece of {profile.name}’s story. Every capsule holds a real project, job, or milestone.</p>
          </section>

          <section className="v045-machine" aria-label="Capsule machine" data-dispensing={Boolean(pending)}>
            <div className="v045-marquee"><span aria-hidden="true">✷</span> Pocket Edition <span aria-hidden="true">✷</span></div>
            <div className="v045-globe" aria-hidden="true">
              {!remaining.length && <p>Sold out!</p>}
              {['Common', 'Rare', 'SSR', 'Rare', 'Common', 'SSR', 'Common'].slice(0, Math.min(7, remaining.length)).map((rarity, index) => (
                <span className="v045-ball" key={index} data-rarity={rarity} />
              ))}
            </div>
            <div className="v045-controls">
              <button className="v045-crank" type="button" onClick={dispense} aria-disabled={Boolean(pending) || !remaining.length}>
                <span aria-hidden="true">↻</span> Turn the crank
              </button>
              <span className="v045-counter">{remaining.length} inside</span>
            </div>
            <div className="v045-chute" aria-hidden="true">
              {pending || revealed ? <span className="v045-ball" data-rarity={(pending ?? revealed)?.rarity} /> : <span>↓</span>}
            </div>
          </section>
          <div className="v045-reveal" ref={reveal} aria-live="polite" aria-atomic="true">
            {pending ? (
              <p>Clink, clink… a capsule is on its way.</p>
            ) : revealed ? (
              <>
                <p className="v045-rarity" data-rarity={revealed.rarity}>{revealed.rarity} ✦ {revealed.kind}</p>
                <h2>{revealed.title}</h2>
                <p>{revealed.detail}</p>
                {revealed.href && <GoalLink variantId={variantId} goal="project" label={revealed.title} href={revealed.href} target="_blank" rel="noreferrer">Open project ↗</GoalLink>}
              </>
            ) : (
              <p>Your first surprise is waiting in the machine.</p>
            )}
          </div>
        </div>

        <section className="v045-shelf" aria-labelledby="v045-collection">
          <div className="v045-shelf-heading">
            <div><p className="v045-kicker">Collection shelf</p><h2 id="v045-collection">Your pulls <span>{collection.length}/{capsules.length}</span></h2></div>
            {!remaining.length && <button type="button" onClick={reset}>Refill the machine ↻</button>}
          </div>
          {collection.length ? (
            <ul>{collection.map((capsule) => (
              <li key={capsule.id}><button type="button" aria-pressed={revealed === capsule} disabled={Boolean(pending)} onClick={() => setRevealed(capsule)}>
                <span className="v045-ball" data-rarity={capsule.rarity} aria-hidden="true" />
                <strong>{capsule.title}</strong><small>{capsule.rarity}</small>
              </button></li>
            ))}</ul>
          ) : <p>No capsules opened yet. No coins needed.</p>}
        </section>

        <section className="v045-direct" id="v045-direct" aria-labelledby="v045-direct-title">
          <p className="v045-kicker">Skip the surprise</p>
          <h2 id="v045-direct-title">Direct links</h2>
          <ul>
            {recentProjects.map((project) => <li key={project.id}><GoalLink variantId={variantId} goal="project" label={project.title} href={project.href} target="_blank" rel="noreferrer">{project.title} ↗</GoalLink></li>)}
            <li><GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink></li>
            <li><GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
