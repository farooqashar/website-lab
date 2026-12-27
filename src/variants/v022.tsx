import { useState, type FormEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import { broadcastPages, tuneBroadcast, type BroadcastPage } from './v022-pages';
import './v022.css';

const pages = Object.entries(broadcastPages) as [BroadcastPage, string][];

function Broadcast({ page, tune }: { page: BroadcastPage; tune: (page: BroadcastPage) => void }) {
  switch (page) {
    case '100': return (
      <>
        <p className="ceefax-lead">The personal signal of {profile.name}.</p>
        <p>Dial three digits or pick a headline to tune in.</p>
        <ul className="ceefax-index">{pages.slice(1).map(([code, title]) => (
          <li key={code}><button type="button" onClick={() => tune(code)}>{title}<span aria-hidden="true" /><b>{code}</b></button></li>
        ))}</ul>
      </>
    );
    case '101': return <><p className="ceefax-lead">{profile.headline}</p><p>{profile.about}</p></>;
    case '200': return (
      <ul className="ceefax-reports">{recentProjects.slice(0, 5).map(({ id, title, href, description }) => (
        <li key={id}><GoalLink variantId={22} goal="project" label={title} href={href}>{title} ↗</GoalLink><p>{description}</p></li>
      ))}</ul>
    );
    case '300': return (
      <ul className="ceefax-reports">
        {experience.slice(0, 3).map(({ company, title, dates }) => <li key={company}><strong>{company}</strong><p>{title} · {dates}</p></li>)}
        <li><strong>Education bulletin</strong><p>{education[0].degree} · {education[0].school}</p></li>
      </ul>
    );
    case '400': return (
      <>
        <p className="ceefax-lead">{profile.facts.countriesTraveled} countries traveled · {profile.facts.usStatesAndTerritoriesVisited} U.S. states & territories visited</p>
        <ul className="ceefax-reports">{lifeHappenings.map(({ chapter, events }) => <li key={chapter}><strong>{chapter}</strong><p>{events[0]}</p></li>)}</ul>
      </>
    );
    case '500': return (
      <ul className="ceefax-reports">
        <li><GoalLink variantId={22} goal="resume" label="Résumé" href={profile.resumeUrl}>Open résumé PDF ↗</GoalLink></li>
        {profile.contactLinks.map(({ label, href }) => <li key={label}><GoalLink variantId={22} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>)}
      </ul>
    );
  }
}

export default function CeefaxBroadcast() {
  const [page, setPage] = useState<BroadcastPage>('100');
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const project = projectById('lirr-live');
  const email = profile.contactLinks[0];

  function tune(next: BroadcastPage) {
    setPage(next);
    setInput('');
    setError('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = tuneBroadcast(input);
    if (next) tune(next);
    else setError(/^\d{3}$/.test(input) ? 'No broadcast on that page. Try 100 for the index.' : 'Enter a three-digit page number.');
  }

  return (
    <main className="v022">
      <div className="ceefax-set">
        <header>
          <div className="ceefax-status"><span>P{page}</span><span>FAROOQ SERVICE</span><span>CH. 22</span></div>
          <div className="ceefax-brand"><h1>CEEFAX</h1><span>PORTFOLIO<br />TEXT SERVICE</span></div>
        </header>
        <section className="ceefax-screen" aria-labelledby="v022-page">
          <h2 id="v022-page" aria-live="polite"><span>{page}</span> {broadcastPages[page]}</h2>
          <Broadcast page={page} tune={tune} />
        </section>
        <nav className="ceefax-fasttext" aria-label="Fasttext pages">{pages.map(([code, title]) => (
          <button key={code} type="button" aria-pressed={code === page} onClick={() => tune(code)}>{code} {title}</button>
        ))}</nav>
        <form className="ceefax-tuner" onSubmit={submit}>
          <label htmlFor="v022-code">PAGE NO.</label>
          <input id="v022-code" inputMode="numeric" autoComplete="off" maxLength={3} placeholder={page} value={input} onChange={(event) => { setInput(event.target.value); setError(''); }} />
          <button type="submit">TUNE ↵</button>
          <span role="status">{error}</span>
        </form>
        <footer>
          <GoalLink variantId={22} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
          <GoalLink variantId={22} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={22} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </footer>
      </div>
    </main>
  );
}
