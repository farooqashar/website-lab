import { useEffect, useRef, useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { activities, experience, profile, projectById, recentProjects } from '../data/profile';
import './v072.css';

const channels = ['general', 'projects', 'experience', 'travel', 'now', 'contact'] as const;
type Channel = typeof channels[number];
type Message = { id: string; title: string; copy: ReactNode; detail?: ReactNode; emoji: string };
const travel = projectById('ashar-travel');

const messages: Record<Channel, readonly Message[]> = {
  general: [
    { id: 'intro', title: 'Welcome to my corner of the internet!', copy: profile.subtitle, detail: profile.about, emoji: '👋' },
    { id: 'tour', title: 'A quick workspace tour', copy: 'Find my side builds in #projects, job stories in #experience, and trip notes in #travel. Click a reply to open its thread.', emoji: '🧭' },
  ],
  projects: recentProjects.map((project) => ({
    id: project.id, title: project.title,
    copy: <>{project.description} <GoalLink variantId={72} goal="project" label={project.title} href={project.href}>{project.linkLabel} ↗</GoalLink></>,
    detail: <>Built with: {project.tags.join(' · ')}.</>,
    emoji: '🚀',
  })),
  experience: experience.map((role) => ({
    id: role.company, title: role.company, copy: `${role.title} · ${role.dates}`,
    detail: <ul>{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>,
    emoji: '🙌',
  })),
  travel: [
    { id: 'map', title: 'Ashar Travel', copy: <>I’ve visited {profile.facts.countriesTraveled} countries and {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories. <GoalLink variantId={72} goal="project" label={travel.title} href={travel.href}>Open travel map ↗</GoalLink></>, detail: activities[8].description, emoji: '🌍' },
  ],
  now: profile.nowUpdate.items.map((item) => ({
    id: item.link.label, title: item.link.label, copy: <>{item.text} <a href={item.link.href}>Open ↗</a></>, emoji: '✨',
  })),
  contact: [
    { id: 'contact', title: 'Let’s talk', copy: <>{profile.nowUpdate.contactPrompt}<ul>{profile.contactLinks.map((link) => <li key={link.label}><GoalLink variantId={72} goal="contact" label={link.label} href={link.href}>{link.label}</GoalLink></li>)}</ul></>, emoji: '✉️' },
  ],
};

export default function SlackWorkspace() {
  const [channel, setChannel] = useState<Channel>('general');
  const [thread, setThread] = useState<Message>();
  const [reactions, setReactions] = useState<Record<string, boolean>>({});
  const threadHeading = useRef<HTMLHeadingElement>(null);
  const replyButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (thread) threadHeading.current?.focus();
  }, [thread]);

  function closeThread() {
    setThread(undefined);
    replyButton.current?.focus();
  }

  function switchChannel(next: Channel) {
    if (next === channel) return;
    setChannel(next);
    setThread(undefined);
  }

  return (
    <main className="slack72">
      <div className="frame">
        <header className="titlebar"><span aria-hidden="true">✣</span> Ashar HQ <small>PERSONAL WORKSPACE</small></header>
        <div className="workspace">
          <aside className="rail" aria-label="Workspace">
            <div className="workspace-icon" aria-hidden="true">AF</div>
            <span aria-hidden="true">✣</span><span aria-hidden="true">⌗</span>
            <img src={profile.photos.avatar} alt="" />
          </aside>
          <nav className="sidebar" aria-label="Channels">
            <div className="workspace-name">Ashar HQ <span aria-hidden="true">⌄</span></div>
            <p>CHANNELS</p>
            {channels.map((item) => (
              <button key={item} type="button" aria-pressed={item === channel} onClick={() => switchChannel(item)}><span aria-hidden="true">#</span> {item}</button>
            ))}
          </nav>
          <div className={`content${thread ? ' with-thread' : ''}`}>
            <section className="channel" aria-label={`#${channel} channel`}>
              <header className="channel-header">
                <h1># {channel}</h1><div className="member"><img src={profile.photos.avatar} alt="" /> 1</div>
              </header>
              <nav className="links" aria-label="Profile links">
                <GoalLink variantId={72} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>{projectById('lirr-live').title} ↗</GoalLink>
                <GoalLink variantId={72} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
                <GoalLink variantId={72} goal="contact" label="Email" href={profile.contactLinks[0].href}>Email ↗</GoalLink>
              </nav>
              <div className="feed">
                <div className="day"><span>{channel === 'now' ? profile.nowUpdate.lastUpdated : 'Workspace history'}</span></div>
                {messages[channel].map((message, index) => {
                  const key = `${channel}-${message.id}`;
                  const reacted = Boolean(reactions[key]);
                  return (
                    <article key={key} className="message">
                      <img src={profile.photos.avatar} alt="" />
                      <div>
                        <p className="byline"><strong>{profile.name}</strong> <small>9:{String(30 + index).padStart(2, '0')} AM</small></p>
                        <h2>{message.title}</h2><div className="copy">{message.copy}</div>
                        <div className="message-actions">
                          <button type="button" className="reaction" aria-label={`React with ${message.emoji} to ${message.title}`} aria-pressed={reacted} onClick={() => setReactions((old) => ({ ...old, [key]: !reacted }))}>{message.emoji} {reacted ? 2 : 1}</button>
                          {message.detail && <button type="button" className="reply" aria-expanded={thread?.id === message.id} onClick={(event) => {
                            replyButton.current = event.currentTarget;
                            if (thread?.id === message.id) closeThread();
                            else setThread(message);
                          }}>1 reply</button>}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className="read-only"># {channel} <span>Read-only portfolio workspace</span></div>
            </section>
            {thread && (
              <aside className="thread" aria-label="Thread">
                <header className="channel-header"><h2 tabIndex={-1} ref={threadHeading}>Thread <small># {channel}</small></h2><button type="button" aria-label="Close thread" onClick={closeThread}>×</button></header>
                <div className="thread-body">
                  <h3>{thread.title}</h3><div>{thread.copy}</div>
                  <p className="thread-replies">1 reply</p>
                  <div className="thread-avatar"><img src={profile.photos.avatar} alt="" /><strong>{profile.name}</strong></div>
                  <div>{thread.detail}</div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
