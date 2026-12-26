import { useEffect, useState } from 'react';
import { Link, useNavigate, useNavigationType, useSearchParams } from 'react-router-dom';
import { CATEGORIES, CONCEPTS, type Category } from '../data/concepts';
import { filterConcepts, formatId, pickVariant, STATUSES, type Status, variantPath } from '../lib/variants';
import { IMPLEMENTED_IDS } from '../variants/registry';
import { readGalleryFilters, updateGalleryFilter } from './galleryFilters';
import './Gallery.css';

export function Gallery() {
  const [params, setParams] = useSearchParams();
  const { search: urlSearch, category, status } = readGalleryFilters(params);
  const [search, setSearch] = useState(urlSearch);
  const navigationType = useNavigationType();
  const complete = IMPLEMENTED_IDS.size === CONCEPTS.length;
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Ashar Farooq — Website Lab';
  }, []);

  useEffect(() => {
    if (navigationType === 'POP') setSearch(urlSearch);
  }, [navigationType, urlSearch]);

  const matches = filterConcepts(category, status, search, IMPLEMENTED_IDS);

  function setFilter(key: 'q' | 'category' | 'status', value: string) {
    setParams(updateGalleryFilter(params, key, value), { replace: true });
  }

  function changeSearch(value: string) {
    setSearch(value);
    setFilter('q', value);
  }

  function clearFilters() {
    setSearch('');
    setParams({}, { replace: true });
  }

  function chooseStatus(next: Status) {
    setFilter('status', next === 'All' ? '' : next.toLowerCase());
  }

  function chooseCategory(next: Category | 'All') {
    setFilter('category', next === 'All' ? '' : next);
  }

  function surprise() {
    const id = pickVariant(IMPLEMENTED_IDS);
    if (id !== undefined) navigate(variantPath(id));
  }

  return (
    <main className="lab lab-gallery mx-auto w-full max-w-7xl px-5 sm:px-8">
      <header className="lab-masthead">
        <span>ASHAR FAROOQ <span aria-hidden="true">/</span> DESIGN EXPERIMENTS</span>
        <a href="https://asharfarooq.xyz/">Original site ↗</a>
      </header>
      <section className="lab-hero">
        <div>
          <p className="lab-eyebrow">The Website Lab · Index 01–100</p>
          <h1>One person.<br /><em>100 websites.</em></h1>
          <p className="lab-intro">The same engineer and projects, presented as a broadsheet, a bash terminal, a coupon circular, and 97 other ideas.</p>
          <button className="lab-primary" type="button" onClick={surprise} disabled={!IMPLEMENTED_IDS.size}>Surprise me <span aria-hidden="true">↗</span></button>
        </div>
        <div className="lab-progress">
          <p className="lab-eyebrow" id="lab-progress-label">{complete ? 'Collection complete' : 'Build progress'}</p>
          {complete ? <p className="lab-complete"><strong>{CONCEPTS.length}</strong> live designs to explore</p> : <>
            <p><strong>{IMPLEMENTED_IDS.size}</strong> / {CONCEPTS.length} built</p>
            <progress aria-labelledby="lab-progress-label" max={CONCEPTS.length} value={IMPLEMENTED_IDS.size} />
            <small>Live versions are ready to explore. Open a planned version to read its design brief.</small>
          </>}
        </div>
      </section>

      <section className="lab-catalog" aria-labelledby="catalog-heading">
        <div className="lab-catalog-header">
          <h2 id="catalog-heading">Browse the lab</h2>
          <label className="lab-search">
            <span className="sr-only">Search concepts</span>
            <input type="search" placeholder="Search concepts…" value={search} onChange={(event) => changeSearch(event.target.value)} />
          </label>
          <div className="lab-filters" role="group" aria-label="Build status">
            {STATUSES.map((value) => <button type="button" key={value} aria-pressed={status === value} onClick={() => chooseStatus(value)}>{value}</button>)}
          </div>
        </div>
        <div className="lab-filters lab-categories" role="group" aria-label="Category">
          {(['All', ...CATEGORIES] as const).map((value) => (
            <button type="button" key={value} aria-pressed={category === value} onClick={() => chooseCategory(value)}>
              {value === 'All' ? 'All categories' : value}
            </button>
          ))}
        </div>
        <p className="lab-count" role="status">{matches.length} {matches.length === 1 ? 'concept' : 'concepts'}</p>
        {matches.length ? (
          <ul className="lab-grid grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((concept) => {
              const built = IMPLEMENTED_IDS.has(concept.id);
              return (
                <li key={concept.id}>
                  <Link to={variantPath(concept.id)} className={`lab-card${built ? ' lab-card-live' : ''}`}>
                    <div className="lab-card-meta"><span>NO. {formatId(concept.id)}</span><span>{built ? '● Live' : '○ Planned'}</span></div>
                    <div className="lab-card-body">
                      <p>{concept.category}</p>
                      <h3>{concept.title}</h3>
                      <span>{concept.tagline}</span>
                    </div>
                    <span className="lab-card-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="lab-empty">
            <p>No concepts match these filters.</p>
            <button className="lab-primary" type="button" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </section>
      <footer className="lab-footer">Website Lab <span aria-hidden="true">/</span> Ashar Farooq</footer>
    </main>
  );
}
