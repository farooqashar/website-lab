import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, experience, profile, projectById, recentProjects, skills } from '../data/profile';
import './v096.css';

const filters = ['All', 'Projects', 'Experience', 'Skills', 'Contact', 'Resume'] as const;
type Category = Exclude<(typeof filters)[number], 'All'>;
type Command = { id: string; title: string; detail: string; category: Category; tags?: readonly string[]; action?: { goal: 'project' | 'contact' | 'resume'; href: string; text: string } };
const icons: Record<Category, string> = { Projects: '◇', Experience: '▤', Skills: '✳', Contact: '✉', Resume: '↗' };
const commands: Command[] = [
  { id: 'resume', title: 'Download résumé', category: 'Resume', detail: profile.headline, tags: ['CV', 'PDF', 'resume'], action: { goal: 'resume', href: profile.resumeUrl, text: 'Open résumé' } },
  ...recentProjects.map((project): Command => ({ id: project.id, title: project.title, detail: project.description, category: 'Projects', tags: project.tags, action: { goal: 'project', href: project.href, text: 'Open project' } })),
  ...profile.contactLinks.map(({ label, href }, index): Command => ({ id: `contact-${index}`, title: label, detail: `${label} · ${profile.name}`, category: 'Contact', action: { goal: 'contact', href, text: label } })),
  ...experience.map(({ company, title, dates, highlights }, index): Command => ({ id: `role-${index}`, title: company, category: 'Experience', detail: highlights[0], tags: [title, dates] })),
  ...skills.map(({ group, tags }, index): Command => ({ id: `skill-${index}`, title: group, category: 'Skills', detail: `${profile.name} / ${group}`, tags })),
  ...earlierProjects.map((project, index): Command => ({ id: `archive-${index}`, title: project.title, detail: project.description, category: 'Projects', tags: project.tags, action: { goal: 'project', href: project.href, text: 'Open project' } })),
];

export default function CommandPalette() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const [position, setPosition] = useState(0);
  const search = useRef<HTMLInputElement>(null);
  const currentRow = useRef<HTMLLIElement>(null);
  const preview = useRef<HTMLElement>(null);

  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matching = commands.filter((command) => {
    const haystack = [command.title, command.detail, command.category, ...(command.tags ?? [])].join(' ').toLocaleLowerCase();
    return (filter === 'All' || command.category === filter) && terms.every((term) => haystack.includes(term));
  });
  const current = matching[position];

  useEffect(() => {
    function focusSearch(event: globalThis.KeyboardEvent) {
      const editable = event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]');
      const chord = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slash = event.key === '/' && !editable && !event.altKey && !event.ctrlKey && !event.metaKey;
      if (!event.defaultPrevented && (chord || slash)) {
        event.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);

  useEffect(() => {
    if (search.current === document.activeElement) currentRow.current?.scrollIntoView({ block: 'nearest' });
  }, [current?.id]);

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !matching.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setPosition((index) => (index + direction + matching.length) % matching.length);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (current.action) preview.current?.querySelector('a')?.click();
      else preview.current?.focus();
    }
  }

  return (
    <main className="v096-root">
      <header className="v096-header">
        <span><i /> {profile.name} / Workspace</span>
        <nav aria-label="Quick links">
          <GoalLink variantId={96} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live project ↗</GoalLink>
          <GoalLink variantId={96} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={96} goal="contact" label="Email Ashar" href={profile.contactLinks[0].href}>Contact ↗</GoalLink>
        </nav>
      </header>
      <section className="v096-window" aria-labelledby="v096-title">
        <div className="v096-titlebar"><h1 id="v096-title">Command palette</h1><span>PROFILE / 096</span></div>
        <div className="v096-search">
          <span aria-hidden="true">⌕</span>
          <input ref={search} type="text" role="combobox" aria-label="Search profile commands" aria-autocomplete="list" aria-expanded="true" aria-controls="v096-results" aria-activedescendant={current ? `v096-option-${current.id}` : undefined} placeholder="Try ‘Python’, ‘SantAI’, or ‘email’…" value={query} onKeyDown={navigate} onChange={(event) => { setQuery(event.currentTarget.value); setPosition(0); }} />
          <kbd>⌘ / Ctrl K</kbd>
        </div>
        <div className="v096-filters" role="group" aria-label="Command categories">
          {filters.map((name) => <button key={name} type="button" aria-pressed={filter === name} onClick={() => { setFilter(name); setPosition(0); }}>{name}</button>)}
        </div>
        <div className="v096-body">
          <div className="v096-result-pane">
            <p className="v096-eyebrow" role="status">{matching.length ? `${query.trim() || filter !== 'All' ? 'Results' : 'Suggested'} · ${matching.length}` : 'No matching commands'}</p>
            <ul id="v096-results" role="listbox" aria-label="Profile commands">
              {matching.map((command, index) => (
                <li ref={index === position ? currentRow : undefined} id={`v096-option-${command.id}`} role="option" aria-selected={index === position} key={command.id} onMouseDown={(event) => event.preventDefault()} onClick={() => setPosition(index)}>
                  <span aria-hidden="true">{icons[command.category]}</span><strong>{command.title}</strong><small>{command.category}</small>
                </li>
              ))}
            </ul>
          </div>
          <section aria-label="Command preview" tabIndex={-1} ref={preview} className="v096-preview">
            <p className="v096-eyebrow">Live preview</p>
            {current ? <>
              <span className="v096-icon" aria-hidden="true">{icons[current.category]}</span>
              <h2>{current.title}</h2><p>{current.detail}</p>
              {current.tags && <ul>{current.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
              {current.action && (
                <GoalLink variantId={96} goal={current.action.goal} label={current.title} href={current.action.href} target={current.action.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener">{current.action.text} ↗</GoalLink>
              )}
            </> : <p>Try a shorter search or switch the category to All.</p>}
          </section>
        </div>
        <footer className="v096-footer"><span><kbd>/</kbd> Focus</span><span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Select</span></footer>
      </section>
    </main>
  );
}
