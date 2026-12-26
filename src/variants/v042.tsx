import { useState, type CSSProperties } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v042.css';

interface Card {
  id: string;
  kind: 'Project' | 'Milestone';
  rarity: string;
  title: string;
  detail: string;
  stats: readonly string[];
  mark: string;
  color: string;
  href?: string;
}

const variantId = 42;
const filters = ['All', 'Project', 'Milestone'] as const;
const cards: readonly Card[] = [
  ...recentProjects.map((project, index): Card => ({
    id: project.id, kind: 'Project', rarity: ['Holo', 'Rare', 'Standard'][index % 3], title: project.title,
    detail: project.description, stats: project.tags, mark: project.glyph, color: project.color, href: project.href,
  })),
  { id: 'mit', kind: 'Milestone', rarity: 'Holo', title: 'MIT EECS', detail: education[0].degree, stats: [education[0].dates, education[1].dates], mark: 'M', color: '#872542' },
  { id: 'santai', kind: 'Milestone', rarity: 'Rare', title: experience[0].company, detail: experience[0].highlights[0], stats: [experience[0].title, experience[0].location], mark: 'S', color: '#4643ac' },
  { id: 'long-island', kind: 'Milestone', rarity: 'Standard', title: lifeHappenings[1].chapter, detail: lifeHappenings[1].events[0], stats: [profile.facts.hometown], mark: 'LI', color: '#1d5f61' },
];
const email = profile.contactLinks[0];

export default function TradingCardDeck() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [order, setOrder] = useState(cards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const deck = order.filter((card) => filter === 'All' || card.kind === filter);
  const card = deck[index];

  function shuffle() {
    if (!card || deck.length < 2) return;
    const next = [...deck];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    if (next[0] === card) next.push(...next.splice(0, 1));
    setOrder([...next, ...order.filter((item) => !deck.includes(item))]);
    setIndex(0);
    setFlipped(false);
  }

  return (
    <main className="v042-root">
      <div className="v042-shell">
        <header className="v042-header">
          <span>AF<span aria-hidden="true">◆</span>TCG / Series 01</span>
          <nav aria-label="Quick access">
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v042-table">
          <section className="v042-intro">
            <p className="v042-kicker">First edition / {cards.length} cards</p>
            <h1>Career<br /> <em>Deck.</em></h1>
            <p>A playable portfolio of projects and milestones by {profile.name}. Draw a card, then flip it to read the backstory.</p>
            <div className="v042-controls" role="group" aria-label="Filter deck">
              {filters.map((kind) => (
                <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => { setFilter(kind); setIndex(0); setFlipped(false); }}>
                  {kind === 'All' ? 'All cards' : `${kind}s`}
                </button>
              ))}
            </div>
            <div className="v042-actions">
              <button type="button" disabled={deck.length < 2} onClick={() => { setIndex((index + 1) % deck.length); setFlipped(false); }}>Draw next <span aria-hidden="true">→</span></button>
              <button type="button" disabled={deck.length < 2} onClick={shuffle}>Shuffle</button>
            </div>
            <p className="v042-count" role="status">{card ? `Card ${index + 1} of ${deck.length} · ${card.title}` : 'No cards in this deck.'}</p>
            <details className="v042-catalog">
              <summary>All project links</summary>
              <ul>{recentProjects.map((project) => <li key={project.id}><GoalLink variantId={variantId} goal="project" label={project.title} href={project.href} target="_blank" rel="noreferrer">{project.title} ↗</GoalLink></li>)}</ul>
            </details>
          </section>

          {card && (
            <article className="v042-frame" data-rarity={card.rarity} style={{ '--card-tint': card.color } as CSSProperties}>
              <button className="v042-face" type="button" aria-label={`Flip ${card.title} to ${flipped ? 'front' : 'back'}`} aria-describedby={flipped ? 'v042-card-back' : undefined} onClick={() => setFlipped(!flipped)}>
                <span className="v042-card-meta"><span>{card.kind}</span><span>{card.rarity} ✦</span></span>
                {flipped ? (
                  <span className="v042-back" id="v042-card-back">
                    <strong>{card.title}</strong>
                    <span>{card.detail}</span>
                    <span className="v042-stats">{card.stats.map((stat) => <small key={stat}>{stat}</small>)}</span>
                  </span>
                ) : (
                  <>
                    <span className="v042-art">
                      {card.kind === 'Milestone' && <img src={profile.photos.portrait} alt="" />}
                      <span aria-hidden="true">{card.mark}</span>
                    </span>
                    <strong className="v042-name">{card.title}</strong>
                  </>
                )}
                <span className="v042-flip"><span aria-hidden="true">↻</span> {flipped ? 'Show front' : 'Flip for stats'}</span>
              </button>
              {card.href && <GoalLink className="v042-visit" variantId={variantId} goal="project" label={card.title} href={card.href} target="_blank" rel="noreferrer">Open project ↗</GoalLink>}
            </article>
          )}
        </div>
      </div>
    </main>
  );
}
