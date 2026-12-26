import { useEffect, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v047.css';

interface Move {
  san: string;
  from: string;
  to: string;
  rook?: readonly [string, string];
  title: string;
  note: string;
  project?: (typeof recentProjects)[number];
}

const variantId = 47;
const email = profile.contactLinks[0];
const moves: readonly Move[] = [
  { san: 'e4', from: 'e2', to: 'e4', title: 'Opening square: Karachi', note: lifeHappenings[0].events[0] + '.' },
  { san: 'e5', from: 'e7', to: 'e5', title: 'Across the board', note: lifeHappenings[1].events[0] + '.' },
  { san: 'Nf3', from: 'g1', to: 'f3', title: 'Huntington Station', note: 'Delivered the high school valedictorian speech at Walt Whitman High School.' },
  { san: 'Nc6', from: 'b8', to: 'c6', title: 'Cambridge opening', note: `${lifeHappenings[2].events[0]}. The next phase was MIT EECS.` },
  { san: 'Bb5', from: 'f1', to: 'b5', title: 'Research at MIT', note: experience[5].highlights[2] + '.' },
  { san: 'a6', from: 'a7', to: 'a6', title: 'The first MIT degree', note: `${education[1].degree} · ${education[1].dates}.` },
  { san: 'Ba4', from: 'b5', to: 'a4', title: experience[2].company, note: `${experience[2].location} · ${experience[2].highlights[0]}.` },
  { san: 'Nf6', from: 'g8', to: 'f6', title: experience[1].company, note: `${experience[1].title} · ${experience[1].dates}.` },
  { san: 'O-O', from: 'e1', to: 'g1', rook: ['h1', 'f1'], title: 'The MEng', note: `${education[0].degree} · ${education[0].dates}.` },
  { san: 'Be7', from: 'f8', to: 'e7', title: experience[0].company, note: `${experience[0].title} · ${experience[0].location}. ${experience[0].highlights[0]}.` },
  ...recentProjects.slice(0, 4).map((project, index): Move => {
    const [san, from, to] = [['Re1', 'f1', 'e1'], ['b5', 'b7', 'b5'], ['Bb3', 'a4', 'b3'], ['d6', 'd7', 'd6']][index];
    return { san, from, to, title: project.title, note: project.description, project };
  }),
];

const files = [...'abcdefgh'];
const ranks = [...'87654321'];
const pieces: Record<string, readonly [string, string]> = {
  K: ['♔', 'white king'], Q: ['♕', 'white queen'], R: ['♖', 'white rook'],
  B: ['♗', 'white bishop'], N: ['♘', 'white knight'], P: ['♙', 'white pawn'],
  k: ['♚', 'black king'], q: ['♛', 'black queen'], r: ['♜', 'black rook'],
  b: ['♝', 'black bishop'], n: ['♞', 'black knight'], p: ['♟', 'black pawn'],
};

function getPosition(ply: number) {
  const position: Record<string, string> = {};
  ['rnbqkbnr', 'pppppppp', '', '', '', '', 'PPPPPPPP', 'RNBQKBNR'].forEach((row, r) => {
    [...row].forEach((piece, f) => { position[files[f] + ranks[r]] = piece; });
  });
  function transfer(from: string, to: string) {
    position[to] = position[from];
    delete position[from];
  }
  for (const move of moves.slice(0, ply)) {
    transfer(move.from, move.to);
    if (move.rook) transfer(...move.rook);
  }
  return position;
}

const snapshots = Array.from({ length: moves.length + 1 }, (_, ply) => getPosition(ply));

export default function ChessMatchNotation() {
  const [ply, setPly] = useState(0);
  const [playing, setPlaying] = useState(false);
  const move = moves[ply - 1];
  const position = snapshots[ply];
  const last = moves.length;

  useEffect(() => {
    if (!playing || ply === last) return;
    const timer = window.setTimeout(() => {
      setPly(ply + 1);
      if (ply + 1 === last) setPlaying(false);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [playing, ply, last]);

  function jump(next: number) {
    setPlaying(false);
    setPly(next);
  }

  function togglePlay() {
    if (ply === last) setPly(0);
    setPlaying(!playing);
  }

  return (
    <main className="v047-root">
      <div className="v047-book">
        <header className="v047-header">
          <p>The personal games collection / 047</p>
          <nav aria-label="Direct links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v047-title"><div><p>Annotated replay · Ruy Lopez</p><h1>A Life in Moves</h1></div><p>Replay {profile.name}’s milestones as a classic chess opening.</p></div>
        <div className="v047-layout">
          <section aria-label="Replay board">
            <table className="v047-board" aria-label="Chess position">
              <tbody>{ranks.map((rank, r) => <tr key={rank}>{files.map((file, f) => {
                const square = file + rank;
                const piece = pieces[position[square]];
                return (
                  <td key={square} data-square={square} data-dark={(r + f) % 2 === 1} data-marked={square === move?.from || square === move?.to} aria-label={`${square}, ${piece?.[1] ?? 'empty'}`}>
                    {f === 0 && <small className="v047-rank" aria-hidden="true">{rank}</small>}
                    {r === 7 && <small className="v047-file" aria-hidden="true">{file}</small>}
                    {piece && <span data-white={position[square] === position[square].toUpperCase()} aria-hidden="true">{piece[0]}</span>}
                  </td>
                );
              })}</tr>)}</tbody>
            </table>
            <div className="v047-controls" role="group" aria-label="Replay controls">
              <button type="button" disabled={ply === 0} onClick={() => jump(ply - 1)}>← Previous</button>
              <button type="button" onClick={togglePlay}>{playing ? 'Pause' : 'Autoplay'}</button>
              <button type="button" disabled={ply === last} onClick={() => jump(ply + 1)}>Next →</button>
            </div>
          </section>
          <aside className="v047-scorebook" aria-labelledby="v047-scorebook-title">
            <h2 id="v047-scorebook-title">Scorebook</h2>
            <div className="v047-moves" role="group" aria-label="Jump to a move">
              <button type="button" aria-current={ply === 0 ? 'step' : undefined} onClick={() => jump(0)}>Start position</button>
              {moves.map(({ san }, index) => (
                <button key={index} type="button" aria-current={ply === index + 1 ? 'step' : undefined} aria-label={`Move ${Math.floor(index / 2) + 1}, ${index % 2 ? 'Black' : 'White'}: ${san}`} onClick={() => jump(index + 1)}>
                  {Math.floor(index / 2) + 1}{index % 2 ? '…' : '.'} {san}
                </button>
              ))}
            </div>
            <div className="v047-note" aria-live={playing ? 'off' : 'polite'}>
              <p>{move ? `Ply ${ply} / ${last} · ${move.san}` : 'Before the first move'}</p>
              <h3>{move?.title ?? profile.name}</h3>
              <p>{move?.note ?? 'Press Next, autoplay the opening, or jump straight to any notation above.'}</p>
              {move?.project && <GoalLink variantId={variantId} goal="project" label={move.project.title} href={move.project.href} target="_blank" rel="noreferrer">Open project ↗</GoalLink>}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
