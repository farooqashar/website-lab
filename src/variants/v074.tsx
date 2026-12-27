import { useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, education, experience, profile, projectById } from '../data/profile';
import './v074.css';

const featured = projectById('lirr-live');
const haul = projectById('birthday-haul');
const travel = projectById('ashar-travel');
const questions: { user: string; question: string; answer: ReactNode; followUp: string; reply: ReactNode; votes: number }[] = [
  {
    user: 'corpus_curious', question: 'How did you get into research?',
    answer: <>I joined the {experience[5].company} as an undergrad. I built features for a toolkit that analyzes gendered language in historical texts.</>,
    followUp: 'Did any of that turn into something you could hear?',
    reply: 'Yes! We made a Django and React app that turned text into sound.', votes: 28,
  },
  {
    user: 'agent_builder', question: 'What does your day job actually involve?',
    answer: <>I’m a {experience[0].title} at {experience[0].company}. {profile.nowUpdate.items[0].text}</>,
    followUp: 'What’s a concrete thing you shipped?',
    reply: `${experience[0].highlights[0]}.`, votes: 23,
  },
  {
    user: 'platform_waiter', question: 'What’s a side project you use yourself?',
    answer: <>{featured.description} <GoalLink variantId={74} goal="project" label={featured.title} href={featured.href}>Try {featured.title} ↗</GoalLink></>,
    followUp: 'What about when you’re not commuting?',
    reply: <>{projectById('reading-shelf').description} <GoalLink variantId={74} goal="project" label={projectById('reading-shelf').title} href={projectById('reading-shelf').href}>Browse the shelf ↗</GoalLink></>, votes: 19,
  },
  {
    user: 'office_hours', question: 'What did you study at MIT?',
    answer: <>{education[1].degree} ({education[1].dates}), then a {education[0].degree} ({education[0].dates}).</>,
    followUp: 'Were you ever on the other side of office hours?',
    reply: activities[1].description, votes: 15,
  },
  {
    user: 'carry_on_only', question: 'How much traveling have you done?',
    answer: <>{profile.facts.countriesTraveled} countries and {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories. <GoalLink variantId={74} goal="project" label={travel.title} href={travel.href}>Here’s my map ↗</GoalLink></>,
    followUp: 'Any trips where you stayed long enough to work?',
    reply: activities[8].description, votes: 12,
  },
  {
    user: 'coupon_clipper', question: 'Extreme couponing? What’s the best place to start?',
    answer: <>Check what’s free around your birthday. {haul.description} <GoalLink variantId={74} goal="project" label={haul.title} href={haul.href}>Browse {haul.title} ↗</GoalLink></>,
    followUp: 'Why sort by how long the reward lasts?',
    reply: 'You can plan to use the short-lived offers first, then save the rest for later.', votes: 8,
  },
];

function Vote({ initial, label }: { initial: number; label: string }) {
  const [vote, setVote] = useState<-1 | 0 | 1>(0);

  return (
    <div className="vote" role="group" aria-label={`Votes for ${label}`}>
      <button type="button" aria-label="Upvote" aria-pressed={vote === 1} onClick={() => setVote(vote === 1 ? 0 : 1)}>↑</button>
      <span aria-live="polite">{initial + vote}</span>
      <button type="button" aria-label="Downvote" aria-pressed={vote === -1} onClick={() => setVote(vote === -1 ? 0 : -1)}>↓</button>
    </div>
  );
}

export default function RedditAMA() {
  const [sort, setSort] = useState('top');
  const threads = sort === 'topic' ? [...questions].sort((a, b) => a.question.localeCompare(b.question)) : questions;

  return (
    <main className="ama74">
      <header className="topbar"><span className="alien" aria-hidden="true">●‿●</span><strong>reddit</strong><span className="top-separator" aria-hidden="true">/</span><span>r/IAmA</span><small>PERSONAL WEBSITE EDITION</small></header>
      <div className="layout">
        <section className="stream" aria-label="Ask Me Anything">
          <article className="post">
            <Vote initial={46} label="the AMA" />
            <div>
              <p className="meta"><b>r/IAmA</b> <span>· Posted by u/asharfarooq</span></p>
              <h1>I’m {profile.name}, MIT EECS &amp; AI startup engineer — AMA!</h1>
              <p className="flair">Ask Me Anything</p>
              <p className="intro">Hey Reddit! I’m a software engineer, researcher, traveler, and extreme couponer. I’m from {profile.facts.birthplace} and {profile.facts.location}. Pick a thread below to see my answers.</p>
              <nav className="quick-links" aria-label="Profile links">
                <GoalLink variantId={74} goal="project" label={featured.title} href={featured.href}>{featured.title} ↗</GoalLink>
                <GoalLink variantId={74} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
                <GoalLink variantId={74} goal="contact" label="Email" href={profile.contactLinks[0].href}>Email ↗</GoalLink>
              </nav>
            </div>
          </article>
          <section className="comments" aria-labelledby="ama74-questions">
            <header><h2 id="ama74-questions">{questions.length} questions</h2><label>Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="top">Top</option><option value="topic">Topic A–Z</option></select></label></header>
            {threads.map(({ user, question, answer, followUp, reply, votes }) => (
              <article className="comment" key={user}>
                <Vote initial={votes} label={question} />
                <details className="question">
                  <summary><small>u/{user}</small><strong>{question}</strong><span className="disclosure" aria-hidden="true" /></summary>
                  <div className="branch">
                    <p className="author"><img src={profile.photos.avatar} alt="" /> u/asharfarooq <b>OP</b></p>
                    <p>{answer}</p>
                    <details className="followup">
                      <summary><small>u/{user}</small><strong>{followUp}</strong><span className="disclosure" aria-hidden="true" /></summary>
                      <div className="branch"><p className="author"><img src={profile.photos.avatar} alt="" /> u/asharfarooq <b>OP</b></p><p>{reply}</p></div>
                    </details>
                  </div>
                </details>
              </article>
            ))}
          </section>
        </section>
        <aside className="community" aria-label="About this AMA">
          <div className="community-cover">r/IAmA</div>
          <div className="community-body">
            <img src={profile.photos.avatar} alt="" />
            <h2>About the guest</h2><p>{profile.subtitle}</p>
            <hr /><p><strong>{profile.facts.countriesTraveled}</strong> countries visited</p>
            <p><strong>{profile.facts.highestDegree}</strong> highest degree</p>
            <hr /><p>Questions and answers are written for this portfolio. Votes only change this page while it’s open.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
