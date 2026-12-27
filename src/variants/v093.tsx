import { useEffect, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById, skillGroup } from '../data/profile';
import './v093.css';

const slides = ['The pitch', 'Traction', 'What shipped', 'The stack', 'The backstory', 'The ask'];
const duration = 12000;
const shift = (slide: number, direction: number) => (slide + direction + slides.length) % slides.length;

export default function DemoDayDeck() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [remaining, setRemaining] = useState(duration);

  useEffect(() => {
    function handleArrow(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof HTMLElement && event.target.closest('a, button, input, select, textarea, [contenteditable]')) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

      event.preventDefault();
      setRemaining(duration);
      setSlide((current) => shift(current, event.key === 'ArrowLeft' ? -1 : 1));
    }

    window.addEventListener('keydown', handleArrow);
    return () => window.removeEventListener('keydown', handleArrow);
  }, []);

  useEffect(() => {
    if (!playing) return;

    const end = Date.now() + duration;
    const timer = window.setInterval(() => {
      const left = end - Date.now();
      if (left > 0) {
        setRemaining(left);
        return;
      }
      window.clearInterval(timer);
      setRemaining(duration);
      setSlide((current) => shift(current, 1));
    }, 100);

    return () => window.clearInterval(timer);
  }, [playing, slide]);

  function select(next: number) {
    if (next === slide) return;
    setRemaining(duration);
    setSlide(next);
  }

  return (
    <main className="v093-root">
      <header className="v093-header">
        <div><b>AF</b> DEMO DAY <span> / PERSONAL PITCH</span></div>
        <nav aria-label="Quick links">
          <GoalLink variantId={93} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live demo ↗</GoalLink>
          <GoalLink variantId={93} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={93} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Contact ↗</GoalLink>
        </nav>
      </header>
      <h1 className="v093-sr">{profile.name} — Demo Day deck</h1>
      <nav className="v093-controls" aria-label="Slide controls">
        <button type="button" onClick={() => select(shift(slide, -1))}>← Prev</button>
        <button type="button" onClick={() => select(shift(slide, 1))}>Next →</button>
        <button type="button" aria-pressed={playing} onClick={() => { setPlaying(!playing); setRemaining(duration); }}>{playing ? 'Ⅱ Pause' : '▶ Autoplay'}</button>
        <div className="v093-picker" aria-label="Pick a slide" role="group">
          {slides.map((title, index) => <button key={title} type="button" title={title} aria-label={`Slide ${index + 1}: ${title}`} aria-current={index === slide ? 'step' : undefined} onClick={() => select(index)}>0{index + 1}</button>)}
        </div>
      </nav>
      <section className="v093-slide" data-slide={slide} aria-label={slides[slide]} aria-live={playing ? 'off' : 'polite'} onFocus={() => setPlaying(false)}>
        <div className="v093-index"><span>0{slide + 1} / 0{slides.length}</span><span>{slides[slide]}</span></div>
        <div className="v093-content">
          {slide === 0 && <>
            <p className="v093-eyebrow">Solo portfolio pitch</p>
            <h2>{profile.name}.</h2>
            <p className="v093-deckline">AI agents and small tools that earn their place.</p>
          </>}
          {slide === 1 && <>
            <h2>What moved.</h2>
            <div className="v093-stats">
              <div><b>400+</b><h3>{experience[0].company}</h3><p>{experience[0].highlights[2]}</p></div>
              <div><b>95+</b><h3>{experience[1].company}</h3><p>{experience[1].highlights[2]}</p></div>
            </div>
          </>}
          {slide === 2 && <>
            <h2>Working demos.</h2>
            <ol className="v093-projects">{[projectById('lirr-live'), projectById('decision-whiteboard'), projectById('reading-shelf')].map((project) => <li key={project.id}>
              <GoalLink variantId={93} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
              <p>{project.description}</p>
            </li>)}</ol>
          </>}
          {slide === 3 && <>
            <h2>How I build.</h2>
            <dl className="v093-stack">{[skillGroup('Languages'), skillGroup('AI'), skillGroup('Cloud')].map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(' · ')}</dd></div>)}</dl>
          </>}
          {slide === 4 && <>
            <h2>Trained at MIT.</h2>
            <ul className="v093-degrees">{education.slice(0, 2).map(({ degree, dates }) => <li key={degree}><b>{dates}</b> {degree}</li>)}</ul>
            <p>From {profile.facts.birthplace} to {profile.facts.hometown}.</p>
          </>}
          {slide === 5 && <>
            <p className="v093-eyebrow">The ask</p>
            <h2>What are you building?</h2>
            <p className="v093-deckline">{profile.nowUpdate.contactPrompt}</p>
            <GoalLink className="v093-highlight" variantId={93} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Start a conversation ↗</GoalLink>
          </>}
        </div>
        <div className="v093-mark" aria-hidden="true">▧</div>
      </section>
      <progress className="v093-meter" max={duration} value={playing ? remaining : 0} aria-label="Time left on slide" />
      <p className="v093-hint">← / → to navigate when not on a control · Autoplay: 12 seconds per slide</p>
    </main>
  );
}
