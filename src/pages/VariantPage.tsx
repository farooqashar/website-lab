import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CONCEPTS, type Concept } from '../data/concepts';
import { findConcept, formatId, pickVariant, variantPath } from '../lib/variants';
import { getVariantLoader, IMPLEMENTED_IDS } from '../variants/registry';

const variants = new Map([...IMPLEMENTED_IDS].flatMap((id) => {
  const load = getVariantLoader(id);
  return load ? [[id, lazy(load)] as const] : [];
}));

class VariantBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (
      <main className="lab lab-message" role="alert">
        <h1>This version couldn’t load.</h1>
        <p>Reload to try again, or <Link to="/">go back to the gallery</Link>.</p>
      </main>
    ) : this.props.children;
  }
}

export function NotFound() {
  useEffect(() => {
    document.title = 'Not found — Website Lab';
  }, []);
  return (
    <main className="lab lab-message">
      <p className="lab-eyebrow">Not found</p>
      <h1>This version doesn’t exist.</h1>
      <p>Versions are numbered 1 to {CONCEPTS.length}.</p>
      <Link className="lab-primary" to="/">Back to the gallery</Link>
    </main>
  );
}

function LabBar({ concept }: { concept: Concept }) {
  const navigate = useNavigate();
  const count = CONCEPTS.length;

  function random() {
    const id = pickVariant(IMPLEMENTED_IDS, concept.id) ?? pickVariant(CONCEPTS.map(({ id }) => id), concept.id);
    if (id !== undefined) navigate(variantPath(id));
  }

  return (
    <details className="lab lab-bar" open>
      <summary><span>LAB {formatId(concept.id)}</span> <span className="lab-bar-title">{concept.title}</span></summary>
      <nav aria-label="Website Lab navigation">
        <Link to={variantPath(concept.id === 1 ? count : concept.id - 1)}>← Prev</Link>
        <Link to="/">Gallery</Link>
        <Link to={variantPath(concept.id === count ? 1 : concept.id + 1)}>Next →</Link>
        <button type="button" onClick={random}>Random</button>
      </nav>
    </details>
  );
}

function Blueprint({ concept }: { concept: Concept }) {
  return (
    <main className="lab lab-blueprint">
      <div className="lab-blueprint-panel">
        <p className="lab-eyebrow">Concept Blueprint <span aria-hidden="true">/</span> {formatId(concept.id)}</p>
        <span className="lab-blueprint-number" aria-hidden="true">{formatId(concept.id)}</span>
        <h1>{concept.title}</h1>
        <p>{concept.tagline}</p>
        <dl>
          <div><dt>Category</dt><dd>{concept.category}</dd></div>
          <div><dt>Aesthetic</dt><dd>{concept.aesthetic}</dd></div>
          <div><dt>Status</dt><dd>Planned · Batch {concept.batch}</dd></div>
        </dl>
        <Link className="lab-primary" to="/?status=live">Browse built variants ↗</Link>
      </div>
    </main>
  );
}

export function VariantPage() {
  const { id } = useParams();
  const concept = findConcept(id);
  const View = concept ? variants.get(concept.id) : undefined;

  useEffect(() => {
    if (concept) {
      document.title = `${concept.title} — Website Lab`;
      window.scrollTo(0, 0);
    }
  }, [concept]);

  if (!concept) return <NotFound />;

  return (
    <>
      {View ? (
        <VariantBoundary key={concept.id}>
          <Suspense fallback={<main className="lab lab-message" role="status">Loading {concept.title}…</main>}>
            <View />
          </Suspense>
        </VariantBoundary>
      ) : <Blueprint concept={concept} />}
      <LabBar concept={concept} />
    </>
  );
}
