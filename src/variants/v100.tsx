import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, profile, projectById } from '../data/profile';
import './v100.css';

const questions = [
  { title: 'What brings you here?', hint: 'There’s no wrong answer. This just gives us a place to start.', choices: [
    { title: 'Hiring', note: 'I’m looking for an engineer.' },
    { title: 'Collaborating', note: 'I have something in mind to build.' },
    { title: 'Exploring AI projects', note: 'I want to see what already works.' },
    { title: 'Just saying hi', note: 'No agenda needed.' },
  ] },
  { title: 'What domain interests you most?', hint: 'Choose a lens for the project recommendations.', choices: [
    { title: 'AI Agents & LLMs', note: 'Tools that make models useful.' },
    { title: 'Full-Stack & Systems', note: 'Interfaces and the wiring behind them.' },
    { title: 'Data & Hardware', note: 'Sensors, signals, and visualizations.' },
    { title: 'Everything', note: 'A little of each.' },
  ] },
  { title: 'How do you like to connect?', hint: 'You choose the next step. Nothing gets sent from this quiz.', choices: [
    { title: 'Quick email', note: 'A note is the easiest starting point.' },
    { title: '15-minute call', note: 'Let’s talk it through.' },
    { title: 'Browse code & résumé first', note: 'I’ll look around at my own pace.' },
  ] },
] as const;
const recommendations = [
  { heading: 'A starting point for hiring.', note: 'Use these examples alongside the résumé to see how Ashar approaches different engineering problems.' },
  { heading: 'Something to build on.', note: 'These projects make good conversation starters. What would you make or change next?' },
  { heading: 'Take a look under the hood.', note: 'Here’s a selection to click through, with a mix of code and working project links.' },
  { heading: 'Make yourself at home.', note: 'Get to know Ashar through the things he builds, then say hello whenever you like.' },
];
const collections = [
  { name: 'AI Agents & LLMs', projects: [projectById('ashar-mcp'), projectById('ashistant')] },
  { name: 'Full-Stack & Systems', projects: [projectById('lirr-live'), earlierProjects[0]] },
  { name: 'Data & Hardware', projects: [projectById('ashar-travel'), earlierProjects[earlierProjects.length - 1]] },
  { name: 'A bit of everything', projects: [projectById('reading-shelf'), projectById('ashar-mcp')] },
];
const email = profile.contactLinks[0];
const meeting = profile.contactLinks[6];

function clearLabBar(target: HTMLElement) {
  const bar = document.querySelector('.lab-bar')?.getBoundingClientRect();
  const bounds = target.getBoundingClientRect();
  if (!bar || bounds.right <= bar.left || bounds.left >= bar.right || bounds.top >= window.innerHeight) return;
  const overlap = bounds.bottom - bar.top + 12;
  if (overlap > 0) window.scrollBy({ top: overlap, behavior: 'instant' });
}

export default function InteractiveFitQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);
  const complete = step === questions.length;
  const question = questions[step];
  const result = recommendations[answers[0]];
  const collection = collections[answers[1]];
  const path = answers[2];

  useEffect(() => {
    if (previousStep.current !== step) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'nearest' });
      if (controls.current) clearLabBar(controls.current);
      previousStep.current = step;
    }
  }, [step]);

  function choose(index: number) {
    setAnswers((current) => {
      const next = [...current];
      next[step] = index;
      return next;
    });
    if (controls.current) clearLabBar(controls.current);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  return (
    <main className="v100-root">
      <header className="v100-mast"><span>✳ &nbsp; ASHAR FAROOQ / FIELD GUIDE</span><span>THE FIT QUIZ &nbsp; No. 100</span></header>
      <nav className="v100-quick" aria-label="Skip quiz and use quick links">
        <b>Skip quiz / Quick links</b>
        <GoalLink variantId={100} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live project ↗</GoalLink>
        <GoalLink variantId={100} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
        <GoalLink variantId={100} goal="contact" label="Email Ashar" href={email.href}>Contact ↗</GoalLink>
      </nav>
      <div className="v100-layout">
        <div className="v100-sidebar">
          <p className="v100-kicker">THREE QUESTIONS / ONE STARTING POINT</p>
          <h1>Find your <em>fit.</em></h1>
          <p>Pick what fits your visit. I’ll point you to a few things worth opening.</p>
          <ol aria-label="Quiz progress">
            {['Intent', 'Interests', 'Next step'].map((label, index) => <li key={label} aria-current={step === index ? 'step' : undefined} data-done={step > index}><b>{step > index ? '✓' : `0${index + 1}`}</b>{label}</li>)}
          </ol>
        </div>
        <section className="v100-card" aria-labelledby="v100-step-title">
          {!complete ? <>
            <p className="v100-kicker">QUESTION 0{step + 1} / 03</p>
            <h2 id="v100-step-title" tabIndex={-1} ref={heading}>{question.title}</h2>
            <p>{question.hint}</p>
            <div className="v100-choices" role="radiogroup" aria-labelledby="v100-step-title">
              {question.choices.map(({ title, note }, index) => <label className="v100-choice" key={title}>
                <input type="radio" name={`v100-answer-${step}`} checked={answers[step] === index} onChange={() => choose(index)} />
                <span><strong>{title}</strong><small>{note}</small></span>
              </label>)}
            </div>
            <div className="v100-controls" ref={controls} onFocus={(event) => clearLabBar(event.target)}>
              <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>← Back</button>
              <button className="v100-primary" type="button" disabled={answers[step] === undefined} onClick={() => setStep(step + 1)}>{step === questions.length - 1 ? 'Show my matches' : 'Continue'} →</button>
            </div>
          </> : <>
            <p className="v100-kicker">YOUR MATCH / {collection.name}</p>
            <h2 id="v100-step-title" tabIndex={-1} ref={heading}>{result.heading}</h2>
            <p>{result.note}</p>
            <ul className="v100-matches">
              {collection.projects.map((project) => <li key={project.title}><GoalLink variantId={100} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink><p>{project.description}</p></li>)}
            </ul>
            <div className="v100-connect">
              {path === 0 && <GoalLink className="v100-primary" variantId={100} goal="contact" label="Email Ashar" href={email.href}>Send a quick email ↗</GoalLink>}
              {path === 1 && <GoalLink className="v100-primary" variantId={100} goal="contact" label="Book a meeting" href={meeting.href}>Book a meeting ↗</GoalLink>}
              {path === 2 && <>
                <GoalLink className="v100-primary" variantId={100} goal="resume" label="View résumé" href={profile.resumeUrl}>Read the résumé ↗</GoalLink>
                <GoalLink variantId={100} goal="project" label="Browse Ashar’s GitHub projects" href={profile.contactLinks[1].href}>Browse code ↗</GoalLink>
              </>}
              <button type="button" onClick={restart}>Start over ↺</button>
            </div>
          </>}
        </section>
      </div>
    </main>
  );
}
