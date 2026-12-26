import { useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { coursework, earlierProjects, education, experience, lifeHappenings, profile, recentProjects, skills, type Project } from '../data/profile';
import './v020.css';

const variantId = 20;
const external = { target: '_blank', rel: 'noopener noreferrer' };
const folders = ['Projects', 'Experience', 'Education', 'Skills', 'Places & Travel', 'Now', 'Contact'] as const;
type Folder = typeof folders[number];
type Entry = { name: string; kind: string; summary?: string; points?: readonly string[]; date?: string; project?: Project; image?: { src: string; alt: string }; glyph?: { text: string; color: string }; links?: ReactNode };

function Resume() {
  return <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl} {...external}>Résumé PDF ↗</GoalLink>;
}

function Contact({ all = false }: { all?: boolean }) {
  return <>{(all ? profile.contactLinks : profile.contactLinks.slice(0, 1)).map(({ label, href }) => (
    <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href} {...(href.startsWith('https:') ? external : {})}>{all ? label : 'Contact · Email'}</GoalLink>
  ))}</>;
}

const entries: { [K in Folder]: Entry[] } = {
  Projects: [
    ...recentProjects.map((project) => ({ name: project.title, kind: 'Recent project', summary: project.description, project, glyph: { text: project.glyph, color: project.color } })),
    ...earlierProjects.map((project) => ({ name: project.title, kind: 'Archived project', summary: project.description, project, image: { src: project.imageUrl, alt: project.imageAlt } })),
  ],
  Experience: experience.map(({ company, title, location, dates, highlights }) => ({ name: company, kind: 'Work experience', summary: `${title} · ${location}`, date: dates, points: highlights })),
  Education: [
    ...education.map(({ degree, school, dates }) => ({ name: degree, kind: 'Education', summary: school, date: dates })),
    { name: 'Selected coursework', kind: 'Class list', points: coursework },
  ],
  Skills: skills.map(({ group, tags }) => ({ name: group, kind: 'Skill group', points: tags })),
  'Places & Travel': lifeHappenings.map(({ chapter, events }) => ({ name: chapter, kind: 'Life chapter', points: events })),
  Now: [{ name: 'Personal update', kind: 'Update', summary: profile.nowUpdate.intro, date: profile.nowUpdate.lastUpdated, points: profile.nowUpdate.items.map(({ text }) => text) }],
  Contact: [
    { name: 'Contact card', kind: 'Contact', summary: profile.nowUpdate.contactPrompt, image: { src: profile.photos.avatar, alt: '' }, links: <Contact all /> },
    { name: 'Résumé.pdf', kind: 'PDF document', summary: profile.headline, links: <Resume /> },
  ],
};

function Icon({ folder = false }: { folder?: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={folder ? 'v020-folder-icon' : 'v020-file-icon'}>{folder
    ? <><path d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z" /><path d="M3 9h18" /></>
    : <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h4m-9 4h6m-6 4h6" /></>}</svg>;
}

function Preview({ entry, folder, open }: { entry?: Entry; folder: Folder | null; open: (entry: Entry) => void }) {
  if (entry) return <>
    {entry.image ? <img className="v020-preview-image" src={entry.image.src} alt={entry.image.alt} /> : entry.glyph ? <div className="v020-preview-art" style={{ backgroundColor: entry.glyph.color }} aria-hidden="true"><span>{entry.glyph.text}</span></div> : <div className="v020-paper"><Icon /></div>}
    <div className="v020-preview-content">
      <h2>{entry.name}</h2><p className="v020-kind">{entry.kind}</p>
      {entry.summary && <p>{entry.summary}</p>}
      {entry.project && <GoalLink className="v020-project-link" variantId={variantId} goal="project" label={entry.project.title} aria-label={`${entry.project.linkLabel}: ${entry.project.title}`} href={entry.project.href} {...external}>{entry.project.linkLabel} ↗</GoalLink>}
      {entry.points && <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>}
      {(entry.date || entry.project) && <dl><dt>Kind</dt><dd>{entry.kind}</dd>{entry.date && <><dt>Period</dt><dd>{entry.date}</dd></>}{entry.project && <><dt>Tags</dt><dd>{entry.project.tags.join(' · ')}</dd></>}</dl>}
      {entry.links && <div className="v020-links">{entry.links}</div>}
    </div>
  </>;
  if (folder) return <div className="v020-preview-content">
    <div className="v020-paper"><Icon folder /></div><h2>{folder}</h2><p className="v020-kind">{entries[folder].length} items</p>
    <p>Select a file to show it in Quick Look.</p>
    <button type="button" className="v020-project-link" onClick={() => open(entries[folder][0])}>Preview first item</button>
  </div>;
  return <div className="v020-preview-content"><img className="v020-portrait" src={profile.photos.portrait} alt="" /><h2>{profile.name}</h2><p className="v020-kind">{profile.subtitle}</p><p>{profile.about}</p><div className="v020-links"><Resume /><Contact /></div></div>;
}

export default function FinderFileTree() {
  const [folder, setFolder] = useState<Folder | null>('Projects');
  const [item, setItem] = useState<Entry | undefined>(entries.Projects[0]);

  function openFolder(next: Folder | null) {
    setFolder(next);
    setItem(undefined);
  }

  return <main className="v020-root">
    <div className="v020-window">
      <header className="v020-toolbar">
        <div className="v020-finder"><span className="v020-lights" aria-hidden="true"><i /><i /><i /></span><h1>Finder</h1><span className="v020-mode">▥ Column View</span></div>
        <div className="v020-tools">
          <nav aria-label="File path"><button type="button" onClick={() => openFolder(null)}>ashar</button>{folder && <><span aria-hidden="true">›</span><button type="button" onClick={() => openFolder(folder)}>{folder}</button></>}{item && <><span aria-hidden="true">›</span><span aria-current="page">{item.name}</span></>}</nav>
          <div className="v020-links"><Resume /><Contact /></div>
        </div>
      </header>
      <div className="v020-browser">
        <nav className="v020-column" aria-label="Locations"><h2>Locations</h2><button type="button" aria-pressed={!folder} onClick={() => openFolder(null)}><Icon folder /><span>ashar/</span><span aria-hidden="true">›</span></button></nav>
        <nav className="v020-column" aria-label="Portfolio folders"><h2>ashar/</h2>{folders.map((name) => <button type="button" key={name} aria-pressed={folder === name} onClick={() => openFolder(name)}><Icon folder /><span>{name}</span><span aria-hidden="true">›</span></button>)}</nav>
        <nav className="v020-column" aria-label="Folder items"><h2>{folder ?? 'Files'}</h2>{folder ? <ul>{entries[folder].map((entry) => <li key={entry.name}><button type="button" aria-pressed={entry === item} onClick={() => setItem(entry)}><Icon /><span>{entry.name}</span></button></li>)}</ul> : <p>Choose a folder.</p>}</nav>
        <aside className="v020-quick-look" aria-label="Quick Look"><header><span>QUICK LOOK</span><span aria-hidden="true">◉</span></header><Preview key={item?.name ?? folder ?? 'home'} entry={item} folder={folder} open={setItem} /></aside>
      </div>
      <footer className="v020-status"><span>{folder ? `${entries[folder].length} items` : `${folders.length} folders`}{item ? ' · 1 selected' : ''}</span><span>Portfolio volume · Read only</span></footer>
    </div>
  </main>;
}
