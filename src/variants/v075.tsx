import { useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, experience, profile, projectById, recentProjects } from '../data/profile';
import './v075.css';

const sections = ['Show HN', 'Experience', 'Past'] as const;
type Section = typeof sections[number];
type Story = { id: string; title: string; note: ReactNode; href?: string; label?: string; meta?: string };

const stories: Record<Section, readonly Story[]> = {
  'Show HN': recentProjects.map((project) => ({
    id: project.id, title: `Show HN: ${project.title}`, note: <>{project.description}<br /><span>Built with {project.tags.join(', ')}.</span></>,
    href: project.href, label: project.title,
  })),
  Experience: experience.map((role) => ({
    id: role.company, title: `${role.company} — ${role.title}`, meta: role.dates,
    note: <ul>{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>,
  })),
  Past: earlierProjects.map((project) => ({
    id: project.title, title: `Show HN: ${project.title}`, note: project.description, href: project.href, label: project.title,
  })),
};

export default function HackerNews() {
  const [section, setSection] = useState<Section>('Show HN');
  const [upvotes, setUpvotes] = useState<Record<string, boolean>>({});
  const featured = projectById('lirr-live');

  function toggleVote(id: string) {
    setUpvotes((old) => ({ ...old, [id]: !old[id] }));
  }

  return (
    <main className="hn75">
      <div className="hn-board">
        <header className="topbar">
          <span className="logo" aria-hidden="true">Y</span>
          <h1>Ashar News</h1>
          <nav aria-label="Story filters">
            {sections.map((item) => <button key={item} type="button" aria-pressed={section === item} onClick={() => setSection(item)}>{item}</button>)}
          </nav>
          <a className="now" href={profile.nowUpdate.href}>/now</a>
        </header>
        <div className="intro">
          <div><strong>{profile.name}</strong> · {profile.headline}</div>
          <nav aria-label="Profile links">
            <GoalLink variantId={75} goal="project" label={featured.title} href={featured.href}>{featured.title}</GoalLink>
            <GoalLink variantId={75} goal="resume" label="Résumé" href={profile.resumeUrl}>résumé</GoalLink>
            <GoalLink variantId={75} goal="contact" label="Email" href={profile.contactLinks[0].href}>email</GoalLink>
          </nav>
        </div>
        <ol className="stories" aria-label={section}>
          {stories[section].map((story, index) => {
            const key = `${section}:${story.id}`;
            const voted = Boolean(upvotes[key]);
            const points = Math.max(2, 21 - index * 2) + Number(voted);
            return (
              <li className="story" key={key}>
                <span className="rank" aria-hidden="true">{index + 1}.</span>
                <button className="upvote" type="button" aria-label={`Upvote: ${story.title}`} aria-pressed={voted} onClick={() => toggleVote(key)}><span aria-hidden="true" /></button>
                <div className="story-content">
                  <h2>{story.href
                    ? <><GoalLink variantId={75} goal="project" label={story.label} href={story.href}>{story.title}</GoalLink> <small>({new URL(story.href).hostname})</small></>
                    : story.title}</h2>
                  <details>
                    <summary><span>{points} points by ashar{story.meta ? ` · ${story.meta}` : ''}</span> <i aria-hidden="true">|</i> <span className="comment-count">1 comment</span></summary>
                    <div className="comment"><p><b>ashar</b> · author</p><div>{story.note}</div></div>
                  </details>
                </div>
              </li>
            );
          })}
        </ol>
        <footer>Personal portfolio in the style of a Hacker News story list.</footer>
      </div>
    </main>
  );
}
