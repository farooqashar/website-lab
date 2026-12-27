import { useEffect, useState, type FormEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import { MARKET_FUNCTIONS, parseMarketCommand, type MarketFunction } from './data-systems';
import './v035.css';

const id = 35;

const symbols: Record<(typeof recentProjects)[number]['id'], string> = {
  'lirr-live': 'LIRR', 'reading-shelf': 'READ', 'tried-stack-tools': 'RADR', 'ashar-mcp': 'MCP', ashistant: 'ASHB',
  'ashar-cli': 'CLI', 'ashar-things': 'DONE', 'birthday-haul': 'BDAY', 'ashar-travel': 'TRVL.A',
  'ai-evals': 'EVAL', otrace: 'OTRC', 'decision-whiteboard': 'WBRD', 'bifrost-gateway': 'GATE',
};
const securities = recentProjects.map((project) => ({ ...project, ticker: symbols[project.id] }));
const tickers = securities.map(({ ticker }) => ticker);

const quotes = [
  ['MCP SERVERS', '560+'], ['TICKETS CLOSED', '95+'], ['LANG DETECT ACC', '99.7%'], ['COUNTRIES', String(profile.facts.countriesTraveled)],
  ['US STATES+TERR', String(profile.facts.usStatesAndTerritoriesVisited)], ['LSTM MODELS', '10'], ['CNN MODELS', '14'], ['PROJECTS', String(recentProjects.length + earlierProjects.length)],
];

const titles: Record<MarketFunction, string> = { PROJ: 'Project monitor', EXP: 'Employment history', TRVL: 'Travel desk', EDU: 'Education', CONT: 'Contact directory' };

export default function BloombergTerminal() {
  const [fn, setFn] = useState<MarketFunction>('PROJ');
  const [ticker, setTicker] = useState('LIRR');
  const [command, setCommand] = useState('');
  const [message, setMessage] = useState('Type a function or ticker, then press Enter <GO>.');
  const [sort, setSort] = useState<'ticker' | 'title' | 'tags'>('ticker');
  const [clock, setClock] = useState(() => new Date());
  const security = securities.find((item) => item.ticker === ticker)!;
  const rows = [...securities].sort((a, b) => sort === 'tags' ? b.tags.length - a.tags.length : a[sort].localeCompare(b[sort]));

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = parseMarketCommand(command, tickers);
    if (result.kind === 'function') { setFn(result.fn); setMessage(`${result.fn} <GO> loaded ${titles[result.fn].toLowerCase()}.`); }
    else if (result.kind === 'ticker') { setFn('PROJ'); setTicker(result.ticker); setMessage(`${result.ticker} US Equity: description loaded.`); }
    else setMessage(result.word ? `Unknown function "${result.word}". Try ${MARKET_FUNCTIONS.join(', ')} or a ticker.` : 'Nothing to run.');
    setCommand('');
  }

  return (
    <main className="v35">
      <header className="v35-top">
        <h1>ASHAR FAROOQ <span>US Equity</span></h1>
        <p>{profile.subtitle}</p>
        <time>{clock.toLocaleTimeString('en-US', { hour12: false })}</time>
      </header>
      <div className="v35-tape" aria-label="Key figures">
        <ul>{[...quotes, ...quotes].map(([name, value], index) => <li key={index} aria-hidden={index >= quotes.length}>{name} <b>{value} ▲</b></li>)}</ul>
      </div>
      <form className="v35-command" onSubmit={submit}>
        <label htmlFor="v35-cmd">CMD&gt;</label>
        <input id="v35-cmd" value={command} onChange={(event) => setCommand(event.target.value)} placeholder="EXP, TRVL, LIRR…" autoComplete="off" spellCheck={false} />
        <button type="submit">&lt;GO&gt;</button>
      </form>
      <p className="v35-message" role="status">{message}</p>
      <div className="v35-keys" role="group" aria-label="Function keys">
        {MARKET_FUNCTIONS.map((name, index) => <button type="button" key={name} aria-pressed={fn === name} onClick={() => setFn(name)}><small>F{index + 1}</small> {name}</button>)}
        <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>RÉSUMÉ PDF ↗</GoalLink>
        <GoalLink variantId={id} goal="contact" label="Email" href={profile.contactLinks[0].href}>MSG ASHAR</GoalLink>
      </div>

      <div className="v35-grid">
        <section className="v35-main">
          <h2>{fn} · {titles[fn]}</h2>
          {fn === 'PROJ' && (
            <table>
              <thead>
                <tr>
                  {([['ticker', 'Ticker'], ['title', 'Name'], ['tags', 'Stack']] as const).map(([key, label]) => (
                    <th key={key} scope="col" aria-sort={sort === key ? (key === 'tags' ? 'descending' : 'ascending') : 'none'}><button type="button" onClick={() => setSort(key)}>{label}{sort === key ? (key === 'tags' ? ' ▼' : ' ▲') : ''}</button></th>
                  ))}
                  <th scope="col">Link</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={item.id} data-selected={item.ticker === ticker}>
                    <td><button type="button" onClick={() => setTicker(item.ticker)} aria-pressed={item.ticker === ticker}>{item.ticker}</button></td>
                    <td>{item.title}</td>
                    <td>{item.tags.length}</td>
                    <td><GoalLink variantId={id} goal="project" label={item.title} href={item.href}>{item.linkLabel.toUpperCase()} ↗</GoalLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {fn === 'EXP' && experience.map((job) => (
            <details key={job.company} open={job.company === 'SantAI'}>
              <summary><b>{job.company.toUpperCase()}</b> {job.title} <em>{job.dates}</em></summary>
              <ul>{job.highlights.map((line) => <li key={line}>{line}</li>)}</ul>
            </details>
          ))}
          {fn === 'TRVL' && (
            <>
              <p className="v35-big">{profile.facts.countriesTraveled}<small> countries</small> {profile.facts.usStatesAndTerritoriesVisited}<small> US states &amp; territories</small></p>
              <ul>{lifeHappenings.map(({ chapter, events }) => <li key={chapter}><b>{chapter.toUpperCase()}</b> {events[0]}</li>)}</ul>
              <p><GoalLink variantId={id} goal="project" label="Ashar Travel" href={securities.find((item) => item.id === 'ashar-travel')!.href}>OPEN TRAVEL MAP ↗</GoalLink></p>
            </>
          )}
          {fn === 'EDU' && <ul>{education.map((item) => <li key={item.degree}><b>{item.dates}</b> {item.degree}<br />{item.school}</li>)}</ul>}
          {fn === 'CONT' && <ul>{profile.contactLinks.map(({ label, href }) => <li key={label}><GoalLink variantId={id} goal="contact" label={label} href={href}>{label.toUpperCase()} ↗</GoalLink></li>)}</ul>}
        </section>

        <section aria-live="polite">
          <h2>DES · {security.ticker}</h2>
          <p><b>{security.title}</b></p>
          <p>{security.description}</p>
          <dl>
            <dt>Sector</dt><dd>Side projects</dd>
            <dt>Status</dt><dd>{security.linkLabel === 'Live' ? 'LISTED (live)' : 'PRIVATE (code)'}</dd>
            <dt>Holdings</dt><dd>{security.tags.join(', ')}</dd>
          </dl>
          <p><GoalLink variantId={id} goal="project" label={security.title} href={security.href}>TRADE {security.ticker} ↗</GoalLink></p>
        </section>

        <section>
          <h2>SKEW · Stack exposure</h2>
          <ul className="v35-bars">
            {Object.entries(recentProjects.flatMap(({ tags }) => [...tags]).reduce<Record<string, number>>((counts, tag) => ({ ...counts, [tag]: (counts[tag] ?? 0) + 1 }), {}))
              .sort((a, b) => b[1] - a[1]).slice(0, 6)
              .map(([tag, count]) => <li key={tag}><span>{tag}</span><i style={{ width: `${(count / recentProjects.length) * 100}%` }} /><b>{count}</b></li>)}
          </ul>
        </section>

        <section>
          <h2>TOP · News from Ashar</h2>
          <ol>{profile.nowUpdate.items.map(({ text, link }, index) => <li key={text}><em>{index + 1})</em> {recentProjects.some((project) => link.href.startsWith(project.href))
            ? <GoalLink variantId={35} goal="project" label={link.label} href={link.href}>{text}</GoalLink>
            : <a href={link.href}>{text}</a>}</li>)}</ol>
          <p className="v35-dim">Updated {profile.nowUpdate.lastUpdated}. Not investment advice.</p>
        </section>
      </div>
    </main>
  );
}
