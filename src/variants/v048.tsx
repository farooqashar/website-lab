import { useState, type FormEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { profile, projectById } from '../data/profile';
import './v048.css';

type Mark = 'exact' | 'present' | 'absent';
type Round = { guesses: string[]; hinted: boolean; revealed: boolean };

const variantId = 48;
const puzzles = [
  { answer: 'AGENT', topic: 'AI', clue: 'An AI system Ashar builds at SantAI that can use tools and carry out tasks.', project: projectById('ashar-mcp') },
  { answer: 'REACT', topic: 'UI', clue: 'JavaScript UI library used in the Ashar Things timeline.', project: projectById('ashar-things') },
  { answer: 'LINUX', topic: 'Servers', clue: 'Open-source operating system behind some of the servers Ashar manages.', project: projectById('ashar-cli') },
  { answer: 'CLOUD', topic: 'Infra', clue: 'AWS and Cloudflare are providers in this category of infrastructure.', project: projectById('lirr-live') },
] as const;
const limit = 6;
const emptyRound: Round = { guesses: [], hinted: false, revealed: false };
const email = profile.contactLinks[0];
const descriptions: Record<Mark, string> = { exact: 'correct place', present: 'wrong place', absent: 'no match' };

function scoreGuess(guess: string, answer: string): Mark[] {
  const marks: Mark[] = Array.from(guess, (_, index) => guess[index] === answer[index] ? 'exact' : 'absent');
  const reserve = [...answer].filter((_, index) => marks[index] !== 'exact');
  return marks.map((mark, index) => {
    if (mark === 'exact') return mark;
    const found = reserve.indexOf(guess[index]);
    if (found === -1) return 'absent';
    reserve.splice(found, 1);
    return 'present';
  });
}

export default function CrosswordWordlePage() {
  const [active, setActive] = useState(0);
  const [rounds, setRounds] = useState<Record<number, Round>>({});
  const [entry, setEntry] = useState('');
  const [error, setError] = useState('');
  const puzzle = puzzles[active];
  const round = rounds[active] ?? emptyRound;
  const won = round.guesses.includes(puzzle.answer);
  const done = won || round.revealed || round.guesses.length === limit;

  function save(next: Round) {
    setRounds((current) => ({ ...current, [active]: next }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (done) return;
    const guess = entry.trim().toUpperCase();
    if (!/^[A-Z]{5}$/.test(guess)) {
      setError('Enter exactly five letters.');
      return;
    }
    if (round.guesses.includes(guess)) {
      setError('You already tried that entry.');
      return;
    }
    save({ ...round, guesses: [...round.guesses, guess] });
    setError('');
    setEntry('');
  }

  function switchClue(index: number) {
    setActive(index);
    setEntry('');
    setError('');
  }

  function restart() {
    save(emptyRound);
    setEntry('');
    setError('');
  }

  const latest = round.guesses.at(-1);
  const status = error || (won ? `Solved: ${puzzle.answer} in ${round.guesses.length}!`
    : done ? `The answer is ${puzzle.answer}.`
      : latest ? `${latest}: ${scoreGuess(latest, puzzle.answer).map((mark, index) => `${latest[index]} ${descriptions[mark]}`).join('; ')}.`
        : 'Waiting for your first guess.');

  return (
    <main className="v048-root">
      <div className="v048-paper">
        <header className="v048-header">
          <span>Vol. 01 • No. 048</span>
          <nav aria-label="Direct links">
            <GoalLink variantId={variantId} goal="project" label="AI Portfolio" href={profile.otherLinks[0].href} target="_blank" rel="noreferrer">Projects ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Contact ↗</GoalLink>
          </nav>
        </header>
        <div className="v048-title">
          <p>The {profile.name} puzzle supplement</p>
          <h1>The Word Desk</h1>
          <p>Four clues. Five letters. Six tries.</p>
        </div>
        <div className="v048-layout">
          <section className="v048-clues" aria-labelledby="v048-clues-title">
            <h2 id="v048-clues-title">Across the desk</h2>
            <ol>{puzzles.map(({ topic, clue, answer }, index) => (
              <li key={answer}><button type="button" aria-pressed={active === index} onClick={() => switchClue(index)}>
                <span className="v048-clue-number">0{index + 1}.</span> <span className="v048-clue-topic">{topic}</span><span className="v048-clue-full">{clue} <small>(5)</small></span>
              </button></li>
            ))}</ol>
            <p className="v048-active-clue" aria-live="polite">{puzzle.clue} <small>(5)</small></p>
            <p className="v048-related">Further reading · <GoalLink variantId={variantId} goal="project" label={puzzle.project.title} href={puzzle.project.href} target="_blank" rel="noreferrer">{puzzle.project.title} ↗</GoalLink></p>
            <details className="v048-guide"><summary>How to play</summary><p>Choose a clue and submit any five letters. Green is an exact match, ochre is a letter in the wrong spot, and gray is unmatched.</p></details>
          </section>
          <section className="v048-game" aria-labelledby="v048-game-title">
            <h2 id="v048-game-title">Five-letter grid <span>0{active + 1}</span></h2>
            <ol className="v048-grid" aria-label="Guess history">
              {Array.from({ length: limit }, (_, index) => {
                const guess = round.guesses[index];
                const marks = guess ? scoreGuess(guess, puzzle.answer) : undefined;
                return <li key={index} aria-label={guess ? `Guess ${index + 1}: ${marks?.map((mark, i) => `${guess[i]} ${descriptions[mark]}`).join(', ')}` : `Guess ${index + 1}: empty`}>
                  {Array.from({ length: 5 }, (_, i) => <span key={i} data-mark={marks?.[i]} aria-hidden="true">{guess?.[i]}</span>)}
                </li>;
              })}
            </ol>
            <form onSubmit={submit}>
              <label htmlFor="v048-entry">Your guess</label>
              <div><input id="v048-entry" value={entry} onChange={(event) => { setEntry(event.target.value.toUpperCase()); setError(''); }} autoComplete="off" autoCapitalize="characters" spellCheck={false} disabled={done} /><button type="submit" disabled={done}>Enter</button></div>
            </form>
            <p className="v048-status" role="status">{status}</p>
            <div className="v048-actions">
              <button type="button" aria-disabled={done || round.hinted} onClick={() => { if (!done && !round.hinted) save({ ...round, hinted: true }); }}>Hint</button>
              <button type="button" aria-disabled={done} onClick={() => { if (!done) { save({ ...round, revealed: true }); setError(''); } }}>Reveal answer</button>
              <button type="button" onClick={restart}>Reset clue</button>
            </div>
            {round.hinted && <p className="v048-hint" role="status">First letter: <strong>{puzzle.answer[0]}</strong></p>}
          </section>
        </div>
      </div>
    </main>
  );
}
