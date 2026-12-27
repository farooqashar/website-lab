import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById, recentProjects } from '../data/profile';
import './v071.css';

const topics = [
  { id: 'projects', label: 'Side projects', question: 'What have you built lately?' },
  { id: 'experience', label: 'Experience', question: 'What do you do for work?' },
  { id: 'education', label: 'School', question: 'Where did you go to school?' },
  { id: 'now', label: '/now', question: 'What are you up to right now?' },
  { id: 'contact', label: 'Contact', question: 'How can I reach you?' },
] as const;
const tapbacks = [['❤️', 'Love'], ['👍', 'Like'], ['‼️', 'Emphasize']] as const;
type Topic = typeof topics[number]['id'];
type Tapback = typeof tapbacks[number][0];

function focusReply(reply: HTMLElement | null) {
  reply?.scrollIntoView({ block: 'nearest' });
  reply?.focus({ preventScroll: true });
}

function Reply({ topic }: { topic: Topic }) {
  switch (topic) {
    case 'projects':
      return <>Here are a few things I made for myself that you can use, too:
        <ul>{recentProjects.slice(0, 3).map((project) => (
          <li key={project.id}><GoalLink variantId={71} goal="project" label={project.title} href={project.href}>{project.title}</GoalLink> — {project.description}</li>
        ))}</ul>
      </>;
    case 'experience':
      return <>I’m a {experience[0].title} at {experience[0].company}, working on AI agents and infrastructure. Before that I was at {experience[1].company}.
        {' '}<GoalLink variantId={71} goal="resume" label="Résumé" href={profile.resumeUrl}>Here’s my résumé.</GoalLink></>;
    case 'education':
      return <>MIT! I studied computer science and electrical engineering.
        <ul>{education.slice(0, 2).map((item) => <li key={item.degree}>{item.degree} · {item.dates}</li>)}</ul></>;
    case 'now':
      return <>{profile.nowUpdate.lastUpdated} update:
        <ul>{profile.nowUpdate.items.map((item) => <li key={item.text}>{item.text}</li>)}</ul>
        <a href={profile.nowUpdate.href}>Read my /now page ↗</a></>;
    case 'contact':
      return <>Send me a note! {profile.nowUpdate.contactPrompt}
        <ul>{profile.contactLinks.slice(0, 3).map((link) => <li key={link.label}><GoalLink variantId={71} goal="contact" label={link.label} href={link.href}>{link.label}</GoalLink></li>)}</ul></>;
  }
}

export default function IMessage() {
  const [conversation, setConversation] = useState<Topic[]>([]);
  const [menu, setMenu] = useState<string>();
  const [reactions, setReactions] = useState<Record<string, Tapback | undefined>>({});
  const lastReply = useRef<HTMLElement>(null);
  const featured = projectById('lirr-live');

  useEffect(() => {
    if (conversation.length) focusReply(lastReply.current);
  }, [conversation.length]);

  function send(topic: Topic) {
    if (conversation.includes(topic)) {
      focusReply(document.getElementById(`imsg71-${topic}`));
      return;
    }
    setConversation([...conversation, topic]);
    setMenu(undefined);
  }

  function reaction(id: string) {
    const active = tapbacks.find(([emoji]) => emoji === reactions[id]);
    return (
      <div className="tapbacks">
        <button type="button" className="tapback-trigger" aria-label={active ? `Tapbacks: ${active[1]}` : 'Tapbacks'} aria-expanded={menu === id} onClick={() => setMenu(menu === id ? undefined : id)}>
          {reactions[id] ?? '☺'}
        </button>
        {menu === id && (
          <div className="tapback-menu" role="group" aria-label="Choose a reaction">
            {tapbacks.map(([emoji, label]) => (
              <button type="button" key={emoji} aria-label={label} aria-pressed={reactions[id] === emoji} onClick={(event) => {
                event.currentTarget.closest('.tapbacks')?.querySelector<HTMLButtonElement>('.tapback-trigger')?.focus();
                setReactions((previous) => ({ ...previous, [id]: previous[id] === emoji ? undefined : emoji }));
                setMenu(undefined);
              }}>{emoji}</button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="imsg71">
      <div className="window">
        <aside className="inbox" aria-label="Conversation list">
          <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
          <h2>Messages</h2>
          <p className="inbox-label">PINNED CONVERSATION</p>
          <div className="conversation-preview">
            <img src={profile.photos.avatar} alt="" /><div><strong>{profile.name}</strong><small>Ask me anything!</small></div>
          </div>
          <p className="inbox-note">A personal site in the form of a conversation.</p>
        </aside>
        <section className="phone" aria-label="iMessage conversation">
          <header className="contact-card">
            <img src={profile.photos.avatar} alt="" />
            <h1>{profile.name}</h1>
            <p>{profile.headline}</p>
            <nav aria-label="Quick links">
              <GoalLink variantId={71} goal="project" label={featured.title} href={featured.href}>{featured.title} ↗</GoalLink>
              <GoalLink variantId={71} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
              <GoalLink variantId={71} goal="contact" label="Email" href={profile.contactLinks[0].href}>Email ↗</GoalLink>
            </nav>
          </header>
          <div className="transcript" role="log" aria-label="Messages">
            <div className="date-label">iMessage<br /><strong>Today</strong> 9:41 AM</div>
            <p className="bubble outgoing">Hey, who’s Ashar?</p>
            <div className="incoming"><div className="bubble">Hey! That’s me 👋 I grew up between {profile.facts.birthplace} and {profile.facts.location}. I’m an MIT grad and a software engineer at an AI startup.</div></div>
            <div className="incoming"><div className="bubble">When I’m not working, I’m usually building something small, looking up my next flight, or hunting for a very good coupon.</div>{reaction('hello')}</div>
            <p className="bubble outgoing">Good thing I have questions.</p>
            {!conversation.length && <p className="receipt">Delivered</p>}
            {conversation.map((id, index) => (
              <section key={id} id={`imsg71-${id}`} tabIndex={-1} ref={index === conversation.length - 1 ? lastReply : undefined}>
                {index === 0 && <p className="date-label">Just now</p>}
                <p className="bubble outgoing">{topics.find((topic) => topic.id === id)?.question}</p>
                <div className="incoming"><div className="bubble"><Reply topic={id} /></div>{reaction(id)}</div>
              </section>
            ))}
          </div>
          <footer className="composer">
            <p><span aria-hidden="true">● ● ●</span> Suggested replies</p>
            <div>{topics.map(({ id, label }) => <button key={id} type="button" onClick={() => send(id)}>{label} <span aria-hidden="true">↑</span></button>)}</div>
          </footer>
        </section>
      </div>
    </main>
  );
}
