import { useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById, recentProjects } from '../data/profile';
import './v073.css';

const tabs = ['Posts', 'Projects', 'Experience', 'Likes'] as const;
type Tab = typeof tabs[number];
const actions = ['Repost', 'Like', 'Bookmark'] as const;
type Action = typeof actions[number];
type Post = {
  id: string;
  title: string;
  copy: ReactNode;
  topic: string;
  project?: typeof recentProjects[number];
};
const icons = {
  Home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  Projects: 'M9 6l-6 6 6 6m6-12 6 6-6 6',
  Experience: 'M3 7h18v13H3zm5 0V4h8v3M3 12h18',
  Like: 'M12 21S3 15 3 8.5A4.5 4.5 0 0112 7a4.5 4.5 0 019 1.5C21 15 12 21 12 21Z',
  Repost: 'M3 8l4-4 4 4M7 4v13h5m9-1-4 4-4-4m4 4V7h-5',
  Bookmark: 'M6 3h12v18l-6-4-6 4z',
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>;
}

const pinned: Post = {
  id: 'intro', title: 'Hey, I’m Ashar 👋',
  copy: <>I’m from {profile.facts.birthplace} and {profile.facts.location}. I build AI agents at {experience[0].company}, and I like making little tools that solve real annoyances. Start with my live train board, then tell me what you’re building.</>,
  topic: 'Introduction', project: projectById('lirr-live'),
};
const launches: Post[] = recentProjects.map((project) => ({
  id: project.id, title: `I built ${project.title}`, copy: project.description, topic: 'Project launch', project,
}));
const roles: Post[] = experience.map((role) => ({
  id: role.company, title: `${role.title} · ${role.company}`, copy: role.highlights[0], topic: role.dates,
}));
const allPosts = [pinned, ...launches, ...roles];
const railIcons = ['Home', 'Projects', 'Experience', 'Like'] as const;

export default function SocialProfile() {
  const [tab, setTab] = useState<Tab>('Posts');
  const [engagement, setEngagement] = useState<Record<string, Partial<Record<Action, boolean>>>>({});
  const contact = profile.contactLinks[0];
  const posts = tab === 'Posts' ? [pinned, ...launches] : tab === 'Projects' ? launches : tab === 'Experience' ? roles : allPosts.filter((post) => engagement[post.id]?.Like);

  function toggle(id: string, action: Action) {
    setEngagement((old) => ({ ...old, [id]: { ...old[id], [action]: !old[id]?.[action] } }));
  }

  return (
    <main className="xprof73">
      <div className="layout">
        <nav className="rail" aria-label="Profile navigation">
          <span className="mark" aria-hidden="true">𝕏</span>
          {tabs.map((item, index) => (
            <button key={item} type="button" aria-label={item} aria-pressed={tab === item} onClick={() => setTab(item)}><Icon name={railIcons[index]} /><span>{item}</span></button>
          ))}
        </nav>
        <section className="timeline" aria-label="Ashar’s timeline">
          <header className="top"><span className="top-mark" aria-hidden="true">𝕏</span><div><strong>{profile.name}</strong><small>{launches.length} project launches</small></div></header>
          <div className="banner">
            <span>LONG ISLAND, NY <b>↔</b> KARACHI, PK</span>
            <strong>Things I<br />make and do<span>.</span></strong>
            <small>40.8° N / 73.4° W</small>
          </div>
          <div className="profile">
            <div className="profile-top">
              <img src={profile.photos.avatar} alt="" />
              <GoalLink variantId={73} goal="contact" label={contact.label} href={contact.href}>Email me</GoalLink>
            </div>
            <h1>{profile.name}</h1>
            <p className="handle">@{new URL(profile.contactLinks[3].href).pathname.slice(1)}</p>
            <p className="bio">{profile.subtitle}. Side projects, travel, and an unreasonable love of a good deal.</p>
            <div className="facts"><span>⌖ {profile.facts.location}</span><span>◷ {profile.facts.countriesTraveled} countries visited</span><GoalLink variantId={73} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink></div>
          </div>
          <nav className="tabs" aria-label="Filter timeline">
            {tabs.map((item) => <button key={item} type="button" aria-pressed={tab === item} onClick={() => setTab(item)}>{item}</button>)}
          </nav>
          <div className="feed" aria-label={tab}>
            {!posts.length && <p className="empty">No likes yet. Tap the heart on a post to save it here.</p>}
            {posts.map((post) => (
              <article key={post.id} className="post">
                {post.id === pinned.id && <p className="pinned">↥ Pinned</p>}
                <img className="post-avatar" src={profile.photos.avatar} alt="" />
                <div className="post-content">
                  <p className="byline"><strong>{profile.name}</strong><span>· {post.topic}</span></p>
                  <h2>{post.title}</h2><p>{post.copy}</p>
                  {post.project && <GoalLink className="project-link" variantId={73} goal="project" label={post.project.title} href={post.project.href}>{post.project.title} ↗</GoalLink>}
                  <div className="actions">
                    {actions.map((action) => (
                      <button key={action} type="button" className={action.toLowerCase()} aria-label={`${action}: ${post.title}`} aria-pressed={Boolean(engagement[post.id]?.[action])} onClick={() => toggle(post.id, action)}>
                        <Icon name={action} />{action !== 'Bookmark' && <span aria-hidden="true">{engagement[post.id]?.[action] ? 1 : 0}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <aside className="side" aria-label="Profile highlights">
          <div className="summary"><h2>On this profile</h2>
            <p><strong>Building</strong><br />AI agents at {experience[0].company}</p>
            <p><strong>Alma mater</strong><br />MIT EECS · BS ’23, MEng ’25</p>
            <a href={profile.nowUpdate.href}>What I’m doing now ↗</a>
          </div>
        </aside>
      </div>
    </main>
  );
}
