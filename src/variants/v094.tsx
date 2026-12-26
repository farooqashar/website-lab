import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, profile, recentProjects } from '../data/profile';
import type { EarlierProject, RecentProject } from '../data/profile';
import './v094.css';

type Item = { id: string; category: 'Recent' | 'Archive'; project: RecentProject | EarlierProject };
const inventory: Item[] = [
  ...recentProjects.map((project): Item => ({ id: project.id, category: 'Recent', project })),
  ...earlierProjects.map((project, index): Item => ({ id: `archive-${index + 1}`, category: 'Archive', project })),
];
const filters = ['All', 'Recent', 'Archive'] as const;

const covers: Record<string, { label: string; motif: string }> = {
  'lirr-live': { label: 'Rail departures & tracks', motif: 'rail' },
  'reading-shelf': { label: 'A shelf of recent reads', motif: 'shelf' },
  'tried-stack-tools': { label: 'Tools & personal radar', motif: 'radar' },
};

function ProductArt({ item }: { item: Item }) {
  const { project } = item;
  const [failed, setFailed] = useState(false);
  if ('imageUrl' in project && !failed) {
    return <img className="v094-art" src={project.imageUrl} alt={project.imageAlt} onError={() => setFailed(true)} />;
  }

  const color = 'color' in project ? project.color : '#633f39';
  const cover = covers[item.id];
  return (
    <div className="v094-art v094-poster" style={{ '--item-color': color } as CSSProperties}>
      <div className="v094-cover-top"><span>Field Goods / {item.category}</span><span>{project.linkLabel}</span></div>
      <div className="v094-cover-mark" data-motif={cover?.motif} aria-hidden="true"><i /><i /><i /></div>
      <div className="v094-cover-caption">
        <strong>{cover?.label ?? project.title}</strong>
        <span>{project.tags.slice(0, 3).join(' / ')}</span>
      </div>
    </div>
  );
}

export default function ProjectStorefront() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [selected, setSelected] = useState(inventory[0]);
  const [saved, setSaved] = useState<string[]>([]);
  const drawer = useRef<HTMLDialogElement>(null);
  const featured = useRef<HTMLHeadingElement>(null);
  const shortlist = inventory.filter(({ id }) => saved.includes(id));
  const visible = inventory.filter(({ category }) => filter === 'All' || category === filter);
  const related = inventory.filter(({ category, id }) => category === selected.category && id !== selected.id).slice(0, 3);
  const { project } = selected;
  const isSaved = saved.includes(selected.id);

  function toggle(id: string) {
    setSaved((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  }

  function inspect(item: Item) {
    flushSync(() => setSelected(item));
    featured.current?.focus();
  }

  return (
    <main className="v094-root">
      <header className="v094-header">
        <h1>Farooq <i>Field Goods.</i></h1>
        <span>Digital goods by {profile.name}</span>
        <button className="v094-outline" type="button" onClick={() => drawer.current?.showModal()}>Shortlist ({shortlist.length}) ↗</button>
      </header>
      <nav className="v094-cta" aria-label="Store shortcuts">
        <a href="#v094-products">Shop all ↓</a>
        <GoalLink variantId={94} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
        <GoalLink variantId={94} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Contact ↗</GoalLink>
      </nav>
      <section className="v094-feature" aria-labelledby="v094-feature-heading">
        <ProductArt key={selected.id} item={selected} />
        <div className="v094-details">
          <p className="v094-label">The {selected.category === 'Recent' ? 'new' : 'archive'} collection / featured item</p>
          <h2 id="v094-feature-heading" ref={featured} tabIndex={-1}>{project.title}</h2>
          <p>{project.description}</p>
          <dl>
            <div><dt>Availability</dt><dd>{project.linkLabel === 'Live' ? 'Live on the web' : `${project.linkLabel} preview`}</dd></div>
            <div><dt>Built with</dt><dd>{project.tags.join(' / ')}</dd></div>
          </dl>
          <div className="v094-buy">
            <GoalLink className="v094-primary" variantId={94} goal="project" label={project.title} href={project.href}>Open {project.linkLabel.toLowerCase()} ↗</GoalLink>
            <button className="v094-outline" type="button" aria-pressed={isSaved} onClick={() => toggle(selected.id)}>{isSaved ? '✓ Shortlisted' : '+ Save to shortlist'}</button>
          </div>
          <div className="v094-related">
            <p className="v094-label">Also in this collection</p>
            {related.map((item) => <button key={item.id} type="button" onClick={() => inspect(item)}>{item.project.title} <span aria-hidden="true">›</span></button>)}
          </div>
        </div>
      </section>
      <section className="v094-catalog" id="v094-products" aria-labelledby="v094-products-heading">
        <p className="v094-label">Browse / compare</p>
        <div className="v094-catalog-top">
          <h2 id="v094-products-heading">The full collection.</h2>
          <div role="group" aria-label="Filter collection">
            {filters.map((label) => <button className="v094-outline" key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}
          </div>
        </div>
        <p className="v094-label" role="status">{visible.length} items</p>
        <ul className="v094-grid">
          {visible.map((item) => <li key={item.id}>
            <button className="v094-pick" type="button" onClick={() => inspect(item)} aria-current={item.id === selected.id ? 'true' : undefined}>
              <span>{item.project.title}</span><small>{item.category} · {item.project.linkLabel} · Inspect ↗</small>
              <small className="v094-pick-tags">{item.project.tags.slice(0, 3).join(' / ')}</small>
            </button>
          </li>)}
        </ul>
      </section>
      <dialog className="v094-drawer" ref={drawer} aria-labelledby="v094-shortlist-heading">
        <div className="v094-drawer-top">
          <h2 id="v094-shortlist-heading">Compare shortlist</h2>
          <form method="dialog"><button className="v094-outline">Close ×</button></form>
        </div>
        {shortlist.length === 0 ? <p>No projects saved yet. Inspect an item and save it to compare its specs here.</p> : (
          <ul className="v094-compare">
            {shortlist.map(({ id, project: item }) => <li key={id}>
              <h3><GoalLink variantId={94} goal="project" label={item.title} href={item.href}>{item.title} ↗</GoalLink></h3>
              <p>{item.description}</p>
              <p className="v094-label">{item.linkLabel} · {item.tags.join(' / ')}</p>
              <button className="v094-outline" type="button" aria-label={`Remove ${item.title}`} onClick={() => toggle(id)}>Remove</button>
            </li>)}
          </ul>
        )}
      </dialog>
    </main>
  );
}
