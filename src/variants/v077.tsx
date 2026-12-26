import { useLayoutEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, experience, lifeHappenings, profile, recentProjects } from '../data/profile';
import './v077.css';

const films = [
  ...recentProjects.map((project) => ({ ...project, era: 'Recent' as const, imageUrl: undefined, imageAlt: undefined })),
  ...earlierProjects.map((project) => ({ ...project, era: 'Archive' as const, glyph: project.title[0], color: '#354453' })),
];
const eras = ['All', 'Recent', 'Archive'] as const;
const previewSize = 8;
const tags = [...new Set(films.flatMap((film) => [...film.tags]))].sort();
type Film = typeof films[number];

export default function Filmography() {
  const [era, setEra] = useState<typeof eras[number]>('All');
  const [tag, setTag] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [film, setFilm] = useState<Film>();
  const dialog = useRef<HTMLDialogElement>(null);
  const filmsHeading = useRef<HTMLHeadingElement>(null);
  const firstExtraPoster = useRef<HTMLButtonElement>(null);
  const visible = films.filter((item) => (era === 'All' || item.era === era) && (!tag || item.tags.some((value) => value === tag)));

  useLayoutEffect(() => {
    if (expanded) firstExtraPoster.current?.focus();
  }, [expanded]);

  function openNotes(item: Film) {
    setFilm(item);
    dialog.current?.showModal();
    requestAnimationFrame(() => dialog.current?.querySelector('button')?.focus());
  }

  return (
    <main className="lbox77">
      <header className="top"><div><b><span aria-hidden="true">●<i>●</i><em>●</em></span> Projectboxd</b><nav aria-label="Filmography sections"><a href="#films77">Films</a><a href="#diary77">Diary</a></nav></div></header>
      <div className="shell">
        <div className="intro">
          <img src={profile.photos.avatar} alt="" /><div><p>THE PERSONAL FILMOGRAPHY OF</p><h1>{profile.name}</h1><span>{profile.subtitle}</span></div>
          <nav aria-label="Profile links"><GoalLink variantId={77} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink><GoalLink variantId={77} goal="contact" label="Email" href={profile.contactLinks[0].href}>Email ↗</GoalLink></nav>
        </div>
        <section id="films77">
          <div className="section-head"><h2 ref={filmsHeading} tabIndex={-1}>Films</h2><p aria-live="polite">{visible.length} of {films.length} projects</p></div>
          <div className="filters"><div role="group" aria-label="Project era">{eras.map((item) => <button key={item} type="button" aria-pressed={era === item} onClick={() => { setEra(item); setExpanded(false); }}>{item}</button>)}</div><label>Tag <select value={tag} onChange={(event) => { setTag(event.target.value); setExpanded(false); }}><option value="">All tags</option>{tags.map((item) => <option key={item}>{item}</option>)}</select></label></div>
          {!visible.length && <p className="empty">No projects in this cut. Try another era or tag.</p>}
          <div className="posters" id="v077-posters" data-expanded={expanded}>{visible.map((item, index) => (
            <article key={item.title} data-extra={index >= previewSize}>
              <button ref={index === previewSize ? firstExtraPoster : undefined} className="poster" type="button" aria-label={`Production notes: ${item.title}`} onClick={() => openNotes(item)} style={{ backgroundColor: item.color }}>
                {item.imageUrl ? <img loading="lazy" src={item.imageUrl} alt={item.imageAlt} /> : <span className="glyph" aria-hidden="true">{item.glyph}</span>}
                <span className="poster-copy"><small>{item.era} / {String(index + 1).padStart(2, '0')}</small><strong>{item.title}</strong><span>{item.tags.slice(0, 2).join(' · ')}</span></span>
              </button>
              <GoalLink variantId={77} goal="project" label={item.title} href={item.href}>{item.linkLabel} ↗</GoalLink>
            </article>
          ))}</div>
          {visible.length > previewSize && <button className="catalog-toggle" type="button" aria-expanded={expanded} aria-controls="v077-posters" onClick={() => {
            if (expanded) filmsHeading.current?.focus();
            setExpanded(!expanded);
          }}>{expanded ? 'Show fewer projects' : `Show ${visible.length - previewSize} more projects`}</button>}
        </section>
        <section id="diary77">
          <div className="section-head"><h2>Diary</h2><p>Career &amp; life chapters</p></div>
          <div className="diary">{lifeHappenings.map((chapter, index) => (
            <article key={chapter.chapter}><small>ENTRY / 0{index + 1}</small><h3>{chapter.chapter}</h3><p>{chapter.events[0]}</p></article>
          ))}{experience.slice(0, 2).map((role) => <article key={role.company}><small>{role.dates}</small><h3>{role.company}</h3><p>{role.title}</p></article>)}</div>
        </section>
      </div>
      <dialog ref={dialog} aria-labelledby="lbox77-notes-title" className="notes" onClose={() => setFilm(undefined)}>
        {film && <><form method="dialog"><button aria-label="Close production notes">×</button></form><p>PRODUCTION NOTES / {film.era.toUpperCase()}</p><h2 id="lbox77-notes-title">{film.title}</h2><p>{film.description}</p><ul>{film.tags.map((item) => <li key={item}>{item}</li>)}</ul><GoalLink variantId={77} goal="project" label={film.title} href={film.href}>{film.linkLabel} ↗</GoalLink></>}
      </dialog>
    </main>
  );
}
