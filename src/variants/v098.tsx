import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, projectById } from '../data/profile';
import './v098.css';

const chapters = [
  { time: 0, title: 'Intro', note: `From ${profile.facts.birthplace} to ${profile.facts.hometown}: how Ashar got interested in products and computer science.` },
  { time: 195, title: 'MIT EECS', note: `${education[1].degree} (${education[1].dates}), followed by an ${education[0].degree} (${education[0].dates}).` },
  { time: 580, title: 'SantAI & Infrastructure', note: experience[0].highlights[0] },
  { time: 1100, title: 'Recent Projects', note: 'From live rail departures to a searchable bookshelf: practical tools rooted in everyday routines.' },
  { time: 1620, title: 'Earlier Builds & Travel', note: `Earlier web builds and a travel map that now spans ${profile.facts.countriesTraveled} countries.` },
  { time: 2050, title: 'Links & Contact', note: profile.nowUpdate.contactPrompt },
] as const;
const duration = 2200;
const waveform = Array.from({ length: 88 }, (_, index) => 9 + (Math.sin(index * .72) ** 2 * 18 + Math.sin(index * 1.93) ** 2 * 22) * (.5 + Math.sin(index * .13) ** 2 * .5));

function timecode(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function PodcastShowNotes() {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const notes = useRef<Array<HTMLElement | null>>([]);
  const player = useRef<HTMLDivElement>(null);
  const playback = useRef<HTMLButtonElement>(null);
  const current = chapters.reduce((active, { time }, index) => time <= position ? index : active, 0);

  useEffect(() => {
    if (!playing || position === duration) return;
    const timer = window.setTimeout(() => {
      setPosition(position + 1);
      if (position + 1 === duration) setPlaying(false);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [playing, position]);

  function jump(index: number) {
    setPosition(chapters[index].time);
    notes.current[index]?.focus({ preventScroll: true });
    notes.current[index]?.scrollIntoView({ block: 'start' });
  }

  function togglePlayback() {
    if (position === duration) setPosition(0);
    setPlaying(!playing || position === duration);
  }

  function returnToPlayer() {
    playback.current?.focus({ preventScroll: true });
    player.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <main className="v098-root">
      <header className="v098-header">
        <span><b>◉</b> IN GOOD BUILDING / PERSONAL PODCAST</span>
        <nav aria-label="Episode links">
          <GoalLink variantId={98} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Featured project ↗</GoalLink>
          <GoalLink variantId={98} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={98} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Contact ↗</GoalLink>
        </nav>
      </header>
      <section className="v098-hero">
        <div className="v098-art">
          <img src={profile.photos.avatar} alt={profile.name} />
          <span>IN GOOD<br />BUILDING<b>098</b></span>
        </div>
        <div>
          <p className="v098-label">EPISODE #098 &nbsp; · &nbsp; {timecode(duration)} &nbsp; · &nbsp; SHOW NOTES</p>
          <h1>Building AI Agents <em>&amp; Shipping Fast</em></h1>
          <p className="v098-guest">with {profile.name}</p>
          <div className="v098-player" ref={player}>
            <button ref={playback} type="button" aria-label={playing && position < duration ? 'Pause simulation' : 'Play simulation'} onClick={togglePlayback}>{playing && position < duration ? 'Ⅱ' : '▶'}</button>
            <div className="v098-wave">
              <svg viewBox="0 0 440 58" preserveAspectRatio="none" aria-hidden="true" data-playing={playing && position < duration}>
                {waveform.map((height, index) => <rect key={index} x={index * 5 + 1} y={(58 - height) / 2} width="3" height={height} rx="1.5" data-played={(index / waveform.length) * duration <= position} />)}
              </svg>
              <input type="range" min={0} max={duration} value={position} aria-label="Seek episode simulation" aria-valuetext={timecode(position)} onChange={(event) => {
                const time = event.currentTarget.valueAsNumber;
                setPosition(time);
                if (time === duration) setPlaying(false);
              }} />
              <span className="v098-clock">{timecode(position)}</span>
            </div>
          </div>
          <p className="v098-current"><span>{chapters[current].title}</span> · Simulated timeline, no audio</p>
        </div>
      </section>
      <div className="v098-layout">
        <nav className="v098-chapters" aria-label="Episode chapters">
          <h2>Chapters</h2>
          {chapters.map(({ title, time }, index) => <button key={time} type="button" aria-current={index === current ? 'step' : undefined} onClick={() => jump(index)}><span>{timecode(time)}</span>{title}</button>)}
        </nav>
        <div className="v098-notes">
          <h2>Show notes</h2>
          {chapters.map(({ time, title, note }, index) => (
            <section key={time} ref={(element) => { notes.current[index] = element; }} tabIndex={-1} data-current={index === current} aria-labelledby={`v098-note-${index}`}>
              <p className="v098-label">{timecode(time)} / CHAPTER 0{index + 1}</p>
              <h3 id={`v098-note-${index}`}>{title}</h3>
              <p>{note}</p>
              {index === 1 && <GoalLink variantId={98} goal="resume" label="View résumé" href={profile.resumeUrl}>See education on the résumé ↗</GoalLink>}
              {index === 2 && <p>{experience[0].highlights[2]}</p>}
              {index === 3 && <ul>{[projectById('lirr-live'), projectById('reading-shelf'), projectById('decision-whiteboard'), projectById('ashar-mcp')].map((project) => <li key={project.id}><GoalLink variantId={98} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></li>)}</ul>}
              {index === 4 && <ul>{[...earlierProjects.slice(0, 2), projectById('ashar-travel')].map((project) => <li key={project.href}><GoalLink variantId={98} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></li>)}</ul>}
              {index === 5 && <ul>{[profile.contactLinks[0], profile.contactLinks[6]].map(({ label, href }) => <li key={label}><GoalLink variantId={98} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>)}</ul>}
              <button className="v098-return" type="button" onClick={returnToPlayer}>↑ Back to player</button>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
