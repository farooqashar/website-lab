import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v080.css';

const cards = [
  { title: profile.name, topic: 'Intro', image: 'portrait', copy: `${profile.subtitle}. From ${profile.facts.birthplace} and ${profile.facts.location}.` },
  { title: 'Building at SantAI', topic: 'Experience', image: 'avatar', copy: `${experience[0].title} at ${experience[0].company}, working on AI agents and infrastructure. Previously at ${experience[1].company}.` },
  { title: 'Little tools for real life', topic: 'Top projects', image: 'hero', copy: 'A live local train board, a bookshelf for things I read online, and a birthday freebie finder.' },
  { title: 'MIT & research', topic: 'Education', image: 'portrait', copy: `${education[1].degree} and ${education[0].degree}. I also worked as an undergraduate researcher at the ${experience[5].company}.` },
  { title: `${profile.facts.countriesTraveled} countries and counting`, topic: 'Travel', image: 'hero', copy: `Plus ${profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories. I keep a running map of where I’ve been.` },
  { title: 'Let’s connect', topic: 'Contact', image: 'avatar', copy: profile.nowUpdate.contactPrompt },
] as const;
const topProjects = [projectById('lirr-live'), projectById('reading-shelf'), projectById('birthday-haul')];
const travel = projectById('ashar-travel');
const contacts = profile.contactLinks.slice(0, 3);

export default function SwipeDeck() {
  const [index, setIndex] = useState(0);
  const [decisions, setDecisions] = useState<Record<number, 'Saved' | 'Passed'>>({});
  const [offset, setOffset] = useState(0);
  const gesture = useRef<{ pointer: number; x: number; y: number } | null>(null);
  const passButton = useRef<HTMLButtonElement>(null);
  const card = cards[index];
  const saved = Object.values(decisions).filter((decision) => decision === 'Saved').length;
  const last = index === cards.length - 1;
  const finished = last && Boolean(decisions[index]);

  function move(step: number) {
    setIndex((current) => Math.min(cards.length - 1, Math.max(0, current + step)));
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof HTMLElement && event.target.closest('input, select, textarea, [contenteditable]')) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function decide(decision: 'Saved' | 'Passed') {
    setDecisions((previous) => ({ ...previous, [index]: decision }));
    move(1);
  }

  function reset() {
    gesture.current = null;
    setOffset(0);
    setDecisions({});
    setIndex(0);
    passButton.current?.focus();
  }

  function start(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || gesture.current || (event.target instanceof Element && event.target.closest('a, button'))) return;
    gesture.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;
    if (start?.pointer === event.pointerId) setOffset(event.clientX - start.x);
  }

  function finish(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;
    if (start?.pointer !== event.pointerId) return;
    gesture.current = null;
    setOffset(0);
    if (event.type !== 'pointerup') return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 65 && Math.abs(dx) > Math.abs(dy)) decide(dx > 0 ? 'Saved' : 'Passed');
  }

  return (
    <main className="swipe80">
      <header className="head"><strong><span aria-hidden="true">♥</span> Profile Deck</strong><span>Six sides of Ashar</span></header>
      <div className="wrap">
        <nav className="quick" aria-label="Quick links"><strong>Skip the deck</strong><GoalLink variantId={80} goal="project" label={topProjects[0].title} href={topProjects[0].href}>{topProjects[0].title} ↗</GoalLink><GoalLink variantId={80} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink><GoalLink variantId={80} goal="contact" label="Email" href={contacts[0].href}>Email ↗</GoalLink></nav>
        <div className="deck">
          <div className="progress" aria-hidden="true">{cards.map((item, position) => <span key={item.topic} data-current={position === index} />)}</div>
          <div className="deck-meta"><span>PROFILE CARD {index + 1} / {cards.length}</span><span>{saved} saved</span></div>
          <div className="stack">
            <article className="card" aria-labelledby="swipe80-title" data-dragging={offset !== 0} style={{ transform: `translateX(${Math.max(-135, Math.min(135, offset))}px) rotate(${Math.max(-9, Math.min(9, offset / 14))}deg)` }} onPointerDown={start} onPointerMove={drag} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
              <div className="photo"><img src={profile.photos[card.image]} alt="" draggable={false} /><span>{card.topic}</span>{Math.abs(offset) > 34 && <b aria-hidden="true" data-save={offset > 0}>{offset > 0 ? 'SAVE' : 'PASS'}</b>}</div>
              <div className="caption">
                <h1 id="swipe80-title">{card.title}</h1><p>{card.copy}</p>
                {index === 2 && <nav aria-label="Top projects">{topProjects.map((item) => <GoalLink key={item.id} variantId={80} goal="project" label={item.title} href={item.href}>{item.title} ↗</GoalLink>)}</nav>}
                {index === 4 && <nav aria-label="Travel project"><GoalLink variantId={80} goal="project" label={travel.title} href={travel.href}>Travel map ↗</GoalLink></nav>}
                {index === 5 && <nav aria-label="Contact links">{contacts.map((link) => <GoalLink key={link.href} variantId={80} goal="contact" label={link.label} href={link.href}>{link.label} ↗</GoalLink>)}</nav>}
              </div>
            </article>
          </div>
          <nav className="actions" aria-label="Deck controls">
            <button type="button" aria-disabled={index === 0} onClick={() => move(-1)}>← Prev</button>
            <button ref={passButton} type="button" className="pass" onClick={() => decide('Passed')}>× Pass</button>
            <button type="button" className="save" onClick={() => decide('Saved')}>♥ Save</button>
            <button type="button" aria-disabled={last} onClick={() => move(1)}>Next →</button>
          </nav>
          <p className="hint">Swipe left to pass or right to save. Arrow keys browse.</p>
          {(index > 0 || Object.keys(decisions).length > 0) && <div className="deck-footer">
            <p>{finished ? 'End of deck. Review cards or start over.' : 'Saved and passed choices stay in this deck.'}</p>
            <button type="button" onClick={reset}>Reset deck</button>
          </div>}
          <p className="status" role="status">Card {index + 1} of {cards.length}: {card.topic}. {decisions[index] ?? 'Not saved or passed'}. {saved} saved total.</p>
        </div>
      </div>
    </main>
  );
}
