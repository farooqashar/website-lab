import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import './v050.css';

interface Track {
  title: string;
  detail: string;
  sleeve: string;
  href?: string;
}

type Selection = { key: number; index: number };
type Player = { record: Selection | null; queue: Selection[]; playing: boolean; elapsed: number };

const variantId = 50;
const email = profile.contactLinks[0];
const duration = 18;
const tracks: readonly Track[] = [
  ...recentProjects.filter(({ id }) => id !== 'ashar-things').map((project) => ({
    title: project.title, detail: project.description, sleeve: project.tags.join(' · '), href: project.href,
  })),
  { title: 'MIT EECS', detail: education.slice(0, 2).map(({ degree, dates }) => `${degree} (${dates})`).join(' · '), sleeve: 'Education · Cambridge, MA' },
  { title: experience[0].company, detail: experience[0].highlights[0] + '.', sleeve: `${experience[0].title} · ${experience[0].location}` },
];
const initial: Player = { record: null, queue: [], playing: false, elapsed: 0 };
/** Records per side: the selector always has two columns, A and B. */
const perSide = Math.ceil(tracks.length / 2);
const slot = (index: number) => `${index < perSide ? 'A' : 'B'}${index % perSide + 1}`;

function advance(player: Player): Player {
  const [record, ...queue] = player.queue;
  return record ? { record, queue, playing: player.playing, elapsed: 0 } : { ...player, playing: false };
}

export default function VinylRecordJukebox() {
  const [player, setPlayer] = useState(initial);
  const [message, setMessage] = useState('');
  const nextKey = useRef(0);
  const track = player.record ? tracks[player.record.index] : null;

  useEffect(() => {
    if (!player.playing) return;
    const timer = window.setInterval(() => {
      setPlayer((current) => {
        if (!current.playing) return current;
        const elapsed = current.elapsed + 1;
        return elapsed >= duration ? advance({ ...current, elapsed: duration }) : { ...current, elapsed };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [player.playing, player.record?.key]);

  function enqueue(index: number) {
    const entry = { index, key: nextKey.current++ };
    setPlayer((current) => ({ ...current, queue: [...current.queue, entry] }));
    setMessage(`Added ${slot(index)} · ${tracks[index].title} to the queue.`);
  }

  function togglePlay() {
    setPlayer((current) => {
      if (current.playing) return { ...current, playing: false };
      if (!current.record || (current.elapsed === duration && current.queue.length)) return advance({ ...current, playing: true });
      return { ...current, playing: true, elapsed: current.elapsed === duration ? 0 : current.elapsed };
    });
  }

  function move(key: number, offset: number) {
    setPlayer((current) => {
      const index = current.queue.findIndex((item) => item.key === key);
      const to = index + offset;
      if (index === -1 || to < 0 || to >= current.queue.length) return current;
      const queue = [...current.queue];
      [queue[index], queue[to]] = [queue[to], queue[index]];
      return { ...current, queue };
    });
    setMessage(offset < 0 ? 'Selection moved up.' : 'Selection moved down.');
  }

  function remove(entry: Selection) {
    setPlayer((current) => ({ ...current, queue: current.queue.filter(({ key }) => key !== entry.key) }));
    setMessage(`Removed ${tracks[entry.index].title} from the queue.`);
  }

  return (
    <main className="v050-root">
      <div className="v050-shell">
        <header className="v050-header">
          <span>Hi-fi portfolio / Model 050</span>
          <nav aria-label="Direct links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v050-machine">
          <div className="v050-marquee"><span aria-hidden="true">✦</span><div><p>{profile.name} presents</p><h1>Side A / Side B</h1></div><span aria-hidden="true">✦</span></div>
          <div className="v050-console">
            <section className="v050-selector" aria-labelledby="v050-selector-title">
              <h2 id="v050-selector-title">Make a selection</h2>
              <div className="v050-grid" style={{ gridTemplateRows: `repeat(${perSide}, minmax(2.6rem, auto))` }}>
                {tracks.map(({ title }, index) => <button key={title} type="button" onClick={() => enqueue(index)} aria-label={`Queue ${slot(index)}: ${title}`}><b>{slot(index)}</b><span>{title}</span></button>)}
              </div>
              <p className="v050-status" role="status">{message}</p>
            </section>
            <section className="v050-deck" aria-label="Turntable and liner notes">
              <div className="v050-turntable" data-playing={player.playing} aria-hidden="true">
                <div className="v050-vinyl"><span>{player.record ? slot(player.record.index) : 'AF'}</span></div>
                <div className="v050-arm"><span /></div>
              </div>
              <div className="v050-transport" role="group" aria-label="Playback controls">
                <button type="button" onClick={togglePlay} disabled={!player.record && !player.queue.length}>{player.playing ? '❚❚ Pause' : '▶ Play'}</button>
                <button type="button" onClick={() => setPlayer(advance)} disabled={!player.queue.length}>⏭ Skip</button>
                <progress aria-label="Record progress" max={duration} value={player.elapsed} />
              </div>
              <div className="v050-notes" aria-live="polite" aria-atomic="true">
                <p>{player.record ? `${slot(player.record.index)} · ${player.playing ? 'Now reading' : player.elapsed === duration ? 'Finished' : 'Paused'}` : 'No record on the deck'}</p>
                <h2>{track?.title ?? 'The liner notes'}</h2>
                <p>{track?.detail ?? 'Build a queue with the lettered selector, then press Play. Each record is an 18-second reading slot; no audio is played.'}</p>
                {track && <small>{track.sleeve}</small>}
                {track?.href && <GoalLink variantId={variantId} goal="project" label={track.title} href={track.href} target="_blank" rel="noreferrer">Open project ↗</GoalLink>}
              </div>
            </section>
            <section className="v050-queue" aria-labelledby="v050-queue-title">
              <h2 id="v050-queue-title">Up next <span>{player.queue.length}</span></h2>
              {player.queue.length ? <ol>{player.queue.map((entry, index) => {
                const title = tracks[entry.index].title;
                return <li key={entry.key}>
                  <span><b>{slot(entry.index)}</b> {title}</span>
                  <div>
                    <button type="button" disabled={index === 0} aria-label={`Move ${title}, item ${index + 1}, up`} onClick={() => move(entry.key, -1)}>↑</button>
                    <button type="button" disabled={index === player.queue.length - 1} aria-label={`Move ${title}, item ${index + 1}, down`} onClick={() => move(entry.key, 1)}>↓</button>
                    <button type="button" aria-label={`Remove ${title}, item ${index + 1}`} onClick={() => remove(entry)}>×</button>
                  </div>
                </li>;
              })}</ol> : <p>Queue is empty. Pick any record above.</p>}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
