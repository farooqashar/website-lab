import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v092.css';

const chapters = ['Introduction', experience[0].company, 'MIT EECS', 'Shipped projects', 'One more thing'] as const;

export default function KeynoteLaunch() {
  const [chapter, setChapter] = useState(0);
  const move = (offset: number) => setChapter((current) => (current + offset + chapters.length) % chapters.length);

  return (
    <main className="v092-root">
      <header className="v092-mast">
        <span>● &nbsp; ASHAR PRESENTS</span>
        <nav aria-label="Quick links">
          <GoalLink variantId={92} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live project ↗</GoalLink>
          <GoalLink variantId={92} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={92} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Contact ↗</GoalLink>
        </nav>
      </header>
      <h1 className="v092-sr">{profile.name} — personal keynote</h1>
      <div className="v092-screen" aria-live="polite" data-chapter={chapter}>
        <section key={chapter} aria-label={chapters[chapter]}>
          <p className="v092-caption">Act {String(chapter + 1).padStart(2, '0')} &nbsp; / &nbsp; {chapters[chapter]}</p>
          {chapter === 0 && <>
            <h2>Introducing<br /><em>{profile.name}.</em></h2>
            <p>{profile.subtitle}</p>
            <img src={profile.photos.portrait} alt={profile.name} />
          </>}
          {chapter === 1 && <>
            <h2>Meet <em>{experience[0].company}.</em></h2>
            <div className="v092-stat">400+</div>
            <p>{experience[0].highlights[2]}</p>
          </>}
          {chapter === 2 && <>
            <h2>Built at <em>MIT.</em></h2>
            <ul className="v092-degrees">{education.slice(0, 2).map(({ degree, dates }) => <li key={degree}><time>{dates}</time> {degree}</li>)}</ul>
            <img src={profile.photos.hero} alt={profile.name} />
          </>}
          {chapter === 3 && <>
            <h2>Shipped. <em>Live.</em></h2>
            <div className="v092-projects">{[projectById('lirr-live'), projectById('decision-whiteboard'), projectById('reading-shelf')].map((project) => (
              <GoalLink key={project.id} variantId={92} goal="project" label={project.title} href={project.href}><b>{project.glyph}</b>{project.title} ↗</GoalLink>
            ))}</div>
          </>}
          {chapter === 4 && <>
            <h2>One more <em>thing.</em></h2>
            <p>{profile.nowUpdate.contactPrompt}</p>
            <div className="v092-projects">
              <GoalLink variantId={92} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Say hello ↗</GoalLink>
              <GoalLink variantId={92} goal="resume" label="View résumé" href={profile.resumeUrl}>Get the résumé ↗</GoalLink>
            </div>
          </>}
        </section>
      </div>
      <nav className="v092-console" aria-label="Keynote controls">
        <button className="v092-step" type="button" aria-label="Previous act" onClick={() => move(-1)}>← <span>Previous</span></button>
        <p className="v092-count" aria-live="polite">Act {chapter + 1} of {chapters.length}</p>
        <button className="v092-step" type="button" aria-label="Next act" onClick={() => move(1)}><span>Next act</span> →</button>
        <div className="v092-dots">
          {chapters.map((title, index) => (
            <button key={title} type="button" aria-label={title} aria-current={chapter === index ? 'step' : undefined} title={title} onClick={() => setChapter(index)}><span /></button>
          ))}
        </div>
      </nav>
    </main>
  );
}
