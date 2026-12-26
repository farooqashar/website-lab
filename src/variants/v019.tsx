import { useRef, useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { coursework, earlierProjects, education, experience, lifeHappenings, profile, recentProjects, type Project } from '../data/profile';
import './v019.css';

const variantId = 19;
const folders = [
  { id: 'inbox', label: 'Inbox', icon: '▣' },
  { id: 'projects', label: 'Projects', icon: '▤' },
  { id: 'experience', label: 'Experience', icon: '▥' },
  { id: 'education', label: 'Education & Life', icon: '◎' },
  { id: 'sent', label: 'Sent / Now', icon: '➤' },
] as const;
type Folder = typeof folders[number]['id'];
type Message = { id: string; folder: Folder; sender: string; subject: string; date: string; preview: string; body: ReactNode; bodyText: readonly string[]; pinned?: boolean; attachment?: boolean };
const external = { target: '_blank', rel: 'noopener noreferrer' };
const featured = recentProjects.slice(0, 2);
const featuredHeading = 'Two projects to start with';
const aboutHeading = 'About me';
const technologyLabel = 'Built with:';
const courseworkHeading = 'Selected MIT coursework';

function ProjectLink({ project }: { project: Project }) {
  return <GoalLink variantId={variantId} goal="project" label={project.title} href={project.href} {...external}>{project.title} ↗</GoalLink>;
}

const messages: readonly Message[] = [
  {
    id: 'welcome', folder: 'inbox', sender: profile.name, subject: 'Welcome to my portfolio inbox', date: 'Pinned', preview: profile.subtitle, pinned: true, attachment: true,
    body: <><h3>{featuredHeading}</h3><ul>{featured.map((project) => <li key={project.id}><ProjectLink project={project} /> — {project.description}</li>)}</ul><h3>{aboutHeading}</h3><p>{profile.about}</p></>,
    bodyText: [featuredHeading, ...featured.flatMap(({ title, description }) => [title, description]), aboutHeading, profile.about],
  },
  ...recentProjects.map((project): Message => ({
    id: project.id, folder: 'projects', sender: profile.name, subject: `Project: ${project.title}`, date: 'Recent', preview: project.description,
    body: <><p>{project.description}</p><p><strong>{technologyLabel}</strong> {project.tags.join(' · ')}</p><ProjectLink project={project} /></>,
    bodyText: [`${technologyLabel} ${project.tags.join(' · ')}`],
  })),
  {
    id: 'archive', folder: 'projects', sender: profile.name, subject: 'From the project archives', date: 'Archive', preview: 'A collection of earlier side projects, demos, and code.',
    body: <ul>{earlierProjects.map((project) => <li key={project.title}><ProjectLink project={project} /> — {project.description}</li>)}</ul>,
    bodyText: earlierProjects.flatMap(({ title, description }) => [title, description]),
  },
  ...experience.map(({ company, title, dates, location, highlights }, index): Message => ({
    id: `job-${index}`, folder: 'experience', sender: profile.name, subject: `${title} at ${company}`, date: dates, preview: highlights[0],
    body: <><p><strong>{company}</strong> · {location}</p><ul>{highlights.map((point) => <li key={point}>{point}</li>)}</ul></>,
    bodyText: [location, ...highlights],
  })),
  ...education.map(({ degree, school, dates }, index): Message => ({
    id: `school-${index}`, folder: 'education', sender: profile.name, subject: degree, date: dates, preview: school,
    body: <><p>{school}</p>{school.startsWith('Massachusetts Institute') && <><h3>{courseworkHeading}</h3><ul>{coursework.map((course) => <li key={course}>{course}</li>)}</ul></>}</>,
    bodyText: school.startsWith('Massachusetts Institute') ? [courseworkHeading, ...coursework] : [],
  })),
  ...lifeHappenings.map(({ chapter, events }, index): Message => ({
    id: `life-${index}`, folder: 'education', sender: profile.name, subject: `Life chapter: ${chapter}`, date: 'Life notes', preview: events[0],
    body: <ul>{events.map((event) => <li key={event}>{event}</li>)}</ul>,
    bodyText: events,
  })),
  {
    id: 'now', folder: 'sent', sender: profile.name, subject: 'What I’m up to now', date: profile.nowUpdate.lastUpdated, preview: profile.nowUpdate.intro,
    body: <><p>{profile.nowUpdate.intro}</p><ul>{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul><p>{profile.nowUpdate.contactPrompt}</p></>,
    bodyText: [...profile.nowUpdate.items.map(({ text }) => text), profile.nowUpdate.contactPrompt],
  },
];

function ReadingPane({ message }: { message: Message }) {
  return <>
    <p className="v019-reading-kicker">{message.pinned ? 'PINNED MESSAGE' : 'OPEN MESSAGE'}</p>
    <h2>{message.subject}</h2>
    <div className="v019-envelope"><img src={profile.photos.avatar} alt="" width="37" height="37" /><div><strong>{message.sender}</strong><small>To: You · {message.date}</small></div></div>
    {message.attachment && <GoalLink className="v019-attachment" variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}><span aria-hidden="true">▤</span> Résumé PDF ↗</GoalLink>}
    <div className="v019-reply"><p>Quick reply</p>{profile.contactLinks.map(({ label, href }) => (
      <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{label === 'Email' ? '↩ Reply by email' : label}</GoalLink>
    ))}</div>
    <div className="v019-letter">{message.body}</div>
  </>;
}

export default function PortfolioInbox() {
  const [folder, setFolder] = useState<Folder>('inbox');
  const [selected, setSelected] = useState<string>('welcome');
  const [read, setRead] = useState<string[]>(['welcome']);
  const [query, setQuery] = useState('');
  const reading = useRef<HTMLElement>(null);
  const filter = query.trim().toLowerCase();
  const inFolder = (message: Message, id: Folder) => id === 'inbox' || message.folder === id;
  const shown = messages.filter((message) => inFolder(message, folder) && [message.sender, message.subject, message.preview, message.date, ...message.bodyText].some((text) => text.toLowerCase().includes(filter)));
  const active = shown.find(({ id }) => id === selected);

  function open(id: string) {
    setSelected(id);
    setRead((previous) => previous.includes(id) ? previous : [...previous, id]);
    if (window.matchMedia('(max-width: 53rem)').matches) reading.current?.focus();
  }

  return <main className="v019-root">
    <header className="v019-header"><div className="v019-brand"><span aria-hidden="true">✉</span><div><h1>{profile.name} Mail</h1><p>Personal portfolio mailbox</p></div></div><label>Search messages <input type="search" placeholder="Search this folder…" value={query} onChange={(event) => setQuery(event.target.value)} /></label></header>
    <div className="v019-client">
      <nav className="v019-folders" aria-label="Mail folders"><p>MAILBOXES</p>{folders.map(({ id, label, icon }) => {
        const unread = messages.filter((message) => inFolder(message, id) && !read.includes(message.id)).length;
        return <button type="button" key={id} aria-pressed={id === folder} onClick={() => { setFolder(id); setQuery(''); }}><span aria-hidden="true">{icon}</span><span>{label}</span><small aria-label={`${unread} unread`}>{unread}</small></button>;
      })}</nav>
      <section className="v019-messages" aria-label="Message list"><header><h2>{folders.find(({ id }) => id === folder)?.label}</h2><p role="status">{shown.length} {shown.length === 1 ? 'message' : 'messages'}</p></header>
        {shown.length ? <ul>{shown.map((message) => {
          const unread = !read.includes(message.id);
          return <li key={message.id}><button type="button" onClick={() => open(message.id)} aria-pressed={active?.id === message.id} data-unread={unread}>
            <span className="v019-message-top"><span><i aria-label={unread ? 'Unread' : undefined} aria-hidden={unread ? undefined : true} />{message.sender}</span><small>{message.date}</small></span>
            <strong>{message.subject}</strong><span className="v019-snippet">{message.preview}</span>
          </button></li>;
        })}</ul> : <p className="v019-empty">No messages match your search.</p>}
      </section>
      <section className="v019-reading" aria-label="Reading pane" tabIndex={-1} ref={reading}>
        {active ? <ReadingPane message={active} /> : <p className="v019-empty">{shown.length ? 'Select a message to read it.' : 'No message to display.'}</p>}
      </section>
    </div>
  </main>;
}
