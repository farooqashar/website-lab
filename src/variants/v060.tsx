import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v060.css';

const variantId = 60;
const [email, , linkedin] = profile.contactLinks;
const [current, previous] = experience;
const train = projectById('lirr-live');
const shelf = projectById('reading-shelf');
const travel = projectById('ashar-travel');
type Reference = { label: string; description?: string; href?: string; goal?: 'project' | 'resume' | 'contact' };
type Chapter = { id: string; title: string; heading: string; narrative: string; reference: string; items: Reference[] };

const chapters: Chapter[] = [
  {
    id: 'origins', title: 'Origins', heading: 'Between two places.',
    narrative: profile.about,
    reference: 'Places on the map',
    items: [
      { label: profile.facts.birthplace, description: 'Birthplace' },
      { label: profile.facts.hometown, description: 'Hometown' },
      { label: travel.title, description: `${profile.facts.countriesTraveled} countries · ${profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories`, href: travel.href, goal: 'project' },
    ],
  },
  {
    id: 'mit', title: 'MIT', heading: 'Education as a place to start.',
    narrative: 'At MIT I studied computer science and engineering, then continued with a master’s in electrical engineering and computer science. I also helped teach introductory Python and researched the societal impact of AI and big data.',
    reference: 'The MIT record',
    items: education.slice(0, 2).map(({ degree, dates, school }) => ({ label: degree, description: `${dates} · ${school}` })),
  },
  {
    id: 'engineering', title: 'Engineering', heading: 'The work behind the interface.',
    narrative: `Now I’m a ${current.title} at ${current.company}. My work spans AI agents, retrieval, and the cloud infrastructure that keeps them running. Before that, I worked across software engineering, infrastructure, and quality assurance at ${previous.company}.`,
    reference: 'Roles and credits',
    items: [
      ...experience.slice(0, 2).map(({ company, dates, title }) => ({ label: company, description: `${title} · ${dates}` })),
      { label: 'Résumé (PDF)', href: profile.resumeUrl, goal: 'resume' },
    ],
  },
  {
    id: 'projects', title: 'Projects', heading: 'Small tools, real routines.',
    narrative: 'A commuter needs a platform number. A reader wants to find the article they saved. A traveler wants to remember where they’ve been. The projects I build on the side give each of those needs a place to live.',
    reference: 'Tools to try',
    items: [train, shelf, travel].map(({ title, description, href }) => ({ label: title, description, href, goal: 'project' })),
  },
  {
    id: 'now', title: 'Now & Contact', heading: 'What’s on the desk.',
    narrative: profile.nowUpdate.intro,
    reference: 'Current dispatch',
    items: [
      { label: '/now', description: `Updated ${profile.nowUpdate.lastUpdated}`, href: profile.nowUpdate.href },
      { ...email, goal: 'contact' },
      { ...linkedin, goal: 'contact' },
    ],
  },
];

function ChapterReference({ chapter }: { chapter: Chapter }) {
  return (
    <>
      <h3>{chapter.reference}</h3>
      <ul>
        {chapter.items.map(({ label, description, href, goal }) => (
          <li key={label}>
            {href ? goal ? (
              <GoalLink variantId={variantId} goal={goal} label={label} href={href}>{label} ↗</GoalLink>
            ) : <a href={href}>{label} ↗</a> : <strong>{label}</strong>}
            {description && <p>{description}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function SplitScreenNarrative() {
  const [active, setActive] = useState(0);
  const narrative = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!narrative.current) return;
    const sections = [...narrative.current.querySelectorAll<HTMLElement>('[data-v060-chapter]')];
    const firstChapter = sections[0];
    if (!firstChapter) return;
    let frame: number | undefined;
    function updateChapter() {
      frame = undefined;
      const anchorOffset = Number.parseFloat(getComputedStyle(firstChapter).scrollMarginTop);
      const readingLine = Math.max(window.innerHeight * 0.25, anchorOffset + 1);
      let index = sections.length - 1;
      while (index > 0 && sections[index].getBoundingClientRect().top > readingLine) index -= 1;
      setActive(index);
    }
    function queueUpdate() {
      frame ??= window.requestAnimationFrame(updateChapter);
    }
    function syncChapterFromHash() {
      const hash = window.location.hash.slice(1);
      const index = chapters.findIndex(({ id }) => `v060-${id}` === hash);
      if (index === -1) return;
      setActive(index);
      document.getElementById(hash)?.scrollIntoView();
    }
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    window.addEventListener('hashchange', syncChapterFromHash);
    const initialFrame = window.requestAnimationFrame(() => {
      syncChapterFromHash();
      queueUpdate();
    });
    return () => {
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      window.removeEventListener('hashchange', syncChapterFromHash);
      window.cancelAnimationFrame(initialFrame);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="v060">
      <div className="v060-narrative" ref={narrative}>
        <header>
          <p className="v060-kicker">A story in five chapters</p>
          <h1>{profile.name}</h1>
          <p>{profile.headline}</p>
          <nav className="v060-goals" aria-label="Portfolio links">
            <GoalLink variantId={variantId} goal="project" label={train.title} href={train.href}>Featured project ↗</GoalLink>
            <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            <GoalLink variantId={variantId} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
          </nav>
        </header>
        <nav className="v060-chapters" aria-label="Story chapters">
          {chapters.map(({ id, title }, index) => (
            <a key={id} href={`#v060-${id}`} aria-current={active === index ? 'location' : undefined} onClick={() => setActive(index)}>{title}</a>
          ))}
        </nav>

        {chapters.map((chapter, index) => (
          <section key={chapter.id} className="v060-chapter" id={`v060-${chapter.id}`} data-v060-chapter tabIndex={-1}>
            <p className="v060-kicker">0{index + 1} / {chapter.title}</p>
            <h2>{chapter.heading}</h2>
            <p>{chapter.narrative}</p>
            {chapter.id === 'now' && (
              <>
                <ul className="v060-now">{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul>
                <p>{profile.nowUpdate.contactPrompt}</p>
              </>
            )}
            <div className="v060-mobile-reference"><ChapterReference chapter={chapter} /></div>
          </section>
        ))}
      </div>

      <aside className="v060-reference" aria-label="Chapter reference">
        <div>
          <p className="v060-kicker">Reference / 0{active + 1} of 0{chapters.length}</p>
          <ChapterReference chapter={chapters[active]} />
        </div>
      </aside>
    </main>
  );
}
