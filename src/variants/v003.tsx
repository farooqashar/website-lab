import type { ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById, recentProjects } from '../data/profile';
import './v003.css';

function Chapter({ number, title, noteTitle, note, children }: {
  number: string;
  title: string;
  noteTitle: string;
  note: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="chapter" aria-labelledby={`essay-${number}`}>
      <div className="chapter-heading">
        <span className="rubric">Chapter {number}</span>
        <h2 id={`essay-${number}`}>{title}</h2>
      </div>
      <div className="prose">{children}</div>
      <details className="margin-note" open>
        <summary>{number} · {noteTitle}</summary>
        {note}
      </details>
    </section>
  );
}

export default function LiteraryEssay() {
  const { facts, nowUpdate } = profile;
  const rail = projectById('lirr-live');
  const shelf = projectById('reading-shelf');
  const travel = recentProjects.find(({ id }) => id === 'ashar-travel');

  return (
    <main className="v003-literary">
      <article className="folio">
        <header className="cover">
          <div className="mast rubric"><span>The Long Form</span><span>Personal Essays · No. 03</span></div>
          <div className="title-page">
            <p className="rubric">An essay in three chapters</p>
            <h1>A Place to Begin<span>.</span></h1>
            <p className="deck">On growing up between Karachi and Long Island, and making things for the places in between.</p>
            <p className="byline">By <strong>{profile.name}</strong></p>
          </div>
          <figure className="portrait">
            <img src={profile.photos.portrait} alt={profile.name} width="1000" height="1400" />
            <figcaption><span>Fig. 01</span> The author</figcaption>
          </figure>
        </header>

        <Chapter number="I" title="Two answers to one question" noteTitle="Places of origin" note={
          <p>Born in {facts.birthplace}; raised in {facts.hometown} after moving to Long Island in 2009.</p>
        }>
          <p>When someone asks where I’m from, I have two answers: Karachi, Pakistan, and Long Island, New York. I was born in one and raised in the other, and I’ve been to {facts.countriesTraveled} countries so far.</p>
          <p>I went to MIT for computer science and engineering and returned for a master’s in electrical engineering and computer science. What interested me most was what happened when the work left the classroom: when a program or a product reached someone with a problem they needed to solve.</p>
        </Chapter>

        <Chapter number="II" title="Work that leaves the classroom" noteTitle="The academic record" note={
          <>
            <ul>{education.slice(0, 2).map(({ degree, dates }) => <li key={degree}><strong>{dates}</strong><br />{degree}</li>)}</ul>
            <GoalLink variantId={3} goal="resume" label="Résumé" href={profile.resumeUrl}>Read the résumé ↗</GoalLink>
          </>
        }>
          <p>In Cape Town I worked on software to identify languages in audio and turn recorded interviews into readable material. At Dispel, I worked on remote access and cloud infrastructure. Those sound like different kinds of jobs, but in both I had to think about who would use the software after I was done with it.</p>
          <p>Today I’m on the technical staff at {experience[0].company} in New York, building AI agents and the systems that support them. The work takes me from the answers an agent gives all the way down to how a service gets deployed.</p>
        </Chapter>

        <Chapter number="III" title="Things I keep coming back to" noteTitle="A travel ledger" note={
          <>
            <p>{facts.countriesTraveled} countries and {facts.usStatesAndTerritoriesVisited} U.S. states and territories visited.</p>
            {travel && <GoalLink variantId={3} goal="project" label={travel.title} href={travel.href}>Browse the travel map ↗</GoalLink>}
          </>
        }>
          <p>Some ideas start with a question I keep asking: What’s the next train, and where do I need to stand? I built <GoalLink variantId={3} goal="project" label={rail.title} href={rail.href}>{rail.title}</GoalLink> to check trains out of Huntington, Penn, and Grand Central, including the track when it’s available.</p>
          <p>Then there’s the question of where I put that piece I meant to read. I made the <GoalLink variantId={3} goal="project" label={shelf.title} href={shelf.href}>{shelf.title}</GoalLink> to keep my articles on a bookshelf, with one spine per article and a search box for when I remember the words better than the cover.</p>
          <p>I’m still building little tools, still reading, and still traveling when I can. You can find a shorter account of what I’m up to in <a href={nowUpdate.href}>my latest update</a>.</p>
          <span className="end-mark" aria-hidden="true">❦</span>
        </Chapter>

        <footer className="colophon">
          <p className="rubric">Colophon</p>
          <h2>Letters to the author</h2>
          <p>{nowUpdate.contactPrompt}</p>
          <nav aria-label="Contact and résumé">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink key={label} variantId={3} goal="contact" label={label} href={href}>{label}</GoalLink>
            ))}
            <GoalLink variantId={3} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé</GoalLink>
          </nav>
        </footer>
      </article>
    </main>
  );
}
